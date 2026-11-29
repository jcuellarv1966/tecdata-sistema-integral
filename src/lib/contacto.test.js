import { describe, expect, it } from 'vitest'
import { datosContactoValidos, esCorreoValido } from './contacto.js'
import { contacto, pie } from '../data/landingCopy.js'

describe('validación del formulario de contacto (UT-21-01)', () => {
  it('acepta datos completos y válidos', () => {
    expect(datosContactoValidos({ nombre: 'Ana Pérez', email: 'ana@empresa.com', mensaje: 'Consulta' })).toBe(true)
  })

  it('rechaza campos vacíos y correos inválidos', () => {
    expect(datosContactoValidos({ nombre: '', email: 'ana@empresa.com', mensaje: 'Consulta' })).toBe(false)
    expect(datosContactoValidos({ nombre: 'Ana', email: 'ana', mensaje: 'Consulta' })).toBe(false)
    expect(datosContactoValidos({ nombre: 'Ana', email: 'ana@empresa.com', mensaje: '   ' })).toBe(false)
    expect(esCorreoValido('ana@empresa')).toBe(false)
  })
})

describe('copy de contacto y pie (UT-21-02 y UT-21-04)', () => {
  it('no promete un correo que depende de credenciales externas', () => {
    expect(contacto.confirmacion).toBe('Registramos su solicitud. Le contactaremos pronto.')
    expect(contacto.confirmacion.toLowerCase()).not.toContain('correo enviado')
  })

  it('declara los enlaces legales y de acceso del pie', () => {
    expect(pie.enlaces).toEqual(['Privacidad', 'Términos', 'Acceso'])
    expect(pie.nota).toContain('datos agregados')
  })
})
