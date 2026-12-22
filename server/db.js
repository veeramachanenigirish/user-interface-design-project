import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import mongoose from 'mongoose';
import { DESTINATIONS } from '../shared/destinations.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const DATA_DIR = process.env.VERCEL ? '/tmp/dreammap-data' : path.join(__dirname, 'data');
const DATA_FILE = path.join(DATA_DIR, 'db.json');

let mode = 'local-json';

// Mongoose Schemas (used when MONGODB_URI is configured)
const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    passwordHash: { type: String, required: false, default: '' },
    googleId: { type: String, required: false, index: true },
    avatarUrl: { type: String, default: '' },
    authProvider: { type: String, default: 'local' },
    emailVerified: { type: Boolean, default: true },
    bucketList: { type: [String], default: [] },
    visitedDestinations: { type: [String], default: [] },
  },
  { timestamps: true }
);

const tripSchema = new mongoose.Schema(
  {
    userId: { type: String, required: true, index: true },
    tripName: { type: String, required: true, trim: true },
    startingLocation: { type: Object, required: true },
    destinationId: { type: String, required: true },
    destinationCountry: { type: String, default: '' },
    destinationState: { type: String, default: '' },
    destinationCity: { type: String, default: '' },
    selectedDestinationIds: { type: [String], default: [] },
    stops: { type: Array, default: [] },
    includeReturnJourney: { type: Boolean, default: false },
    travellers: { type: Number, default: 1, min: 1 },
    departureDate: { type: String, required: true },
    returnDate: { type: String, required: true },
    travelStyle: { type: String, default: 'Balanced Explorer' },
    transportPreference: { type: String, default: 'Private Car / Cab' },
    interests: { type: [String], default: [] },
    stay: { type: Object, default: {} },
    days: { type: Array, default: [] },
    distanceSummary: { type: Object, default: {} },
    emailReminders: {
      enabled: { type: Boolean, default: false },
      consentGiven: { type: Boolean, default: false },
      consentTimestamp: { type: String, default: '' },
      remindDaysBefore: { type: Number, default: 3 },
      remindersSent: { type: [String], default: [] },
    },
  },
  { timestamps: true }
);

const destinationSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, unique: true, index: true },
    name: { type: String, required: true, trim: true },
    city: { type: String, default: '' },
    state: { type: String, default: '' },
    country: { type: String, default: '' },
    region: { type: String, default: '' },
    section: { type: String, default: 'core', index: true },
    subGroup: { type: String, default: '' },
    category: { type: String, default: '' },
    coordinates: { type: Object, required: true },
    tagline: { type: String, default: '' },
    description: { type: String, default: '' },
    bestTimeToVisit: { type: String, default: '' },
    visitDuration: { type: String, default: '' },
    approxBudget: { type: String, default: '' },
    currency: { type: String, default: '' },
    language: { type: String, default: '' },
    heroImage: { type: String, default: '' },
    galleryImages: { type: [String], default: [] },
    defaultStayHub: { type: Object, default: {} },
    advisory: { type: String, default: '' },
    permitInfo: { type: String, default: '' },
    localFoods: { type: Array, default: [] },
    localExperiences: { type: [String], default: [] },
    travelTips: { type: [String], default: [] },
    accommodations: { type: Array, default: [] },
    attractions: { type: Array, default: [] },
  },
  { timestamps: true }
);

const UserModel = mongoose.models.User || mongoose.model('User', userSchema);
const TripModel = mongoose.models.Trip || mongoose.model('Trip', tripSchema);
const DestinationModel = mongoose.models.Destination || mongoose.model('Destination', destinationSchema);

function ensureLocalFile() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(DATA_FILE)) {
    fs.writeFileSync(DATA_FILE, JSON.stringify({ users: [], trips: [], destinations: [] }, null, 2), 'utf8');
  }
}

function readLocal() {
  ensureLocalFile();
  return JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));
}

function writeLocal(data) {
  ensureLocalFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(data, null, 2), 'utf8');
}

function normalizeDoc(doc) {
  if (!doc) return null;
  const plain = typeof doc.toObject === 'function' ? doc.toObject() : { ...doc };
  if (plain._id && !plain.id) {
    plain.id = String(plain._id);
  }
  return plain;
}

