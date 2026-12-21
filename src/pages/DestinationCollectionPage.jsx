import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowDownAZ, Compass, ExternalLink, Info, MapPin, Search } from 'lucide-react';
import { api } from '../services/api.js';
import { DestinationCard } from '../components/DestinationCard.jsx';
import { haversineKm } from '../../shared/tripEngine.js';

const SECTION_CONFIG = {
  'spiritual-india': {
    badge: 'SACRED PILGRIMAGE',
    title: 'Hindu Spiritual Destinations in India',
    subtitle: 'Explore the 12 sacred Jyotirlingas and revered temples from Kedarnath and Kashi to Madurai and Puri.',
    heroImage: 'https://images.unsplash.com/photo-1582510003544-4d00b7f74220?auto=format&fit=crop&w=1800&q=80',
    theme: 'spiritual',
    accentBg: 'linear-gradient(135deg, rgba(154,52,18,0.88), rgba(180,83,9,0.72))',
  },
  mumbai: {
    badge: 'EXPLORE MUMBAI',
    title: 'Mumbai — City of Dreams & Coastal Landmarks',
    subtitle: 'From Gateway of India and Marine Drive to Elephanta Caves, Kanheri, and Juhu Beach.',
    heroImage: 'https://images.unsplash.com/photo-1529253355930-ddbe423a2ac7?auto=format&fit=crop&w=1800&q=80',
    theme: 'mumbai',
    accentBg: 'linear-gradient(135deg, rgba(15,76,92,0.86), rgba(30,58,138,0.72))',
  },
  'international-special': {
    badge: 'EXPLORE INTERNATIONAL DESTINATIONS',
    title: 'Bhutan, Tibet & Shanghai — Global Discovery',
    subtitle: 'Himalayan monasteries, high-altitude sacred lakes, and Shanghai’s illuminated skyline.',
    heroImage: 'https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1800&q=80',
    theme: 'default',
    accentBg: 'linear-gradient(135deg, rgba(16,24,39,0.85), rgba(15,76,92,0.75))',
  },
};

const COUNTRY_HIGHLIGHTS = [
  {
    flag: '🇧🇹',
    name: 'Bhutan',
    id: 'bhutan-thunder-dragon',
    intro: '15 places including Tiger’s Nest, Punakha Dzong, Dochula Pass, and Phobjikha Valley.',
    image: 'https://images.unsplash.com/photo-1544735716-392fe2489ffa?auto=format&fit=crop&w=1000&q=80',
  },
  {
    flag: '🏔️',
    name: 'Tibet',
    id: 'tibet-lhasa-kailash',
    intro: '15 places including Potala Palace, Jokhang, Yamdrok Lake, Everest North Base Camp & Mt. Kailash.',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?auto=format&fit=crop&w=1000&q=80',
  },
  {
    flag: '🇨🇳',
    name: 'Shanghai, China',
    id: 'shanghai-china',
    intro: '18 places including The Bund, Shanghai Tower, Yu Garden, Disneyland & Zhujiajiao Water Town.',
    image: 'https://images.unsplash.com/photo-1548919973-5cef591cdbc9?auto=format&fit=crop&w=1000&q=80',
  },
  {
    flag: '🇮🇳',
    name: 'India',
    link: '/spiritual-india',
    intro: 'Explore Hindu Spiritual India, Rishikesh & Char Dham Yatra, Mumbai, and South India.',
    image: 'https://images.unsplash.com/photo-1564507592333-c60657eea523?auto=format&fit=crop&w=1000&q=80',
  },
];

