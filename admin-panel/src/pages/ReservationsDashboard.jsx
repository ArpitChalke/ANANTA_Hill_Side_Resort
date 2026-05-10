import { useCallback, useEffect, useState } from 'react';
import { apiRequest, downloadReservationsExcel } from '../api.js';

function fmtDate(s) {
  if (!s) return '—';
  const d = new Date(`${String(s).slice(0, 10)}T12:00:00`);
  return Number.isNaN(d.getTime()) ? s : d.toLocaleDateString('en-IN');
}

export default function ReservationsDashboard({ setMsg }) {
  const [rows, setRows] = useState([]);
  const [editing, setEditing] = useState(null);

  const load = useCallback(async () => {
    const data = await apiRequest('/api/reservations');
    setRows(data);
  }, []);

  useEffect(() => {
    load().catch(() => setMsg('Could not load reservations.'));
  }, [load, setMsg]);

  const saveEdit = async (e) => {
    e.preventDefault();
    if (!editing) return;
    try {
      await apiRequest(`/api/reservations/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify({
          booking_name: editing.booking_name,
          phone_number: editing.phone_number,
          check_in: editing.check_in,
          check_out: editing.check_out,
          guests: Number(editing.guests),
          room_preference: editing.room_preference,
          dining: editing.dining,
          notes: editing.notes,
        }),
      });
      setEditing(null);
      setMsg('Reservation updated.');
      await load();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const remove = async (id) => {
    if (
      !confirm(
        'Remove this reservation from the list? An immutable copy of the original submission stays in the audit database.'
      )
    ) {
      return;
    }
    try {
      await apiRequest(`/api/reservations/${id}`, { method: 'DELETE' });
      setMsg('Reservation removed from dashboard.');
      await load();
    } catch (err) {
      setMsg(err.message);
    }
  };

  const exportExcel = async () => {
    try {
      await downloadReservationsExcel();
      setMsg('Excel export downloaded.');
    } catch (err) {
      setMsg(err.message || 'Export failed.');
    }
  };

  return (
    <div className="reservationsPanel">
      <div className="resToolbar">
        <button type="button" onClick={exportExcel}>
          Export Excel
        </button>
        <button type="button" className="ghost" onClick={() => load().catch(() => {})}>
          Refresh
        </button>
      </div>
      <p className="auditNote">
        Every website submission is permanently logged in a separate audit table (not shown here).
        Editing or deleting below does not remove that record.
      </p>

      <div className="tableWrap">
        <table className="table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Phone</th>
              <th>Check-in</th>
              <th>Check-out</th>
              <th>Guests</th>
              <th>Room</th>
              <th>Dining</th>
              <th>Created</th>
              <th />
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.id}>
                <td>{r.id}</td>
                <td>{r.booking_name}</td>
                <td>{r.phone_number}</td>
                <td>{fmtDate(r.check_in)}</td>
                <td>{fmtDate(r.check_out)}</td>
                <td>{r.guests}</td>
                <td>{r.room_preference || '—'}</td>
                <td>{r.dining}</td>
                <td>{fmtDate(r.created_at)}</td>
                <td className="actions">
                  <button type="button" onClick={() => setEditing({ ...r })}>
                    Edit
                  </button>
                  <button type="button" onClick={() => remove(r.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {editing ? (
        <div
          className="modalOverlay"
          role="presentation"
          onClick={() => setEditing(null)}
        >
          <div
            className="modalCard"
            role="dialog"
            aria-modal="true"
            aria-labelledby="res-edit-title"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 id="res-edit-title">Edit reservation #{editing.id}</h2>
            <form onSubmit={saveEdit} className="modalForm">
              <label>
                Booking name
                <input
                  value={editing.booking_name}
                  onChange={(e) => setEditing({ ...editing, booking_name: e.target.value })}
                  required
                />
              </label>
              <label>
                Phone
                <input
                  value={editing.phone_number}
                  onChange={(e) => setEditing({ ...editing, phone_number: e.target.value })}
                  required
                />
              </label>
              <label>
                Check-in
                <input
                  type="date"
                  value={editing.check_in?.slice(0, 10) || ''}
                  onChange={(e) => setEditing({ ...editing, check_in: e.target.value })}
                  required
                />
              </label>
              <label>
                Check-out
                <input
                  type="date"
                  value={editing.check_out?.slice(0, 10) || ''}
                  onChange={(e) => setEditing({ ...editing, check_out: e.target.value })}
                  required
                />
              </label>
              <label>
                Guests
                <input
                  type="number"
                  min={1}
                  max={30}
                  value={editing.guests}
                  onChange={(e) =>
                    setEditing({ ...editing, guests: e.target.value })
                  }
                  required
                />
              </label>
              <label>
                Room preference
                <select
                  value={editing.room_preference || ''}
                  onChange={(e) =>
                    setEditing({ ...editing, room_preference: e.target.value })
                  }
                >
                  <option value="">Select</option>
                  <option value="deluxe">Deluxe</option>
                  <option value="premium">Premium Suite</option>
                </select>
              </label>
              <label>
                Dining
                <select
                  value={editing.dining || 'none'}
                  onChange={(e) => setEditing({ ...editing, dining: e.target.value })}
                >
                  <option value="none">No table booking</option>
                  <option value="dinner">Fine dining — dinner</option>
                  <option value="lunch">Fine dining — lunch</option>
                </select>
              </label>
              <label className="fullWidth">
                Notes
                <textarea
                  rows={3}
                  value={editing.notes || ''}
                  onChange={(e) => setEditing({ ...editing, notes: e.target.value })}
                />
              </label>
              <div className="modalActions">
                <button type="submit">Save</button>
                <button type="button" className="ghost" onClick={() => setEditing(null)}>
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}
