import { test, expect } from '@playwright/test'

const viewports = [
  { width: 360, height: 800 },
  { width: 768, height: 1024 },
  { width: 1024, height: 900 },
]

for (const viewport of viewports) {
  test(`sin desbordamiento horizontal a ${viewport.width}px`, async ({ page }) => {
    await page.setViewportSize(viewport)
    await page.goto('/')
    const overflow = await page.evaluate(() =>
      document.documentElement.scrollWidth > window.innerWidth + 1)
    expect(overflow).toBe(false)
  })
}
