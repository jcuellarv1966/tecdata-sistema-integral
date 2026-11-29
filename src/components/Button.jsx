import { LoaderCircle } from 'lucide-react'

export default function Button({
  variant = 'primary',
  icon: Icon,
  loading = false,
  className = '',
  children,
  disabled,
  ...props
}) {
  const base =
    'inline-flex min-h-11 cursor-pointer items-center justify-center gap-2 rounded-control px-4 text-sm font-semibold transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60 disabled:cursor-not-allowed'
  const styles = {
    primary: 'bg-brand text-white hover:bg-brand-dark',
    secondary: 'border border-brand text-brand bg-white hover:bg-surface',
    light: 'bg-white text-brand border border-white/60 transition-colors duration-200 hover:bg-brand-soft',
    outlineLight: 'border border-white bg-white/10 text-white transition-colors duration-200 hover:bg-white/20',
    ghost: 'text-brand hover:bg-surface',
    danger: 'border border-danger text-danger bg-white hover:bg-danger/10'
  }
  return (
    <button className={`${base} ${styles[variant]} ${className}`} disabled={disabled || loading} {...props}>
      {loading ? (
        <LoaderCircle aria-hidden="true" className="h-4 w-4 animate-spin" />
      ) : Icon ? (
        <Icon aria-hidden="true" className="h-4 w-4 shrink-0" />
      ) : null}
      {children}
    </button>
  )
}
