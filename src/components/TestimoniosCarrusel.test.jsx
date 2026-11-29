import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import TestimoniosCarrusel from './TestimoniosCarrusel.jsx'
import { AVISO_ILUSTRATIVO, TESTIMONIOS_ILUSTRATIVOS } from '../data/testimoniosIlustrativos.js'

afterEach(cleanup)

describe('carrusel de testimonios ilustrativos', () => {
  it('muestra el primero y el aviso de demostración', () => {
    render(<TestimoniosCarrusel />)
    expect(screen.getByText(new RegExp(TESTIMONIOS_ILUSTRATIVOS[0].texto.slice(0, 20)))).toBeTruthy()
    expect(screen.getByText(AVISO_ILUSTRATIVO)).toBeTruthy()
  })

  it('avanza al siguiente testimonio con el botón', () => {
    render(<TestimoniosCarrusel />)
    fireEvent.click(screen.getByRole('button', { name: 'Testimonio siguiente' }))
    expect(screen.getByText(new RegExp(TESTIMONIOS_ILUSTRATIVOS[1].texto.slice(0, 20)))).toBeTruthy()
  })

  it('ofrece cuatro indicadores de puntos que agrupan los testimonios', () => {
    render(<TestimoniosCarrusel />)
    for (let i = 1; i <= 4; i++) {
      expect(screen.getByRole('button', { name: `Ir al grupo ${i}` })).toBeTruthy()
    }
    fireEvent.click(screen.getByRole('button', { name: 'Ir al grupo 2' }))
    expect(screen.getByText(new RegExp(TESTIMONIOS_ILUSTRATIVOS[3].texto.slice(0, 20)))).toBeTruthy()
  })
})
