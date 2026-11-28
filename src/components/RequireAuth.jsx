import { useEffect } from 'react'
import { roleFromSession } from '../lib/auth.js'

export default function RequireAuth({ session, allow = [], navigate, children }) {
  const role = roleFromSession(session)

  useEffect(() => {
    if (!session) navigate('/login')
    else if (allow.length && !allow.includes(role)) navigate('/extranet')
  }, [session, role, allow, navigate])

  if (!session) return null
  if (allow.length && !allow.includes(role)) return null
  return children
}
