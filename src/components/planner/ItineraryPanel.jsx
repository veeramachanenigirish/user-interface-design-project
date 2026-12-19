import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Clock,
  Edit3,
  GripVertical,
  MapPin,
  Navigation,
  Plus,
  RefreshCw,
  Route,
  Trash2,
} from 'lucide-react';

export function ItineraryPanel({
  days,
  distanceSummary,
  startingLocation,
  destinationName,
  onAddActivityClick,
  onEditActivityClick,
  onRemoveActivity,
  onMoveActivity,
  onMoveActivityToDay,
  onReorderDragDrop,
  onAddDay,
  onRemoveDay,
  onRefreshRoadRoutes,
  refreshingRoutes,
}) {
  const [dragItem, setDragItem] = useState(null);

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      {/* Distance & Total Kilometre Calculator Summary */}
      <div className="card card-pad" style={{ display: 'grid', gap: 14 }}>
        <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
          <div>
            <span className="badge badge-accent">DISTANCE CALCULATOR</span>
            <h3 className="font-display" style={{ margin: '6px 0 0', fontSize: '1.75rem' }}>
              Trip Distance Breakdown
            </h3>
          </div>
          <button
            type="button"
            className="btn btn-outline btn-sm"
            onClick={onRefreshRoadRoutes}
            disabled={refreshingRoutes || days.length === 0}
          >
            <RefreshCw size={14} className={refreshingRoutes ? 'spin' : ''} />
            <span>{refreshingRoutes ? 'Fetching OSRM Roads...' : 'Calculate Road Routes (OSRM)'}</span>
          </button>
        </div>

        <div className="grid-4">
          <div style={{ padding: 14, borderRadius: 12, background: 'var(--surface-muted)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              Destinations &amp; Stops
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 2 }}>
              {distanceSummary?.totalDestinations ?? 1} stops
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--ink-subtle)' }}>
              {distanceSummary?.totalAttractions ?? 0} attractions · {days.length} days
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'var(--surface-muted)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
              Inter-City &amp; Approach
            </div>
            <div style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 2 }}>
              {distanceSummary?.interDestinationDistanceKm ?? distanceSummary?.approachDistanceKm ?? 0} km
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--ink-subtle)' }}>
              {distanceSummary?.returnDistanceKm > 0
                ? `+ ${distanceSummary.returnDistanceKm} km return leg`
                : `From ${startingLocation?.name || 'Origin'}`}
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'var(--surface-muted)' }}>
            <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>In-City Sightseeing</div>
            <div style={{ fontSize: '1.35rem', fontWeight: 700, marginTop: 2 }}>
              {distanceSummary?.inDestinationDistanceKm ?? 0} km
            </div>
            <div style={{ fontSize: '0.75rem', color: 'var(--ink-subtle)' }}>
              Est. travel: {Math.round((distanceSummary?.totalTravelMinutes || 0) / 60 * 10) / 10} hrs
            </div>
          </div>

          <div style={{ padding: 14, borderRadius: 12, background: 'var(--primary-soft)', color: 'var(--primary)' }}>
            <div style={{ fontSize: '0.78rem', fontWeight: 600 }}>TOTAL TRIP DISTANCE</div>
            <div style={{ fontSize: '1.45rem', fontWeight: 700, marginTop: 2 }}>
              {distanceSummary?.totalDistanceKm ?? 0} km
            </div>
            <div style={{ fontSize: '0.75rem' }}>
              {distanceSummary?.distanceMethodLabel || 'Estimated (straight-line)'}
            </div>
          </div>
        </div>

        {distanceSummary?.interDestinationLegs?.length > 0 && (
          <div style={{ padding: '10px 14px', background: 'var(--surface-muted)', borderRadius: 10, fontSize: '0.82rem', color: 'var(--ink-muted)' }}>
            <strong style={{ color: 'var(--ink)' }}>Route Sequence:</strong>{' '}
            {distanceSummary.interDestinationLegs.map((leg, i) => (
              <span key={`${leg.from}-${leg.to}-${i}`}>
                {i > 0 ? ' · ' : ''}
                {leg.from} → {leg.to} ({leg.distanceKm} km{leg.isReturnLeg ? ', return' : ''})
              </span>
            ))}
          </div>
        )}
      </div>

      {/* Daily Itinerary Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10 }}>
        <div>
          <h3 className="font-display" style={{ margin: 0, fontSize: '1.9rem' }}>
            Smart Daily Itinerary ({days.length} {days.length === 1 ? 'Day' : 'Days'})
          </h3>
          <span style={{ fontSize: '0.84rem', color: 'var(--ink-muted)' }}>
            Drag &amp; drop activities or use arrow buttons to reorder; distances recalculate automatically.
          </span>
        </div>
        <div style={{ display: 'flex', gap: 8 }}>
          <button type="button" className="btn btn-outline btn-sm" onClick={onAddDay}>
            <Plus size={14} /> Add Day
          </button>
          <button type="button" className="btn btn-primary btn-sm" onClick={() => onAddActivityClick(1)}>
            <Plus size={14} /> Add Activity
          </button>
        </div>
      </div>

      {days.length === 0 ? (
        <div className="card card-pad" style={{ textAlign: 'center', padding: 36, color: 'var(--ink-muted)' }}>
          Click <strong>Generate Smart Daily Itinerary</strong> to build your day-by-day schedule.
        </div>
      ) : (
        days.map((day, dayIdx) => (
          <section key={day.dayNumber} className="card card-pad" style={{ display: 'grid', gap: 14 }}>
            <div style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 10, borderBottom: '1px solid var(--border)', paddingBottom: 12 }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                  <h4 style={{ margin: 0, fontSize: '1.15rem', color: 'var(--primary)' }}>{day.title}</h4>
                  {day.date && <span className="badge">{day.date}</span>}
                  {day.hasScheduleOverlap && (
                    <span className="badge badge-warning">
                      <AlertTriangle size={12} /> Overlapping times detected
                    </span>
                  )}
                </div>
                <div style={{ fontSize: '0.84rem', color: 'var(--ink-muted)', marginTop: 4 }}>
                  Day {day.dayNumber} estimated distance: <strong>{day.dayDistanceKm ?? 0} km</strong> · {day.activities.length} activities
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8 }}>
                <button type="button" className="btn btn-outline btn-sm" onClick={() => onAddActivityClick(day.dayNumber)}>
                  <Plus size={14} /> Add Activity
                </button>
                {days.length > 1 && (
                  <button
                    type="button"
                    className="btn btn-ghost btn-sm"
                    onClick={() => onRemoveDay(dayIdx)}
                    title="Remove Day"
                  >
                    <Trash2 size={14} />
                  </button>
                )}
              </div>
            </div>

            {day.activities.length === 0 ? (
              <div style={{ padding: 18, background: 'var(--surface-muted)', borderRadius: 10, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>
                No activities scheduled for Day {day.dayNumber}. Add an attraction or custom activity above.
              </div>
            ) : (
              <div style={{ display: 'grid', gap: 6 }}>
                {day.activities.map((act, actIdx) => (
                  <React.Fragment key={act.id}>
                    {act.distanceFromPrevKm > 0 && (
                      <div className="leg-connector">
                        <Navigation size={13} color="var(--accent)" />
                        <span>
                          {actIdx === 0 ? 'From Stay/Base' : 'From previous stop'}:{' '}
                          <strong>{act.distanceFromPrevKm} km</strong> (~{act.travelMinutesFromPrev} min) ·{' '}
                          <span style={{ color: 'var(--ink-subtle)' }}>
                            {act.distanceSource === 'route' ? 'Route-based (OSRM)' : 'Estimated (straight-line)'}
                          </span>
                        </span>
                      </div>
                    )}

                    <div
                      className="activity-card"
                      draggable
                      onDragStart={() => setDragItem({ dayIdx, actIdx })}
                      onDragOver={(e) => e.preventDefault()}
                      onDrop={() => {
                        if (dragItem) {
                          onReorderDragDrop(dragItem.dayIdx, dragItem.actIdx, dayIdx, actIdx);
                          setDragItem(null);
                        }
                      }}
                    >
                      <img src={act.image} alt={act.name} className="activity-thumb" />

                      <div style={{ display: 'grid', gap: 6 }}>
                        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
                            <GripVertical size={16} color="var(--ink-subtle)" style={{ cursor: 'grab' }} />
                            <strong style={{ fontSize: '1.05rem' }}>{act.name}</strong>
                            <span className="badge badge-primary">{act.category}</span>
                          </div>

                          <div style={{ display: 'flex', gap: 4 }}>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              disabled={actIdx === 0}
                              onClick={() => onMoveActivity(dayIdx, actIdx, -1)}
                              title="Move Up"
                            >
                              <ArrowUp size={14} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              disabled={actIdx === day.activities.length - 1}
                              onClick={() => onMoveActivity(dayIdx, actIdx, 1)}
                              title="Move Down"
                            >
                              <ArrowDown size={14} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-ghost btn-sm"
                              onClick={() => onEditActivityClick(dayIdx, actIdx, act)}
                              title="Edit Activity"
                            >
                              <Edit3 size={14} />
                            </button>
                            <button
                              type="button"
                              className="btn btn-danger-soft btn-sm"
                              onClick={() => onRemoveActivity(dayIdx, actIdx)}
                              title="Remove Activity"
                            >
                              <Trash2 size={14} />
                            </button>
                          </div>
                        </div>

                        {act.description && (
                          <p style={{ margin: 0, fontSize: '0.88rem', color: 'var(--ink-muted)' }}>{act.description}</p>
                        )}

                        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 14, fontSize: '0.8rem', color: 'var(--ink-subtle)' }}>
                          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                            <Clock size={13} /> {act.startTime} – {act.endTime} ({act.durationMinutes} min)
                          </span>
                          {act.locationName && (
                            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 4 }}>
                              <MapPin size={13} /> {act.locationName}
                            </span>
                          )}
                          {act.openingHours && <span>Hours: {act.openingHours}</span>}
                        </div>

                        {act.notes && (
                          <div style={{ fontSize: '0.82rem', padding: '6px 10px', background: 'var(--surface-muted)', borderRadius: 6 }}>
                            <strong>Note:</strong> {act.notes}
                          </div>
                        )}

                        {days.length > 1 && (
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8, marginTop: 2 }}>
                            <span style={{ fontSize: '0.76rem', color: 'var(--ink-subtle)' }}>Move to:</span>
                            <select
                              className="select"
                              style={{ width: 'auto', padding: '3px 8px', fontSize: '0.78rem' }}
                              value={day.dayNumber}
                              onChange={(e) => onMoveActivityToDay(dayIdx, actIdx, Number(e.target.value) - 1)}
                            >
                              {days.map((d) => (
                                <option key={d.dayNumber} value={d.dayNumber}>Day {d.dayNumber}</option>
                              ))}
                            </select>
                          </div>
                        )}
                      </div>
                    </div>
                  </React.Fragment>
                ))}

                {/* Leg-by-leg daily summary */}
                {day.legs && day.legs.length > 0 && (
                  <div style={{ marginTop: 10, padding: '12px 14px', background: 'var(--surface-muted)', borderRadius: 10, fontSize: '0.83rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontWeight: 600, marginBottom: 6 }}>
                      <Route size={14} color="var(--primary)" /> Day {day.dayNumber} Route Legs
                    </div>
                    <div style={{ display: 'grid', gap: 4, color: 'var(--ink-muted)' }}>
                      {day.legs.map((leg, i) => (
                        <div key={`${leg.from}-${leg.to}-${i}`}>
                          • {leg.from} → {leg.to}: <strong>{leg.distanceKm} km</strong>{' '}
                          <span style={{ color: 'var(--ink-subtle)' }}>
                            ({leg.source === 'route' ? 'route' : 'est.'})
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            )}
          </section>
        ))
      )}
    </div>
  );
}
