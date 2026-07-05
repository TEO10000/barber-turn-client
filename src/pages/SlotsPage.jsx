/**
 * SlotsPage — /slots
 *
 * Campos reales del objeto Slot (leídos del esquema de la colección):
 *   _id, barberId, date (ISO Date), hour (HH:MM), isAvailable (bool),
 *   appointmentId (string|null), createdAt
 *
 * El filtrado por date y status lo realiza el servidor, no este componente.
 */
import { useState, useEffect } from 'react';
import { getSlots } from '../api.js';
import LoadingError from '../components/LoadingError.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

function formatDate(isoString) {
  if (!isoString) return '—';
  return new Date(isoString).toLocaleDateString('es-ES', {
    weekday: 'short', year: 'numeric', month: 'short', day: 'numeric',
  });
}

export default function SlotsPage() {
  const [date,   setDate]   = useState('');
  const [status, setStatus] = useState('');
  const [slots,  setSlots]  = useState([]);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    getSlots({ date: date || undefined, status: status || undefined })
      .then(data => { if (!cancelled) setSlots(data); })
      .catch(err  => { if (!cancelled) setError(err.message); })
      .finally(()  => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [date, status]);

  return (
    <div>
      <h1 className="page-title">Slots horarios</h1>

      <div className="filters">
        <div>
          <label htmlFor="slot-date">Fecha&nbsp;</label>
          <input
            id="slot-date"
            type="date"
            value={date}
            onChange={e => setDate(e.target.value)}
          />
        </div>
        <div>
          <label htmlFor="slot-status">Estado&nbsp;</label>
          <select
            id="slot-status"
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="available">Disponible</option>
            <option value="unavailable">Ocupado</option>
          </select>
        </div>
        {date && (
          <button
            onClick={() => setDate('')}
            style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#e94560', fontWeight: 600 }}
          >
            ✕ Limpiar fecha
          </button>
        )}
      </div>

      <LoadingError loading={loading} error={error} />

      {!loading && !error && slots.length === 0 && (
        <p className="empty-msg">No se encontraron slots con los filtros aplicados.</p>
      )}

      {!loading && !error && slots.length > 0 && (
        <>
          <p style={{ fontSize: '.85rem', color: '#666', marginBottom: '1rem' }}>
            {slots.length} slot{slots.length !== 1 ? 's' : ''} encontrado{slots.length !== 1 ? 's' : ''}
          </p>
          <div className="cards-grid">
            {slots.map(slot => (
              <div key={slot._id} className="slot-card">
                <div className="slot-card-hour">{slot.hour}</div>
                <div className="slot-card-date">{formatDate(slot.date)}</div>
                <StatusBadge value={slot.isAvailable ? 'available' : 'unavailable'} />
                <div className="slot-card-meta">Barbero: {slot.barberId.slice(0, 8)}…</div>
                {slot.appointmentId && (
                  <div className="slot-card-meta">Turno: {slot.appointmentId.slice(0, 8)}…</div>
                )}
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
