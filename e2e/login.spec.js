import { test, expect } from '@playwright/test'

test('la página pública muestra el botón de acceso', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByRole('button', { name: 'Iniciar sesión' })).toBeVisible()
  await expect(page.getByRole('heading', { name: /TEC DATA S.A.C./ })).toBeVisible()
})

test('la pantalla de login solicita correo y contraseña', async ({ page }) => {
  await page.goto('/login')
  await expect(page.getByPlaceholder('Correo')).toBeVisible()
  await expect(page.getByPlaceholder('Contraseña')).toBeVisible()
  await expect(page.getByRole('button', { name: 'Continuar con Google Workspace' })).toBeVisible()
})
