import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

export function ActivityModal({ isOpen, onClose, onSave, initialActivity, daysCount, defaultDay = 1, suggestedAttractions = [] }) {
  const [name, setName] = useState('');
  const [locationName, setLocationName] = useState('');
  const [dayNumber, setDayNumber] = useState(defaultDay);
  const [startTime, setStartTime] = useState('10:00 AM');
  const [endTime, setEndTime] = useState('11:30 AM');
  const [durationMinutes, setDurationMinutes] = useState(90);
  const [description, setDescription] = useState('');
  const [notes, setNotes] = useState('');
  const [category, setCategory] = useState('Custom Activity');
  const [lat, setLat] = useState('');
  const [lng, setLng] = useState('');
  const [image, setImage] = useState('');
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    if (!isOpen) return;
    if (initialActivity) {
      setName(initialActivity.name || '');
      setLocationName(initialActivity.locationName || '');
      setDayNumber(initialActivity.dayNumber || defaultDay);
      setStartTime(initialActivity.startTime || '10:00 AM');
      setEndTime(initialActivity.endTime || '11:30 AM');
      setDurationMinutes(initialActivity.durationMinutes || 90);
      setDescription(initialActivity.description || '');
      setNotes(initialActivity.notes || '');
      setCategory(initialActivity.category || 'Custom Activity');
      setLat(typeof initialActivity.lat === 'number' ? String(initialActivity.lat) : '');
      setLng(typeof initialActivity.lng === 'number' ? String(initialActivity.lng) : '');
      setImage(initialActivity.image || '');
    } else {
      setName('');
      setLocationName('');
      setDayNumber(defaultDay);
      setStartTime('10:00 AM');
      setEndTime('11:30 AM');
      setDurationMinutes(90);
      setDescription('');
      setNotes('');
      setCategory('Custom Activity');
      setLat('');
      setLng('');
      setImage('');
    }
    setSearchTerm('');
  }, [isOpen, initialActivity, defaultDay]);

  if (!isOpen) return null;

  const filteredSuggestions = suggestedAttractions.filter((a) =>
    a.name.toLowerCase().includes(searchTerm.trim().toLowerCase())
  );

  const pickSuggestion = (attr) => {
    setName(attr.name);
    setLocationName(attr.destinationName || '');
    setStartTime(attr.suggestedTime || '10:00 AM');
    setDurationMinutes(attr.durationMinutes || 90);
    setDescription(attr.description || '');
    setCategory(attr.category || 'Attraction');
    setLat(String(attr.lat));
    setLng(String(attr.lng));
    setImage(attr.image || '');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name.trim()) return;
    const parsedLat = lat.trim() ? Number(lat) : undefined;
    const parsedLng = lng.trim() ? Number(lng) : undefined;

    onSave({
      ...(initialActivity || {}),
      id: initialActivity?.id || `act-${Date.now()}`,
      name: name.trim(),
      locationName: locationName.trim(),
      dayNumber: Number(dayNumber),
      startTime: startTime.trim(),
      endTime: endTime.trim(),
      durationMinutes: Number(durationMinutes) || 60,
      description: description.trim(),
      notes: notes.trim(),
      category,
      lat: Number.isFinite(parsedLat) ? parsedLat : undefined,
      lng: Number.isFinite(parsedLng) ? parsedLng : undefined,
      image:
        image ||
        'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=900&q=80',
      isCustom: !initialActivity ? !lat : initialActivity.isCustom,
    });
    onClose();
  };

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Activity Editor">
      <div className="modal-panel">
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
          <h3 className="font-display" style={{ margin: 0, fontSize: '1.7rem' }}>
            {initialActivity ? 'Edit Activity' : 'Add Activity to Itinerary'}
          </h3>
          <button type="button" className="btn btn-ghost btn-sm" onClick={onClose}>
            <X size={18} />
          </button>
        </div>

        {!initialActivity && suggestedAttractions.length > 0 && (
          <div style={{ marginBottom: 16, padding: 12, background: 'var(--surface-muted)', borderRadius: 10 }}>
            <label className="label">Quick-fill from Destination Attractions</label>
            <input
              className="input"
              placeholder="Search attractions..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ marginBottom: 8 }}
            />
            <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, maxHeight: 110, overflowY: 'auto' }}>
              {filteredSuggestions.slice(0, 10).map((attr) => (
                <button
                  key={attr.id}
                  type="button"
                  className="interest-pill"
                  onClick={() => pickSuggestion(attr)}
                >
                  + {attr.name}
                </button>
              ))}
            </div>
          </div>
        )}

        <form onSubmit={handleSubmit} style={{ display: 'grid', gap: 12 }}>
          <div>
            <label className="label">Activity Name *</label>
            <input className="input" required value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Charminar Heritage Walk" />
          </div>

          <div className="grid-2">
            <div>
              <label className="label">Day</label>
              <select className="select" value={dayNumber} onChange={(e) => setDayNumber(Number(e.target.value))}>
                {Array.from({ length: Math.max(daysCount, 1) }, (_, idx) => (
                  <option key={idx + 1} value={idx + 1}>Day {idx + 1}</option>
                ))}
              </select>
            </div>
            <div>
              <label className="label">Location / Neighbourhood</label>
              <input className="input" value={locationName} onChange={(e) => setLocationName(e.target.value)} placeholder="e.g. Old City, Hyderabad" />
            </div>
          </div>

          <div className="grid-3">
            <div>
              <label className="label">Start Time</label>
              <input className="input" value={startTime} onChange={(e) => setStartTime(e.target.value)} placeholder="09:30 AM" />
            </div>
            <div>
              <label className="label">End Time</label>
              <input className="input" value={endTime} onChange={(e) => setEndTime(e.target.value)} placeholder="11:00 AM" />
            </div>
            <div>
              <label className="label">Duration (min)</label>
              <input className="input" type="number" min={15} step={15} value={durationMinutes} onChange={(e) => setDurationMinutes(e.target.value)} />
            </div>
          </div>

          <div>
            <label className="label">Description</label>
            <textarea className="textarea" rows={2} value={description} onChange={(e) => setDescription(e.target.value)} placeholder="What you plan to see or do..." />
          </div>

          <div>
            <label className="label">Personal Notes</label>
            <input className="input" value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Tickets, dress code, dining reservation..." />
          </div>

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 6 }}>
            <button type="button" className="btn btn-outline" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn btn-primary">
              {initialActivity ? 'Save Changes' : 'Add Activity'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
