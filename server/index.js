import 'dotenv/config';
import express from 'express';
import cookieParser from 'cookie-parser';
import bcrypt from 'bcryptjs';
import path from 'node:path';
import fs from 'node:fs';
import { fileURLToPath } from 'node:url';

import { DESTINATIONS, getDestinationById } from '../shared/destinations.js';
import { recalculateTripDistances } from '../shared/tripEngine.js';
import {
  createTrip,
  createUser,
  deleteTrip,
  findDestinationById,
  findOrLinkGoogleUser,
  findUserByEmail,
  getStorageMode,
  getTripById,
  initDatabase,
  listDestinations,
  listTripsByUser,
  updateTrip,
  updateUserLists,
} from './db.js';
import { clearAuthCookie, optionalAuth, requireAuth, setAuthCookie } from './middleware/auth.js';
import { getBatchDistances } from './services/routingService.js';
import { getCityAttractions, isGooglePlacesConfigured, searchWorldwidePlaces } from './services/placesService.js';
import {
  getRequiredEmailEnvVars,
  isEmailConfigured,
  sendTripReminderEmail,
} from './services/emailService.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = Number(process.env.PORT || 5000);

app.use(express.json({ limit: '2mb' }));
app.use(cookieParser());

let dbInitPromise = null;
app.use(async (_req, _res, next) => {
  if (!dbInitPromise) {
    dbInitPromise = initDatabase();
  }
  await dbInitPromise;
  next();
});

function sanitizeUser(user) {
  if (!user) return null;
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    avatarUrl: user.avatarUrl || '',
    authProvider: user.authProvider || 'local',
    emailVerified: Boolean(user.emailVerified),
    bucketList: user.bucketList || [],
    visitedDestinations: user.visitedDestinations || [],
  };
}

function validateTripPayload(body) {
  const errors = [];
  if (!body.tripName || !String(body.tripName).trim()) {
    errors.push('Trip name is required.');
  }
  const hasStops = Array.isArray(body.stops) && body.stops.length > 0;
  if (!hasStops && (!body.destinationId || !getDestinationById(body.destinationId))) {
    errors.push('At least one valid destination is required.');
  }
  if (!body.departureDate || !body.returnDate) {
    errors.push('Departure and return dates are required.');
  } else if (new Date(body.returnDate) < new Date(body.departureDate)) {
    errors.push('Return date cannot be earlier than departure date.');
  }
  if (body.stay?.checkIn && body.stay?.checkOut && new Date(body.stay.checkOut) < new Date(body.stay.checkIn)) {
    errors.push('Check-out date cannot be earlier than check-in date.');
  }
  if (Number(body.travellers || 1) < 1) {
    errors.push('Number of travellers must be at least 1.');
  }
  return errors;
}

// Health & capabilities
app.get('/api/health', (_req, res) => {
  res.json({
    ok: true,
    storageMode: getStorageMode(),
    emailConfigured: isEmailConfigured(),
    requiredEmailEnvVars: getRequiredEmailEnvVars(),
    googlePlacesConfigured: isGooglePlacesConfigured(),
    googleClientId: process.env.GOOGLE_CLIENT_ID || '',
  });
});

// Worldwide Place Search (DreamMap Catalog + Google Places API or OpenStreetMap Nominatim)
app.get('/api/places/search', async (req, res) => {
  try {
    const q = String(req.query.q || '');
    const category = String(req.query.category || '');
    const data = await searchWorldwidePlaces({ query: q, category });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Place search failed.' });
  }
});

// Famous places / attractions for any city (Catalog + Google Places or Wikipedia Geosearch)
app.get('/api/places/attractions', async (req, res) => {
  try {
    const city = String(req.query.city || '');
    const catalogId = String(req.query.catalogId || '');
    const lat = req.query.lat !== undefined ? Number(req.query.lat) : undefined;
    const lng = req.query.lng !== undefined ? Number(req.query.lng) : undefined;
    const data = await getCityAttractions({ city, lat, lng, catalogId });
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to load attractions.' });
  }
});

