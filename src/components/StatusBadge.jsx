const LABELS = {
  pending:     'Pendiente',
  confirmed:   'Confirmado',
  cancelled:   'Cancelado',
  available:   'Disponible',
  unavailable: 'Ocupado',
};

/** Renderiza una pastilla de color según el valor de status/disponibilidad. */
export default function StatusBadge({ value }) {
  return (
    <span className={`badge badge-${value}`}>
      {LABELS[value] ?? value}
    </span>
  );
}
