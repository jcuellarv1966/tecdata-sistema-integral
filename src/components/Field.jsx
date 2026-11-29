import { useId } from 'react'

const control =
  'min-h-11 w-full rounded-control border border-line bg-white px-3 py-2 text-sm text-ink placeholder:text-muted/70 outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20'

function FieldLabel({ id, label, hideLabel }) {
  if (!label) return null
  return (
    <label htmlFor={id} className={hideLabel ? 'sr-only' : 'mb-1 block text-sm font-semibold text-muted'}>
      {label}
    </label>
  )
}

function FieldMessage({ id, help, error }) {
  if (error)
    return (
      <p id={id} className="mt-1 text-sm text-danger" role="alert">
        {error}
      </p>
    )
  if (help)
    return (
      <p id={id} className="mt-1 text-sm text-muted">
        {help}
      </p>
    )
  return null
}

export function Input({ label, hideLabel = false, help, error, id, icon: Icon, trailing, className = '', ...props }) {
  const auto = useId()
  const inputId = id || auto
  return (
    <div className={className}>
      <FieldLabel id={inputId} label={label} hideLabel={hideLabel} />
      <div className="relative">
        {Icon && (
          <Icon
            aria-hidden="true"
            className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
          />
        )}
        <input
          id={inputId}
          aria-label={props['aria-label'] || (!hideLabel ? undefined : label)}
          aria-describedby={help || error ? `${inputId}-msg` : undefined}
          className={`${control} ${Icon ? 'pl-10' : ''} ${trailing ? 'pr-12' : ''} ${error ? 'border-danger' : ''}`}
          {...props}
        />
        {trailing && <span className="absolute right-2 top-1/2 -translate-y-1/2">{trailing}</span>}
      </div>
      <FieldMessage id={`${inputId}-msg`} help={help} error={error} />
    </div>
  )
}

export function Select({ label, hideLabel = false, help, error, id, className = '', children, ...props }) {
  const auto = useId()
  const selectId = id || auto
  return (
    <div className={className}>
      <FieldLabel id={selectId} label={label} hideLabel={hideLabel} />
      <select
        id={selectId}
        aria-label={props['aria-label'] || (!hideLabel ? undefined : label)}
        aria-describedby={help || error ? `${selectId}-msg` : undefined}
        className={control}
        {...props}
      >
        {children}
      </select>
      <FieldMessage id={`${selectId}-msg`} help={help} error={error} />
    </div>
  )
}

export function Textarea({ label, hideLabel = false, help, error, id, className = '', rows = 3, ...props }) {
  const auto = useId()
  const areaId = id || auto
  return (
    <div className={className}>
      <FieldLabel id={areaId} label={label} hideLabel={hideLabel} />
      <textarea
        id={areaId}
        rows={rows}
        aria-label={props['aria-label'] || (!hideLabel ? undefined : label)}
        aria-describedby={help || error ? `${areaId}-msg` : undefined}
        className={`${control} resize-y`}
        {...props}
      />
      <FieldMessage id={`${areaId}-msg`} help={help} error={error} />
    </div>
  )
}
