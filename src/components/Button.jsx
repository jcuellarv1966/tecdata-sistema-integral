export default function Button({ variant = 'primary', className = '', children, ...props }) {
  const base = 'rounded-md px-4 py-2 font-semibold focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent disabled:opacity-60'
  const styles = {
    primary: 'bg-brand text-white hover:bg-brand-dark',
    secondary: 'border border-brand text-brand bg-white hover:bg-surface',
    light: 'bg-white text-brand hover:bg-surface',
    ghost: 'text-brand hover:bg-surface',
  }
  return <button className={`${base} ${styles[variant]} ${className}`} {...props}>{children}</button>
}
