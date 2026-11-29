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

describe('formatMoney · precios públicos (UT-20-03)', () => {
  it('formatea los tres inmuebles de ejemplo', () => {
    expect(formatMoney(85000)).toContain('85,000.00')
    expect(formatMoney(62000)).toContain('62,000.00')
    expect(formatMoney(41000)).toContain('41,000.00')
  })
})
