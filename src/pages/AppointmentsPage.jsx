/**
 * AppointmentsPage — /appointments
 *
 * Campos reales del objeto Appointment (esquema de la colección):
 *   _id, slotId, clientName, clientPhone, barberId,
 *   date (ISO Date), hour (HH:MM), status (pending|confirmed|cancelled),
 *   createdAt, updatedAt?, cancelledAt?
 *
 * El filtrado por status lo realiza el servidor.
 */
import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { getAppointments } from '../api.js';
import LoadingError from '../components/LoadingError.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

function formatDateTime(isoString) {
  if (!isoString) return '—';
  return new Date(isoString).toLocaleDateString('es-ES', {
    weekday: 'short', day: 'numeric', month: 'short', year: 'numeric',
  });
}

export default function AppointmentsPage() {
  const [status,       setStatus]       = useState('');
  const [appointments, setAppointments] = useState([]);
  const [loading,      setLoading]      = useState(false);
  const [error,        setError]        = useState('');

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    getAppointments({ status: status || undefined })
      .then(data => { if (!cancelled) setAppointments(data); })
      .catch(err  => { if (!cancelled) setError(err.message); })
      .finally(()  => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [status]);

  return (
    <div>
      <h1 className="page-title">Turnos</h1>

      <div className="filters">
        <div>
          <label htmlFor="appt-status">Estado&nbsp;</label>
          <select
            id="appt-status"
            value={status}
            onChange={e => setStatus(e.target.value)}
          >
            <option value="">Todos</option>
            <option value="pending">Pendiente</option>
            <option value="confirmed">Confirmado</option>
            <option value="cancelled">Cancelado</option>
          </select>
        </div>
      </div>

      <LoadingError loading={loading} error={error} />

      {!loading && !error && appointments.length === 0 && (
        <p className="empty-msg">No hay turnos con ese estado.</p>
      )}

      {!loading && !error && appointments.length > 0 && (
        <>
          <p style={{ fontSize: '.85rem', color: '#666', marginBottom: '1rem' }}>
            {appointments.length} turno{appointments.length !== 1 ? 's' : ''} encontrado{appointments.length !== 1 ? 's' : ''}
          </p>
          <div className="appt-list">
            {appointments.map(appt => (
              <Link key={appt._id} to={`/appointments/${appt._id}`} className="appt-item">
                <div className="appt-item-main">
                  <div className="appt-item-name">{appt.clientName}</div>
                  <div className="appt-item-meta">
                    {formatDateTime(appt.date)} · {appt.hour} · {appt.clientPhone}
                  </div>
                </div>
                <StatusBadge value={appt.status} />
                <span className="appt-item-arrow">›</span>
              </Link>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
