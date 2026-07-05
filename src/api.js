/**
 * api.js — módulo centralizado de fetch
 *
 * Toda comunicación con el API REST de BarberTurn pasa por este módulo.
 * La URL base se lee de la variable de entorno VITE_API_URL.
 * Para desarrollo local, define VITE_API_URL en .env (ver .env.example).
 *
 * Endpoints documentados:
 *  GET /api/slots              → lista de slots (params: date, status)
 *  GET /api/appointments       → lista de turnos (param: status)
 *  GET /api/appointments/:id   → detalle de un turno
 */

const BASE_URL = import.meta.env.VITE_API_URL;

/**
 * Realiza un GET a la URL dada y valida la respuesta.
 * Lanza un Error con el mensaje del API si ok === false.
 */
async function get(path) {
  const res = await fetch(`${BASE_URL}${path}`);
  const body = await res.json();
  if (!body.ok) {
    const err = new Error(body.error ?? `Error ${res.status}`);
    err.status = res.status;
    throw err;
  }
  return body.data;
}

/**
 * Devuelve la lista de slots.
 * @param {Object} filters
 * @param {string} [filters.date]   — YYYY-MM-DD; el servidor filtra por fecha
 * @param {string} [filters.status] — 'available' | 'unavailable'
 */
export async function getSlots({ date, status } = {}) {
  const params = new URLSearchParams();
  if (date)   params.set('date', date);
  if (status) params.set('status', status);
  const qs = params.size ? `?${params}` : '';
  return get(`/api/slots${qs}`);
}

/**
 * Devuelve la lista de turnos (appointments).
 * @param {Object} filters
 * @param {string} [filters.status] — 'pending' | 'confirmed' | 'cancelled'
 */
export async function getAppointments({ status } = {}) {
  const params = new URLSearchParams();
  if (status) params.set('status', status);
  const qs = params.size ? `?${params}` : '';
  return get(`/api/appointments${qs}`);
}

/**
 * Devuelve el detalle de un turno por su _id.
 * Si el servidor devuelve 404, lanza un Error con err.status === 404.
 * @param {string} id
 */
export async function getAppointmentById(id) {
  return get(`/api/appointments/${id}`);
}
