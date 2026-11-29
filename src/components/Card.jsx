export default function Card({
  title,
  subtitle,
  actions,
  icon: Icon,
  thumbnail,
  banner,
  bannerAlt = '',
  uniform = false,
  className = '',
  bodyClassName = '',
  children,
  ...props
}) {
  return (
    <section
      className={`group ${uniform ? 'card-uniform' : ''} rounded-card border border-slate-200 bg-white shadow-sm transition-all duration-300 ease-in-out hover:-translate-y-1.5 hover:border-blue-500/50 hover:shadow-xl focus-within:outline-none focus-within:ring-2 focus-within:ring-blue-500 ${banner ? '' : 'p-4'} ${className}`}
      {...props}
    >
      {banner && (
        <div className="overflow-hidden">
          <img
            src={banner}
            alt={bannerAlt}
            aria-hidden={bannerAlt ? undefined : true}
            width="800"
            height="160"
            loading="lazy"
            className="card-image transition-transform duration-300 group-hover:scale-105"
          />
        </div>
      )}
      <div className={`${banner ? 'flex min-h-0 flex-1 flex-col p-3' : ''} ${bodyClassName}`}>
        {(title || subtitle || actions || Icon || thumbnail) && (
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2">
              {thumbnail ? (
                <div className="h-10 w-10 shrink-0 overflow-hidden rounded-control">
                  <img
                    src={thumbnail}
                    alt=""
                    aria-hidden="true"
                    width="240"
                    height="240"
                    loading="lazy"
                    className="h-10 w-10 object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
              ) : Icon ? (
                <Icon aria-hidden="true" className="mt-0.5 h-5 w-5 shrink-0 text-brand" />
              ) : null}
              {(title || subtitle) && (
                <div>
                  {title && (
                    <h2 className="font-bold text-ink transition-colors duration-200 group-hover:text-blue-600">
                      {title}
                    </h2>
                  )}
                  {subtitle && <p className="text-sm text-muted">{subtitle}</p>}
                </div>
              )}
            </div>
            {actions && <div className="flex shrink-0 flex-wrap items-center gap-2">{actions}</div>}
          </div>
        )}
        {children}
      </div>
    </section>
  )
}
