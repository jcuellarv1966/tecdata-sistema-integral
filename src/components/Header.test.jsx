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

  it('ofrece siete anclas públicas y marca la sección actual (R-05)', () => {
    renderHeader()
    ;['Inicio', 'Nosotros', 'Servicios', 'Proyectos', 'Inmuebles', 'Mercado', 'Contacto'].forEach((etiqueta) => {
      expect(screen.getByRole('link', { name: etiqueta })).toBeTruthy()
    })
    expect(screen.getByRole('link', { name: 'Inicio' }).getAttribute('aria-current')).toBe('page')
  })

  it('mantiene un único botón de acceso', () => {
    renderHeader()
    expect(screen.getAllByRole('button', { name: 'Iniciar sesión' })).toHaveLength(1)
  })

  it('usa fondo transparente con controles oscuros sobre el hero', () => {
    render(<Header session={null} role={null} path="/" navigate={vi.fn()} transparente />)
    const cabecera = document.querySelector('header')
    expect(cabecera.className).toContain('bg-transparent')
    expect(screen.getByRole('link', { name: 'Servicios' }).className).toContain('text-white/85')
  })
})
