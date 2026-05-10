import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import SectionHeading from '../SectionHeading.jsx';
import { parseRoomQueryParam } from '../../utils/booking.js';
import styles from './ReservationSection.module.css';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:5000';

/** WhatsApp Business / reservation line (India: +91) — digits only for wa.me */
const WHATSAPP_RESERVATION_E164 = '919307272353';

function formatDisplayDate(isoDateStr) {
  if (!isoDateStr) return '—';
  const d = new Date(`${isoDateStr}T12:00:00`);
  if (Number.isNaN(d.getTime())) return isoDateStr;
  return d.toLocaleDateString('en-IN', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });
}

const ROOM_LABELS = {
  '': 'Not specified',
  deluxe: 'Deluxe',
  premium: 'Premium Suite',
};

const DINING_LABELS = {
  none: 'No table booking',
  dinner: 'Fine dining — dinner',
  lunch: 'Fine dining — lunch',
};

function buildWhatsAppMessage(data) {
  const roomKey = data.room || '';
  const diningKey = data.dining || 'none';
  const guests = data.guests || '';
  const guestLabel =
    guests === '1' ? '1 Guest' : `${guests} Guests`;

  const lines = [
    '*Reservation Request — ANANTA Hill Side Resort*',
    '',
    `*Booking Name:* ${data.bookingName}`,
    `*Phone Number:* ${data.phoneNumber}`,
    `*Check-in:* ${formatDisplayDate(data.checkin)}`,
    `*Check-out:* ${formatDisplayDate(data.checkout)}`,
    `*Guests:* ${guestLabel}`,
    `*Room preference:* ${ROOM_LABELS[roomKey] ?? roomKey}`,
    `*Dining reservation:* ${DINING_LABELS[diningKey] ?? diningKey}`,
  ];

  const notes = (data.notes || '').trim();
  if (notes) {
    lines.push('', `*Notes:*`, notes);
  }

  lines.push('', '_Sent from the resort website form._');
  return lines.join('\n');
}

export default function ReservationSection() {
  const [searchParams] = useSearchParams();
  const [roomPreference, setRoomPreference] = useState(() =>
    parseRoomQueryParam(searchParams.get('room'))
  );
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    setRoomPreference(parseRoomQueryParam(searchParams.get('room')));
  }, [searchParams]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError('');
    const form = e.currentTarget;
    const fd = new FormData(form);
    const data = {
      bookingName: String(fd.get('bookingName') || '').trim(),
      phoneNumber: String(fd.get('phoneNumber') || '').trim(),
      checkin: String(fd.get('checkin') || ''),
      checkout: String(fd.get('checkout') || ''),
      guests: String(fd.get('guests') || ''),
      room: String(fd.get('room') || ''),
      dining: String(fd.get('dining') || 'none'),
      notes: String(fd.get('notes') || ''),
    };

    setSubmitting(true);
    try {
      const res = await fetch(`${API_BASE}/api/reservations/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          booking_name: data.bookingName,
          phone_number: data.phoneNumber,
          check_in: data.checkin,
          check_out: data.checkout,
          guests: Number(data.guests),
          room_preference: data.room,
          dining: data.dining,
          notes: data.notes,
        }),
      });
      if (!res.ok) {
        const err = await res.json().catch(() => ({}));
        throw new Error(err.error || 'Could not save your request.');
      }

      const text = buildWhatsAppMessage(data);
      const waUrl = `https://wa.me/${WHATSAPP_RESERVATION_E164}?text=${encodeURIComponent(text)}`;
      window.open(waUrl, '_blank', 'noopener,noreferrer');
    } catch (err) {
      setSubmitError(err.message || 'Something went wrong.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="reservation" className={styles.section}>
      <SectionHeading
        kicker="Reservations"
        title="Reserve Your Experience"
        subtitle="Share your preferred dates—we will confirm availability with personal care."
      />

      <form className={styles.formWrap} data-reveal onSubmit={handleSubmit}>
        <div className={styles.grid}>
          <label className={`${styles.field} ${styles.fieldFull}`}>
            <span className={styles.label}>Booking Name</span>
            <input
              className={styles.input}
              type="text"
              name="bookingName"
              placeholder="Booking Name"
              required
            />
          </label>
          <label className={`${styles.field} ${styles.fieldFull}`}>
            <span className={styles.label}>Phone Number</span>
            <input
              className={styles.input}
              type="tel"
              name="phoneNumber"
              placeholder="Phone Number"
              required
            />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Check-in</span>
            <input className={styles.input} type="date" name="checkin" required />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Check-out</span>
            <input className={styles.input} type="date" name="checkout" required />
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Guests</span>
            <select className={styles.select} name="guests" defaultValue="2">
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <option key={n} value={n}>
                  {n} {n === 1 ? 'Guest' : 'Guests'}
                </option>
              ))}
            </select>
          </label>
          <label className={styles.field}>
            <span className={styles.label}>Room preference</span>
            <select
              className={styles.select}
              name="room"
              value={roomPreference}
              onChange={(e) => setRoomPreference(e.target.value)}
            >
              <option value="">Select</option>
              <option value="deluxe">Deluxe</option>
              <option value="premium">Premium Suite</option>
            </select>
          </label>
          <label className={`${styles.field} ${styles.fieldFull}`}>
            <span className={styles.label}>Dining reservation</span>
            <select className={styles.select} name="dining">
              <option value="none">No table booking</option>
              <option value="dinner">Fine dining — dinner</option>
              <option value="lunch">Fine dining — lunch</option>
            </select>
          </label>
          <label className={`${styles.field} ${styles.fieldFull}`}>
            <span className={styles.label}>Notes</span>
            <textarea
              className={styles.textarea}
              name="notes"
              placeholder="Occasion, dietary preferences, arrival time…"
            />
          </label>
          {submitError ? (
            <p className={`${styles.note} ${styles.errorNote}`}>{submitError}</p>
          ) : null}
          <button type="submit" className={styles.submit} disabled={submitting}>
            {submitting ? 'Saving…' : 'Submit request'}
          </button>
          <p className={styles.note}>
            Your details are saved on our system first, then WhatsApp (+91 93072 72353)
            opens with the same message—send it to finish your request.
          </p>
        </div>
      </form>
    </section>
  );
}
