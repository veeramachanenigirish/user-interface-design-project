import { DESTINATIONS, getDestinationById } from './destinations.js';

const EARTH_RADIUS_KM = 6371;

export function toRad(deg) {
  return (deg * Math.PI) / 180;
}

export function haversineKm(a, b) {
  if (!a || !b || typeof a.lat !== 'number' || typeof a.lng !== 'number' || typeof b.lat !== 'number' || typeof b.lng !== 'number') {
    return 0;
  }
  const dLat = toRad(b.lat - a.lat);
  const dLng = toRad(b.lng - a.lng);
  const lat1 = toRad(a.lat);
  const lat2 = toRad(b.lat);

  const h =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(lat1) * Math.cos(lat2) * Math.sin(dLng / 2) * Math.sin(dLng / 2);
  const c = 2 * Math.atan2(Math.sqrt(h), Math.sqrt(1 - h));
  return Math.round(EARTH_RADIUS_KM * c * 10) / 10;
}

export function estimateTravelMinutes(distanceKm, transportPreference = 'Private Car / Cab') {
  if (!distanceKm || distanceKm <= 0) return 0;
  let speedKmh = 28;
  if (distanceKm > 80) {
    speedKmh = transportPreference.includes('Flight') ? 550 : 62;
  } else if (transportPreference.includes('Walking')) {
    speedKmh = 5;
  } else if (transportPreference.includes('Transit') || transportPreference.includes('Metro')) {
    speedKmh = 24;
  } else if (transportPreference.includes('Scooter')) {
    speedKmh = 26;
  }
  return Math.max(5, Math.round((distanceKm / speedKmh) * 60));
}

export function computeDayCount(departureDate, returnDate, minDays = 1) {
  if (!departureDate || !returnDate) return Math.max(3, minDays);
  const start = new Date(departureDate);
  const end = new Date(returnDate);
  if (Number.isNaN(start.getTime()) || Number.isNaN(end.getTime()) || end < start) {
    return Math.max(1, minDays);
  }
  const diffDays = Math.round((end - start) / (1000 * 60 * 60 * 24)) + 1;
  return Math.min(Math.max(diffDays, minDays, 1), 30);
}

export function addDaysIso(isoDate, offset) {
  if (!isoDate) return '';
  const d = new Date(isoDate);
  if (Number.isNaN(d.getTime())) return '';
  d.setUTCDate(d.getUTCDate() + offset);
  return d.toISOString().slice(0, 10);
}

export function orderByProximity(items, anchorPoint) {
  if (!items || items.length <= 1) return [...(items || [])];
  const remaining = [...items];
  const ordered = [];
  let current = anchorPoint || remaining[0];

  while (remaining.length > 0) {
    let bestIdx = 0;
    let bestDist = Infinity;
    for (let i = 0; i < remaining.length; i += 1) {
      const dist = haversineKm(current, remaining[i]);
      if (dist < bestDist) {
        bestDist = dist;
        bestIdx = i;
      }
    }
    const [picked] = remaining.splice(bestIdx, 1);
    ordered.push(picked);
    current = picked;
  }
  return ordered;
}

function getActivitiesPerDay(travelStyle) {
  if (travelStyle === 'Relaxed & Slow') return 2;
  if (travelStyle === 'Fast-Paced Sightseeing') return 4;
  return 3;
}

function formatTimeFromMinutes(totalMinutes) {
  const hrs24 = Math.floor(totalMinutes / 60) % 24;
  const mins = totalMinutes % 60;
  const suffix = hrs24 >= 12 ? 'PM' : 'AM';
  const hrs12 = hrs24 % 12 === 0 ? 12 : hrs24 % 12;
  return `${String(hrs12).padStart(2, '0')}:${String(mins).padStart(2, '0')} ${suffix}`;
}

export function parseTimeToMinutes(timeStr) {
  if (!timeStr || typeof timeStr !== 'string') return null;
  const m = timeStr.trim().match(/^(\d{1,2}):(\d{2})\s*(AM|PM)$/i);
  if (!m) return null;
  let hrs = Number(m[1]);
  const mins = Number(m[2]);
  const mer = m[3].toUpperCase();
  if (mer === 'PM' && hrs < 12) hrs += 12;
  if (mer === 'AM' && hrs === 12) hrs = 0;
  return hrs * 60 + mins;
}

