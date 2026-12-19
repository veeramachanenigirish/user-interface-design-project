import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Check, Copy, MapPin, Save, Trash2 } from 'lucide-react';
import {
  ACCOMMODATION_TYPES,
  DESTINATIONS,
  PRICE_RANGES,
  STARTING_CITIES,
  TRANSPORT_PREFERENCES,
  TRAVEL_STYLES,
  getDestinationById,
} from '../../shared/destinations.js';
import {
  addDaysIso,
  buildRouteKey,
  generateSmartItinerary,
  recalculateTripDistances,
} from '../../shared/tripEngine.js';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { TripFormPanel } from '../components/planner/TripFormPanel.jsx';
import { ItineraryPanel } from '../components/planner/ItineraryPanel.jsx';
import { DestinationGuidePanel } from '../components/planner/DestinationGuidePanel.jsx';
import { EmailReminderCard } from '../components/planner/EmailReminderCard.jsx';
import { ActivityModal } from '../components/planner/ActivityModal.jsx';

function buildDefaultDates() {
  const start = new Date();
  start.setDate(start.getDate() + 14);
  const end = new Date(start);
  end.setDate(end.getDate() + 2);
  return {
    departureDate: start.toISOString().slice(0, 10),
    returnDate: end.toISOString().slice(0, 10),
  };
}

function toStop(dest) {
  return {
    id: dest.id,
    catalogId: dest.id,
    name: dest.name,
    city: dest.city,
    state: dest.state,
    country: dest.country,
    lat: dest.coordinates.lat,
    lng: dest.coordinates.lng,
    heroImage: dest.heroImage,
    source: 'dreammap_catalog',
  };
}

function createInitialForm(destId = 'hyderabad') {
  const dest = getDestinationById(destId) || DESTINATIONS[0];
  const { departureDate, returnDate } = buildDefaultDates();
  return {
    tripName: `${dest.name} Discovery`,
    startingLocation: STARTING_CITIES[0],
    destinationId: dest.id,
    destinationCountry: dest.country,
    destinationState: dest.state,
    destinationCity: dest.city,
    selectedDestinationIds: [dest.id],
    stops: [toStop(dest)],
    includeReturnJourney: false,
    travellers: 2,
    departureDate,
    returnDate,
    travelStyle: TRAVEL_STYLES[0],
    transportPreference: TRANSPORT_PREFERENCES[0],
    interests: ['Historical places', 'Food', 'Shopping'],
    stay: {
      checkIn: departureDate,
      checkOut: returnDate,
      rooms: 1,
      accommodationType: ACCOMMODATION_TYPES[0],
      priceRange: PRICE_RANGES[1],
      hotelName: '',
      location: dest.defaultStayHub?.name || dest.city,
      lat: dest.defaultStayHub?.lat || dest.coordinates.lat,
      lng: dest.defaultStayHub?.lng || dest.coordinates.lng,
      website: '',
    },
    emailReminders: {
      enabled: false,
      consentGiven: false,
      remindDaysBefore: 3,
    },
  };
}

