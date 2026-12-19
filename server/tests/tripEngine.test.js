import test from 'node:test';
import assert from 'node:assert/strict';
import { DESTINATIONS, getDestinationById } from '../../shared/destinations.js';
import {
  detectDayTimeOverlaps,
  generateSmartItinerary,
  haversineKm,
  recalculateTripDistances,
} from '../../shared/tripEngine.js';

test('haversineKm computes realistic distance between Bengaluru and Hyderabad', () => {
  const blr = { lat: 12.9716, lng: 77.5946 };
  const hyd = { lat: 17.385, lng: 78.4867 };
  const km = haversineKm(blr, hyd);
  assert.ok(km > 480 && km < 530, `Expected ~500 km, got ${km}`);
});

test('generateSmartItinerary creates 3-day Hyderabad itinerary with distance summary', () => {
  const res = generateSmartItinerary({
    destinationId: 'hyderabad',
    selectedDestinationIds: ['hyderabad'],
    startingPoint: { name: 'Bengaluru, India', lat: 12.9716, lng: 77.5946 },
    departureDate: '2026-12-25',
    returnDate: '2026-12-27',
    interests: ['Historical places', 'Food and restaurants', 'Shopping'],
    travelStyle: 'Balanced Explorer',
  });

  assert.equal(res.days.length, 3);
  assert.ok(res.days[0].activities.length >= 2);
  assert.ok(res.distanceSummary.approachDistanceKm > 450);
  assert.ok(res.distanceSummary.inDestinationDistanceKm > 0);
  assert.equal(res.distanceSummary.distanceMethodLabel, 'Estimated (straight-line)');
});

test('recalculateTripDistances updates daily and total km when an activity is removed', () => {
  const initial = generateSmartItinerary({
    destinationId: 'hyderabad',
    selectedDestinationIds: ['hyderabad'],
    startingPoint: { name: 'Hyderabad, India', lat: 17.385, lng: 78.4867 },
    departureDate: '2026-12-25',
    returnDate: '2026-12-27',
    interests: ['Historical places', 'Shopping'],
  });

  const beforeKm = initial.distanceSummary.inDestinationDistanceKm;
  const trimmedDays = initial.days.map((d, idx) =>
    idx === 0 ? { ...d, activities: d.activities.slice(0, 1) } : d
  );

  const after = recalculateTripDistances({
    days: trimmedDays,
    startingPoint: { name: 'Hyderabad, India', lat: 17.385, lng: 78.4867 },
    destinationPoint: { lat: 17.385, lng: 78.4867 },
    stayPoint: { name: 'Banjara Hills', lat: 17.4156, lng: 78.4347 },
  });

  assert.ok(after.distanceSummary.inDestinationDistanceKm <= beforeKm);
});

test('supports 12-stop South India Tour with return journey and worldwide catalog', () => {
  const southIndiaIds = [
    'hyderabad',
    'vijayawada',
    'guntur',
    'visakhapatnam',
    'araku-valley',
    'tirupati',
    'chennai',
    'bengaluru',
    'mysuru',
    'coorg',
    'munnar',
    'kochi',
  ];
  const stops = southIndiaIds.map((id) => {
    const d = getDestinationById(id);
    assert.ok(d, `Missing destination ${id}`);
    return {
      id: d.id,
      catalogId: d.id,
      name: d.name,
      city: d.city,
      state: d.state,
      country: d.country,
      lat: d.coordinates.lat,
      lng: d.coordinates.lng,
    };
  });

  const res = generateSmartItinerary({
    stops,
    startingPoint: { name: 'Bengaluru, India', lat: 12.9716, lng: 77.5946 },
    includeReturnJourney: true,
    departureDate: '2026-12-25',
    returnDate: '2027-01-05',
    interests: ['Historical places', 'Nature', 'Religious places'],
  });

  assert.equal(res.days.length, 12);
  assert.equal(res.distanceSummary.totalDestinations, 12);
  assert.ok(res.distanceSummary.interDestinationDistanceKm > 1000);
  assert.ok(res.distanceSummary.returnDistanceKm > 200);
  assert.ok(DESTINATIONS.length >= 22);
});

test('detectDayTimeOverlaps flags overlapping activity schedules', () => {
  const overlaps = detectDayTimeOverlaps([
    { startTime: '09:30 AM', endTime: '11:30 AM' },
    { startTime: '10:30 AM', endTime: '12:00 PM' },
    { startTime: '01:00 PM', endTime: '02:00 PM' },
  ]);
  assert.equal(overlaps.has(0), true);
  assert.equal(overlaps.has(1), true);
  assert.equal(overlaps.has(2), false);
});
