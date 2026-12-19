import { DESTINATIONS } from '../../shared/destinations.js';

// In-memory cache to avoid repeated external API calls and respect quotas
const searchCache = new Map();
const CACHE_TTL_MS = 1000 * 60 * 30; // 30 minutes

export function isGooglePlacesConfigured() {
  return Boolean(process.env.GOOGLE_PLACES_API_KEY && process.env.GOOGLE_PLACES_API_KEY.trim());
}

function getCached(key) {
  const entry = searchCache.get(key);
  if (!entry) return null;
  if (Date.now() - entry.ts > CACHE_TTL_MS) {
    searchCache.delete(key);
    return null;
  }
  return entry.value;
}

function setCached(key, value) {
  if (searchCache.size > 500) {
    const oldestKey = searchCache.keys().next().value;
    searchCache.delete(oldestKey);
  }
  searchCache.set(key, { ts: Date.now(), value });
}

function searchCatalog(query, category = '') {
  const q = query.trim().toLowerCase();
  const cat = category.trim().toLowerCase();
  const results = [];

  for (const dest of DESTINATIONS) {
    const destMatches =
      !q ||
      dest.name.toLowerCase().includes(q) ||
      dest.city.toLowerCase().includes(q) ||
      dest.state.toLowerCase().includes(q) ||
      dest.country.toLowerCase().includes(q) ||
      dest.category.toLowerCase().includes(q);

    const catMatches = !cat || cat === 'all' || dest.category.toLowerCase().includes(cat);

    if (destMatches && catMatches) {
      results.push({
        id: dest.id,
        catalogId: dest.id,
        name: dest.name,
        city: dest.city,
        state: dest.state,
        country: dest.country,
        address: `${dest.city}, ${dest.state}, ${dest.country}`,
        lat: dest.coordinates.lat,
        lng: dest.coordinates.lng,
        category: dest.category,
        heroImage: dest.heroImage,
        googleMapsUri: `https://www.google.com/maps/search/?api=1&query=${dest.coordinates.lat},${dest.coordinates.lng}`,
        source: 'dreammap_catalog',
        sourceLabel: 'DreamMap Curated',
        attractions: dest.attractions,
      });
    }

    for (const attr of dest.attractions || []) {
      const attrMatches =
        q &&
        (attr.name.toLowerCase().includes(q) ||
          attr.category.toLowerCase().includes(q) ||
          attr.description.toLowerCase().includes(q));
      const attrCatMatches = !cat || cat === 'all' || attr.category.toLowerCase().includes(cat);
      if (attrMatches && attrCatMatches) {
        results.push({
          id: attr.id,
          catalogId: dest.id,
          isAttraction: true,
          name: attr.name,
          city: dest.city,
          state: dest.state,
          country: dest.country,
          address: `${attr.name}, ${dest.city}, ${dest.country}`,
          lat: attr.lat,
          lng: attr.lng,
          category: attr.category,
          openingHours: attr.openingHours,
          heroImage: attr.image,
          googleMapsUri: `https://www.google.com/maps/search/?api=1&query=${attr.lat},${attr.lng}`,
          source: 'dreammap_catalog',
          sourceLabel: 'DreamMap Attraction',
        });
      }
    }
  }

  return results;
}

async function searchGooglePlaces(query, category = '') {
  const apiKey = process.env.GOOGLE_PLACES_API_KEY.trim();
  const textQuery = category && category !== 'all' ? `${query} ${category}` : query;

  const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-Goog-Api-Key': apiKey,
      'X-Goog-FieldMask':
        'places.id,places.displayName,places.formattedAddress,places.location,places.types,places.primaryTypeDisplayName,places.rating,places.userRatingCount,places.websiteUri,places.googleMapsUri,places.regularOpeningHours.weekdayDescriptions,places.addressComponents',
    },
    body: JSON.stringify({
      textQuery,
      maxResultCount: 10,
    }),
  });

  if (!res.ok) {
    throw new Error(`Google Places API returned ${res.status}`);
  }

  const data = await res.json();
  return (data.places || []).map((p) => {
    const components = p.addressComponents || [];
    const cityComp = components.find((c) => c.types?.includes('locality') || c.types?.includes('administrative_area_level_2'));
    const stateComp = components.find((c) => c.types?.includes('administrative_area_level_1'));
    const countryComp = components.find((c) => c.types?.includes('country'));

    const city = cityComp?.longText || p.displayName?.text || '';
    const state = stateComp?.longText || '';
    const country = countryComp?.longText || '';

    return {
      id: `gp-${p.id}`,
      placeId: p.id,
      name: p.displayName?.text || 'Unnamed Place',
      city,
      state,
      country,
      address: p.formattedAddress || `${city}, ${country}`,
      lat: p.location?.latitude,
      lng: p.location?.longitude,
      category: p.primaryTypeDisplayName?.text || p.types?.[0]?.replace(/_/g, ' ') || 'Place',
      openingHours: p.regularOpeningHours?.weekdayDescriptions?.[0] || '',
      website: p.websiteUri || '',
      googleMapsUri: p.googleMapsUri || `https://www.google.com/maps/search/?api=1&query=${p.location?.latitude},${p.location?.longitude}`,
      rating: typeof p.rating === 'number' ? p.rating : null,
      userRatingCount: typeof p.userRatingCount === 'number' ? p.userRatingCount : null,
      source: 'google_places',
      sourceLabel: 'Google Places',
    };
  });
}