export async function seedDestinations() {
  if (mode === 'mongodb') {
    const ops = DESTINATIONS.map((d) => ({
      updateOne: {
        filter: { id: d.id },
        update: { $set: d },
        upsert: true,
      },
    }));
    if (ops.length > 0) {
      await DestinationModel.bulkWrite(ops, { ordered: false });
    }
    return;
  }
  const db = readLocal();
  const byId = new Map((db.destinations || []).map((d) => [d.id, d]));
  for (const d of DESTINATIONS) {
    byId.set(d.id, d);
  }
  db.destinations = Array.from(byId.values());
  writeLocal(db);
}

export async function listDestinations({ section = '', state = '', category = '', q = '', sort = '' } = {}) {
  const sectionMatches = (docSection, requested) => {
    if (!requested) return true;
    if (requested === 'spiritual-india') {
      return docSection === 'spiritual-india' || docSection === 'rishikesh-chardham';
    }
    return docSection === requested;
  };

  let items;
  if (mode === 'mongodb') {
    const query = {};
    if (section) {
      query.section =
        section === 'spiritual-india' ? { $in: ['spiritual-india', 'rishikesh-chardham'] } : section;
    }
    if (state) query.state = state;
    if (category) query.category = new RegExp(category, 'i');
    const docs = await DestinationModel.find(query).lean();
    items = docs;
  } else {
    const db = readLocal();
    items = db.destinations && db.destinations.length > 0 ? db.destinations : DESTINATIONS;
    if (section) items = items.filter((d) => sectionMatches(d.section, section));
    if (state) items = items.filter((d) => d.state === state);
    if (category) items = items.filter((d) => (d.category || '').toLowerCase().includes(category.toLowerCase()));
  }

  if (q && q.trim()) {
    const needle = q.trim().toLowerCase();
    items = items.filter(
      (d) =>
        d.name.toLowerCase().includes(needle) ||
        (d.city || '').toLowerCase().includes(needle) ||
        (d.state || '').toLowerCase().includes(needle) ||
        (d.country || '').toLowerCase().includes(needle) ||
        (d.category || '').toLowerCase().includes(needle)
    );
  }

  if (sort === 'az') {
    items = [...items].sort((a, b) => a.name.localeCompare(b.name));
  }
  return items;
}

export async function findDestinationById(id) {
  if (mode === 'mongodb') {
    return (await DestinationModel.findOne({ id }).lean()) || null;
  }
  const db = readLocal();
  const pool = db.destinations && db.destinations.length > 0 ? db.destinations : DESTINATIONS;
  return pool.find((d) => d.id === id) || null;
}

export async function initDatabase() {
  const uri = process.env.MONGODB_URI;
  if (uri && uri.trim()) {
    try {
      await mongoose.connect(uri.trim());
      mode = 'mongodb';
      console.log('[DreamMap DB] Connected to MongoDB');
      await seedDestinations();
      return;
    } catch (err) {
      console.warn('[DreamMap DB] MongoDB connection failed, falling back to local JSON store:', err.message);
    }
  }
  ensureLocalFile();
  mode = 'local-json';
  await seedDestinations();
  console.log('[DreamMap DB] Using local JSON persistence at server/data/db.json');
}

export function getStorageMode() {
  return mode;
}

export async function findUserByEmail(email) {
  const clean = email.toLowerCase().trim();
  if (mode === 'mongodb') {
    return normalizeDoc(await UserModel.findOne({ email: clean }));
  }
  const db = readLocal();
  return db.users.find((u) => u.email === clean) || null;
}

export async function findUserById(id) {
  if (mode === 'mongodb') {
    return normalizeDoc(await UserModel.findById(id));
  }
  const db = readLocal();
  return db.users.find((u) => u.id === id) || null;
}

export async function createUser({ name, email, passwordHash }) {
  const cleanEmail = email.toLowerCase().trim();
  if (mode === 'mongodb') {
    const doc = await UserModel.create({
      name: name.trim(),
      email: cleanEmail,
      passwordHash,
      authProvider: 'local',
      emailVerified: true,
      bucketList: [],
      visitedDestinations: [],
    });
    return normalizeDoc(doc);
  }
  const db = readLocal();
  const now = new Date().toISOString();
  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: cleanEmail,
    passwordHash,
    googleId: '',
    avatarUrl: '',
    authProvider: 'local',
    emailVerified: true,
    bucketList: [],
    visitedDestinations: [],
    createdAt: now,
    updatedAt: now,
  };
  db.users.push(user);
  writeLocal(db);
  return user;
}

