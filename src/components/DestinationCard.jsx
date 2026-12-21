import React from 'react';
import { Link } from 'react-router-dom';
import { Bookmark, CheckCircle2, ExternalLink, MapPin, Route } from 'lucide-react';
import { useAuth } from '../context/AuthContext.jsx';

export function DestinationCard({ dest, theme = 'default' }) {
  const { user, toggleBucketList } = useAuth();
  const inBucket = user?.bucketList?.includes(dest.id);
  const visited = user?.visitedDestinations?.includes(dest.id);
  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${dest.coordinates?.lat},${dest.coordinates?.lng}`;

  const badgeStyle =
    theme === 'spiritual'
      ? { background: '#fef3c7', color: '#9a3412' }
      : theme === 'mumbai'
        ? { background: '#e0f2fe', color: '#075985' }
        : undefined;

  return (
    <article className="card dest-card">
      <div className="dest-card-img-wrap">
        <img src={dest.heroImage} alt={dest.name} className="dest-card-img" />
        <button
          type="button"
          onClick={() => toggleBucketList(dest.id, 'bucketList')}
          className="btn btn-sm"
          style={{
            position: 'absolute',
            top: 12,
            right: 12,
            background: inBucket ? 'var(--accent)' : 'rgba(255,255,255,0.94)',
            color: inBucket ? '#fff' : 'var(--ink)',
          }}
        >
          <Bookmark size={14} fill={inBucket ? 'currentColor' : 'none'} />
          <span>{inBucket ? 'In Bucket List' : 'Add to Bucket List'}</span>
        </button>
        {visited && (
          <span className="badge badge-success" style={{ position: 'absolute', bottom: 12, left: 12 }}>
            <CheckCircle2 size={13} /> Visited
          </span>
        )}
      </div>

      <div className="card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
          <span className="badge badge-primary" style={badgeStyle}>
            {dest.category}
          </span>
          {dest.subGroup && (
            <span style={{ fontSize: '0.75rem', color: 'var(--ink-subtle)', fontWeight: 500 }}>
              {dest.subGroup}
            </span>
          )}
        </div>

        <h3 style={{ margin: 0, fontSize: '1.18rem' }}>{dest.name}</h3>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
          <MapPin size={14} />
          <span>
            {[dest.city, dest.state, dest.country].filter(Boolean).join(', ')}
          </span>
        </div>

        <p style={{ margin: '2px 0 8px', fontSize: '0.88rem', color: 'var(--ink-muted)', flex: 1 }}>
          {dest.description}
        </p>

        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, marginTop: 'auto' }}>
          <Link to={`/destinations/${dest.id}`} className="btn btn-outline btn-sm">
            View Details
          </Link>
          <Link to={`/trip-planner?destination=${dest.id}`} className="btn btn-primary btn-sm">
            <Route size={14} />
            <span>Plan a Trip</span>
          </Link>
          <a
            href={mapsUrl}
            target="_blank"
            rel="noreferrer"
            className="btn btn-ghost btn-sm"
            style={{ gridColumn: 'span 2', border: '1px solid var(--border)' }}
          >
            <ExternalLink size={13} />
            <span>Google Maps Location</span>
          </a>
        </div>
      </div>
    </article>
  );
}
