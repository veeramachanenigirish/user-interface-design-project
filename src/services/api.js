async function request(url, options = {}) {
  const res = await fetch(url, {
    credentials: 'include',
    headers: {
      'Content-Type': 'application/json',
      ...(options.headers || {}),
    },
    ...options,
  });

  const data = await res.json().catch(() => ({}));
  if (!res.ok) {
    const err = new Error(data.error || `Request failed (${res.status})`);
    err.status = res.status;
    throw err;
  }
  return data;
}

export const api = {
  health: () => request('/api/health'),
  me: () => request('/api/auth/me'),
  register: (body) => request('/api/auth/register', { method: 'POST', body: JSON.stringify(body) }),
  login: (body) => request('/api/auth/login', { method: 'POST', body: JSON.stringify(body) }),
  googleLogin: (credential) =>
    request('/api/auth/google', { method: 'POST', body: JSON.stringify({ credential }) }),
  logout: () => request('/api/auth/logout', { method: 'POST' }),

  destinations: (params = {}) => {
    const qs = new URLSearchParams();
    Object.entries(params).forEach(([k, v]) => {
      if (v) qs.set(k, v);
    });
    const query = qs.toString();
    return request(`/api/destinations${query ? `?${query}` : ''}`);
  },
  destination: (id) => request(`/api/destinations/${id}`),
  searchPlaces: (q, category = '') =>
    request(`/api/places/search?q=${encodeURIComponent(q)}&category=${encodeURIComponent(category)}`),
  cityAttractions: ({ city, lat, lng, catalogId = '' }) =>
    request(
      `/api/places/attractions?city=${encodeURIComponent(city || '')}&lat=${lat ?? ''}&lng=${lng ?? ''}&catalogId=${encodeURIComponent(catalogId)}`
    ),

  toggleBucketList: (destinationId, listType = 'bucketList') =>
    request('/api/bucket-list/toggle', {
      method: 'POST',
      body: JSON.stringify({ destinationId, listType }),
    }),

  distanceBatch: (pairs, transportPreference) =>
    request('/api/routes/distance-batch', {
      method: 'POST',
      body: JSON.stringify({ pairs, transportPreference }),
    }),

  trips: () => request('/api/trips'),
  trip: (id) => request(`/api/trips/${id}`),
  createTrip: (body) => request('/api/trips', { method: 'POST', body: JSON.stringify(body) }),
  updateTrip: (id, body) => request(`/api/trips/${id}`, { method: 'PUT', body: JSON.stringify(body) }),
  deleteTrip: (id) => request(`/api/trips/${id}`, { method: 'DELETE' }),
  duplicateTrip: (id) => request(`/api/trips/${id}/duplicate`, { method: 'POST' }),
  saveReminderSettings: (id, body) =>
    request(`/api/trips/${id}/reminder-settings`, {
      method: 'POST',
      body: JSON.stringify(body),
    }),

  profileStats: () => request('/api/profile/stats'),
};
