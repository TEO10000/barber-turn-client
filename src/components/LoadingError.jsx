/** Muestra un spinner de carga o un mensaje de error, según el estado. */
export default function LoadingError({ loading, error }) {
  if (loading) {
    return (
      <div className="state-box">
        <div className="spinner" />
        <p>Cargando...</p>
      </div>
    );
  }
  if (error) {
    return (
      <div className="state-box error">
        <p>⚠ {error}</p>
      </div>
    );
  }
  return null;
}
