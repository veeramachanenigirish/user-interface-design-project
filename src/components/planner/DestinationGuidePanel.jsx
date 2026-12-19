import React from 'react';
import { ExternalLink, MapPin, Plus, Sparkles, Utensils } from 'lucide-react';

export function DestinationGuidePanel({
  destination,
  stops = [],
  stopAttractionsMap = {},
  onQuickAddAttraction,
  onSelectAccommodation,
}) {
  if (!destination) return null;

  const extraStopsWithAttractions = stops
    .filter((s) => s.id !== destination.id)
    .map((s) => ({
      stop: s,
      loaded: Object.prototype.hasOwnProperty.call(stopAttractionsMap, s.id),
      attractions: stopAttractionsMap[s.id] || [],
    }));

  const primaryAttractions =
    destination.attractions?.length > 0
      ? destination.attractions
      : stopAttractionsMap[stops[0]?.id] || [];

  return (
    <div style={{ display: 'grid', gap: 20 }}>
      <div className="card card-pad">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
          <div>
            <span className="badge badge-primary">DESTINATION GUIDE</span>
            <h3 className="font-display" style={{ margin: '6px 0 0', fontSize: '1.75rem' }}>
              Explore {destination.name}
            </h3>
          </div>
          <span style={{ fontSize: '0.85rem', color: 'var(--ink-muted)' }}>
            Best Season: <strong>{destination.bestTimeToVisit}</strong> · {destination.currency}
          </span>
        </div>

        <div className="grid-2" style={{ gap: 18 }}>
          <div>
            <h4 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Utensils size={16} color="var(--accent)" /> Famous Local Food
            </h4>
            <div style={{ display: 'grid', gap: 8 }}>
              {destination.localFoods.map((f) => (
                <div key={f.name} style={{ fontSize: '0.88rem' }}>
                  <strong>{f.name}</strong>
                  <div style={{ color: 'var(--ink-muted)' }}>{f.note}</div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 style={{ margin: '0 0 10px', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={16} color="var(--primary)" /> Popular Local Experiences
            </h4>
            <ul style={{ margin: 0, paddingLeft: 18, fontSize: '0.88rem', color: 'var(--ink-muted)', display: 'grid', gap: 6 }}>
              {destination.localExperiences.map((exp) => (
                <li key={exp}>{exp}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Verified / Curated Accommodation Suggestions */}
      <div className="card card-pad">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline', flexWrap: 'wrap', gap: 8, marginBottom: 12 }}>
          <h4 style={{ margin: 0, fontSize: '1.08rem' }}>Suggested Stays in {destination.name}</h4>
          <span style={{ fontSize: '0.78rem', color: 'var(--ink-subtle)' }}>
            Official property links shown; check provider sites for live pricing &amp; availability.
          </span>
        </div>
        <div className="grid-2">
          {(destination.accommodations || []).map((stay) => (
            <div key={stay.name} style={{ padding: 14, border: '1px solid var(--border)', borderRadius: 12, display: 'grid', gap: 6 }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                <strong>{stay.name}</strong>
                <span className="badge badge-success">{stay.sourceLabel}</span>
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-muted)', display: 'flex', alignItems: 'center', gap: 4 }}>
                <MapPin size={13} /> {stay.area} · {stay.type}
              </div>
              <div style={{ fontSize: '0.82rem', color: 'var(--ink-subtle)' }}>{stay.note}</div>
              <div style={{ display: 'flex', gap: 8, marginTop: 4 }}>
                <button
                  type="button"
                  className="btn btn-outline btn-sm"
                  onClick={() => onSelectAccommodation(stay)}
                >
                  Use as Trip Stay
                </button>
                {stay.website && (
                  <a
                    href={stay.website}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-ghost btn-sm"
                  >
                    Official Site <ExternalLink size={13} />
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick-add Attractions for Primary Stop */}
      <div className="card card-pad">
        <h4 style={{ margin: '0 0 12px', fontSize: '1.08rem' }}>
          Famous Places &amp; Things to Do in {destination.name} ({primaryAttractions.length})
        </h4>
        <div className="grid-3">
          {primaryAttractions.map((attr) => (
            <div key={attr.id} style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
              <img src={attr.image} alt={attr.name} style={{ height: 115, width: '100%', objectFit: 'cover' }} />
              <div style={{ padding: 12, display: 'grid', gap: 6, flex: 1 }}>
                <strong style={{ fontSize: '0.94rem' }}>{attr.name}</strong>
                {attr.description && (
                  <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                    {attr.description}
                  </span>
                )}
                <span style={{ fontSize: '0.75rem', color: 'var(--ink-subtle)' }}>
                  {attr.openingHours || attr.sourceLabel || 'Famous place'}
                </span>
                <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
                  <button
                    type="button"
                    className="btn btn-outline btn-sm"
                    style={{ flex: 1 }}
                    onClick={() => onQuickAddAttraction(attr, destination.name)}
                  >
                    <Plus size={13} /> Add
                  </button>
                  {attr.website && (
                    <a href={attr.website} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" title="More info">
                      <ExternalLink size={13} />
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Famous Places for Additional Multi-Destination Stops */}
      {extraStopsWithAttractions.map(({ stop, loaded, attractions }) => (
        <div key={stop.id} className="card card-pad">
          <h4 style={{ margin: '0 0 12px', fontSize: '1.08rem' }}>
            Famous Places in {stop.name} ({attractions.length})
          </h4>
          {!loaded ? (
            <div style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              Loading famous places for {stop.name}...
            </div>
          ) : attractions.length === 0 ? (
            <div style={{ fontSize: '0.86rem', color: 'var(--ink-muted)' }}>
              No indexed landmarks found nearby. Use "+ Add Activity" to add custom spots in {stop.name}.
            </div>
          ) : (
            <div className="grid-3">
              {attractions.map((attr) => (
                <div key={attr.id} style={{ border: '1px solid var(--border)', borderRadius: 12, overflow: 'hidden', display: 'flex', flexDirection: 'column' }}>
                  <img src={attr.image} alt={attr.name} style={{ height: 110, width: '100%', objectFit: 'cover' }} />
                  <div style={{ padding: 12, display: 'grid', gap: 6, flex: 1 }}>
                    <strong style={{ fontSize: '0.92rem' }}>{attr.name}</strong>
                    {attr.description && (
                      <span style={{ fontSize: '0.78rem', color: 'var(--ink-muted)', display: '-webkit-box', WebkitLineClamp: 2, WebkitBoxOrient: 'vertical', overflow: 'hidden' }}>
                        {attr.description}
                      </span>
                    )}
                    <div style={{ display: 'flex', gap: 6, marginTop: 'auto' }}>
                      <button
                        type="button"
                        className="btn btn-outline btn-sm"
                        style={{ flex: 1 }}
                        onClick={() => onQuickAddAttraction(attr, stop.name)}
                      >
                        <Plus size={13} /> Add
                      </button>
                      {attr.website && (
                        <a href={attr.website} target="_blank" rel="noreferrer" className="btn btn-ghost btn-sm" title="More info">
                          <ExternalLink size={13} />
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
