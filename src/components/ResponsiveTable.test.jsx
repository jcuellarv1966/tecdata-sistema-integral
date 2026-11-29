import { afterEach, describe, expect, it } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import ResponsiveTable from './ResponsiveTable.jsx'

afterEach(cleanup)

describe('ResponsiveTable (UT-20-05)', () => {
  it('expone rótulos por columna para la vista apilada en móvil', () => {
    render(
      <ResponsiveTable labels={['Instrumento', 'Valor']}>
        <thead>
          <tr>
            <th>Instrumento</th>
            <th>Valor</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>BVL</td>
            <td>1250.45</td>
          </tr>
        </tbody>
      </ResponsiveTable>
    )
    const tabla = screen.getByRole('table')
    expect(tabla.style.getPropertyValue('--col-1')).toBe('"Instrumento"')
    expect(tabla.style.getPropertyValue('--col-2')).toBe('"Valor"')
  })
})
