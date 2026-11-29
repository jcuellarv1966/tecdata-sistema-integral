import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import Testimonios from './Testimonios.jsx'
import { POLITICA_TESTIMONIOS } from '../data/testimonios.js'

afterEach(cleanup)

describe('sección Testimonials', () => {
  it('muestra el estado vacío cuando no hay testimonios autorizados', () => {
    render(<Testimonios testimonios={[]} />)
    expect(screen.getByText(POLITICA_TESTIMONIOS.estadoVacio.titulo)).toBeTruthy()
    expect(screen.getByText(POLITICA_TESTIMONIOS.estadoVacio.descripcion)).toBeTruthy()
  })

  it('muestra una tarjeta con cargo genérico cuando hay un testimonio autorizado', () => {
    const autorizado = [
      {
        id: 'ejemplo',
        texto: 'Excelente acompañamiento',
        cargo: 'Cliente TEC DATA',
        iniciales: 'CT',
        autorizado: true
      }
    ]
    render(<Testimonios testimonios={autorizado} />)
    expect(screen.getByText(/Excelente acompañamiento/)).toBeTruthy()
    expect(screen.getByText('Cliente TEC DATA')).toBeTruthy()
  })
})
