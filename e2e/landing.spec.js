import { test, expect } from '@playwright/test'

test('el hero muestra el lema, el H1 y los dos CTA aprobados', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByText('Alta tecnología en inversiones rentables').first()).toBeVisible()
  await expect(page.getByRole('heading', { level: 1, name: 'TEC DATA S.A.C.' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Solicitar información' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Ver servicios' })).toBeVisible()
})

test('el CTA secundario desplaza hasta la sección de servicios', async ({ page }) => {
  await page.goto('/')
  await page.getByRole('button', { name: 'Ver servicios' }).click()
  await expect(page.locator('#servicios')).toBeInViewport()
})

test('la propuesta de valor muestra los tres pilares', async ({ page }) => {
  await page.goto('/')
  const seccion = page.locator('#propuesta')
  await expect(seccion.getByRole('heading', { name: 'Por qué TEC DATA' })).toBeVisible()
  for (const nombre of ['Asesoría empresarial', 'Soluciones inmobiliarias', 'Mercado de capitales']) {
    await expect(seccion.getByRole('heading', { name: nombre })).toBeVisible()
  }
})

test('el skip link es el primer elemento enfocable', async ({ page }) => {
  await page.goto('/')
  await page.evaluate(() => {
    document.body.setAttribute('tabindex', '-1')
    document.body.focus()
  })
  await page.keyboard.press('Tab')
  const foco = await page.evaluate(() => document.activeElement?.textContent?.trim())
  expect(foco).toBe('Saltar al contenido')
})

test('mantiene lectura mínima y sin desbordamiento a 320 px', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  const metricas = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    minFont: Math.min(
      ...[...document.querySelectorAll('p,span,td,th,button,input,label')]
        .filter((el) => el.offsetParent !== null)
        .map((el) => parseFloat(getComputedStyle(el).fontSize))
        .filter(Boolean)
    )
  }))
  expect(metricas.overflow).toBeLessThanOrEqual(1)
  expect(metricas.minFont).toBeGreaterThanOrEqual(14)
})
