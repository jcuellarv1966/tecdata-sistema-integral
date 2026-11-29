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
      className={`card-hover ${uniform ? 'card-uniform' : ''} rounded-card border border-line bg-white shadow-sm ${banner ? '' : 'p-4'} ${className}`}
      {...props}
    >
      {banner && (
        <img
          src={banner}
          alt={bannerAlt}
          aria-hidden={bannerAlt ? undefined : true}
          width="800"
          height="160"
          loading="lazy"
          className="card-image"
        />
      )}
      <div className={`${banner ? 'flex min-h-0 flex-1 flex-col p-3' : ''} ${bodyClassName}`}>
        {(title || subtitle || actions || Icon || thumbnail) && (
          <div className="mb-3 flex items-start justify-between gap-3">
            <div className="flex items-start gap-2">
              {thumbnail ? (
                <img
                  src={thumbnail}
                  alt=""
                  aria-hidden="true"
                  width="240"
                  height="240"
                  loading="lazy"
                  className="h-10 w-10 shrink-0 rounded-control object-cover"
                />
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
      </div>
    </section>
  )
}
