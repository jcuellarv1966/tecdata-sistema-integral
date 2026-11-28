import { createClient } from '@supabase/supabase-js'

const url = import.meta.env.VITE_SUPABASE_URL
const anonKey = import.meta.env.VITE_SUPABASE_ANON_KEY

if (!url || !anonKey) {
  throw new Error('Faltan VITE_SUPABASE_URL o VITE_SUPABASE_ANON_KEY en .env')
}

export const supabase = createClient(url, anonKey, {
  auth: { persistSession: true, autoRefreshToken: true },
})

// Cliente solo-lectura para datos públicos. Apunta a la capa de caché del VPS.
export const publicSupabase = createClient(
  import.meta.env.VITE_PUBLIC_SUPABASE_URL || url, anonKey,
  { auth: { persistSession: false, autoRefreshToken: false } },
)
