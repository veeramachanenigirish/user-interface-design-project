import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Compass, Edit3, Eye, MapPin, Plus, Route } from 'lucide-react';
import { getDestinationById } from '../../shared/destinations.js';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';

function classifyTrip(trip) {
  const today = new Date().toISOString().slice(0, 10);
  if (trip.returnDate < today) return 'completed';
  if (trip.departureDate <= today && trip.returnDate >= today) return 'ongoing';
  return 'upcoming';
}

function daysUntil(dateStr) {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const target = new Date(dateStr);
  if (Number.isNaN(target.getTime())) return null;
  return Math.ceil((target - today) / (1000 * 60 * 60 * 24));
}

export function UpcomingJourneys() {
  const { user, setAuthModalOpen } = useAuth();
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!user) {
      setTrips([]);
      return;
    }
    let active = true;
    setLoading(true);
    api
      .trips()
      .then((res) => {
        if (active) setTrips(res.trips || []);
      })
      .catch(() => {
        if (active) setTrips([]);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [user]);

  const upcomingOrOngoing = trips.filter((t) => {
    const status = classifyTrip(t);
    return status === 'upcoming' || status === 'ongoing';
  });
  const recentlyCompleted = trips.filter((t) => classifyTrip(t) === 'completed').slice(0, 3);
  const displayTrips = upcomingOrOngoing.length > 0 ? upcomingOrOngoing : recentlyCompleted;

  return (
    <section style={{ padding: '52px 0 12px' }}>
      <div className="container">
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'flex-end',
            justifyContent: 'space-between',
            gap: 16,
            marginBottom: 24,
          }}
        >
          <div>
            <span className="badge badge-primary" style={{ marginBottom: 8 }}>
              PERSONAL ITINERARIES
            </span>
            <h2 className="font-display" style={{ margin: 0, fontSize: '2.25rem', lineHeight: 1.1 }}>
              MY UPCOMING JOURNEYS
            </h2>
            <p style={{ margin: '6px 0 0', color: 'var(--ink-muted)' }}>
              Your saved itineraries, departure countdowns, and route-calculated distances.
            </p>
          </div>
          <Link to="/trip-planner" className="btn btn-primary">
            <Plus size={16} />
            <span>Plan a New Trip</span>
          </Link>
        </div>

        {!user ? (
          <div className="card card-pad" style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 16 }}>
            <div>
              <h3 style={{ margin: 0, fontSize: '1.1rem' }}>Sign in to view your saved journeys</h3>
              <p style={{ margin: '4px 0 0', color: 'var(--ink-muted)', fontSize: '0.92rem' }}>
                Your planned trips, daily activities, and email reminders sync directly to your DreamMap profile.
              </p>
            </div>
            <button type="button" className="btn btn-outline" onClick={() => setAuthModalOpen(true)}>
              Sign In / Create Account
            </button>
          </div>
        ) : loading ? (
          <div className="card card-pad" style={{ color: 'var(--ink-muted)' }}>
            Loading your saved journeys...
          </div>
        ) : trips.length === 0 ? (
          <div className="card card-pad" style={{ textAlign: 'center', padding: '40px 24px' }}>
            <Compass size={34} color="var(--primary)" style={{ margin: '0 auto 12px' }} />
            <h3 style={{ margin: '0 0 6px', fontSize: '1.2rem' }}>No planned trips yet</h3>
            <p style={{ margin: '0 auto 18px', maxWidth: 460, color: 'var(--ink-muted)', fontSize: '0.93rem' }}>
              Choose a destination from Explore or your Bucket List and let DreamMap build a day-by-day itinerary with real distance calculations.
            </p>
            <Link to="/trip-planner" className="btn btn-primary">
              Start Planning Your First Trip
            </Link>
          </div>
        ) : (
          <>
            <div className="grid-3">
              {displayTrips.map((trip) => {
                const dest = getDestinationById(trip.destinationId);
                const status = classifyTrip(trip);
                const remaining = daysUntil(trip.departureDate);
                const activityCount = (trip.days || []).reduce((sum, d) => sum + (d.activities?.length || 0), 0);
                const totalKm = trip.distanceSummary?.totalDistanceKm ?? 0;
                const stopNames = trip.stops?.length ? trip.stops.map((s) => s.name) : [trip.destinationCity || dest?.name];

                return (
                  <article key={trip.id} className="card dest-card">
                    <div className="dest-card-img-wrap" style={{ height: 185 }}>
                      <img
                        src={dest?.heroImage || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=1000&q=80'}
                        alt={trip.destinationCity || trip.tripName}
                        className="dest-card-img"
                      />
                      <div style={{ position: 'absolute', top: 12, left: 12 }}>
                        {status === 'ongoing' ? (
                          <span className="badge badge-success">Ongoing Trip</span>
                        ) : status === 'completed' ? (
                          <span className="badge">Recently Completed</span>
                        ) : (
                          <span className="badge badge-primary">
                            {remaining === 0 ? 'Departs today' : `${remaining} days remaining`}
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="card-pad" style={{ display: 'flex', flexDirection: 'column', gap: 10, flex: 1 }}>
                      <div>
                        <h3 style={{ margin: 0, fontSize: '1.15rem' }}>{trip.tripName}</h3>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 5, color: 'var(--ink-muted)', fontSize: '0.88rem', marginTop: 4 }}>
                          <MapPin size={14} style={{ flexShrink: 0 }} />
                          <span>
                            {stopNames.length > 1
                              ? `${stopNames.slice(0, 3).join(' → ')}${stopNames.length > 3 ? ` (+${stopNames.length - 3} more)` : ''}`
                              : `${stopNames[0]}${trip.destinationCountry ? `, ${trip.destinationCountry}` : ''}`}
                          </span>
                        </div>
                      </div>

                      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 8, padding: '10px 12px', background: 'var(--surface-muted)', borderRadius: 10, fontSize: '0.82rem' }}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Calendar size={14} color="var(--primary)" />
                          <span>{trip.departureDate}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Calendar size={14} color="var(--ink-subtle)" />
                          <span>{trip.returnDate}</span>
                        </div>
                        <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
                          <Route size={14} color="var(--accent)" />
                          <span>{totalKm} km est.</span>
                        </div>
                        <div>
                          <strong>{stopNames.length}</strong> dest · <strong>{activityCount}</strong> acts
                        </div>
                      </div>

                      <div style={{ display: 'flex', gap: 8, marginTop: 'auto', paddingTop: 6 }}>
                        <Link to={`/trip-planner?tripId=${trip.id}`} className="btn btn-primary btn-sm" style={{ flex: 1 }}>
                          <Eye size={14} />
                          <span>View Trip</span>
                        </Link>
                        <Link to={`/trip-planner?tripId=${trip.id}&mode=edit`} className="btn btn-outline btn-sm" style={{ flex: 1 }}>
                          <Edit3 size={14} />
                          <span>Edit Trip</span>
                        </Link>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {upcomingOrOngoing.length > 0 && recentlyCompleted.length > 0 && (
              <div style={{ marginTop: 22, display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 10 }}>
                <span style={{ fontSize: '0.9rem', color: 'var(--ink-muted)' }}>
                  You also have <strong>{recentlyCompleted.length}</strong> recently completed trip(s) in your profile.
                </span>
                <Link to="/profile" className="btn btn-ghost btn-sm">
                  View all in Profile →
                </Link>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
