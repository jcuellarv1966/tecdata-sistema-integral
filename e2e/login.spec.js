import { test, expect } from '@playwright/test'

test('la página pública muestra el botón de acceso', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeVisible()
  await expect(page.getByRole('heading', { name: /TEC DATA S.A.C./ })).toBeVisible()
})

test('la pantalla de login solicita correo y contraseña', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByRole('textbox', { name: 'Correo electrónico' })).toBeVisible()
  await expect(page.getByLabel('Contraseña', { exact: true })).toBeVisible()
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

test('la contraseña puede mostrarse y ocultarse', async ({ page }) => {
  await page.goto('/login')
  const campo = page.locator('input[type="password"]')
  await expect(campo).toBeVisible()
  await page.getByRole('button', { name: 'Mostrar contraseña' }).click()
  await expect(page.locator('input[type="text"]')).toBeVisible()
  await page.getByRole('button', { name: 'Ocultar contraseña' }).click()
  await expect(campo).toBeVisible()
})

test('el orden de tabulación entre correo y contraseña es correcto', async ({ page }) => {
  await page.goto('/login')
  await page.getByRole('textbox', { name: 'Correo electrónico' }).focus()
  await page.keyboard.press('Tab')
  const activo = await page.evaluate(() => document.activeElement?.labels?.[0]?.textContent)
  expect(activo).toBe('Contraseña')
})
