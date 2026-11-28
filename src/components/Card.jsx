export default function Card({ className = '', children }) {
  return <section className={`rounded-card border border-line bg-white p-4 shadow-sm ${className}`}>{children}</section>
}