export function detectDayTimeOverlaps(activities = []) {
  const ranges = activities.map((act, idx) => {
    const start = parseTimeToMinutes(act.startTime);
    const end = parseTimeToMinutes(act.endTime);
    return { idx, start, end };
  });

  const overlapIndices = new Set();
  for (let i = 0; i < ranges.length; i += 1) {
    for (let j = i + 1; j < ranges.length; j += 1) {
      const a = ranges[i];
      const b = ranges[j];
      if (a.start === null || a.end === null || b.start === null || b.end === null) continue;
      if (a.start < b.end && b.start < a.end) {
        overlapIndices.add(a.idx);
        overlapIndices.add(b.idx);
      }
    }
  }
  return overlapIndices;
}

export function buildRouteKey(a, b) {
  if (!a || !b || typeof a.lat !== 'number' || typeof b.lat !== 'number') return '';
  return `${a.lat.toFixed(4)},${a.lng.toFixed(4)}->${b.lat.toFixed(4)},${b.lng.toFixed(4)}`;
}

/**
 * Recalculate inter-destination legs, per-day activity legs, return journey, and totals.
 */
export function recalculateTripDistances({
  days = [],
  stops = [],
  startingPoint = null,
  destinationPoint = null,
  stayPoint = null,
  includeReturnJourney = false,
  transportPreference = 'Private Car / Cab',
  routeCache = {},
}) {
  const effectiveStops =
    stops && stops.length > 0
      ? stops
      : destinationPoint
        ? [{ name: destinationPoint.name || 'Destination', lat: destinationPoint.lat, lng: destinationPoint.lng }]
        : [];

  let usedAnyRoadRoute = false;
  let usedAnyEstimate = false;

  const measureLeg = (from, to) => {
    if (!from || !to || typeof from.lat !== 'number' || typeof to.lat !== 'number') {
      return { distanceKm: 0, travelMinutes: 0, source: 'estimated' };
    }
    const key = buildRouteKey(from, to);
    if (routeCache[key]) {
      usedAnyRoadRoute = true;
      return {
        distanceKm: routeCache[key].distanceKm,
        travelMinutes: routeCache[key].durationMinutes || estimateTravelMinutes(routeCache[key].distanceKm, transportPreference),
        source: routeCache[key].source || 'route',
      };
    }
    const km = haversineKm(from, to);
    if (km > 0) usedAnyEstimate = true;
    return {
      distanceKm: km,
      travelMinutes: estimateTravelMinutes(km, transportPreference),
      source: 'estimated',
    };
  };

  // Inter-destination legs: Origin -> Stop 1 -> Stop 2 -> ... -> Stop N
  const interDestinationLegs = [];
  let approachDistanceKm = 0;
  let approachSource = 'estimated';
  let interDestinationDistanceKm = 0;
  let totalTravelMinutes = 0;

  if (startingPoint && effectiveStops.length > 0) {
    const firstLeg = measureLeg(startingPoint, effectiveStops[0]);
    approachDistanceKm = firstLeg.distanceKm;
    approachSource = firstLeg.source;
    interDestinationDistanceKm += firstLeg.distanceKm;
    totalTravelMinutes += firstLeg.travelMinutes;
    interDestinationLegs.push({
      from: startingPoint.name || 'Starting Location',
      to: effectiveStops[0].name || effectiveStops[0].city || 'Stop 1',
      ...firstLeg,
    });
  }

  for (let i = 0; i < effectiveStops.length - 1; i += 1) {
    const leg = measureLeg(effectiveStops[i], effectiveStops[i + 1]);
    interDestinationDistanceKm += leg.distanceKm;
    totalTravelMinutes += leg.travelMinutes;
    interDestinationLegs.push({
      from: effectiveStops[i].name || `Stop ${i + 1}`,
      to: effectiveStops[i + 1].name || `Stop ${i + 2}`,
      ...leg,
    });
  }

  let returnDistanceKm = 0;
  if (includeReturnJourney && startingPoint && effectiveStops.length > 0) {
    const lastStop = effectiveStops[effectiveStops.length - 1];
    const retLeg = measureLeg(lastStop, startingPoint);
    returnDistanceKm = retLeg.distanceKm;
    totalTravelMinutes += retLeg.travelMinutes;
    interDestinationLegs.push({
      from: lastStop.name || 'Final Stop',
      to: startingPoint.name || 'Starting Location',
      ...retLeg,
      isReturnLeg: true,
    });
  }

  interDestinationDistanceKm = Math.round(interDestinationDistanceKm * 10) / 10;

  // Per-day activity legs
  let inDestinationDistanceKm = 0;
  let totalAttractions = 0;

  const updatedDays = days.map((day) => {
    const activities = day.activities || [];
    totalAttractions += activities.length;
    const overlapSet = detectDayTimeOverlaps(activities);

    const stopAnchor =
      day.stopCoordinates && typeof day.stopCoordinates.lat === 'number'
        ? day.stopCoordinates
        : stayPoint || effectiveStops[0] || destinationPoint;

    const legs = [];
    let dayDistanceKm = 0;
    let prevPoint = stopAnchor;
    let prevLabel = day.stopName ? `${day.stopName} Stay` : stayPoint?.name || 'Base';

    const updatedActivities = activities.map((act, idx) => {
      const actPoint = typeof act.lat === 'number' && typeof act.lng === 'number' ? { lat: act.lat, lng: act.lng } : null;
      const leg = prevPoint && actPoint ? measureLeg(prevPoint, actPoint) : { distanceKm: 0, travelMinutes: 0, source: 'estimated' };

      if (prevPoint && actPoint && leg.distanceKm > 0) {
        legs.push({
          from: prevLabel,
          to: act.name,
          ...leg,
        });
        dayDistanceKm += leg.distanceKm;
        totalTravelMinutes += leg.travelMinutes;
      }

      if (actPoint) {
        prevPoint = actPoint;
        prevLabel = act.name;
      }

      return {
        ...act,
        order: idx + 1,
        distanceFromPrevKm: leg.distanceKm,
        distanceSource: leg.source,
        travelMinutesFromPrev: leg.travelMinutes,
        hasTimeOverlap: overlapSet.has(idx),
      };
    });

    if (activities.length > 0 && stopAnchor && prevPoint && prevLabel !== (stopAnchor.name || 'Base')) {
      const retLeg = measureLeg(prevPoint, stopAnchor);
      if (retLeg.distanceKm > 0) {
        legs.push({
          from: prevLabel,
          to: day.stopName ? `${day.stopName} Stay` : stopAnchor.name || 'Accommodation',
          ...retLeg,
          isReturnLeg: true,
        });
        dayDistanceKm += retLeg.distanceKm;
        totalTravelMinutes += retLeg.travelMinutes;
      }
    }

    dayDistanceKm = Math.round(dayDistanceKm * 10) / 10;
    inDestinationDistanceKm += dayDistanceKm;

    return {
      ...day,
      activities: updatedActivities,
      legs,
      dayDistanceKm,
      hasScheduleOverlap: overlapSet.size > 0,
    };
  });

  inDestinationDistanceKm = Math.round(inDestinationDistanceKm * 10) / 10;
  const totalDistanceKm = Math.round((interDestinationDistanceKm + inDestinationDistanceKm + returnDistanceKm) * 10) / 10;

  let distanceMethodLabel = 'Estimated (straight-line)';
  if (usedAnyRoadRoute && !usedAnyEstimate) {
    distanceMethodLabel = 'Route-based (OSRM road network)';
  } else if (usedAnyRoadRoute && usedAnyEstimate) {
    distanceMethodLabel = 'Mixed (OSRM road + straight-line estimate)';
  }

  return {
    days: updatedDays,
    distanceSummary: {
      approachDistanceKm,
      approachSource,
      interDestinationDistanceKm,
      returnDistanceKm,
      inDestinationDistanceKm,
      totalDistanceKm,
      totalTravelMinutes,
      totalDestinations: effectiveStops.length,
      totalAttractions,
      totalDays: updatedDays.length,
      interDestinationLegs,
      distanceMethodLabel,
    },
  };
}