async function searchNominatim(query, category = '') {
  const q = category && category !== 'all' ? `${query} ${category}` : query;
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 4500);

  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&addressdetails=1&limit=10&q=${encodeURIComponent(q)}`;
    const res = await fetch(url, {
      signal: controller.signal,
      headers: {
        'User-Agent': 'DreamMapTravelPlanner/1.0 (contact@dreammap.local)',
        'Accept-Language': 'en',
      },
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = await res.json();
    return (data || []).map((item) => {
      const addr = item.address || {};
      const city = addr.city || addr.town || addr.village || addr.county || item.name || '';
      const state = addr.state || addr.region || '';
      const country = addr.country || '';
      const lat = Number(item.lat);
      const lng = Number(item.lon);

      return {
        id: `osm-${item.place_id}`,
        name: item.name || item.display_name?.split(',')[0] || query,
        city,
        state,
        country,
        address: item.display_name || `${city}, ${country}`,
        lat,
        lng,
        category: (item.type || item.class || 'place').replace(/_/g, ' '),
        googleMapsUri: `https://www.google.com/maps/search/?api=1&query=${lat},${lng}`,
        source: 'nominatim',
        sourceLabel: 'OpenStreetMap Worldwide',
      };
    });
  } catch {
    clearTimeout(timer);
    return [];
  }
}

export async function searchWorldwidePlaces({ query = '', category = '' }) {
  const cleanQuery = query.trim();
  const cleanCat = category.trim();
  const cacheKey = `${cleanQuery.toLowerCase()}::${cleanCat.toLowerCase()}::${isGooglePlacesConfigured() ? 'gp' : 'osm'}`;

  const cached = getCached(cacheKey);
  if (cached) return cached;

  const catalogMatches = searchCatalog(cleanQuery, cleanCat);

  let externalMatches = [];
  let providerUsed = isGooglePlacesConfigured() ? 'google_places' : 'nominatim';
  let providerError = '';

  if (cleanQuery.length >= 2) {
    if (isGooglePlacesConfigured()) {
      try {
        externalMatches = await searchGooglePlaces(cleanQuery, cleanCat);
      } catch (err) {
        providerError = err.message;
        providerUsed = 'nominatim_fallback';
        externalMatches = await searchNominatim(cleanQuery, cleanCat);
      }
    } else {
      externalMatches = await searchNominatim(cleanQuery, cleanCat);
    }
  }

  // Deduplicate by name + rounded coordinates
  const seen = new Set();
  const merged = [];
  for (const item of [...catalogMatches, ...externalMatches]) {
    if (typeof item.lat !== 'number' || typeof item.lng !== 'number') continue;
    const key = `${item.name.toLowerCase()}@${item.lat.toFixed(2)},${item.lng.toFixed(2)}`;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(item);
  }

  const payload = {
    results: merged.slice(0, 20),
    googlePlacesConfigured: isGooglePlacesConfigured(),
    providerUsed,
    providerError,
  };

  setCached(cacheKey, payload);
  return payload;
}

const attractionsCache = new Map();

function classifyWikiTitle(title = '', extract = '') {
  const text = `${title} ${extract}`.toLowerCase();
  if (text.includes('temple') || text.includes('cathedral') || text.includes('church') || text.includes('mosque') || text.includes('shrine')) {
    return 'Religious places';
  }
  if (text.includes('museum') || text.includes('palace') || text.includes('castle') || text.includes('fort') || text.includes('monument')) {
    return 'Historical places';
  }
  if (text.includes('beach') || text.includes('coast') || text.includes('bay')) {
    return 'Beaches';
  }
  if (text.includes('lake') || text.includes('park') || text.includes('garden') || text.includes('mountain') || text.includes('falls')) {
    return 'Nature';
  }
  if (text.includes('market') || text.includes('bazaar') || text.includes('street') || text.includes('square')) {
    return 'Shopping';
  }
  return 'Cultural experiences';
}

const NON_TOURIST_PATTERN = /\b(attack|incident|bombing|murder|massacre|riot|crash|disaster|assassination|shooting|battle of|siege of|election|referendum|strike|protest)\b/i;

