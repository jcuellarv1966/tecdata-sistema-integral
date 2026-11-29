export default function Badge({ tone = 'brand', icon: Icon, children, className = '' }) {
  const tones = {
    brand: 'bg-[#DCE9E7] text-brand-dark',
    accent: 'bg-[#F7EFE3] text-accent-text',
    neutral: 'bg-surface text-muted',
    success: 'bg-[#E6F3EC] text-success',
    warning: 'bg-[#FDF1E3] text-warning',
    danger: 'bg-[#FBE9E7] text-danger'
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