export function TripPlannerPage() {
  const { user, setAuthModalOpen } = useAuth();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();

  const initialDestParam = searchParams.get('destination') || 'hyderabad';
  const tripIdParam = searchParams.get('tripId');

  const [activeTripId, setActiveTripId] = useState(tripIdParam || null);
  const [form, setForm] = useState(() => createInitialForm(initialDestParam));
  const [days, setDays] = useState([]);
  const [distanceSummary, setDistanceSummary] = useState({});
  const [routeCache, setRouteCache] = useState({});
  const [stopAttractionsMap, setStopAttractionsMap] = useState({});
  const [activeTab, setActiveTab] = useState('itinerary');

  const [formError, setFormError] = useState('');
  const [saveMessage, setSaveMessage] = useState('');
  const [saving, setSaving] = useState(false);
  const [refreshingRoutes, setRefreshingRoutes] = useState(false);
  const [emailConfigured, setEmailConfigured] = useState(false);
  const [googlePlacesConfigured, setGooglePlacesConfigured] = useState(false);
  const [reminderFeedback, setReminderFeedback] = useState('');

  // Activity modal state
  const [modalOpen, setModalOpen] = useState(false);
  const [editingTarget, setEditingTarget] = useState(null); // { dayIdx, actIdx, activity }
  const [modalDefaultDay, setModalDefaultDay] = useState(1);

  const primaryDestination = useMemo(() => {
    const firstStop = form.stops?.[0];
    const catalog = getDestinationById(firstStop?.catalogId || form.destinationId);
    if (catalog) return catalog;
    if (firstStop) {
      return {
        ...DESTINATIONS[0],
        id: firstStop.id,
        name: firstStop.name,
        city: firstStop.city || firstStop.name,
        state: firstStop.state || '',
        country: firstStop.country || '',
        coordinates: { lat: firstStop.lat, lng: firstStop.lng },
        heroImage:
          firstStop.heroImage ||
          'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1800&q=80',
        attractions: [],
        localFoods: [],
        localExperiences: [],
        accommodations: [],
      };
    }
    return DESTINATIONS[0];
  }, [form.destinationId, form.stops]);

  const stayPoint = useMemo(
    () =>
      form.stay?.lat && form.stay?.lng
        ? { name: form.stay.hotelName || form.stay.location || primaryDestination.defaultStayHub.name, lat: form.stay.lat, lng: form.stay.lng }
        : primaryDestination.defaultStayHub || primaryDestination.coordinates,
    [form.stay, primaryDestination]
  );

  const applyRecalculation = useCallback(
    (nextDays, nextRouteCache = routeCache, nextForm = form) => {
      const dest = getDestinationById(nextForm.destinationId) || DESTINATIONS[0];
      const sp =
        nextForm.stay?.lat && nextForm.stay?.lng
          ? { name: nextForm.stay.hotelName || nextForm.stay.location || dest.defaultStayHub.name, lat: nextForm.stay.lat, lng: nextForm.stay.lng }
          : dest.defaultStayHub || dest.coordinates;

      const recalc = recalculateTripDistances({
        days: nextDays,
        stops: nextForm.stops || [toStop(dest)],
        startingPoint: nextForm.startingLocation,
        destinationPoint: dest.coordinates,
        stayPoint: sp,
        includeReturnJourney: Boolean(nextForm.includeReturnJourney),
        transportPreference: nextForm.transportPreference,
        routeCache: nextRouteCache,
      });
      setDays(recalc.days);
      setDistanceSummary(recalc.distanceSummary);
    },
    [routeCache, form]
  );

  // Fetch famous places / attractions for any stop in form.stops that isn't cached yet
  useEffect(() => {
    const stops = form.stops || [];
    const missing = stops.filter((s) => !stopAttractionsMap[s.id]);
    if (missing.length === 0) return;

    let cancelled = false;
    Promise.all(
      missing.map((s) =>
        api
          .cityAttractions({
            city: s.city || s.name,
            lat: s.lat,
            lng: s.lng,
            catalogId: s.catalogId || '',
          })
          .then((res) => ({ id: s.id, attractions: res.attractions || [] }))
          .catch(() => ({ id: s.id, attractions: [] }))
      )
    ).then((entries) => {
      if (cancelled) return;
      const updatedMap = { ...stopAttractionsMap };
      let addedAny = false;
      for (const e of entries) {
        updatedMap[e.id] = e.attractions;
        if (e.attractions.length > 0) addedAny = true;
      }
      setStopAttractionsMap(updatedMap);

      if (addedAny && !tripIdParam) {
        const gen = generateSmartItinerary({
          destinationId: form.destinationId,
          selectedDestinationIds: form.selectedDestinationIds,
          stops: form.stops,
          customAttractionsByStop: updatedMap,
          startingPoint: form.startingLocation,
          stayPoint,
          includeReturnJourney: form.includeReturnJourney,
          departureDate: form.departureDate,
          returnDate: form.returnDate,
          interests: form.interests,
          travelStyle: form.travelStyle,
          transportPreference: form.transportPreference,
        });
        setDays(gen.days);
        setDistanceSummary(gen.distanceSummary);
      }
    });

    return () => {
      cancelled = true;
    };
  }, [form.stops]); // eslint-disable-line react-hooks/exhaustive-deps
  // Check server health (email & Google Places configuration status)
  useEffect(() => {
    api
      .health()
      .then((h) => {
        setEmailConfigured(Boolean(h.emailConfigured));
        setGooglePlacesConfigured(Boolean(h.googlePlacesConfigured));
      })
      .catch(() => {});
  }, []);

  // Load saved trip if tripIdParam is present, or generate initial smart itinerary
  useEffect(() => {
    if (tripIdParam) {
      if (!user) return;
      api
        .trip(tripIdParam)
        .then(({ trip }) => {
          setActiveTripId(trip.id);
          const loadedDest = getDestinationById(trip.destinationId) || DESTINATIONS[0];
          setForm({
            tripName: trip.tripName,
            startingLocation: trip.startingLocation || STARTING_CITIES[0],
            destinationId: trip.destinationId,
            destinationCountry: trip.destinationCountry || '',
            destinationState: trip.destinationState || '',
            destinationCity: trip.destinationCity || '',
            selectedDestinationIds: trip.selectedDestinationIds || [trip.destinationId],
            stops: trip.stops?.length ? trip.stops : [toStop(loadedDest)],
            includeReturnJourney: Boolean(trip.includeReturnJourney),
            travellers: trip.travellers || 1,
            departureDate: trip.departureDate,
            returnDate: trip.returnDate,
            travelStyle: trip.travelStyle || TRAVEL_STYLES[0],
            transportPreference: trip.transportPreference || TRANSPORT_PREFERENCES[0],
            interests: trip.interests || [],
            stay: trip.stay || {},
            emailReminders: trip.emailReminders || { enabled: false, consentGiven: false, remindDaysBefore: 3 },
          });
          setDays(trip.days || []);
          setDistanceSummary(trip.distanceSummary || {});
        })
        .catch((err) => setFormError(err.message));
      return;
    }

    const fresh = createInitialForm(initialDestParam);
    setForm(fresh);
    setActiveTripId(null);
    const dest = getDestinationById(fresh.destinationId) || DESTINATIONS[0];
    const generated = generateSmartItinerary({
      destinationId: fresh.destinationId,
      selectedDestinationIds: fresh.selectedDestinationIds,
      stops: fresh.stops,
      startingPoint: fresh.startingLocation,
      stayPoint: dest.defaultStayHub || dest.coordinates,
      includeReturnJourney: fresh.includeReturnJourney,
      departureDate: fresh.departureDate,
      returnDate: fresh.returnDate,
      interests: fresh.interests,
      travelStyle: fresh.travelStyle,
      transportPreference: fresh.transportPreference,
    });
    setDays(generated.days);
    setDistanceSummary(generated.distanceSummary);
  }, [tripIdParam, initialDestParam, user]);

  const validateForm = () => {
    if (!form.tripName.trim()) return 'Please enter a trip name.';
    if (!form.departureDate || !form.returnDate) return 'Please select departure and return dates.';
    if (new Date(form.returnDate) < new Date(form.departureDate)) {
      return 'Return date cannot be earlier than departure date.';
    }
    if (form.stay?.checkIn && form.stay?.checkOut && new Date(form.stay.checkOut) < new Date(form.stay.checkIn)) {
      return 'Stay check-out date cannot be earlier than check-in date.';
    }
    return '';
  };

  const handleGenerateItinerary = () => {
    const err = validateForm();
    if (err) {
      setFormError(err);
      return;
    }
    setFormError('');
    const generated = generateSmartItinerary({
      destinationId: form.destinationId,
      selectedDestinationIds: form.selectedDestinationIds,
      stops: form.stops,
      customAttractionsByStop: stopAttractionsMap,
      startingPoint: form.startingLocation,
      stayPoint,
      includeReturnJourney: form.includeReturnJourney,
      departureDate: form.departureDate,
      returnDate: form.returnDate,
      interests: form.interests,
      travelStyle: form.travelStyle,
      transportPreference: form.transportPreference,
    });
    setDays(generated.days);
    setDistanceSummary(generated.distanceSummary);
    setSaveMessage('Smart itinerary regenerated and distances updated.');
  };

  const handleRefreshRoadRoutes = async () => {
    setRefreshingRoutes(true);
    try {
      const pairs = [];
      const stops = form.stops || [];
      if (form.startingLocation && stops.length > 0) {
        pairs.push({ from: form.startingLocation, to: stops[0] });
      }
      for (let i = 0; i < stops.length - 1; i += 1) {
        pairs.push({ from: stops[i], to: stops[i + 1] });
      }
      if (form.includeReturnJourney && form.startingLocation && stops.length > 0) {
        pairs.push({ from: stops[stops.length - 1], to: form.startingLocation });
      }
      for (const d of days) {
        let prev = stayPoint;
        for (const act of d.activities || []) {
          if (typeof act.lat === 'number' && typeof act.lng === 'number') {
            pairs.push({ from: prev, to: { lat: act.lat, lng: act.lng } });
            prev = { lat: act.lat, lng: act.lng };
          }
        }
        if ((d.activities || []).length > 0 && stayPoint && prev) {
          pairs.push({ from: prev, to: stayPoint });
        }
      }
      const res = await api.distanceBatch(pairs, form.transportPreference);
      const mergedCache = { ...routeCache, ...(res.routes || {}) };
      setRouteCache(mergedCache);
      applyRecalculation(days, mergedCache, form);
    } finally {
      setRefreshingRoutes(false);
    }
  };

  // Activity operations (all auto-recalculate distances)
  const handleSaveActivity = (activity) => {
    const nextDays = days.map((d) => ({ ...d, activities: [...d.activities] }));
    if (editingTarget) {
      const { dayIdx, actIdx } = editingTarget;
      const targetDayIdx = Math.max(0, Math.min(nextDays.length - 1, (activity.dayNumber || 1) - 1));
      if (targetDayIdx === dayIdx) {
        nextDays[dayIdx].activities[actIdx] = activity;
      } else {
        nextDays[dayIdx].activities.splice(actIdx, 1);
        nextDays[targetDayIdx].activities.push(activity);
      }
    } else {
      const targetDayIdx = Math.max(0, Math.min(nextDays.length - 1, (activity.dayNumber || 1) - 1));
      if (!nextDays[targetDayIdx]) {
        nextDays.push({
          dayNumber: 1,
          date: form.departureDate,
          title: `DAY 1 – ${primaryDestination.name} Discovery`,
          activities: [activity],
        });
      } else {
        nextDays[targetDayIdx].activities.push(activity);
      }
    }
    setEditingTarget(null);
    applyRecalculation(nextDays);
  };

  const handleRemoveActivity = (dayIdx, actIdx) => {
    const nextDays = days.map((d, i) =>
      i === dayIdx ? { ...d, activities: d.activities.filter((_, idx) => idx !== actIdx) } : d
    );
    applyRecalculation(nextDays);
  };

  const handleMoveActivity = (dayIdx, actIdx, delta) => {
    const targetIdx = actIdx + delta;
    if (targetIdx < 0 || targetIdx >= days[dayIdx].activities.length) return;
    const nextDays = days.map((d, i) => {
      if (i !== dayIdx) return d;
      const arr = [...d.activities];
      const [moved] = arr.splice(actIdx, 1);
      arr.splice(targetIdx, 0, moved);
      return { ...d, activities: arr };
    });
    applyRecalculation(nextDays);
  };

  const handleMoveActivityToDay = (fromDayIdx, actIdx, toDayIdx) => {
    if (fromDayIdx === toDayIdx || !days[toDayIdx]) return;
    const nextDays = days.map((d) => ({ ...d, activities: [...d.activities] }));
    const [moved] = nextDays[fromDayIdx].activities.splice(actIdx, 1);
    nextDays[toDayIdx].activities.push(moved);
    applyRecalculation(nextDays);
  };

  const handleReorderDragDrop = (fromDayIdx, fromActIdx, toDayIdx, toActIdx) => {
    if (fromDayIdx === toDayIdx && fromActIdx === toActIdx) return;
    const nextDays = days.map((d) => ({ ...d, activities: [...d.activities] }));
    const [moved] = nextDays[fromDayIdx].activities.splice(fromActIdx, 1);
    nextDays[toDayIdx].activities.splice(toActIdx, 0, moved);
    applyRecalculation(nextDays);
  };

  const handleAddDay = () => {
    const nextNum = days.length + 1;
    const nextDays = [
      ...days,
      {
        dayNumber: nextNum,
        date: addDaysIso(form.departureDate, nextNum - 1),
        title: `DAY ${nextNum} – ${primaryDestination.name} Discovery`,
        activities: [],
      },
    ];
    applyRecalculation(nextDays);
  };

  const handleRemoveDay = (dayIdx) => {
    if (days.length <= 1) return;
    const nextDays = days
      .filter((_, i) => i !== dayIdx)
      .map((d, i) => ({
        ...d,
        dayNumber: i + 1,
        date: addDaysIso(form.departureDate, i),
        title: d.title.replace(/^DAY \d+/, `DAY ${i + 1}`),
      }));
    applyRecalculation(nextDays);
  };

  const handleQuickAddAttraction = (attr) => {
    const targetDay = days[0]?.dayNumber || 1;
    handleSaveActivity({
      id: `${attr.id}-${Date.now()}`,
      attractionId: attr.id,
      name: attr.name,
      category: attr.category,
      description: attr.description,
      image: attr.image,
      lat: attr.lat,
      lng: attr.lng,
      locationName: primaryDestination.name,
      openingHours: attr.openingHours,
      durationMinutes: attr.durationMinutes || 90,
      startTime: attr.suggestedTime || '10:00 AM',
      endTime: '11:30 AM',
      notes: '',
      dayNumber: targetDay,
      isCustom: false,
    });
    setActiveTab('itinerary');
  };

  const handleSelectAccommodation = (stay) => {
    const nextForm = {
      ...form,
      stay: {
        ...form.stay,
        hotelName: stay.name,
        location: stay.area,
        accommodationType: stay.type,
        priceRange: stay.priceRange,
        lat: stay.lat,
        lng: stay.lng,
        website: stay.website || '',
      },
    };
    setForm(nextForm);
    applyRecalculation(days, routeCache, nextForm);
    setSaveMessage(`Selected "${stay.name}" as your stay base and updated distances.`);
  };

  const handleSaveTrip = async () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    const err = validateForm();
    if (err) {
      setFormError(err);
      return;
    }
    setFormError('');
    setSaving(true);
    setSaveMessage('');
    try {
      const payload = { ...form, days, distanceSummary };
      if (activeTripId) {
        const res = await api.updateTrip(activeTripId, payload);
        setSaveMessage(`Trip "${res.trip.tripName}" updated in your profile.`);
      } else {
        const res = await api.createTrip(payload);
        setActiveTripId(res.trip.id);
        setSearchParams({ tripId: res.trip.id });
        setSaveMessage(
          res.emailStatus?.message
            ? `Trip saved! ${res.emailStatus.message}`
            : `Trip "${res.trip.tripName}" saved to your profile.`
        );
      }
    } catch (e) {
      setFormError(e.message);
    } finally {
      setSaving(false);
    }
  };

  const handleDuplicateTrip = async () => {
    if (!activeTripId) return;
    const res = await api.duplicateTrip(activeTripId);
    setSearchParams({ tripId: res.trip.id });
    setSaveMessage(`Duplicated as "${res.trip.tripName}".`);
  };

  const handleDeleteTrip = async () => {
    if (!activeTripId) return;
    await api.deleteTrip(activeTripId);
    navigate('/profile');
  };

  const handleSaveReminderSettings = async () => {
    if (!activeTripId) {
      setReminderFeedback('Save the trip first, or keep reminders toggled to apply on save.');
      return;
    }
    const res = await api.saveReminderSettings(activeTripId, {
      ...form.emailReminders,
      sendTestConfirmation: true,
    });
    setReminderFeedback(res.emailStatus?.message || 'Reminder preferences updated.');
  };

  const suggestedAttractions = useMemo(() => {
    const catalogAttrs = form.selectedDestinationIds
      .map((id) => getDestinationById(id))
      .filter(Boolean)
      .flatMap((d) => d.attractions.map((a) => ({ ...a, destinationName: d.name })));

    const dynamicAttrs = (form.stops || []).flatMap((s) =>
      (stopAttractionsMap[s.id] || []).map((a) => ({ ...a, destinationName: s.name }))
    );

    const seen = new Set();
    return [...catalogAttrs, ...dynamicAttrs].filter((a) => {
      if (seen.has(a.id)) return false;
      seen.add(a.id);
      return true;
    });
  }, [form.selectedDestinationIds, form.stops, stopAttractionsMap]);

  return (
    <div>
      {/* Dynamic Destination-Specific Hero Background */}
      <section className="hero-banner" style={{ minHeight: 310 }}>
        <div
          className="hero-banner-bg"
          style={{ backgroundImage: `url(${primaryDestination.heroImage})` }}
        />
        <div className="hero-banner-overlay" />
        <div className="container hero-banner-content">
          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 16 }}>
            <div>
              <span className="badge" style={{ background: 'rgba(255,255,255,0.18)', color: '#fff', marginBottom: 10 }}>
                DREAMMAP TRIP PLANNER
              </span>
              <h1 className="font-display" style={{ margin: 0, fontSize: 'clamp(2.2rem, 4.2vw, 3.2rem)' }}>
                {form.tripName || `${primaryDestination.name} Journey`}
              </h1>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, marginTop: 8, color: 'rgba(255,255,255,0.9)', fontSize: '0.94rem' }}>
                <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                  <MapPin size={15} />{' '}
                  {(form.stops || []).length > 1
                    ? form.stops.map((s) => s.name).join(' → ')
                    : `${primaryDestination.city}, ${primaryDestination.state}, ${primaryDestination.country}`}
                </span>
                <span>{form.departureDate} → {form.returnDate}</span>
                <span>{distanceSummary?.totalDistanceKm ?? 0} km total</span>
              </div>
            </div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
              <button type="button" onClick={handleSaveTrip} disabled={saving} className="btn btn-accent">
                <Save size={16} />
                <span>{saving ? 'Saving...' : activeTripId ? 'Update Saved Trip' : 'Save Trip to Profile'}</span>
              </button>
              {activeTripId && (
                <>
                  <button type="button" onClick={handleDuplicateTrip} className="btn btn-outline" style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}>
                    <Copy size={15} /> Duplicate
                  </button>
                  <button type="button" onClick={handleDeleteTrip} className="btn btn-danger-soft">
                    <Trash2 size={15} />
                  </button>
                </>
              )}
            </div>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 28 }}>
        {saveMessage && (
          <div style={{ marginBottom: 18, padding: '12px 16px', borderRadius: 10, background: 'var(--primary-soft)', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 8, fontWeight: 500 }}>
            <Check size={16} />
            <span>{saveMessage}</span>
          </div>
        )}

        <div className="planner-layout">
          <TripFormPanel
            form={form}
            googlePlacesConfigured={googlePlacesConfigured}
            onChange={(next) => {
              setForm(next);
              const stopsChanged = JSON.stringify(next.stops) !== JSON.stringify(form.stops);
              const returnChanged = next.includeReturnJourney !== form.includeReturnJourney;
              if (stopsChanged) {
                const gen = generateSmartItinerary({
                  destinationId: next.destinationId,
                  selectedDestinationIds: next.selectedDestinationIds,
                  stops: next.stops,
                  customAttractionsByStop: stopAttractionsMap,
                  startingPoint: next.startingLocation,
                  stayPoint: next.stops?.[0] || primaryDestination.coordinates,
                  includeReturnJourney: next.includeReturnJourney,
                  departureDate: next.departureDate,
                  returnDate: next.returnDate,
                  interests: next.interests,
                  travelStyle: next.travelStyle,
                  transportPreference: next.transportPreference,
                });
                setDays(gen.days);
                setDistanceSummary(gen.distanceSummary);
              } else if (returnChanged) {
                applyRecalculation(days, routeCache, next);
              }
            }}
            bucketListIds={user?.bucketList || []}
            onGenerateItinerary={handleGenerateItinerary}
            formError={formError}
          />

          <div style={{ display: 'grid', gap: 20 }}>
            {/* Tabs */}
            <div style={{ display: 'flex', gap: 8, borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>
              <button
                type="button"
                className={`btn btn-sm ${activeTab === 'itinerary' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveTab('itinerary')}
              >
                Itinerary &amp; Distance Calculator
              </button>
              <button
                type="button"
                className={`btn btn-sm ${activeTab === 'guide' ? 'btn-primary' : 'btn-outline'}`}
                onClick={() => setActiveTab('guide')}
              >
                Destination Guide &amp; Stays ({primaryDestination.name})
              </button>
            </div>

            {activeTab === 'itinerary' ? (
              <ItineraryPanel
                days={days}
                distanceSummary={distanceSummary}
                startingLocation={form.startingLocation}
                destinationName={primaryDestination.name}
                onAddActivityClick={(dayNum) => {
                  setEditingTarget(null);
                  setModalDefaultDay(dayNum);
                  setModalOpen(true);
                }}
                onEditActivityClick={(dayIdx, actIdx, activity) => {
                  setEditingTarget({ dayIdx, actIdx, activity: { ...activity, dayNumber: dayIdx + 1 } });
                  setModalDefaultDay(dayIdx + 1);
                  setModalOpen(true);
                }}
                onRemoveActivity={handleRemoveActivity}
                onMoveActivity={handleMoveActivity}
                onMoveActivityToDay={handleMoveActivityToDay}
                onReorderDragDrop={handleReorderDragDrop}
                onAddDay={handleAddDay}
                onRemoveDay={handleRemoveDay}
                onRefreshRoadRoutes={handleRefreshRoadRoutes}
                refreshingRoutes={refreshingRoutes}
              />
            ) : (
              <DestinationGuidePanel
                destination={primaryDestination}
                stops={form.stops || []}
                stopAttractionsMap={stopAttractionsMap}
                onQuickAddAttraction={handleQuickAddAttraction}
                onSelectAccommodation={handleSelectAccommodation}
              />
            )}

            <EmailReminderCard
              user={user}
              emailReminders={form.emailReminders}
              onChange={(nextRem) => setForm({ ...form, emailReminders: nextRem })}
              onSaveSettings={activeTripId ? handleSaveReminderSettings : null}
              emailConfigured={emailConfigured}
              saving={saving}
              feedback={reminderFeedback}
            />
          </div>
        </div>
      </div>

      <ActivityModal
        isOpen={modalOpen}
        onClose={() => {
          setModalOpen(false);
          setEditingTarget(null);
        }}
        onSave={handleSaveActivity}
        initialActivity={editingTarget?.activity || null}
        daysCount={days.length}
        defaultDay={modalDefaultDay}
        suggestedAttractions={suggestedAttractions}
      />
    </div>
  );
}
