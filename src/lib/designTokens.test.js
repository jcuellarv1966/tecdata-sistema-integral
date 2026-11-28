import { describe, expect, it } from 'vitest'
import { tokens } from './designTokens.js'

describe('tokens de diseño', () => {
  it('conserva la paleta institucional y los colores semánticos', () => {
    expect(tokens.color.brand).toBe('#2F6B68')
    expect(tokens.color.accent).toBe('#A98552')
    expect(tokens.color.success).toBe('#177245')
    expect(tokens.color.danger).toBe('#B42318')
  })

  it('garantiza objetivos táctiles y breakpoints acordados', () => {
    expect(tokens.touchTarget).toBe(44)
    expect(tokens.breakpoints).toEqual({ sm: 640, md: 768, lg: 1024 })
  })
})
