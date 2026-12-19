import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, MapPin, Route, Trash2 } from 'lucide-react';
import { DESTINATIONS } from '../../shared/destinations.js';
import { useAuth } from '../context/AuthContext.jsx';

export function BucketListPage() {
  const { user, setAuthModalOpen, toggleBucketList } = useAuth();

  if (!user) {
    return (
      <div className="container" style={{ paddingTop: 48 }}>
        <div className="card card-pad" style={{ maxWidth: 540, margin: '0 auto', textAlign: 'center' }}>
          <Bookmark size={34} color="var(--accent)" style={{ margin: '0 auto 12px' }} />
          <h1 className="font-display" style={{ margin: '0 0 8px' }}>Your Travel Bucket List</h1>
          <p style={{ color: 'var(--ink-muted)' }}>
            Sign in to save dream destinations, mark places you have visited, and turn them directly into multi-day itineraries.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setAuthModalOpen(true)}>
            Sign In to View Bucket List
          </button>
        </div>
      </div>
    );
  }

  const savedDestinations = DESTINATIONS.filter((d) => user.bucketList?.includes(d.id));
  const visitedDestinations = DESTINATIONS.filter((d) => user.visitedDestinations?.includes(d.id));

  return (
    <div className="container" style={{ paddingTop: 36 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', flexWrap: 'wrap', gap: 14, marginBottom: 24 }}>
        <div>
          <span className="badge badge-accent" style={{ marginBottom: 8 }}>SAVED INSPIRATION</span>
          <h1 className="font-display" style={{ margin: 0, fontSize: '2.5rem' }}>My Bucket List</h1>
          <p style={{ margin: '4px 0 0', color: 'var(--ink-muted)' }}>
            {savedDestinations.length} saved destination(s) · {visitedDestinations.length} visited
          </p>
        </div>
        <Link to="/explore" className="btn btn-outline">Explore More Places</Link>
      </div>

      {savedDestinations.length === 0 ? (
        <div className="card card-pad" style={{ textAlign: 'center', padding: 40 }}>
          <h3 style={{ margin: '0 0 6px' }}>Your bucket list is empty</h3>
          <p style={{ color: 'var(--ink-muted)', marginBottom: 18 }}>
            Browse Explore Destinations and save places you want to visit next.
          </p>
          <Link to="/explore" className="btn btn-primary">Explore Destinations</Link>
        </div>
      ) : (
        <div className="grid-3">
          {savedDestinations.map((dest) => {
            const isVisited = user.visitedDestinations?.includes(dest.id);
            return (
              <article key={dest.id} className="card dest-card">
                <div className="dest-card-img-wrap" style={{ height: 180 }}>
                  <img src={dest.heroImage} alt={dest.name} className="dest-card-img" />
                </div>
                <div className="card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                  <h3 style={{ margin: 0 }}>{dest.name}</h3>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                    <MapPin size={14} /> {dest.state}, {dest.country}
                  </div>
                  <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 8 }}>
                    <Link to={`/trip-planner?destination=${dest.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                      <Route size={14} /> Plan Trip
                    </Link>
                    <button
                      type="button"
                      onClick={() => toggleBucketList(dest.id, 'visited')}
                      className="btn btn-outline btn-sm"
                      title="Toggle Visited"
                    >
                      <CheckCircle2 size={14} color={isVisited ? 'var(--success)' : 'currentColor'} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleBucketList(dest.id, 'bucketList')}
                      className="btn btn-danger-soft btn-sm"
                      title="Remove from Bucket List"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
