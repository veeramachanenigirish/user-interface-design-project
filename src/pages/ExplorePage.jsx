import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, Globe, MapPin, Route, Search } from 'lucide-react';
import { DESTINATIONS } from '../../shared/destinations.js';
import { useAuth } from '../context/AuthContext.jsx';

const PAGE_SIZE = 9;

export function ExplorePage() {
  const { user, toggleBucketList } = useAuth();
  const [query, setQuery] = useState('');
  const [region, setRegion] = useState('All');
  const [category, setCategory] = useState('All');
  const [visibleCount, setVisibleCount] = useState(PAGE_SIZE);

  const exploreDestinations = useMemo(
    () => DESTINATIONS.filter((d) => d.section !== 'mumbai'),
    []
  );

  const regions = useMemo(
    () => ['All', ...Array.from(new Set(exploreDestinations.map((d) => d.region)))],
    [exploreDestinations]
  );

  const categories = useMemo(
    () => ['All', ...Array.from(new Set(exploreDestinations.map((d) => d.category)))],
    [exploreDestinations]
  );

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return exploreDestinations.filter((d) => {
      const matchesRegion = region === 'All' || d.region === region;
      const matchesCat = category === 'All' || d.category === category;
      const matchesQuery =
        !q ||
        d.name.toLowerCase().includes(q) ||
        d.country.toLowerCase().includes(q) ||
        d.state.toLowerCase().includes(q) ||
        d.tagline.toLowerCase().includes(q);
      return matchesRegion && matchesCat && matchesQuery;
    });
  }, [exploreDestinations, query, region, category]);

  const visibleDestinations = filtered.slice(0, visibleCount);

  return (
    <div className="container" style={{ paddingTop: 36 }}>
      <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'flex-end', gap: 12, marginBottom: 24 }}>
        <div>
          <span className="badge badge-primary" style={{ marginBottom: 8 }}>EXPLORE WORLDWIDE DESTINATIONS</span>
          <h1 className="font-display" style={{ margin: 0, fontSize: '2.6rem' }}>
            Curated Places Across {regions.length - 1} Regions
          </h1>
          <p style={{ margin: '6px 0 0', color: 'var(--ink-muted)' }}>
            Browse {exploreDestinations.length} destinations with verified coordinates, or search any place worldwide inside the Trip Planner.
          </p>
        </div>
        <Link to="/trip-planner" className="btn btn-primary">
          <Globe size={16} /> Worldwide Trip Planner
        </Link>
      </div>

      <div className="card card-pad" style={{ marginBottom: 24, display: 'grid', gap: 14 }}>
        <div style={{ position: 'relative' }}>
          <Search size={16} style={{ position: 'absolute', left: 12, top: 12, color: 'var(--ink-subtle)' }} />
          <input
            className="input"
            style={{ paddingLeft: 38 }}
            placeholder="Search by city, state, country, or vibe (e.g. Vijayawada, Switzerland, Tokyo, Beaches)..."
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setVisibleCount(PAGE_SIZE);
            }}
          />
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-subtle)', marginRight: 4 }}>Region:</span>
          {regions.map((r) => (
            <button
              key={r}
              type="button"
              className={`interest-pill ${region === r ? 'selected' : ''}`}
              onClick={() => {
                setRegion(r);
                setVisibleCount(PAGE_SIZE);
              }}
            >
              {r}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <span style={{ fontSize: '0.8rem', fontWeight: 600, color: 'var(--ink-subtle)', marginRight: 4 }}>Style:</span>
          {categories.slice(0, 10).map((cat) => (
            <button
              key={cat}
              type="button"
              className={`interest-pill ${category === cat ? 'selected' : ''}`}
              onClick={() => {
                setCategory(cat);
                setVisibleCount(PAGE_SIZE);
              }}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-3">
        {visibleDestinations.map((dest) => {
          const inBucket = user?.bucketList?.includes(dest.id);
          const visited = user?.visitedDestinations?.includes(dest.id);
          return (
            <article key={dest.id} className="card dest-card">
              <div className="dest-card-img-wrap">
                <img src={dest.heroImage} alt={dest.name} className="dest-card-img" />
                <div style={{ position: 'absolute', top: 12, right: 12, display: 'flex', gap: 6 }}>
                  <button
                    type="button"
                    onClick={() => toggleBucketList(dest.id, 'bucketList')}
                    className="btn btn-sm"
                    style={{
                      background: inBucket ? 'var(--accent)' : 'rgba(255,255,255,0.92)',
                      color: inBucket ? '#fff' : 'var(--ink)',
                    }}
                  >
                    <Bookmark size={14} fill={inBucket ? 'currentColor' : 'none'} />
                    <span>{inBucket ? 'In Bucket List' : 'Save'}</span>
                  </button>
                </div>
                {visited && (
                  <span className="badge badge-success" style={{ position: 'absolute', bottom: 12, left: 12 }}>
                    <CheckCircle2 size={13} /> Visited
                  </span>
                )}
              </div>

              <div className="card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span className="badge badge-primary">{dest.category}</span>
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-subtle)' }}>
                    {dest.region}
                  </span>
                </div>
                <h2 style={{ margin: 0, fontSize: '1.25rem' }}>{dest.name}</h2>
                <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                  <MapPin size={14} />
                  <span>{dest.city}, {dest.state}, {dest.country}</span>
                </div>
                <p style={{ margin: '4px 0 10px', fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                  {dest.description}
                </p>
                <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                  <Link to={`/destinations/${dest.id}`} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                    View Details
                  </Link>
                  <Link to={`/trip-planner?destination=${dest.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                    <Route size={14} />
                    <span>Plan Trip</span>
                  </Link>
                </div>
              </div>
            </article>
          );
        })}
      </div>

      {visibleCount < filtered.length && (
        <div style={{ textAlign: 'center', marginTop: 28 }}>
          <button
            type="button"
            className="btn btn-outline"
            onClick={() => setVisibleCount((c) => c + PAGE_SIZE)}
          >
            Load More Destinations ({filtered.length - visibleCount} remaining)
          </button>
        </div>
      )}
    </div>
  );
}
