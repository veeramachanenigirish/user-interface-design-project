import React, { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  AlertTriangle,
  Bookmark,
  Calculator,
  Calendar,
  ExternalLink,
  MapPin,
  PhoneCall,
  Route,
  Save,
  ShieldAlert,
} from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { STARTING_CITIES } from '../../shared/destinations.js';
import { generateSmartItinerary } from '../../shared/tripEngine.js';

const CHAR_DHAM_PACKAGES = [
  {
    name: 'Classic 10-Day Complete Char Dham Yatra',
    route: 'Rishikesh → Yamunotri → Gangotri → Kedarnath → Badrinath → Rishikesh',
    days: 10,
    style: 'Balanced Explorer',
    estPerPersonInr: 26000,
    note: 'Road + Janki Chatti / Gaurikund treks, budget-to-mid hotels.',
  },
  {
    name: 'Do Dham Yatra (Kedarnath & Badrinath)',
    route: 'Rishikesh → Kedarnath → Badrinath → Rishikesh',
    days: 6,
    style: 'Cultural & Heritage',
    estPerPersonInr: 18000,
    note: 'Focused 6-day pilgrimage to Kedarnath and Badrinath.',
  },
  {
    name: 'Rishikesh Yoga, Ganga Aarti & Devprayag Retreat',
    route: 'Rishikesh → Devprayag → Rishikesh',
    days: 3,
    style: 'Relaxed & Slow',
    estPerPersonInr: 9500,
    note: 'Explore ashrams, waterfalls, temples, and Ganga Aarti.',
  },
];

