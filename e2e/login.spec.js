import { test, expect } from '@playwright/test'

test('la página pública muestra el botón de acceso', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeVisible()
  await expect(page.getByRole('heading', { name: /TEC DATA S.A.C./ })).toBeVisible()
})

test('la pantalla de login solicita correo y contraseña', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible()
  await expect(page.getByLabel('Contraseña')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Continuar con Google Workspace' })).toBeVisible()
})

test('ruta privada sin sesión redirige al login', async ({ page }) => {
  await page.goto('/intranet')
  await expect(page).toHaveURL(/\/login/)
  await expect(page.getByRole('heading', { name: 'Iniciar sesión' })).toBeVisible()
})

test('ruta de usuarios sin sesión redirige al login', async ({ page }) => {
  await page.goto('/intranet/usuarios')
  await expect(page).toHaveURL(/\/login/)
})

test('formulario de recuperación de contraseña', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('button', { name: '¿Olvidó su contraseña?' }).click()
  await expect(page.getByRole('textbox', { name: 'Correo para recuperación' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Enviar' })).toBeVisible()
})