/**
 * Generate a multi-destination, interest-weighted, proximity-ordered daily itinerary.
 */
export function generateSmartItinerary({
  destinationId,
  selectedDestinationIds = [],
  stops = [],
  customAttractionsByStop = {},
  startingPoint = null,
  stayPoint = null,
  includeReturnJourney = false,
  departureDate = '',
  returnDate = '',
  interests = [],
  travelStyle = 'Balanced Explorer',
  transportPreference = 'Private Car / Cab',
}) {
  const effectiveStops =
    stops && stops.length > 0
      ? stops
      : (() => {
          const ids = Array.from(new Set([destinationId, ...selectedDestinationIds].filter(Boolean)));
          return ids
            .map((id) => getDestinationById(id))
            .filter(Boolean)
            .map((d) => ({
              id: d.id,
              catalogId: d.id,
              name: d.name,
              city: d.city,
              state: d.state,
              country: d.country,
              lat: d.coordinates.lat,
              lng: d.coordinates.lng,
              heroImage: d.heroImage,
            }));
        })();

  if (effectiveStops.length === 0) {
    const fallback = DESTINATIONS[0];
    effectiveStops.push({
      id: fallback.id,
      catalogId: fallback.id,
      name: fallback.name,
      city: fallback.city,
      state: fallback.state,
      country: fallback.country,
      lat: fallback.coordinates.lat,
      lng: fallback.coordinates.lng,
      heroImage: fallback.heroImage,
    });
  }

  const numDays = computeDayCount(departureDate, returnDate, effectiveStops.length);
  const perDay = getActivitiesPerDay(travelStyle);
  const days = [];

  // Distribute days across all stops so every selected destination is covered
  for (let d = 0; d < numDays; d += 1) {
    const stopIdx = Math.min(
      effectiveStops.length - 1,
      Math.floor((d * effectiveStops.length) / numDays)
    );
    const stop = effectiveStops[stopIdx];
    const catalogDest = getDestinationById(stop.catalogId || stop.id);

    // Count how many days have already been assigned to this stop
    const prevDaysForStop = days.filter((prev) => prev.stopId === stop.id).length;

    const dynamicAttractions = customAttractionsByStop[stop.id] || [];
    const sourceAttractions =
      catalogDest && catalogDest.attractions?.length > 0
        ? catalogDest.attractions
        : dynamicAttractions;

    let candidateAttractions = [];
    if (sourceAttractions.length > 0) {
      const scored = sourceAttractions
        .map((attr) => {
          const matchCount = (attr.interests || []).filter((tag) => interests.includes(tag)).length;
          return { ...attr, score: matchCount * 10 + 1 };
        })
        .sort((a, b) => b.score - a.score);

      const startSlice = prevDaysForStop * perDay;
      candidateAttractions = scored.slice(startSlice, startSlice + perDay);
      if (candidateAttractions.length === 0 && prevDaysForStop === 0) {
        candidateAttractions = scored.slice(0, perDay);
      }
    } else {
      // Worldwide searched place without local catalog attractions
      candidateAttractions = [
        {
          id: `${stop.id}-explore-${d + 1}`,
          name: `Explore ${stop.name}`,
          category: stop.category || 'Sightseeing',
          description: `Discover highlights, local markets, and viewpoints in ${stop.name}${stop.country ? `, ${stop.country}` : ''}.`,
          durationMinutes: 120,
          openingHours: 'Check local hours',
          lat: stop.lat,
          lng: stop.lng,
          image: stop.heroImage || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
        },
      ];
    }

    const anchor = { lat: stop.lat, lng: stop.lng };
    const ordered = orderByProximity(candidateAttractions, anchor);
    let currentMinutes = 9 * 60 + 30;

    const activities = ordered.map((attr, idx) => {
      const startTime = formatTimeFromMinutes(currentMinutes);
      const duration = attr.durationMinutes || 90;
      const endTime = formatTimeFromMinutes(currentMinutes + duration);
      currentMinutes += duration + 30;

      return {
        id: `${attr.id}-d${d + 1}-${idx + 1}`,
        attractionId: attr.id,
        name: attr.name,
        category: attr.category || 'Sightseeing',
        description: attr.description || '',
        image:
          attr.image ||
          stop.heroImage ||
          'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
        lat: attr.lat,
        lng: attr.lng,
        locationName: stop.city || stop.name,
        openingHours: attr.openingHours || 'Check local hours',
        durationMinutes: duration,
        startTime,
        endTime,
        notes: '',
        isCustom: !catalogDest,
      };
    });

    days.push({
      dayNumber: d + 1,
      date: addDaysIso(departureDate, d),
      stopId: stop.id,
      stopName: stop.name,
      stopCoordinates: { lat: stop.lat, lng: stop.lng },
      title: `DAY ${d + 1} – ${stop.name}`,
      activities,
    });
  }

  return recalculateTripDistances({
    days,
    stops: effectiveStops,
    startingPoint,
    destinationPoint: { lat: effectiveStops[0].lat, lng: effectiveStops[0].lng },
    stayPoint: stayPoint || { lat: effectiveStops[0].lat, lng: effectiveStops[0].lng, name: `${effectiveStops[0].name} Stay` },
    includeReturnJourney,
    transportPreference,
  });
}
