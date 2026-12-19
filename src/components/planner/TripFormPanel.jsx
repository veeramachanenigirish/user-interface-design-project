import React, { useEffect, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  Calendar,
  Compass,
  ExternalLink,
  Globe,
  Hotel,
  MapPin,
  Plus,
  Search,
  Sparkles,
  Trash2,
  Users,
} from 'lucide-react';
import {
  ACCOMMODATION_TYPES,
  DESTINATIONS,
  PRICE_RANGES,
  STARTING_CITIES,
  TRANSPORT_PREFERENCES,
  TRAVEL_INTERESTS,
  TRAVEL_STYLES,
} from '../../../shared/destinations.js';
import { api } from '../../services/api.js';

const PLACE_CATEGORIES = [
  { label: 'All Places', value: '' },
  { label: 'City / Town', value: 'city' },
  { label: 'Tourist Attraction', value: 'tourist attraction' },
  { label: 'Beach', value: 'beach' },
  { label: 'Mountain / Hill', value: 'mountain' },
  { label: 'Temple / Shrine', value: 'temple' },
  { label: 'Museum / Fort', value: 'museum' },
  { label: 'National Park', value: 'national park' },
  { label: 'Restaurant / Food', value: 'restaurant' },
  { label: 'Hotel / Stay', value: 'hotel' },
];

