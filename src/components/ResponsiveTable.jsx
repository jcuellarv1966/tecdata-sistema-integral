// Tabla que se convierte en tarjetas en pantallas pequeñas.
// `labels` define el rótulo mostrado antes de cada celda cuando la tabla se apila.
export default function ResponsiveTable({ labels = [], className = '', children, style, ...props }) {
  const columnVars = {}
  labels.forEach((label, i) => {
    columnVars[`--col-${i + 1}`] = `"${label || ''}"`
  })
  return (
    <table className={`table responsive-table ${className}`} style={{ ...columnVars, ...style }} {...props}>
      {children}
    </table>
  )
}
