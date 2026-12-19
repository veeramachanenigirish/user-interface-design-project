import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Calendar, Copy, Edit3, MapPin, Plus, Route, Trash2, User } from 'lucide-react';
import { api } from '../services/api.js';
import { useAuth } from '../context/AuthContext.jsx';
import { getDestinationById } from '../../shared/destinations.js';

export function ProfilePage() {
  const { user, setAuthModalOpen } = useAuth();
  const [stats, setStats] = useState(null);
  const [trips, setTrips] = useState([]);
  const [loading, setLoading] = useState(false);

  const loadProfileData = async () => {
    setLoading(true);
    try {
      const [statsRes, tripsRes] = await Promise.all([api.profileStats(), api.trips()]);
      setStats(statsRes.stats);
      setTrips(tripsRes.trips || []);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (user) loadProfileData();
  }, [user]);

  if (!user) {
    return (
      <div className="container" style={{ paddingTop: 48 }}>
        <div className="card card-pad" style={{ maxWidth: 520, margin: '0 auto', textAlign: 'center' }}>
          <User size={34} color="var(--primary)" style={{ margin: '0 auto 12px' }} />
          <h1 className="font-display" style={{ margin: '0 0 8px' }}>Traveler Profile</h1>
          <p style={{ color: 'var(--ink-muted)' }}>
            Sign in to see your planned trips, total travel distance, and saved itineraries.
          </p>
          <button type="button" className="btn btn-primary" onClick={() => setAuthModalOpen(true)}>
            Sign In
          </button>
        </div>
      </div>
    );
  }

  const handleDelete = async (id) => {
    await api.deleteTrip(id);
    loadProfileData();
  };

  const handleDuplicate = async (id) => {
    await api.duplicateTrip(id);
    loadProfileData();
  };

  return (
    <div className="container" style={{ paddingTop: 36, display: 'grid', gap: 26 }}>
      <div className="card card-pad" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
          {user.avatarUrl ? (
            <img
              src={user.avatarUrl}
              alt={user.name}
              style={{ width: 58, height: 58, borderRadius: '50%', objectFit: 'cover', border: '2px solid var(--primary)' }}
            />
          ) : (
            <div style={{ width: 58, height: 58, borderRadius: '50%', background: 'var(--primary)', color: '#fff', display: 'grid', placeItems: 'center', fontSize: '1.35rem', fontWeight: 700 }}>
              {user.name.slice(0, 1).toUpperCase()}
            </div>
          )}
          <div>
            <h1 className="font-display" style={{ margin: 0, fontSize: '2.1rem' }}>{user.name}</h1>
            <div style={{ color: 'var(--ink-muted)', fontSize: '0.92rem' }}>{user.email}</div>
          </div>
        </div>
        <Link to="/trip-planner" className="btn btn-primary">
          <Plus size={16} /> Plan New Trip
        </Link>
      </div>

      {/* Live Computed Profile Statistics */}
      <div className="grid-4">
        <div className="card card-pad">
          <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Total Planned Trips</div>
          <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--primary)' }}>
            {stats ? stats.totalPlannedTrips : '—'}
          </div>
        </div>
        <div className="card card-pad">
          <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Upcoming / Completed</div>
          <div style={{ fontSize: '1.9rem', fontWeight: 700 }}>
            {stats ? `${stats.upcomingTrips} / ${stats.completedTrips}` : '—'}
          </div>
        </div>
        <div className="card card-pad">
          <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Total Planned Distance</div>
          <div style={{ fontSize: '1.9rem', fontWeight: 700, color: 'var(--accent)' }}>
            {stats ? `${stats.totalPlannedDistanceKm} km` : '—'}
          </div>
        </div>
        <div className="card card-pad">
          <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)' }}>Destinations / Countries</div>
          <div style={{ fontSize: '1.9rem', fontWeight: 700 }}>
            {stats ? `${stats.uniqueDestinationsCount} / ${stats.countriesCount ?? 0}` : '—'}
          </div>
        </div>
      </div>

      {/* Recently Updated Itineraries */}
      <div>
        <h2 className="font-display" style={{ margin: '0 0 14px', fontSize: '1.9rem' }}>
          Saved &amp; Recently Updated Itineraries
        </h2>
        {loading ? (
          <div className="card card-pad">Loading your trips...</div>
        ) : trips.length === 0 ? (
          <div className="card card-pad" style={{ color: 'var(--ink-muted)' }}>
            No trips saved yet. Create one in the <Link to="/trip-planner" style={{ color: 'var(--primary)', fontWeight: 600 }}>Trip Planner</Link>.
          </div>
        ) : (
          <div style={{ display: 'grid', gap: 14 }}>
            {trips.map((trip) => {
              const dest = getDestinationById(trip.destinationId);
              const activitiesCount = (trip.days || []).reduce((sum, d) => sum + (d.activities?.length || 0), 0);
              return (
                <div key={trip.id} className="card card-pad" style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 16 }}>
                  <div style={{ display: 'grid', gap: 4 }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                      <strong style={{ fontSize: '1.12rem' }}>{trip.tripName}</strong>
                      <span className="badge badge-primary">{trip.travelStyle}</span>
                    </div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <MapPin size={14} /> {trip.destinationCity || dest?.name}, {trip.destinationCountry || dest?.country}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Calendar size={14} /> {trip.departureDate} → {trip.returnDate}
                      </span>
                      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                        <Route size={14} /> {trip.distanceSummary?.totalDistanceKm ?? 0} km
                      </span>
                      <span>{activitiesCount} activities</span>
                    </div>
                  </div>
                  <div style={{ display: 'flex', gap: 8 }}>
                    <Link to={`/trip-planner?tripId=${trip.id}`} className="btn btn-primary btn-sm">
                      <Edit3 size={14} /> Open / Edit
                    </Link>
                    <button type="button" onClick={() => handleDuplicate(trip.id)} className="btn btn-outline btn-sm" title="Duplicate Trip">
                      <Copy size={14} />
                    </button>
                    <button type="button" onClick={() => handleDelete(trip.id)} className="btn btn-danger-soft btn-sm" title="Delete Trip">
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
