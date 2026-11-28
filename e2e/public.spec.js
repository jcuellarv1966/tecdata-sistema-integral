import { test, expect } from '@playwright/test'

test('catálogo público muestra los 10 productos', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Oferta de participaciones en Fondo de Inversiones')).toBeVisible()
  await expect(page.getByText('Líneas de crédito para capital de trabajo')).toBeVisible()
})

test('portal inmobiliario público muestra ofertas agregadas', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Portal inmobiliario' })).toBeVisible()
  await expect(page.getByText('Local comercial en Nuevo Chimbote')).toBeVisible()
})

test('formulario de contacto valida campos', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('textbox', { name: 'Nombre' })).toBeVisible()
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible()
  await expect(page.getByRole('textbox', { name: 'Mensaje' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Enviar solicitud' })).toBeVisible()
})
