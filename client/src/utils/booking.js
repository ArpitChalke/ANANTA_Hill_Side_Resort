/**
 * Maps a room card `type` label (e.g. from `rooms.js`) to the reservation form value.
 * @param {string} type
 * @returns {'' | 'deluxe' | 'premium'}
 */
export function roomListingTypeToPreference(type) {
  const t = String(type || '').trim().toLowerCase();
  if (t.includes('premium')) return 'premium';
  if (t.includes('deluxe')) return 'deluxe';
  return '';
}

/**
 * Validates `room` query param for /reservation?room=
 * @param {string | null | undefined} param
 * @returns {'' | 'deluxe' | 'premium'}
 */
export function parseRoomQueryParam(param) {
  const v = String(param || '').trim().toLowerCase();
  if (v === 'deluxe') return 'deluxe';
  if (v === 'premium') return 'premium';
  return '';
}