export function TripFormPanel({
  form,
  onChange,
  bucketListIds = [],
  onGenerateItinerary,
  formError,
  googlePlacesConfigured,
}) {
  const [searchQuery, setSearchQuery] = useState('');
  const [searchCategory, setSearchCategory] = useState('');
  const [searchResults, setSearchResults] = useState([]);
  const [searching, setSearching] = useState(false);
  const [providerNote, setProviderNote] = useState('');
  const [quickDestId, setQuickDestId] = useState(DESTINATIONS[1]?.id || 'vijayawada');

  useEffect(() => {
    const q = searchQuery.trim();
    if (q.length < 2) {
      setSearchResults([]);
      setProviderNote('');
      return;
    }
    const timer = setTimeout(async () => {
      setSearching(true);
      try {
        const res = await api.searchPlaces(q, searchCategory);
        setSearchResults(res.results || []);
        setProviderNote(
          res.googlePlacesConfigured
            ? 'Powered by DreamMap Catalog + Google Places API'
            : 'Powered by DreamMap Catalog + OpenStreetMap Worldwide (set GOOGLE_PLACES_API_KEY in .env for Google Places)'
        );
      } catch {
        setSearchResults([]);
      } finally {
        setSearching(false);
      }
    }, 320);
    return () => clearTimeout(timer);
  }, [searchQuery, searchCategory]);

  const toggleInterest = (interest) => {
    const exists = form.interests.includes(interest);
    onChange({
      ...form,
      interests: exists
        ? form.interests.filter((i) => i !== interest)
        : [...form.interests, interest],
    });
  };

  const addStop = (place) => {
    const newStop = {
      id: place.id || `stop-${Date.now()}`,
      catalogId: place.catalogId || (DESTINATIONS.some((d) => d.id === place.id) ? place.id : undefined),
      name: place.name,
      city: place.city || place.name,
      state: place.state || '',
      country: place.country || '',
      lat: place.lat ?? place.coordinates?.lat,
      lng: place.lng ?? place.coordinates?.lng,
      heroImage: place.heroImage,
      category: place.category || '',
      googleMapsUri: place.googleMapsUri || '',
      source: place.source || 'dreammap_catalog',
    };
    const nextStops = [...(form.stops || []), newStop];
    onChange({
      ...form,
      stops: nextStops,
      destinationId: nextStops[0].catalogId || nextStops[0].id,
      destinationCity: nextStops[0].city || nextStops[0].name,
      destinationState: nextStops[0].state || '',
      destinationCountry: nextStops[0].country || '',
      selectedDestinationIds: Array.from(new Set(nextStops.map((s) => s.catalogId || s.id).filter(Boolean))),
    });
  };

  const removeStop = (idx) => {
    if ((form.stops || []).length <= 1) return;
    const nextStops = form.stops.filter((_, i) => i !== idx);
    onChange({
      ...form,
      stops: nextStops,
      destinationId: nextStops[0].catalogId || nextStops[0].id,
      destinationCity: nextStops[0].city || nextStops[0].name,
      destinationState: nextStops[0].state || '',
      destinationCountry: nextStops[0].country || '',
      selectedDestinationIds: Array.from(new Set(nextStops.map((s) => s.catalogId || s.id).filter(Boolean))),
    });
  };

  const moveStop = (idx, delta) => {
    const target = idx + delta;
    if (target < 0 || target >= form.stops.length) return;
    const nextStops = [...form.stops];
    const [moved] = nextStops.splice(idx, 1);
    nextStops.splice(target, 0, moved);
    onChange({
      ...form,
      stops: nextStops,
      destinationId: nextStops[0].catalogId || nextStops[0].id,
      destinationCity: nextStops[0].city || nextStops[0].name,
      destinationState: nextStops[0].state || '',
      destinationCountry: nextStops[0].country || '',
    });
  };

  const handleStartingCityChange = (cityName) => {
    const found = STARTING_CITIES.find((c) => c.name === cityName);
    if (found) {
      onChange({ ...form, startingLocation: found });
    }
  };

  return (
    <aside className="card card-pad" style={{ display: 'grid', gap: 18 }}>
      <div>
        <span className="badge badge-primary">MULTI-DESTINATION PLANNER</span>
        <h2 className="font-display" style={{ margin: '6px 0 0', fontSize: '1.75rem' }}>
          Build Your Route
        </h2>
      </div>

      {/* Worldwide Place Search */}
      <div style={{ padding: 14, background: 'var(--surface-muted)', borderRadius: 12, display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <label className="label" style={{ margin: 0, display: 'flex', alignItems: 'center', gap: 5 }}>
            <Globe size={14} color="var(--primary)" /> Worldwide Place Search
          </label>
          <span className="badge" style={{ fontSize: '0.7rem' }}>
            {googlePlacesConfigured ? 'Google Places Active' : 'OSM + Catalog'}
          </span>
        </div>

        <div style={{ position: 'relative' }}>
          <Search size={15} style={{ position: 'absolute', left: 11, top: 11, color: 'var(--ink-subtle)' }} />
          <input
            className="input"
            style={{ paddingLeft: 34 }}
            placeholder="Search any city, beach, temple, landmark worldwide..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        <select
          className="select"
          value={searchCategory}
          onChange={(e) => setSearchCategory(e.target.value)}
        >
          {PLACE_CATEGORIES.map((c) => (
            <option key={c.label} value={c.value}>{c.label}</option>
          ))}
        </select>

        {searching && <div style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>Searching worldwide places...</div>}

        {searchResults.length > 0 && (
          <div style={{ display: 'grid', gap: 6, maxHeight: 220, overflowY: 'auto' }}>
            {searchResults.map((place) => (
              <div
                key={place.id}
                style={{
                  background: '#fff',
                  border: '1px solid var(--border)',
                  borderRadius: 8,
                  padding: '8px 10px',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  gap: 8,
                }}
              >
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.86rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {place.name}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {place.address} · {place.sourceLabel}
                    {place.rating ? ` · ★ ${place.rating}` : ''}
                  </div>
                </div>
                <div style={{ display: 'flex', gap: 4, flexShrink: 0 }}>
                  {place.googleMapsUri && (
                    <a href={place.googleMapsUri} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" title="Open in Google Maps">
                      <ExternalLink size={13} />
                    </a>
                  )}
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    onClick={() => {
                      addStop(place);
                      setSearchQuery('');
                      setSearchResults([]);
                    }}
                  >
                    <Plus size={13} /> Add
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        {providerNote && <div style={{ fontSize: '0.73rem', color: 'var(--ink-subtle)' }}>{providerNote}</div>}
      </div>

      {/* Ordered Multi-Destination Stops */}
      <div style={{ display: 'grid', gap: 8 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <label className="label" style={{ margin: 0 }}>
            Trip Route Stops ({(form.stops || []).length} selected — unlimited)
          </label>
        </div>

        <div style={{ display: 'grid', gap: 6, maxHeight: 240, overflowY: 'auto' }}>
          {(form.stops || []).map((stop, idx) => (
            <div
              key={`${stop.id}-${idx}`}
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                padding: '8px 10px',
                border: '1px solid var(--border)',
                borderRadius: 8,
                background: idx === 0 ? 'var(--primary-soft)' : '#fff',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, minWidth: 0 }}>
                <span className="badge badge-primary" style={{ minWidth: 24, justifyContent: 'center' }}>{idx + 1}</span>
                <div style={{ minWidth: 0 }}>
                  <div style={{ fontWeight: 600, fontSize: '0.86rem', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                    {stop.name}
                  </div>
                  <div style={{ fontSize: '0.74rem', color: 'var(--ink-muted)' }}>
                    {[stop.state, stop.country].filter(Boolean).join(', ')}
                  </div>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 2, flexShrink: 0 }}>
                <button type="button" className="btn btn-ghost btn-sm" disabled={idx === 0} onClick={() => moveStop(idx, -1)} title="Move earlier">
                  <ArrowUp size={13} />
                </button>
                <button type="button" className="btn btn-ghost btn-sm" disabled={idx === form.stops.length - 1} onClick={() => moveStop(idx, 1)} title="Move later">
                  <ArrowDown size={13} />
                </button>
                {form.stops.length > 1 && (
                  <button type="button" className="btn btn-ghost btn-sm" onClick={() => removeStop(idx)} title="Remove stop">
                    <Trash2 size={13} color="var(--danger)" />
                  </button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Quick add from Bucket List / Catalog */}
        <div style={{ display: 'flex', gap: 6 }}>
          <select className="select" value={quickDestId} onChange={(e) => setQuickDestId(e.target.value)}>
            {bucketListIds.length > 0 && (
              <optgroup label="From Your Bucket List">
                {DESTINATIONS.filter((d) => bucketListIds.includes(d.id)).map((d) => (
                  <option key={`bl-${d.id}`} value={d.id}>★ {d.name} ({d.country})</option>
                ))}
              </optgroup>
            )}
            <optgroup label="DreamMap Curated Destinations">
              {DESTINATIONS.map((d) => (
                <option key={d.id} value={d.id}>{d.name} — {d.country}</option>
              ))}
            </optgroup>
          </select>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={() => {
              const d = DESTINATIONS.find((x) => x.id === quickDestId);
              if (d) {
                addStop({
                  id: d.id,
                  catalogId: d.id,
                  name: d.name,
                  city: d.city,
                  state: d.state,
                  country: d.country,
                  lat: d.coordinates.lat,
                  lng: d.coordinates.lng,
                  heroImage: d.heroImage,
                });
              }
            }}
          >
            <Plus size={14} /> Add Stop
          </button>
        </div>
      </div>

      {/* Basic Trip Info */}
      <div style={{ display: 'grid', gap: 12, borderTop: '1px solid var(--border)', paddingTop: 14 }}>
        <div>
          <label className="label" htmlFor="trip-name">Trip Name *</label>
          <input
            id="trip-name"
            className="input"
            value={form.tripName}
            onChange={(e) => onChange({ ...form, tripName: e.target.value })}
            placeholder="e.g. South India Grand Tour"
          />
        </div>

        <div>
          <label className="label" htmlFor="starting-location">
            <MapPin size={12} style={{ verticalAlign: 'middle' }} /> Starting Location
          </label>
          <select
            id="starting-location"
            className="select"
            value={form.startingLocation?.name || ''}
            onChange={(e) => handleStartingCityChange(e.target.value)}
          >
            {STARTING_CITIES.map((c) => (
              <option key={c.name} value={c.name}>{c.name}</option>
            ))}
          </select>
        </div>

        <label style={{ display: 'flex', alignItems: 'center', gap: 8, fontSize: '0.86rem', cursor: 'pointer' }}>
          <input
            type="checkbox"
            checked={Boolean(form.includeReturnJourney)}
            onChange={(e) => onChange({ ...form, includeReturnJourney: e.target.checked })}
          />
          <span>Include return journey distance back to starting location</span>
        </label>

        <div className="grid-2">
          <div>
            <label className="label" htmlFor="departure-date">
              <Calendar size={12} style={{ verticalAlign: 'middle' }} /> Departure Date
            </label>
            <input
              id="departure-date"
              type="date"
              className="input"
              value={form.departureDate}
              onChange={(e) =>
                onChange({
                  ...form,
                  departureDate: e.target.value,
                  stay: { ...form.stay, checkIn: form.stay?.checkIn || e.target.value },
                })
              }
            />
          </div>
          <div>
            <label className="label" htmlFor="return-date">Return Date</label>
            <input
              id="return-date"
              type="date"
              className="input"
              value={form.returnDate}
              min={form.departureDate}
              onChange={(e) =>
                onChange({
                  ...form,
                  returnDate: e.target.value,
                  stay: { ...form.stay, checkOut: form.stay?.checkOut || e.target.value },
                })
              }
            />
          </div>
        </div>

        <div className="grid-2">
          <div>
            <label className="label" htmlFor="travellers">
              <Users size={12} style={{ verticalAlign: 'middle' }} /> Travellers
            </label>
            <input
              id="travellers"
              type="number"
              min={1}
              max={30}
              className="input"
              value={form.travellers}
              onChange={(e) => onChange({ ...form, travellers: Number(e.target.value) || 1 })}
            />
          </div>
          <div>
            <label className="label" htmlFor="travel-style">Travel Style</label>
            <select
              id="travel-style"
              className="select"
              value={form.travelStyle}
              onChange={(e) => onChange({ ...form, travelStyle: e.target.value })}
            >
              {TRAVEL_STYLES.map((s) => (
                <option key={s} value={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="label" htmlFor="transport-pref">Transportation Preference</label>
          <select
            id="transport-pref"
            className="select"
            value={form.transportPreference}
            onChange={(e) => onChange({ ...form, transportPreference: e.target.value })}
          >
            {TRANSPORT_PREFERENCES.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>
      </div>

      {/* Travel Preferences */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14 }}>
        <label className="label">Travel Preferences (Select multiple)</label>
        <div className="pill-grid">
          {TRAVEL_INTERESTS.map((item) => (
            <button
              key={item}
              type="button"
              className={`interest-pill ${form.interests.includes(item) ? 'selected' : ''}`}
              onClick={() => toggleInterest(item)}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      {/* Stay Information */}
      <div style={{ borderTop: '1px solid var(--border)', paddingTop: 14, display: 'grid', gap: 10 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, fontSize: '0.94rem' }}>
          <Hotel size={16} color="var(--primary)" /> Accommodation Preferences
        </div>

        <div className="grid-2">
          <div>
            <label className="label">Check-in Date</label>
            <input
              type="date"
              className="input"
              value={form.stay?.checkIn || form.departureDate}
              onChange={(e) => onChange({ ...form, stay: { ...form.stay, checkIn: e.target.value } })}
            />
          </div>
          <div>
            <label className="label">Check-out Date</label>
            <input
              type="date"
              className="input"
              value={form.stay?.checkOut || form.returnDate}
              min={form.stay?.checkIn || form.departureDate}
              onChange={(e) => onChange({ ...form, stay: { ...form.stay, checkOut: e.target.value } })}
            />
          </div>
        </div>

        <div className="grid-2">
          <div>
            <label className="label">Rooms</label>
            <input
              type="number"
              min={1}
              max={15}
              className="input"
              value={form.stay?.rooms || 1}
              onChange={(e) => onChange({ ...form, stay: { ...form.stay, rooms: Number(e.target.value) || 1 } })}
            />
          </div>
          <div>
            <label className="label">Accommodation Type</label>
            <select
              className="select"
              value={form.stay?.accommodationType || ACCOMMODATION_TYPES[0]}
              onChange={(e) => onChange({ ...form, stay: { ...form.stay, accommodationType: e.target.value } })}
            >
              {ACCOMMODATION_TYPES.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="label">Preferred Price Range</label>
          <select
            className="select"
            value={form.stay?.priceRange || PRICE_RANGES[1]}
            onChange={(e) => onChange({ ...form, stay: { ...form.stay, priceRange: e.target.value } })}
          >
            {PRICE_RANGES.map((p) => (
              <option key={p} value={p}>{p}</option>
            ))}
          </select>
        </div>

        <div className="grid-2">
          <div>
            <label className="label">Preferred Hotel / Stay</label>
            <input
              className="input"
              value={form.stay?.hotelName || ''}
              onChange={(e) => onChange({ ...form, stay: { ...form.stay, hotelName: e.target.value } })}
              placeholder="Optional or pick from guide"
            />
          </div>
          <div>
            <label className="label">Stay Notes / City Stays</label>
            <input
              className="input"
              value={form.stay?.notes || ''}
              onChange={(e) => onChange({ ...form, stay: { ...form.stay, notes: e.target.value } })}
              placeholder="e.g. City-specific hotel notes"
            />
          </div>
        </div>
      </div>

      {formError && (
        <div style={{ padding: '10px 12px', borderRadius: 8, background: 'var(--danger-soft)', color: 'var(--danger)', fontSize: '0.85rem' }}>
          {formError}
        </div>
      )}

      <button type="button" onClick={onGenerateItinerary} className="btn btn-accent" style={{ width: '100%' }}>
        <Sparkles size={16} />
        <span>Generate Multi-Destination Itinerary</span>
      </button>

      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.78rem', color: 'var(--ink-subtle)' }}>
        <Compass size={14} />
        <span>Covers all selected stops in route order with proximity-sorted attractions.</span>
      </div>
    </aside>
  );
}