export function CharDhamPage() {
  const { user, setAuthModalOpen, toggleBucketList } = useAuth();
  const navigate = useNavigate();

  const [destinations, setDestinations] = useState([]);
  const [loading, setLoading] = useState(true);

  // Interactive Yatra Planner State
  const [selectedIds, setSelectedIds] = useState([
    'rishikesh-uttarakhand',
    'yamunotri-dham',
    'gangotri-dham',
    'kedarnath-dham',
    'badrinath-dham',
  ]);
  const [startingCity, setStartingCity] = useState(STARTING_CITIES[3] || STARTING_CITIES[0]); // New Delhi or default
  const [travellers, setTravellers] = useState(2);
  const [departureDate, setDepartureDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 30);
    return d.toISOString().slice(0, 10);
  });
  const [returnDate, setReturnDate] = useState(() => {
    const d = new Date();
    d.setDate(d.getDate() + 39);
    return d.toISOString().slice(0, 10);
  });
  const [stayTier, setStayTier] = useState('mid'); // budget | mid | comfort
  const [transportMode, setTransportMode] = useState('shared'); // shared | private | heli
  const [stayHotel, setStayHotel] = useState('');
  const [saving, setSaving] = useState(false);
  const [saveMsg, setSaveMsg] = useState('');

  useEffect(() => {
    api
      .destinations({ section: 'rishikesh-chardham' })
      .then((res) => setDestinations(res.destinations || []))
      .finally(() => setLoading(false));
  }, []);

  const rishikesh = destinations.find((d) => d.id === 'rishikesh-uttarakhand');
  const dhams = destinations.filter((d) => d.id !== 'rishikesh-uttarakhand');

  const toggleDham = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id)
        ? prev.length > 1
          ? prev.filter((x) => x !== id)
          : prev
        : [...prev, id]
    );
  };

  const selectedStops = useMemo(() => {
    return selectedIds
      .map((id) => destinations.find((d) => d.id === id))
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
  }, [selectedIds, destinations]);

  // Budget Calculator (approximate estimate)
  const dayCount = useMemo(() => {
    const s = new Date(departureDate);
    const e = new Date(returnDate);
    if (Number.isNaN(s.getTime()) || Number.isNaN(e.getTime()) || e < s) return 10;
    return Math.max(1, Math.round((e - s) / (1000 * 60 * 60 * 24)) + 1);
  }, [departureDate, returnDate]);

  const budgetEstimate = useMemo(() => {
    const stayPerNight = stayTier === 'budget' ? 1500 : stayTier === 'comfort' ? 5500 : 2800;
    const foodPerPersonDay = 650;
    const transportPerDay = transportMode === 'shared' ? 1200 : transportMode === 'private' ? 4500 : 4500;
    const heliAddon = transportMode === 'heli' ? 15000 * travellers : 0;

    const stayCost = stayPerNight * Math.ceil(travellers / 2) * Math.max(dayCount - 1, 1);
    const foodCost = foodPerPersonDay * travellers * dayCount;
    const transportCost = transportPerDay * dayCount + heliAddon;
    return {
      stayCost,
      foodCost,
      transportCost,
      totalInr: stayCost + foodCost + transportCost,
    };
  }, [stayTier, transportMode, travellers, dayCount]);

  const googleMapsRouteUrl = useMemo(() => {
    if (selectedStops.length < 2) return '';
    const origin = `${selectedStops[0].lat},${selectedStops[0].lng}`;
    const dest = `${selectedStops[0].lat},${selectedStops[0].lng}`; // Return loop to Rishikesh
    const waypoints = selectedStops.slice(1).map((s) => `${s.lat},${s.lng}`).join('|');
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}&waypoints=${encodeURIComponent(waypoints)}`;
  }, [selectedStops]);

  const handleSaveYatraItinerary = async () => {
    if (!user) {
      setAuthModalOpen(true);
      return;
    }
    if (selectedStops.length === 0) return;
    setSaving(true);
    setSaveMsg('');
    try {
      const gen = generateSmartItinerary({
        stops: selectedStops,
        startingPoint: startingCity,
        includeReturnJourney: true,
        departureDate,
        returnDate,
        interests: ['Religious places', 'Nature', 'Cultural experiences'],
        travelStyle: 'Balanced Explorer',
        transportPreference: 'Private Car / Cab',
      });

      const res = await api.createTrip({
        tripName: `Sacred Char Dham Yatra (${selectedStops.length} Stops)`,
        startingLocation: startingCity,
        destinationId: selectedStops[0].id,
        stops: selectedStops,
        includeReturnJourney: true,
        travellers,
        departureDate,
        returnDate,
        travelStyle: 'Cultural & Heritage',
        transportPreference: 'Private Car / Cab',
        interests: ['Religious places', 'Nature', 'Cultural experiences'],
        stay: {
          hotelName: stayHotel || 'Rishikesh & Dham Yatra Stays',
          notes: `Estimated Yatra Budget: ~₹${budgetEstimate.totalInr.toLocaleString('en-IN')}`,
        },
        days: gen.days,
        distanceSummary: gen.distanceSummary,
      });

      setSaveMsg(`Saved "${res.trip.tripName}" to your profile!`);
      setTimeout(() => navigate(`/trip-planner?tripId=${res.trip.id}`), 900);
    } finally {
      setSaving(false);
    }
  };

  return (
    <div>
      {/* Spiritual Himalayan Hero */}
      <section className="hero-banner" style={{ minHeight: 360 }}>
        <div
          className="hero-banner-bg"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=80)',
          }}
        />
        <div
          className="hero-banner-overlay"
          style={{ background: 'linear-gradient(135deg, rgba(124,45,18,0.82), rgba(15,76,92,0.72))' }}
        />
        <div className="container hero-banner-content">
          <span className="badge" style={{ background: '#fef3c7', color: '#9a3412', marginBottom: 10 }}>
            UTTARAKHAND PILGRIMAGE
          </span>
          <h1 className="font-display" style={{ margin: 0, fontSize: 'clamp(2.2rem, 4.5vw, 3.4rem)' }}>
            Sacred Char Dham Yatra &amp; Rishikesh
          </h1>
          <p style={{ margin: '8px 0 0', maxWidth: 680, color: 'rgba(255,255,255,0.92)' }}>
            Explore 20 iconic landmarks in Rishikesh and plan your Himalayan pilgrimage across Yamunotri, Gangotri, Kedarnath, and Badrinath.
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 28, display: 'grid', gap: 28 }}>
        {/* Official Safety, Registration & Seasonal Disclaimer */}
        <div className="card card-pad" style={{ background: '#fffbeb', borderColor: '#fde68a', display: 'grid', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, color: '#92400e', fontWeight: 700 }}>
            <ShieldAlert size={18} /> Important Pilgrimage, Weather &amp; Registration Information
          </div>
          <p style={{ margin: 0, fontSize: '0.88rem', color: '#78350f' }}>
            <strong>Route &amp; Schedule Disclaimer:</strong> Actual Char Dham travel routes and schedules may vary depending on Himalayan road conditions, landslides, weather, seasonal winter closures, and official Uttarakhand administration arrangements. Always verify live temple opening/closing status before departure.
          </p>
          <div className="grid-3" style={{ fontSize: '0.84rem', color: '#78350f' }}>
            <div>
              <strong>Official Registration:</strong>{' '}
              <a href="https://registrationandtouristcare.uk.gov.in/" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', fontWeight: 600 }}>
                registrationandtouristcare.uk.gov.in
              </a>
            </div>
            <div>
              <strong>Official Heli Booking:</strong>{' '}
              <a href="https://www.heliyatra.irctc.co.in/" target="_blank" rel="noreferrer" style={{ textDecoration: 'underline', fontWeight: 600 }}>
                IRCTC HeliYatra Portal
              </a>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 5 }}>
              <PhoneCall size={14} /> <strong>Emergency:</strong> 112 (India) · 1364 (Uttarakhand Tourism)
            </div>
          </div>
        </div>

        {/* Interactive Char Dham Yatra Planner */}
        <section className="card card-pad" style={{ display: 'grid', gap: 18 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
            <div>
              <span className="badge badge-accent">INTERACTIVE PILGRIMAGE PLANNER</span>
              <h2 className="font-display" style={{ margin: '6px 0 0', fontSize: '2rem' }}>
                Char Dham Yatra Planner
              </h2>
              <p style={{ margin: '4px 0 0', fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                Suggested Circuit: <strong>Rishikesh → Yamunotri → Gangotri → Kedarnath → Badrinath → Rishikesh</strong>
              </p>
            </div>
            {googleMapsRouteUrl && (
              <a href={googleMapsRouteUrl} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                <ExternalLink size={14} /> View Complete Route on Google Maps
              </a>
            )}
          </div>

          {/* Dham Selection */}
          <div>
            <label className="label">Select Destinations for Your Yatra</label>
            <div className="pill-grid">
              {destinations.map((d) => {
                const active = selectedIds.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    className={`interest-pill ${active ? 'selected' : ''}`}
                    onClick={() => toggleDham(d.id)}
                  >
                    {d.name}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid-4">
            <div>
              <label className="label">Starting Location</label>
              <select
                className="select"
                value={startingCity.name}
                onChange={(e) => {
                  const found = STARTING_CITIES.find((c) => c.name === e.target.value);
                  if (found) setStartingCity(found);
                }}
              >
                {STARTING_CITIES.map((c) => (
                  <option key={c.name} value={c.name}>{c.name}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Departure Date</label>
              <input type="date" className="input" value={departureDate} onChange={(e) => setDepartureDate(e.target.value)} />
            </div>
            <div>
              <label className="label">Return Date</label>
              <input type="date" className="input" value={returnDate} min={departureDate} onChange={(e) => setReturnDate(e.target.value)} />
            </div>
            <div>
              <label className="label">Travellers</label>
              <input type="number" min={1} max={30} className="input" value={travellers} onChange={(e) => setTravellers(Number(e.target.value) || 1)} />
            </div>
          </div>

          {/* Budget Estimator & Stay */}
          <div className="grid-3" style={{ background: 'var(--surface-muted)', padding: 16, borderRadius: 12 }}>
            <div>
              <label className="label">Accommodation Tier</label>
              <select className="select" value={stayTier} onChange={(e) => setStayTier(e.target.value)}>
                <option value="budget">Budget Dharamshala / Guesthouse</option>
                <option value="mid">Mid-Range Hotels &amp; GMVN</option>
                <option value="comfort">Comfort Resort / Cottage</option>
              </select>
            </div>
            <div>
              <label className="label">Transport Mode</label>
              <select className="select" value={transportMode} onChange={(e) => setTransportMode(e.target.value)}>
                <option value="shared">Shared Tempo / Bus</option>
                <option value="private">Private SUV / Sedan</option>
                <option value="heli">Private Car + Kedarnath Helicopter Est.</option>
              </select>
            </div>
            <div>
              <label className="label">Preferred Stay / Hotel Notes</label>
              <input className="input" value={stayHotel} onChange={(e) => setStayHotel(e.target.value)} placeholder="e.g. GMVN Tourist Rest House" />
            </div>
          </div>

          <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 14, padding: '14px 16px', border: '1px solid var(--border)', borderRadius: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <Calculator size={20} color="var(--primary)" />
              <div>
                <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
                  Approximate Budget Estimate ({dayCount} days · {travellers} traveller(s))
                </div>
                <strong style={{ fontSize: '1.25rem', color: 'var(--primary)' }}>
                  ~₹{budgetEstimate.totalInr.toLocaleString('en-IN')}
                </strong>{' '}
                <span style={{ fontSize: '0.8rem', color: 'var(--ink-subtle)' }}>
                  (Stay ₹{budgetEstimate.stayCost.toLocaleString('en-IN')} · Food ₹{budgetEstimate.foodCost.toLocaleString('en-IN')} · Transport ₹{budgetEstimate.transportCost.toLocaleString('en-IN')})
                </span>
              </div>
            </div>

            <div style={{ display: 'flex', gap: 10 }}>
              <button type="button" onClick={handleSaveYatraItinerary} disabled={saving} className="btn btn-accent">
                <Save size={16} />
                <span>{saving ? 'Saving...' : 'Save Yatra Itinerary to Profile'}</span>
              </button>
              <Link to="/trip-planner?destination=rishikesh-uttarakhand" className="btn btn-outline">
                <Route size={16} /> Open Full Editor
              </Link>
            </div>
          </div>

          {saveMsg && (
            <div style={{ padding: '10px 14px', borderRadius: 8, background: 'var(--success-soft)', color: 'var(--success)', fontWeight: 500 }}>
              {saveMsg}
            </div>
          )}
        </section>

        {/* Char Dham Yatra Package Explorer */}
        <section>
          <h2 className="font-display" style={{ margin: '0 0 14px', fontSize: '1.9rem' }}>
            Char Dham Yatra Package Explorer
          </h2>
          <div className="grid-3">
            {CHAR_DHAM_PACKAGES.map((pkg) => (
              <div key={pkg.name} className="card card-pad" style={{ display: 'grid', gap: 8 }}>
                <span className="badge badge-primary" style={{ justifySelf: 'start' }}>{pkg.days} Days · {pkg.style}</span>
                <h3 style={{ margin: 0, fontSize: '1.12rem' }}>{pkg.name}</h3>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>{pkg.route}</div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-subtle)' }}>{pkg.note}</div>
                <div style={{ fontWeight: 600, color: 'var(--accent)', fontSize: '0.92rem' }}>
                  Est. ~₹{pkg.estPerPersonInr.toLocaleString('en-IN')} / person
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Four Sacred Dhams & Their Sub-Attractions */}
        {!loading && (
          <section style={{ display: 'grid', gap: 20 }}>
            <div>
              <span className="badge badge-accent">SACRED CHAR DHAM YATRA</span>
              <h2 className="font-display" style={{ margin: '6px 0 0', fontSize: '2.1rem' }}>
                The Four Sacred Himalayan Dhams
              </h2>
            </div>

            <div className="grid-2">
              {dhams.map((dham) => {
                const inBucket = user?.bucketList?.includes(dham.id);
                return (
                  <article key={dham.id} className="card dest-card">
                    <div className="dest-card-img-wrap" style={{ height: 210 }}>
                      <img src={dham.heroImage} alt={dham.name} className="dest-card-img" />
                      <button
                        type="button"
                        onClick={() => toggleBucketList(dham.id, 'bucketList')}
                        className="btn btn-sm"
                        style={{
                          position: 'absolute',
                          top: 12,
                          right: 12,
                          background: inBucket ? 'var(--accent)' : 'rgba(255,255,255,0.92)',
                          color: inBucket ? '#fff' : 'var(--ink)',
                        }}
                      >
                        <Bookmark size={14} fill={inBucket ? 'currentColor' : 'none'} />
                        <span>{inBucket ? 'Saved' : 'Bucket List'}</span>
                      </button>
                    </div>
                    <div className="card-pad" style={{ display: 'grid', gap: 10 }}>
                      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <h3 style={{ margin: 0, fontSize: '1.3rem' }}>{dham.name}</h3>
                        <span className="badge badge-warning">
                          <AlertTriangle size={12} /> Seasonal
                        </span>
                      </div>
                      <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{dham.description}</p>
                      <div style={{ fontSize: '0.82rem', color: 'var(--ink-subtle)', display: 'flex', gap: 12, flexWrap: 'wrap' }}>
                        <span><Calendar size={13} style={{ verticalAlign: 'middle' }} /> {dham.bestTimeToVisit}</span>
                        <span><MapPin size={13} style={{ verticalAlign: 'middle' }} /> {dham.state}</span>
                      </div>
                      <div style={{ padding: 12, background: 'var(--surface-muted)', borderRadius: 10 }}>
                        <strong style={{ fontSize: '0.84rem' }}>Sacred Sites Included ({dham.attractions.length}):</strong>
                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>
                          {dham.attractions.map((a) => (
                            <span key={a.id} className="badge" style={{ background: '#fff' }}>
                              {a.name}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div style={{ display: 'flex', gap: 8 }}>
                        <Link to={`/destinations/${dham.id}`} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                          View Details
                        </Link>
                        <Link to={`/trip-planner?destination=${dham.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                          Plan Dham Trip
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          </section>
        )}

        {/* Rishikesh 20 Attractions */}
        {rishikesh && (
          <section style={{ display: 'grid', gap: 16 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 12 }}>
              <div>
                <span className="badge badge-primary">RISHIKESH – EXPLORE DESTINATIONS</span>
                <h2 className="font-display" style={{ margin: '6px 0 0', fontSize: '2.1rem' }}>
                  20 Must-Visit Places in Rishikesh
                </h2>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button
                  type="button"
                  onClick={() => toggleBucketList(rishikesh.id, 'bucketList')}
                  className="btn btn-outline btn-sm"
                >
                  <Bookmark size={14} /> {user?.bucketList?.includes(rishikesh.id) ? 'Rishikesh Saved' : 'Save Rishikesh'}
                </button>
                <Link to={`/trip-planner?destination=${rishikesh.id}`} className="btn btn-primary btn-sm">
                  Plan Rishikesh Trip
                </Link>
              </div>
            </div>

            <div className="grid-4">
              {rishikesh.attractions.map((a) => (
                <article key={a.id} className="card dest-card">
                  <div className="dest-card-img-wrap" style={{ height: 145 }}>
                    <img src={a.image} alt={a.name} className="dest-card-img" />
                  </div>
                  <div className="card-pad" style={{ padding: 14, display: 'grid', gap: 6 }}>
                    <span className="badge badge-primary" style={{ justifySelf: 'start' }}>{a.category}</span>
                    <strong style={{ fontSize: '0.98rem' }}>{a.name}</strong>
                    <span style={{ fontSize: '0.8rem', color: 'var(--ink-muted)' }}>{a.description}</span>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 4, fontSize: '0.76rem', color: 'var(--ink-subtle)' }}>
                      <span>~{a.durationMinutes} min</span>
                      <a
                        href={`https://www.google.com/maps/search/?api=1&query=${a.lat},${a.lng}`}
                        target="_blank"
                        rel="noreferrer"
                        style={{ color: 'var(--primary)', fontWeight: 600 }}
                      >
                        Maps ↗
                      </a>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
