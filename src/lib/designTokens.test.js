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

  it('expone la escala de la landing page añadida en el Sprint 18', () => {
    expect(tokens.landing.fontScale.h1).toBe('clamp(32px, 4vw, 48px)')
    expect(tokens.landing.fontScale.body).toBe('16px')
    expect(tokens.landing.roles).toEqual(['display', 'headline', 'title', 'body', 'label'])
    expect(tokens.landing.spacing).toEqual({ sectionMobile: 64, sectionDesktop: 96, gutter: 24 })
    expect(tokens.landing.maxWidth).toBe(1200)
    expect(tokens.landing.grid).toEqual({ mobile: 1, tablet: 2, desktop: 3 })
  })
})
