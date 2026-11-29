import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import Proyectos from './Proyectos.jsx'
import { PROYECTOS } from '../data/proyectos.js'

afterEach(cleanup)

describe('sección Projects', () => {
  it('muestra tres tarjetas de caso', () => {
    render(<Proyectos proyectos={PROYECTOS} />)
    expect(screen.getAllByText('Caso')).toHaveLength(3)
    PROYECTOS.forEach((proyecto) => {
      expect(screen.getByText(proyecto.titulo)).toBeTruthy()
    })
  })

  it('muestra un estado vacío elegante cuando no hay casos', () => {
    render(<Proyectos proyectos={[]} />)
    expect(screen.getByText('Aún no publicamos proyectos')).toBeTruthy()
    expect(screen.getByText('Los casos disponibles se mostrarán aquí.')).toBeTruthy()
  })
})
