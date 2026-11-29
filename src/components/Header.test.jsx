import { afterEach, describe, expect, it, vi } from 'vitest'
import { cleanup, render, screen } from '@testing-library/react'
import Header from './Header.jsx'

vi.mock('../lib/supabaseClient.js', () => ({
  supabase: { auth: { signOut: vi.fn() } }
}))

afterEach(cleanup)

const renderHeader = () => render(<Header session={null} role={null} path="/" navigate={vi.fn()} />)

describe('cabecera de la landing (UT-19-01)', () => {
  it('muestra el logotipo compacto y el wordmark', () => {
    renderHeader()
    expect(document.querySelector('img[src="/images/logo-compacto.svg"]')).toBeTruthy()
    expect(screen.getByText('TEC DATA')).toBeTruthy()
  })

  it('ofrece cinco anclas públicas y marca la sección actual', () => {
    renderHeader()
    ;['Inicio', 'Servicios', 'Inmuebles', 'Mercado', 'Contacto'].forEach((etiqueta) => {
      expect(screen.getByRole('button', { name: etiqueta })).toBeTruthy()
    })
    expect(screen.getByRole('button', { name: 'Inicio' }).getAttribute('aria-current')).toBe('page')
  })

  it('mantiene un único botón de acceso', () => {
    renderHeader()
    expect(screen.getAllByRole('button', { name: 'Iniciar sesión' })).toHaveLength(1)
  })
})
