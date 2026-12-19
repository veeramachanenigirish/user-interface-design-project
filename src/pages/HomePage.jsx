import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Bookmark, Compass, MapPin, Route } from 'lucide-react';
import { DESTINATIONS } from '../../shared/destinations.js';
import { UpcomingJourneys } from '../components/UpcomingJourneys.jsx';
import { useAuth } from '../context/AuthContext.jsx';

export function HomePage() {
  const { user, toggleBucketList } = useAuth();
  const featured = DESTINATIONS.slice(0, 3);

  return (
    <div>
      {/* Editorial Hero */}
      <section className="hero-banner" style={{ minHeight: 460 }}>
        <div
          className="hero-banner-bg"
          style={{
            backgroundImage:
              'url(https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=1800&q=80)',
          }}
        />
        <div className="hero-banner-overlay" />
        <div className="container hero-banner-content">
          <div style={{ maxWidth: 680 }}>
            <span className="badge" style={{ background: 'rgba(255,255,255,0.16)', color: '#fff', marginBottom: 14 }}>
              DREAMMAP TRAVEL PLATFORM
            </span>
            <h1 className="font-display" style={{ margin: 0, fontSize: 'clamp(2.4rem, 5vw, 3.8rem)', lineHeight: 1.06 }}>
              Curate your bucket list. Plan every kilometre with clarity.
            </h1>
            <p style={{ margin: '14px 0 24px', fontSize: '1.05rem', color: 'rgba(255,255,255,0.88)' }}>
              Discover timeless destinations, organize day-by-day itineraries ordered by real proximity, and track your journeys from first inspiration to departure.
            </p>
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
              <Link to="/trip-planner" className="btn btn-accent">
                <Compass size={17} />
                <span>Open Trip Planner</span>
              </Link>
              <Link to="/explore" className="btn btn-outline" style={{ background: 'rgba(255,255,255,0.12)', color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}>
                <span>Explore Destinations</span>
                <ArrowRight size={16} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Member 4 Integrated Section: MY UPCOMING JOURNEYS */}
      <UpcomingJourneys />

      {/* Featured Destinations from Member 2 */}
      <section style={{ padding: '44px 0 16px' }}>
        <div className="container">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginBottom: 22, flexWrap: 'wrap', gap: 12 }}>
            <div>
              <h2 className="font-display" style={{ margin: 0, fontSize: '2.1rem' }}>
                Featured Destinations
              </h2>
              <p style={{ margin: '4px 0 0', color: 'var(--ink-muted)' }}>
                Handpicked cities and landscapes ready to add to your bucket list or itinerary.
              </p>
            </div>
            <Link to="/explore" className="btn btn-outline btn-sm">
              View All {DESTINATIONS.length} Destinations →
            </Link>
          </div>

          <div className="grid-3">
            {featured.map((dest) => {
              const saved = user?.bucketList?.includes(dest.id);
              return (
                <article key={dest.id} className="card dest-card">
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
                        background: saved ? 'var(--accent)' : 'rgba(255,255,255,0.92)',
                        color: saved ? '#fff' : 'var(--ink)',
                      }}
                    >
                      <Bookmark size={14} fill={saved ? 'currentColor' : 'none'} />
                      <span>{saved ? 'Saved' : 'Bucket List'}</span>
                    </button>
                  </div>
                  <div className="card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 8, flex: 1 }}>
                    <span className="badge badge-primary" style={{ alignSelf: 'flex-start' }}>{dest.category}</span>
                    <h3 style={{ margin: 0, fontSize: '1.2rem' }}>{dest.name}</h3>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 5, fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
                      <MapPin size={14} />
                      <span>{dest.state}, {dest.country}</span>
                    </div>
                    <p style={{ margin: '4px 0 8px', fontSize: '0.9rem', color: 'var(--ink-muted)' }}>{dest.tagline}</p>
                    <div style={{ display: 'flex', gap: 8, marginTop: 'auto' }}>
                      <Link to={`/destinations/${dest.id}`} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                        Details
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
        </div>
      </section>
    </div>
  );
}