// Auth routes
app.post('/api/auth/register', async (req, res) => {
  try {
    const { name, email, password } = req.body || {};
    if (!name || !email || !password || String(password).length < 6) {
      return res.status(400).json({ error: 'Name, valid email, and password (6+ chars) are required.' });
    }
    const existing = await findUserByEmail(email);
    if (existing) {
      return res.status(409).json({ error: 'An account with this email already exists.' });
    }
    const passwordHash = await bcrypt.hash(password, 10);
    const user = await createUser({ name, email, passwordHash });
    setAuthCookie(res, user.id);
    return res.status(201).json({ user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Registration failed.' });
  }
});

app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body || {};
    if (!email || !password) {
      return res.status(400).json({ error: 'Email and password are required.' });
    }
    const user = await findUserByEmail(email);
    if (!user) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    if (!user.passwordHash) {
      return res.status(401).json({ error: 'This account uses Sign in with Google. Please continue with Google.' });
    }
    const match = await bcrypt.compare(password, user.passwordHash);
    if (!match) {
      return res.status(401).json({ error: 'Invalid email or password.' });
    }
    setAuthCookie(res, user.id);
    return res.json({ user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Sign in failed.' });
  }
});

app.post('/api/auth/google', async (req, res) => {
  try {
    const clientId = process.env.GOOGLE_CLIENT_ID?.trim();
    if (!clientId) {
      return res.status(503).json({
        error: 'Google Sign-In is not configured on the server. Set GOOGLE_CLIENT_ID in .env.',
      });
    }

    const { credential } = req.body || {};
    if (!credential || typeof credential !== 'string') {
      return res.status(400).json({ error: 'Missing Google ID token credential.' });
    }

    const verifyRes = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(credential)}`
    );
    if (!verifyRes.ok) {
      return res.status(401).json({ error: 'Invalid Google credential.' });
    }

    const payload = await verifyRes.json();
    const validIssuer =
      payload.iss === 'accounts.google.com' || payload.iss === 'https://accounts.google.com';
    const emailVerified = payload.email_verified === 'true' || payload.email_verified === true;
    const notExpired = Number(payload.exp) * 1000 > Date.now();

    if (payload.aud !== clientId || !validIssuer || !emailVerified || !notExpired || !payload.email) {
      return res.status(401).json({ error: 'Google token verification failed.' });
    }

    const user = await findOrLinkGoogleUser({
      googleId: payload.sub,
      email: payload.email,
      name: payload.name || payload.email.split('@')[0],
      picture: payload.picture || '',
    });

    setAuthCookie(res, user.id);
    return res.json({ user: sanitizeUser(user) });
  } catch (err) {
    return res.status(500).json({ error: err.message || 'Google sign-in failed.' });
  }
});

app.post('/api/auth/logout', (_req, res) => {
  clearAuthCookie(res);
  res.json({ ok: true });
});

app.get('/api/auth/me', optionalAuth, (req, res) => {
  res.json({ user: sanitizeUser(req.user) });
});

// Destinations (Member 2 + Expanded Collections from DB)
app.get('/api/destinations', async (req, res) => {
  try {
    const destinations = await listDestinations({
      section: String(req.query.section || ''),
      state: String(req.query.state || ''),
      category: String(req.query.category || ''),
      q: String(req.query.q || ''),
      sort: String(req.query.sort || ''),
    });
    res.json({ destinations });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to load destinations.' });
  }
});

app.get('/api/destinations/:id', async (req, res) => {
  const dest = (await findDestinationById(req.params.id)) || getDestinationById(req.params.id);
  if (!dest) return res.status(404).json({ error: 'Destination not found.' });
  return res.json({ destination: dest });
});

// Bucket list & Visited (Member 3)
app.get('/api/bucket-list', requireAuth, (req, res) => {
  res.json({
    bucketList: req.user.bucketList || [],
    visitedDestinations: req.user.visitedDestinations || [],
  });
});

app.post('/api/bucket-list/toggle', requireAuth, async (req, res) => {
  const { destinationId, listType = 'bucketList' } = req.body || {};
  if (!getDestinationById(destinationId)) {
    return res.status(400).json({ error: 'Invalid destinationId.' });
  }
  const bucketList = [...(req.user.bucketList || [])];
  const visitedDestinations = [...(req.user.visitedDestinations || [])];

  const target = listType === 'visited' ? visitedDestinations : bucketList;
  const idx = target.indexOf(destinationId);
  if (idx >= 0) {
    target.splice(idx, 1);
  } else {
    target.push(destinationId);
  }

  const updated = await updateUserLists(req.user.id, { bucketList, visitedDestinations });
  return res.json({
    bucketList: updated.bucketList,
    visitedDestinations: updated.visitedDestinations,
  });
});

// Distance routing (OSRM + caching + Haversine fallback)
app.post('/api/routes/distance-batch', async (req, res) => {
  try {
    const { pairs = [], transportPreference } = req.body || {};
    const routes = await getBatchDistances(pairs, transportPreference);
    res.json({ routes });
  } catch (err) {
    res.status(500).json({ error: err.message || 'Failed to compute route distances.' });
  }
});

// Trips CRUD (Member 4)
app.get('/api/trips', requireAuth, async (req, res) => {
  const trips = await listTripsByUser(req.user.id);
  res.json({ trips });
});

app.get('/api/trips/:id', requireAuth, async (req, res) => {
  const trip = await getTripById(req.params.id);
  if (!trip) return res.status(404).json({ error: 'Trip not found.' });
  if (trip.userId !== req.user.id) {
    return res.status(403).json({ error: 'You do not have access to this trip.' });
  }
  return res.json({ trip });
});

app.post('/api/trips', requireAuth, async (req, res) => {
  const errors = validateTripPayload(req.body || {});
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join(' ') });
  }

  const stops = Array.isArray(req.body.stops) && req.body.stops.length > 0
    ? req.body.stops
    : (() => {
        const primary = getDestinationById(req.body.destinationId) || DESTINATIONS[0];
        return [{
          id: primary.id,
          catalogId: primary.id,
          name: primary.name,
          city: primary.city,
          state: primary.state,
          country: primary.country,
          lat: primary.coordinates.lat,
          lng: primary.coordinates.lng,
          heroImage: primary.heroImage,
        }];
      })();

  const primaryStop = stops[0];
  const primary = getDestinationById(primaryStop.catalogId || req.body.destinationId);
  const destCoords = { lat: primaryStop.lat, lng: primaryStop.lng };
  const stayPoint =
    req.body.stay?.lat && req.body.stay?.lng
      ? { name: req.body.stay.hotelName || primary?.defaultStayHub?.name || primaryStop.name, lat: req.body.stay.lat, lng: req.body.stay.lng }
      : primary?.defaultStayHub || destCoords;

  const recalc = recalculateTripDistances({
    days: req.body.days || [],
    stops,
    startingPoint: req.body.startingLocation,
    destinationPoint: destCoords,
    stayPoint,
    includeReturnJourney: Boolean(req.body.includeReturnJourney),
    transportPreference: req.body.transportPreference,
  });

  const payload = {
    userId: req.user.id,
    tripName: String(req.body.tripName).trim(),
    startingLocation: req.body.startingLocation || { name: 'Bengaluru, India', lat: 12.9716, lng: 77.5946 },
    destinationId: primaryStop.catalogId || primaryStop.id || 'custom',
    destinationCountry: req.body.destinationCountry || primaryStop.country || '',
    destinationState: req.body.destinationState || primaryStop.state || '',
    destinationCity: req.body.destinationCity || primaryStop.city || primaryStop.name,
    selectedDestinationIds: Array.from(new Set(stops.map((s) => s.catalogId || s.id).filter(Boolean))),
    stops,
    includeReturnJourney: Boolean(req.body.includeReturnJourney),
    travellers: Number(req.body.travellers || 1),
    departureDate: req.body.departureDate,
    returnDate: req.body.returnDate,
    travelStyle: req.body.travelStyle || 'Balanced Explorer',
    transportPreference: req.body.transportPreference || 'Private Car / Cab',
    interests: Array.isArray(req.body.interests) ? req.body.interests : [],
    stay: req.body.stay || {},
    days: recalc.days,
    distanceSummary: recalc.distanceSummary,
    emailReminders: {
      enabled: Boolean(req.body.emailReminders?.enabled && req.body.emailReminders?.consentGiven),
      consentGiven: Boolean(req.body.emailReminders?.consentGiven),
      consentTimestamp: req.body.emailReminders?.consentGiven ? new Date().toISOString() : '',
      remindDaysBefore: Number(req.body.emailReminders?.remindDaysBefore || 3),
      remindersSent: [],
    },
  };

  const created = await createTrip(payload);

  let emailStatus = null;
  if (created.emailReminders?.enabled && created.emailReminders?.consentGiven) {
    emailStatus = await sendTripReminderEmail({
      toEmail: req.user.email,
      userName: req.user.name,
      trip: created,
      reminderType: 'confirmation',
    });
    if (emailStatus.sent) {
      await updateTrip(created.id, {
        emailReminders: {
          ...created.emailReminders,
          remindersSent: ['confirmation'],
        },
      });
    }
  }

  return res.status(201).json({ trip: created, emailStatus });
});

app.put('/api/trips/:id', requireAuth, async (req, res) => {
  const existing = await getTripById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Trip not found.' });
  if (existing.userId !== req.user.id) {
    return res.status(403).json({ error: 'You do not have access to this trip.' });
  }

  const merged = { ...existing, ...req.body, userId: req.user.id };
  const errors = validateTripPayload(merged);
  if (errors.length > 0) {
    return res.status(400).json({ error: errors.join(' ') });
  }

  const stops = Array.isArray(merged.stops) && merged.stops.length > 0
    ? merged.stops
    : existing.stops || [];
  const primaryStop = stops[0];
  const primary = getDestinationById(primaryStop?.catalogId || merged.destinationId);
  const destCoords = primaryStop ? { lat: primaryStop.lat, lng: primaryStop.lng } : primary?.coordinates;
  const stayPoint =
    merged.stay?.lat && merged.stay?.lng
      ? { name: merged.stay.hotelName || primary?.defaultStayHub?.name || 'Stay', lat: merged.stay.lat, lng: merged.stay.lng }
      : primary?.defaultStayHub || destCoords;

  const recalc = recalculateTripDistances({
    days: merged.days || [],
    stops,
    startingPoint: merged.startingLocation,
    destinationPoint: destCoords,
    stayPoint,
    includeReturnJourney: Boolean(merged.includeReturnJourney),
    transportPreference: merged.transportPreference,
  });

  const updated = await updateTrip(existing.id, {
    tripName: String(merged.tripName).trim(),
    startingLocation: merged.startingLocation,
    destinationId: primaryStop?.catalogId || primary?.id || merged.destinationId,
    destinationCountry: merged.destinationCountry || primaryStop?.country || primary?.country || '',
    destinationState: merged.destinationState || primaryStop?.state || primary?.state || '',
    destinationCity: merged.destinationCity || primaryStop?.city || primary?.city || '',
    selectedDestinationIds: Array.from(new Set(stops.map((s) => s.catalogId || s.id).filter(Boolean))),
    stops,
    includeReturnJourney: Boolean(merged.includeReturnJourney),
    travellers: Number(merged.travellers || 1),
    departureDate: merged.departureDate,
    returnDate: merged.returnDate,
    travelStyle: merged.travelStyle,
    transportPreference: merged.transportPreference,
    interests: merged.interests || [],
    stay: merged.stay || {},
    days: recalc.days,
    distanceSummary: recalc.distanceSummary,
    emailReminders: merged.emailReminders || existing.emailReminders,
  });

  return res.json({ trip: updated });
});

app.post('/api/trips/:id/duplicate', requireAuth, async (req, res) => {
  const existing = await getTripById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Trip not found.' });
  if (existing.userId !== req.user.id) {
    return res.status(403).json({ error: 'You do not have access to this trip.' });
  }
  const { id: _id, _id: _mongoId, createdAt: _c, updatedAt: _u, ...rest } = existing;
  const copy = await createTrip({
    ...rest,
    tripName: `${existing.tripName} (Copy)`,
    emailReminders: {
      ...(existing.emailReminders || {}),
      remindersSent: [],
    },
  });
  return res.status(201).json({ trip: copy });
});

app.post('/api/trips/:id/reminder-settings', requireAuth, async (req, res) => {
  const existing = await getTripById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Trip not found.' });
  if (existing.userId !== req.user.id) {
    return res.status(403).json({ error: 'You do not have access to this trip.' });
  }

  const { enabled, consentGiven, remindDaysBefore = 3, sendTestConfirmation = false } = req.body || {};
  if (enabled && !consentGiven) {
    return res.status(400).json({ error: 'Explicit user permission is required before enabling email reminders.' });
  }

  const prevSent = existing.emailReminders?.remindersSent || [];
  const nextSettings = {
    enabled: Boolean(enabled && consentGiven),
    consentGiven: Boolean(consentGiven),
    consentTimestamp: consentGiven ? (existing.emailReminders?.consentTimestamp || new Date().toISOString()) : '',
    remindDaysBefore: Number(remindDaysBefore || 3),
    remindersSent: prevSent,
  };

  let emailStatus = null;
  if (nextSettings.enabled && sendTestConfirmation && !prevSent.includes('confirmation')) {
    emailStatus = await sendTripReminderEmail({
      toEmail: req.user.email,
      userName: req.user.name,
      trip: existing,
      reminderType: 'confirmation',
    });
    if (emailStatus.sent) {
      nextSettings.remindersSent = [...prevSent, 'confirmation'];
    }
  }

  const updated = await updateTrip(existing.id, { emailReminders: nextSettings });
  return res.json({ trip: updated, emailStatus });
});

app.delete('/api/trips/:id', requireAuth, async (req, res) => {
  const existing = await getTripById(req.params.id);
  if (!existing) return res.status(404).json({ error: 'Trip not found.' });
  if (existing.userId !== req.user.id) {
    return res.status(403).json({ error: 'You do not have access to this trip.' });
  }
  await deleteTrip(existing.id);
  return res.json({ ok: true });
});

// Profile stats (Member 1 + Member 4 integration)
app.get('/api/profile/stats', requireAuth, async (req, res) => {
  const trips = await listTripsByUser(req.user.id);
  const today = new Date().toISOString().slice(0, 10);

  let upcomingTrips = 0;
  let ongoingTrips = 0;
  let completedTrips = 0;
  let totalPlannedDistanceKm = 0;
  const destinationSet = new Set();
  const countrySet = new Set();

  for (const trip of trips) {
    if (trip.returnDate < today) {
      completedTrips += 1;
    } else if (trip.departureDate <= today && trip.returnDate >= today) {
      ongoingTrips += 1;
    } else {
      upcomingTrips += 1;
    }
    totalPlannedDistanceKm += Number(trip.distanceSummary?.totalDistanceKm || 0);
    if (trip.destinationCountry) countrySet.add(trip.destinationCountry);
    for (const s of trip.stops || []) {
      if (s.name) destinationSet.add(s.name.toLowerCase());
      if (s.country) countrySet.add(s.country);
    }
    if (trip.destinationId && (!trip.stops || trip.stops.length === 0)) {
      destinationSet.add(trip.destinationId);
    }
  }

  res.json({
    stats: {
      totalPlannedTrips: trips.length,
      upcomingTrips,
      ongoingTrips,
      completedTrips,
      totalPlannedDistanceKm: Math.round(totalPlannedDistanceKm * 10) / 10,
      uniqueDestinationsCount: destinationSet.size,
      countriesCount: countrySet.size,
      bucketListCount: (req.user.bucketList || []).length,
      visitedCount: (req.user.visitedDestinations || []).length,
      recentItineraries: trips.slice(0, 4),
    },
  });
});

// Serve production Vite build when present
const distDir = path.join(__dirname, '..', 'dist');
if (fs.existsSync(distDir)) {
  app.use(express.static(distDir));
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api')) return next();
    res.sendFile(path.join(distDir, 'index.html'));
  });
}

if (!process.env.VERCEL) {
  initDatabase().then(() => {
    app.listen(PORT, () => {
      console.log(`[DreamMap API] Listening on http://localhost:${PORT}`);
    });
  });
}

export default app;
