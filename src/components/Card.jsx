export default function Card({ title, subtitle, actions, icon: Icon, thumbnail, uniform = false, className = '', children, ...props }) {
  return (
    <section className={`card-hover ${uniform ? 'card-uniform' : ''} rounded-card border border-line bg-white p-4 shadow-sm ${className}`} {...props}>
      {(title || subtitle || actions || Icon || thumbnail) && (
        <div className="mb-3 flex items-start justify-between gap-3">
          <div className="flex items-start gap-2">
            {thumbnail ? (
              <img src={thumbnail} alt="" aria-hidden="true" width="240" height="240" loading="lazy"
                className="h-10 w-10 shrink-0 rounded-control object-cover" />
            ) : Icon ? (
              <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
            ) : null}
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
