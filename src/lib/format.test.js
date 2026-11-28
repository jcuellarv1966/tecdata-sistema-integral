import { describe, expect, it } from 'vitest'
import { formatMoney, roleLabel } from './format.js'

describe('formatMoney', () => {
  it('formatea importes en soles', () => {
    expect(formatMoney(1234.5)).toContain('1,234.50')
  })
  it('devuelve cero cuando no hay valor', () => {
    expect(formatMoney(null)).toContain('0.00')
  })
})

describe('roleLabel', () => {
  it('traduce el rol administrador', () => {
    expect(roleLabel('admin')).toBe('Administrador')
  })
})
