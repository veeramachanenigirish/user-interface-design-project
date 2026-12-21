import React, { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, Bookmark, CheckCircle2, Clock, ExternalLink, Info, MapPin, Route, Utensils } from 'lucide-react';
import { getDestinationById } from '../../shared/destinations.js';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

export function DestinationDetailPage() {
  const { id } = useParams();
  const [dest, setDest] = useState(() => getDestinationById(id));
  const { user, toggleBucketList } = useAuth();

  useEffect(() => {
    const local = getDestinationById(id);
    if (local) setDest(local);
    api
      .destination(id)
      .then((res) => {
        if (res.destination) setDest(res.destination);
      })
      .catch(() => {});
  }, [id]);

  if (!dest) {
    return (
      <div className="container" style={{ paddingTop: 48 }}>
        <h1>Destination not found</h1>
        <Link to="/explore" className="btn btn-outline">Back to Explore</Link>
      </div>
    );
  }

  const inBucket = user?.bucketList?.includes(dest.id);
  const visited = user?.visitedDestinations?.includes(dest.id);

  return (
    <div>
      <section className="hero-banner" style={{ minHeight: 380 }}>
        <div className="hero-banner-bg" style={{ backgroundImage: `url(${dest.heroImage})` }} />
        <div className="hero-banner-overlay" />
        <div className="container hero-banner-content">
          <Link to="/explore" style={{ display: 'inline-flex', alignItems: 'center', gap: 6, color: 'rgba(255,255,255,0.85)', fontSize: '0.9rem', marginBottom: 14 }}>
            <ArrowLeft size={16} /> Back to Explore Destinations
          </Link>
          <h1 className="font-display" style={{ margin: 0, fontSize: 'clamp(2.3rem, 4.5vw, 3.5rem)' }}>
            {dest.name}
          </h1>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, alignItems: 'center', marginTop: 8, color: 'rgba(255,255,255,0.9)' }}>
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
              <MapPin size={16} /> {dest.state}, {dest.country}
            </span>
            <span>Best time: {dest.bestTimeToVisit}</span>
            <span>Currency: {dest.currency}</span>
          </div>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, marginTop: 20 }}>
            <Link to={`/trip-planner?destination=${dest.id}`} className="btn btn-accent">
              <Route size={16} />
              <span>Plan a Trip to {dest.name}</span>
            </Link>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${dest.coordinates?.lat},${dest.coordinates?.lng}`}
              target="_blank"
              rel="noreferrer"
              className="btn btn-outline"
              style={{ background: 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}
            >
              <ExternalLink size={16} />
              <span>Google Maps</span>
            </a>
            <button
              type="button"
              onClick={() => toggleBucketList(dest.id, 'bucketList')}
              className="btn btn-outline"
              style={{ background: inBucket ? '#fff' : 'rgba(255,255,255,0.14)', color: inBucket ? 'var(--primary)' : '#fff', borderColor: 'rgba(255,255,255,0.4)' }}
            >
              <Bookmark size={16} fill={inBucket ? 'currentColor' : 'none'} />
              <span>{inBucket ? 'In Bucket List' : 'Add to Bucket List'}</span>
            </button>
            <button
              type="button"
              onClick={() => toggleBucketList(dest.id, 'visited')}
              className="btn btn-outline"
              style={{ background: visited ? 'var(--success)' : 'rgba(255,255,255,0.14)', color: '#fff', borderColor: 'rgba(255,255,255,0.4)' }}
            >
              <CheckCircle2 size={16} />
              <span>{visited ? 'Visited' : 'Mark as Visited'}</span>
            </button>
          </div>
        </div>
      </section>

      <div className="container" style={{ paddingTop: 34, display: 'grid', gap: 28 }}>
        {(dest.permitInfo || dest.advisory) && (
          <div className="card card-pad" style={{ background: 'var(--warning-soft)', borderColor: '#fde68a', display: 'grid', gap: 6 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 700, color: 'var(--warning)' }}>
              <Info size={17} /> Travel Permit, Visa &amp; Safety Advisory
            </div>
            {dest.permitInfo && <div style={{ fontSize: '0.9rem', color: 'var(--warning)' }}><strong>Permits / Visa:</strong> {dest.permitInfo}</div>}
            {dest.advisory && <div style={{ fontSize: '0.9rem', color: 'var(--warning)' }}><strong>Advisory:</strong> {dest.advisory}</div>}
          </div>
        )}

        <div className="card card-pad">
          <h2 className="font-display" style={{ margin: '0 0 8px', fontSize: '1.8rem' }}>Overview &amp; Local Tips</h2>
          <p style={{ margin: '0 0 10px', color: 'var(--ink-muted)' }}>{dest.description}</p>
          {(dest.visitDuration || dest.approxBudget) && (
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 16, fontSize: '0.88rem', marginBottom: 12, color: 'var(--ink)' }}>
              {dest.visitDuration && <span><strong>Suggested Duration:</strong> {dest.visitDuration}</span>}
              {dest.approxBudget && <span><strong>Approx. Budget:</strong> {dest.approxBudget}</span>}
            </div>
          )}
          <ul style={{ margin: 0, paddingLeft: 20, color: 'var(--ink-muted)', display: 'grid', gap: 6 }}>
            {dest.travelTips.map((tip) => (
              <li key={tip}>{tip}</li>
            ))}
          </ul>
        </div>

        <div>
          <h2 className="font-display" style={{ margin: '0 0 16px', fontSize: '1.9rem' }}>
            Famous Attractions ({dest.attractions.length})
          </h2>
          <div className="grid-3">
            {dest.attractions.map((attr) => (
              <article key={attr.id} className="card dest-card">
                <div className="dest-card-img-wrap" style={{ height: 170 }}>
                  <img src={attr.image} alt={attr.name} className="dest-card-img" />
                </div>
                <div className="card-pad" style={{ display: 'grid', gap: 6 }}>
                  <span className="badge badge-primary" style={{ justifySelf: 'start' }}>{attr.category}</span>
                  <h3 style={{ margin: 0, fontSize: '1.08rem' }}>{attr.name}</h3>
                  <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{attr.description}</p>
                  <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: '0.8rem', color: 'var(--ink-subtle)', marginTop: 4 }}>
                    <Clock size={13} />
                    <span>{attr.openingHours}</span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="grid-2">
          <div className="card card-pad">
            <h3 className="font-display" style={{ margin: '0 0 12px', fontSize: '1.6rem', display: 'flex', alignItems: 'center', gap: 8 }}>
              <Utensils size={18} color="var(--accent)" /> Famous Local Food
            </h3>
            <div style={{ display: 'grid', gap: 10 }}>
              {dest.localFoods.map((food) => (
                <div key={food.name} style={{ paddingBottom: 10, borderBottom: '1px solid var(--border)' }}>
                  <strong>{food.name}</strong>
                  <div style={{ fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{food.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="card card-pad">
            <h3 className="font-display" style={{ margin: '0 0 12px', fontSize: '1.6rem' }}>
              Popular Local Experiences
            </h3>
            <ul style={{ margin: 0, paddingLeft: 18, display: 'grid', gap: 8, color: 'var(--ink-muted)' }}>
              {dest.localExperiences.map((exp) => (
                <li key={exp}>{exp}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
