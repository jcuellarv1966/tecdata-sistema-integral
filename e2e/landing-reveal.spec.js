import { test, expect } from '@playwright/test'

test('las secciones se revelan al entrar en viewport', async ({ page }) => {
  await page.goto('/')
  const seccion = page.locator('#testimonios')
  await expect(seccion).not.toHaveClass(/reveal-visible/)
  await seccion.scrollIntoViewIfNeeded()
  await expect(seccion).toHaveClass(/reveal-visible/)
  await expect(seccion).toBeVisible()
})

test('con movimiento reducido no se oculta ni transforma el contenido', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' })
  await page.goto('/')
  await expect(page.locator('html')).not.toHaveClass(/js-reveal/)
  const estilos = await page.locator('#mercado').evaluate((elemento) => ({
    opacity: getComputedStyle(elemento).opacity,
    transform: getComputedStyle(elemento).transform
  }))
  expect(estilos.opacity).toBe('1')
  expect(estilos.transform).toBe('none')
})

test('mantiene reflow a 320 px y objetivos táctiles', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 800 })
  await page.goto('/')
  const metricas = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth - window.innerWidth,
    pequenos: [...document.querySelectorAll('button')].filter(
      (boton) => boton.offsetParent !== null && boton.getBoundingClientRect().height < 44
    ).length
  }))
  expect(metricas.overflow).toBeLessThanOrEqual(1)
  expect(metricas.pequenos).toBe(0)
})