export function DestinationCollectionPage({ section }) {
  const cfg = SECTION_CONFIG[section] || SECTION_CONFIG['spiritual-india'];
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState('');
  const [stateFilter, setStateFilter] = useState('All');
  const [categoryFilter, setCategoryFilter] = useState('All');
  const [sortAZ, setSortAZ] = useState(false);
  const [nearbyAnchor, setNearbyAnchor] = useState('');

  useEffect(() => {
    let active = true;
    setLoading(true);
    setStateFilter('All');
    setCategoryFilter('All');
    setSearch('');
    setNearbyAnchor('');
    api
      .destinations({ section })
      .then((res) => {
        if (active) setItems(res.destinations || []);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [section]);

  const states = useMemo(
    () => ['All', ...Array.from(new Set(items.map((d) => d.state).filter(Boolean)))],
    [items]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(items.map((d) => d.category).filter(Boolean)))],
    [items]
  );

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    let list = items.filter((d) => {
      const okState = stateFilter === 'All' || d.state === stateFilter;
      const okCat = categoryFilter === 'All' || d.category === categoryFilter;
      const okQ =
        !q ||
        d.name.toLowerCase().includes(q) ||
        (d.city || '').toLowerCase().includes(q) ||
        (d.state || '').toLowerCase().includes(q) ||
        (d.description || '').toLowerCase().includes(q);
      return okState && okCat && okQ;
    });

    if (nearbyAnchor) {
      const anchor = items.find((d) => d.id === nearbyAnchor);
      if (anchor) {
        list = [...list].sort(
          (a, b) => haversineKm(anchor.coordinates, a.coordinates) - haversineKm(anchor.coordinates, b.coordinates)
        );
      }
    } else if (sortAZ) {
      list = [...list].sort((a, b) => a.name.localeCompare(b.name));
    }

    return list;
  }, [items, search, stateFilter, categoryFilter, sortAZ, nearbyAnchor]);

  const multiPlaceMapsUrl = useMemo(() => {
    const top = filtered.slice(0, 6);
    if (top.length < 2) return '';
    const origin = `${top[0].coordinates.lat},${top[0].coordinates.lng}`;
    const dest = `${top[top.length - 1].coordinates.lat},${top[top.length - 1].coordinates.lng}`;
    const waypoints = top
      .slice(1, -1)
      .map((p) => `${p.coordinates.lat},${p.coordinates.lng}`)
      .join('|');
    return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${dest}${waypoints ? `&waypoints=${encodeURIComponent(waypoints)}` : ''}`;
  }, [filtered]);

  return (
    <div>
      {/* Section Hero */}
      <section className="hero-banner" style={{ minHeight: 310 }}>
        <div className="hero-banner-bg" style={{ backgroundImage: `url(${cfg.heroImage})` }} />
        <div className="hero-banner-overlay" style={{ background: cfg.accentBg }} />
        <div className="container hero-banner-content">
          <span className="badge" style={{ background: 'rgba(255,255,255,0.2)', color: '#fff', marginBottom: 10 }}>
            {cfg.badge}
          </span>
          <h1 className="font-display" style={{ margin: 0, fontSize: 'clamp(2.1rem, 4vw, 3.2rem)' }}>
            {cfg.title}
          </h1>
          <p style={{ margin: '8px 0 0', maxWidth: 680, color: 'rgba(255,255,255,0.9)' }}>
            {cfg.subtitle}
          </p>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 28, display: 'grid', gap: 22 }}>
        {/* Country highlight cards for International Destinations */}
        {section === 'international-special' && (
          <>
            <div className="grid-4">
              {COUNTRY_HIGHLIGHTS.map((c) => (
                <div key={c.name} className="card dest-card">
                  <div className="dest-card-img-wrap" style={{ height: 150 }}>
                    <img src={c.image} alt={c.name} className="dest-card-img" />
                  </div>
                  <div className="card-pad" style={{ display: 'grid', gap: 6 }}>
                    <strong style={{ fontSize: '1.1rem' }}>
                      {c.flag} {c.name}
                    </strong>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-muted)' }}>{c.intro}</p>
                    <Link
                      to={c.link || `/destinations/${c.id}`}
                      className="btn btn-outline btn-sm"
                      style={{ marginTop: 6 }}
                    >
                      Explore {c.name}
                    </Link>
                  </div>
                </div>
              ))}
            </div>

            <div className="card card-pad" style={{ background: 'var(--warning-soft)', borderColor: '#fde68a', display: 'flex', gap: 10, alignItems: 'flex-start' }}>
              <Info size={18} color="var(--warning)" style={{ flexShrink: 0, marginTop: 2 }} />
              <div style={{ fontSize: '0.86rem', color: 'var(--warning)' }}>
                <strong>International Visa, Permit &amp; Border Notice:</strong> Bhutan requires a visa/entry permit and Sustainable Development Fee; Tibet requires both a Chinese Visa and an official Tibet Travel Permit arranged through an authorized agency; China visa/transit rules apply for Shanghai. International border crossings are subject to official regulations.
              </div>
            </div>
          </>
        )}

        {/* Search, Filter & Map Controls */}
        <div className="card card-pad" style={{ display: 'grid', gap: 14 }}>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
            <div style={{ position: 'relative', flex: '1 1 260px' }}>
              <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--ink-subtle)' }} />
              <input
                className="input"
                style={{ paddingLeft: 38 }}
                placeholder="Search destinations by name, city, or state..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </div>

            {states.length > 2 && (
              <select className="select" style={{ width: 'auto' }} value={stateFilter} onChange={(e) => setStateFilter(e.target.value)}>
                {states.map((s) => (
                  <option key={s} value={s}>{s === 'All' ? 'All States / Regions' : s}</option>
                ))}
              </select>
            )}

            <select className="select" style={{ width: 'auto' }} value={categoryFilter} onChange={(e) => setCategoryFilter(e.target.value)}>
              {categories.map((c) => (
                <option key={c} value={c}>{c === 'All' ? 'All Categories' : c}</option>
              ))}
            </select>

            <select className="select" style={{ width: 'auto' }} value={nearbyAnchor} onChange={(e) => setNearbyAnchor(e.target.value)}>
              <option value="">Discover Nearby To...</option>
              {items.map((d) => (
                <option key={d.id} value={d.id}>{d.name}</option>
              ))}
            </select>

            <button
              type="button"
              className={`btn btn-sm ${sortAZ ? 'btn-primary' : 'btn-outline'}`}
              onClick={() => {
                setSortAZ((v) => !v);
                setNearbyAnchor('');
              }}
            >
              <ArrowDownAZ size={15} /> A–Z
            </button>

            {multiPlaceMapsUrl && (
              <a href={multiPlaceMapsUrl} target="_blank" rel="noreferrer" className="btn btn-outline btn-sm">
                <ExternalLink size={14} /> Route on Google Maps
              </a>
            )}
          </div>
        </div>

        {/* Results */}
        {loading ? (
          <div className="card card-pad" style={{ color: 'var(--ink-muted)' }}>Loading destinations from database...</div>
        ) : filtered.length === 0 ? (
          <div className="card card-pad" style={{ textAlign: 'center', padding: 36 }}>
            <Compass size={32} color="var(--primary)" style={{ margin: '0 auto 10px' }} />
            <h3 style={{ margin: '0 0 6px' }}>No matching destinations</h3>
            <p style={{ margin: 0, color: 'var(--ink-muted)' }}>Try clearing your search or state/category filters.</p>
          </div>
        ) : (
          <>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
              <span>Showing <strong>{filtered.length}</strong> destination(s)</span>
              <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                <MapPin size={14} /> Stored dynamically in DreamMap database
              </span>
            </div>
            <div className="grid-3">
              {filtered.map((dest) => (
                <DestinationCard key={dest.id} dest={dest} theme={cfg.theme} />
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
