import { supabase } from './supabaseClient.js'

export async function signIn(email, password) {
  return supabase.auth.signInWithPassword({ email, password })
}

export async function signInWithGoogle() {
  return supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      flowType: 'pkce',
      redirectTo: `${window.location.origin}/auth/callback`,
      queryParams: { access_type: 'offline', prompt: 'consent' },
    },
  })
}

export async function recoverPassword(email) {
  return supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/auth/callback`,
  })
}

export async function aalStatus() {
  return supabase.auth.mfa.getAuthenticatorAssuranceLevel()
}

export async function listTotpFactors() {
  const { data, error } = await supabase.auth.mfa.listFactors()
  if (error) return { factors: [], error }
  return { factors: data?.totp || [], error: null }
}

export async function verifyTotp(factorId, code) {
  const challenge = await supabase.auth.mfa.challenge({ factorId })
  if (challenge.error) return { error: challenge.error }
  return supabase.auth.mfa.verify({
    factorId,
    challengeId: challenge.data.id,
    code,
  })
}

export async function enrollTotp() {
  return supabase.auth.mfa.enroll({ factorType: 'totp' })
}

export function roleFromSession(session) {
  return session?.user?.app_metadata?.rol || 'cliente'
}

export function destinationForRole(role) {
  return ['admin', 'empleado'].includes(role) ? '/intranet' : '/extranet'
}

export async function exchangeCodeForSession(code) {
  return supabase.auth.exchangeCodeForSession(code)
}
