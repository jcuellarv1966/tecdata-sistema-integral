export default function Badge({ tone = 'brand', icon: Icon, children, className = '' }) {
  const tones = {
    brand: 'bg-brand-soft text-brand-dark',
    accent: 'bg-[#E6F6F4] text-accent-text',
    neutral: 'bg-surface text-muted',
    success: 'bg-[#E7F7F0] text-success',
    warning: 'bg-[#FEF3C7] text-warning',
    danger: 'bg-[#FEE2E2] text-danger'
  }
  return (
    <span
      className={`inline-flex items-center gap-1 rounded-pill px-2.5 py-1 text-sm font-semibold ${tones[tone]} ${className}`}
    >
      {Icon && <Icon aria-hidden="true" className="h-3.5 w-3.5" />}
      {children}
    </span>
  )
}
