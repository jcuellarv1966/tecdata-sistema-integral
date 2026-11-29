import { describe, expect, it } from 'vitest'
import { tokens } from './designTokens.js'

describe('tokens de diseño', () => {
  it('conserva la paleta institucional y los colores semánticos', () => {
    expect(tokens.color.brand).toBe('#0F3D91')
    expect(tokens.color.accent).toBe('#0D9488')
    expect(tokens.color.ink).toBe('#0F172A')
    expect(tokens.color.success).toBe('#047857')
    expect(tokens.color.danger).toBe('#B91C1C')
    expect(tokens.color.rentabilidad).toBe('#10B981')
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