async function fetchWikipediaAttractions(lat, lng, cityName = '') {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 5000);
  try {
    const geoUrl = `https://en.wikipedia.org/w/api.php?action=query&list=geosearch&gscoord=${lat}|${lng}&gsradius=10000&gslimit=40&format=json&origin=*`;
    const geoRes = await fetch(geoUrl, {
      signal: controller.signal,
      headers: { 'User-Agent': 'DreamMapTravelPlanner/1.0 (contact@dreammap.local)' },
    });
    if (!geoRes.ok) return [];
    const geoData = await geoRes.json();
    const pages = (geoData?.query?.geosearch || []).filter(
      (p) => !NON_TOURIST_PATTERN.test(p.title || '')
    ).slice(0, 20);
    if (pages.length === 0) return [];

    const pageIds = pages.map((p) => p.pageid).join('|');
    const detailUrl = `https://en.wikipedia.org/w/api.php?action=query&pageids=${pageIds}&prop=extracts|pageimages|info&exintro=1&explaintext=1&exsentences=2&exlimit=20&pithumbsize=800&pilimit=50&inprop=url&format=json&origin=*`;
    const detailRes = await fetch(detailUrl, {
      signal: controller.signal,
      headers: { 'User-Agent': 'DreamMapTravelPlanner/1.0 (contact@dreammap.local)' },
    });
    clearTimeout(timer);
    if (!detailRes.ok) return [];
    const detailData = await detailRes.json();
    const pageMap = detailData?.query?.pages || {};

    return pages
      .map((p) => {
        const info = pageMap[p.pageid] || {};
        const title = info.title || p.title;
        if (!title || title.toLowerCase() === cityName.toLowerCase()) return null;
        const extract = (info.extract || '').trim();
        if (NON_TOURIST_PATTERN.test(extract)) return null;
        return {
          id: `wiki-${p.pageid}`,
          name: title,
          category: classifyWikiTitle(title, extract),
          interests: [classifyWikiTitle(title, extract), 'Photography'],
          description: extract || `Notable landmark in ${cityName || 'this destination'}.`,
          durationMinutes: 90,
          openingHours: 'Check local hours',
          lat: p.lat,
          lng: p.lon,
          image:
            info.thumbnail?.source ||
            'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
          website: info.fullurl || '',
          sourceLabel: 'Wikipedia Places',
        };
      })
      .filter(Boolean)
      .slice(0, 20);
  } catch {
    clearTimeout(timer);
    return [];
  }
}

async function fetchGoogleNearbyAttractions(lat, lng, cityName = '') {
  if (!isGooglePlacesConfigured()) return [];
  const apiKey = process.env.GOOGLE_PLACES_API_KEY.trim();
  try {
    const res = await fetch('https://places.googleapis.com/v1/places:searchText', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'X-Goog-Api-Key': apiKey,
        'X-Goog-FieldMask':
          'places.id,places.displayName,places.formattedAddress,places.location,places.primaryTypeDisplayName,places.rating,places.websiteUri,places.googleMapsUri,places.regularOpeningHours.weekdayDescriptions',
      },
      body: JSON.stringify({
        textQuery: `top tourist attractions in ${cityName}`,
        locationBias: { circle: { center: { latitude: lat, longitude: lng }, radius: 15000 } },
        maxResultCount: 10,
      }),
    });
    if (!res.ok) return [];
    const data = await res.json();
    return (data.places || []).map((p) => ({
      id: `gp-attr-${p.id}`,
      name: p.displayName?.text || 'Attraction',
      category: p.primaryTypeDisplayName?.text || 'Sightseeing',
      interests: ['Photography', 'Cultural experiences'],
      description: p.formattedAddress || `Popular attraction in ${cityName}`,
      durationMinutes: 90,
      openingHours: p.regularOpeningHours?.weekdayDescriptions?.[0] || 'Check local hours',
      lat: p.location?.latitude,
      lng: p.location?.longitude,
      image: 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
      website: p.websiteUri || p.googleMapsUri || '',
      rating: p.rating || null,
      sourceLabel: 'Google Places',
    }));
  } catch {
    return [];
  }
}

export async function getCityAttractions({ city = '', lat, lng, catalogId = '' }) {
  const catalogMatch = DESTINATIONS.find(
    (d) =>
      d.id === catalogId ||
      (city && (d.name.toLowerCase() === city.toLowerCase() || d.city.toLowerCase() === city.toLowerCase()))
  );
  if (catalogMatch && catalogMatch.attractions?.length > 0) {
    return {
      attractions: catalogMatch.attractions.map((a) => ({ ...a, destinationName: catalogMatch.name })),
      source: 'dreammap_catalog',
    };
  }

  if (typeof lat !== 'number' || typeof lng !== 'number' || Number.isNaN(lat) || Number.isNaN(lng)) {
    return { attractions: [], source: 'none' };
  }

  const cacheKey = `${lat.toFixed(2)},${lng.toFixed(2)}:${city.toLowerCase()}`;
  if (attractionsCache.has(cacheKey)) {
    return attractionsCache.get(cacheKey);
  }

  let attractions = await fetchGoogleNearbyAttractions(lat, lng, city);
  let source = 'google_places';

  if (attractions.length === 0) {
    attractions = await fetchWikipediaAttractions(lat, lng, city);
    source = 'wikipedia_geosearch';
  }

  const payload = { attractions, source };
  attractionsCache.set(cacheKey, payload);
  return payload;
}
