import { buildRouteKey, estimateTravelMinutes, haversineKm } from '../../shared/tripEngine.js';

// In-memory route cache to avoid repeated external API calls
const routeCache = new Map();

export async function getRoadDistance(from, to, transportPreference = 'Private Car / Cab') {
  if (!from || !to || typeof from.lat !== 'number' || typeof to.lat !== 'number') {
    return { distanceKm: 0, durationMinutes: 0, source: 'estimated' };
  }

  const key = buildRouteKey(from, to);
  if (routeCache.has(key)) {
    return routeCache.get(key);
  }

  const straightKm = haversineKm(from, to);
  // For very short hops or air-travel distances, straight-line / flight estimate is appropriate
  if (straightKm < 0.2 || straightKm > 800) {
    const result = {
      distanceKm: straightKm,
      durationMinutes: estimateTravelMinutes(straightKm, transportPreference),
      source: 'estimated',
    };
    routeCache.set(key, result);
    return result;
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const url = `https://router.project-osrm.org/route/v1/driving/${from.lng},${from.lat};${to.lng},${to.lat}?overview=false`;
    const res = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);

    if (res.ok) {
      const data = await res.json();
      const route = data?.routes?.[0];
      if (route && typeof route.distance === 'number') {
        const distanceKm = Math.round((route.distance / 1000) * 10) / 10;
        const durationMinutes = Math.max(3, Math.round((route.duration || 0) / 60));
        const result = { distanceKm, durationMinutes, source: 'route' };
        routeCache.set(key, result);
        return result;
      }
    }
  } catch {
    // Fall back cleanly to straight-line estimate
  }

  const fallback = {
    distanceKm: straightKm,
    durationMinutes: estimateTravelMinutes(straightKm, transportPreference),
    source: 'estimated',
  };
  routeCache.set(key, fallback);
  return fallback;
}

export async function getBatchDistances(pairs = [], transportPreference = 'Private Car / Cab') {
  const results = {};
  for (const pair of pairs.slice(0, 40)) {
    const key = buildRouteKey(pair.from, pair.to);
    if (!key) continue;
    results[key] = await getRoadDistance(pair.from, pair.to, transportPreference);
  }
  return results;
}
