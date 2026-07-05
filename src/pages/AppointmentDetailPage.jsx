/**
 * AppointmentDetailPage — /appointments/:id
 *
 * Muestra todos los campos del turno. Si el servidor devuelve 404
 * (err.status === 404), presenta un mensaje de "no encontrado" en lugar
 * de un error genérico.
 */
import { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getAppointmentById } from '../api.js';
import LoadingError from '../components/LoadingError.jsx';
import StatusBadge from '../components/StatusBadge.jsx';

function formatDate(isoString) {
  if (!isoString) return null;
  return new Date(isoString).toLocaleString('es-ES', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric',
  });
}

function formatDatetime(isoString) {
  if (!isoString) return null;
  return new Date(isoString).toLocaleString('es-ES');
}

export default function AppointmentDetailPage() {
  const { id } = useParams();
  const [appt,    setAppt]    = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState('');
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    let cancelled = false;
    setLoading(true);
    setError('');
    setNotFound(false);
    getAppointmentById(id)
      .then(data => { if (!cancelled) setAppt(data); })
      .catch(err  => {
        if (cancelled) return;
        if (err.status === 404) setNotFound(true);
        else setError(err.message);
      })
      .finally(()  => { if (!cancelled) setLoading(false); });
    return () => { cancelled = true; };
  }, [id]);

  if (!loading && notFound) {
    return (
      <div className="not-found">
        <h2>404</h2>
        <p>El turno <strong>{id}</strong> no existe o fue eliminado.</p>
        <Link to="/appointments" className="back-link" style={{ display: 'block', marginTop: '1rem' }}>
          ← Volver a Turnos
        </Link>
      </div>
    );
  }

  return (
    <div>
      <Link to="/appointments" className="back-link">← Volver a Turnos</Link>
      <h1 className="page-title">Detalle del turno</h1>

      <LoadingError loading={loading} error={error} />

      {!loading && !error && appt && (
        <div className="detail-card">
          <h2>Turno #{appt._id.slice(-8)}</h2>
          <div className="detail-grid">
            <span className="detail-label">Estado</span>
            <span><StatusBadge value={appt.status} /></span>

            <span className="detail-label">Cliente</span>
            <span className="detail-value">{appt.clientName}</span>

            <span className="detail-label">Teléfono</span>
            <span className="detail-value">{appt.clientPhone}</span>

            <span className="detail-label">Fecha</span>
            <span className="detail-value">{formatDate(appt.date)}</span>

            <span className="detail-label">Hora</span>
            <span className="detail-value">{appt.hour}</span>

            <span className="detail-label">Barbero ID</span>
            <span className="detail-value">{appt.barberId}</span>

            <span className="detail-label">Slot ID</span>
            <span className="detail-value">{appt.slotId}</span>

            <span className="detail-label">Creado</span>
            <span className="detail-value">{formatDatetime(appt.createdAt)}</span>

            {appt.updatedAt && (
              <>
                <span className="detail-label">Actualizado</span>
                <span className="detail-value">{formatDatetime(appt.updatedAt)}</span>
              </>
            )}

            {appt.cancelledAt && (
              <>
                <span className="detail-label">Cancelado</span>
                <span className="detail-value">{formatDatetime(appt.cancelledAt)}</span>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