export async function findOrLinkGoogleUser({ googleId, email, name, picture = '' }) {
  const cleanEmail = email.toLowerCase().trim();
  if (mode === 'mongodb') {
    let existing = await UserModel.findOne({ email: cleanEmail });
    if (existing) {
      existing.googleId = existing.googleId || googleId;
      existing.avatarUrl = picture || existing.avatarUrl;
      existing.emailVerified = true;
      existing.authProvider = existing.passwordHash ? 'both' : 'google';
      await existing.save();
      return normalizeDoc(existing);
    }
    const doc = await UserModel.create({
      name: name.trim(),
      email: cleanEmail,
      passwordHash: '',
      googleId,
      avatarUrl: picture,
      authProvider: 'google',
      emailVerified: true,
      bucketList: [],
      visitedDestinations: [],
    });
    return normalizeDoc(doc);
  }

  const db = readLocal();
  const idx = db.users.findIndex((u) => u.email === cleanEmail);
  const now = new Date().toISOString();
  if (idx >= 0) {
    const existing = db.users[idx];
    db.users[idx] = {
      ...existing,
      googleId: existing.googleId || googleId,
      avatarUrl: picture || existing.avatarUrl || '',
      emailVerified: true,
      authProvider: existing.passwordHash ? 'both' : 'google',
      updatedAt: now,
    };
    writeLocal(db);
    return db.users[idx];
  }

  const user = {
    id: crypto.randomUUID(),
    name: name.trim(),
    email: cleanEmail,
    passwordHash: '',
    googleId,
    avatarUrl: picture,
    authProvider: 'google',
    emailVerified: true,
    bucketList: [],
    visitedDestinations: [],
    createdAt: now,
    updatedAt: now,
  };
  db.users.push(user);
  writeLocal(db);
  return user;
}

export async function updateUserLists(userId, { bucketList, visitedDestinations }) {
  if (mode === 'mongodb') {
    const doc = await UserModel.findByIdAndUpdate(
      userId,
      { $set: { bucketList, visitedDestinations } },
      { new: true }
    );
    return normalizeDoc(doc);
  }
  const db = readLocal();
  const idx = db.users.findIndex((u) => u.id === userId);
  if (idx === -1) return null;
  db.users[idx] = {
    ...db.users[idx],
    bucketList,
    visitedDestinations,
    updatedAt: new Date().toISOString(),
  };
  writeLocal(db);
  return db.users[idx];
}

export async function listTripsByUser(userId) {
  if (mode === 'mongodb') {
    const docs = await TripModel.find({ userId }).sort({ updatedAt: -1 });
    return docs.map(normalizeDoc);
  }
  const db = readLocal();
  return db.trips
    .filter((t) => t.userId === userId)
    .sort((a, b) => new Date(b.updatedAt) - new Date(a.updatedAt));
}

export async function getTripById(tripId) {
  if (mode === 'mongodb') {
    if (!mongoose.Types.ObjectId.isValid(tripId)) return null;
    return normalizeDoc(await TripModel.findById(tripId));
  }
  const db = readLocal();
  return db.trips.find((t) => t.id === tripId) || null;
}

export async function createTrip(tripData) {
  if (mode === 'mongodb') {
    const doc = await TripModel.create(tripData);
    return normalizeDoc(doc);
  }
  const db = readLocal();
  const now = new Date().toISOString();
  const trip = {
    ...tripData,
    id: crypto.randomUUID(),
    createdAt: now,
    updatedAt: now,
  };
  db.trips.push(trip);
  writeLocal(db);
  return trip;
}

export async function updateTrip(tripId, updates) {
  if (mode === 'mongodb') {
    if (!mongoose.Types.ObjectId.isValid(tripId)) return null;
    const doc = await TripModel.findByIdAndUpdate(tripId, { $set: updates }, { new: true });
    return normalizeDoc(doc);
  }
  const db = readLocal();
  const idx = db.trips.findIndex((t) => t.id === tripId);
  if (idx === -1) return null;
  db.trips[idx] = {
    ...db.trips[idx],
    ...updates,
    id: tripId,
    updatedAt: new Date().toISOString(),
  };
  writeLocal(db);
  return db.trips[idx];
}

export async function deleteTrip(tripId) {
  if (mode === 'mongodb') {
    if (!mongoose.Types.ObjectId.isValid(tripId)) return false;
    const res = await TripModel.findByIdAndDelete(tripId);
    return Boolean(res);
  }
  const db = readLocal();
  const before = db.trips.length;
  db.trips = db.trips.filter((t) => t.id !== tripId);
  if (db.trips.length === before) return false;
  writeLocal(db);
  return true;
}
