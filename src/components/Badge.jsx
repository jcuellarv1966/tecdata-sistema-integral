export default function Badge({ tone = 'brand', children }) {
  const tones = {
    brand: 'bg-surface text-brand',
    accent: 'bg-[#f7efe3] text-accent-text',
    neutral: 'bg-surface text-muted',
  }
  return <span className={`inline-block rounded-full px-2 py-0.5 text-xs font-semibold ${tones[tone]}`}>{children}</span>
}
