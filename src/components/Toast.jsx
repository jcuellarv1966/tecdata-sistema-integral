import { createContext, useCallback, useContext, useState } from 'react'
import { CheckCircle2, CircleAlert, X } from 'lucide-react'

const ToastContext = createContext(() => {})

export function ToastProvider({ children }) {
  const [items, setItems] = useState([])
  const show = useCallback((message, tone = 'success') => {
    const id = crypto.randomUUID()
    setItems((prev) => [...prev, { id, message, tone }])
    setTimeout(() => setItems((prev) => prev.filter((t) => t.id !== id)), 5000)
  }, [])
  const dismiss = (id) => setItems((prev) => prev.filter((t) => t.id !== id))

  return (
    <ToastContext.Provider value={show}>
      {children}
      <div
        aria-live="polite"
        aria-atomic="true"
        className="fixed bottom-4 right-4 z-50 flex w-[min(24rem,calc(100vw-2rem))] flex-col gap-2"
      >
        {items.map((t) => (
          <div
            key={t.id}
            className="flex items-start gap-2 rounded-card border border-line bg-white p-3 text-sm shadow-lg"
          >
            {t.tone === 'success' ? (
              <CheckCircle2 aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-success" />
            ) : (
              <CircleAlert aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-danger" />
            )}
            <span className="flex-1 text-ink">{t.message}</span>
            <button
              type="button"
              aria-label="Cerrar notificación"
              onClick={() => dismiss(t.id)}
              className="min-h-11 min-w-11 rounded text-muted hover:bg-surface"
            >
              <X aria-hidden="true" className="mx-auto h-4 w-4" />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}

export const useToast = () => useContext(ToastContext)
