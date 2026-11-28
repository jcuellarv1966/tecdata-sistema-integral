export default function Card({ title, subtitle, actions, icon: Icon, className = '', children, ...props }) {
  return (
    <section className={`rounded-card border border-line bg-white p-4 shadow-sm ${className}`} {...props}>
      {(title || subtitle || actions || Icon) && (
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2">
            {Icon && <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />}
            {(title || subtitle) && (
              <div>
                {title && <h2 className="font-bold text-ink">{title}</h2>}
                {subtitle && <p className="text-xs text-muted">{subtitle}</p>}
              </div>
            )}
          </div>
          {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
        </div>
      )}
      {children}
    </section>
  )
}
