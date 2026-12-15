import { chromium, webkit, expect } from '@playwright/test'

const base = process.env.QA_BASE_URL || 'http://127.0.0.1:5199'
for (const [engine, width] of [[chromium, 1280], [webkit, 390], [chromium, 320]]) {
  const browser = await engine.launch()
  try {
    const page = await browser.newPage({
      viewport: { width, height: 844 }, hasTouch: width < 500, reducedMotion: 'reduce',
    })
    await page.addInitScript(disableGL => {
      localStorage.setItem('portfolio-analytics-consent-v1', 'denied')
      if (disableGL) {
        const get = HTMLCanvasElement.prototype.getContext
        HTMLCanvasElement.prototype.getContext = function (type, ...args) {
          return type.startsWith('webgl') ? null : get.call(this, type, ...args)
        }
      }
    }, width === 320)
    const errors = []
    page.on('pageerror', error => errors.push(error.message))
    await page.goto(base + '/mit')
    for (const title of ['KeyData', 'Swans at Sunset']) {
      const study = page.locator('.mit-photo-study').filter({hasText: title})
      await study.locator('summary').click()
      await expect(study.locator(':scope > img')).toBeVisible()
      await expect.poll(() => study.locator(':scope > img').evaluate(img => img.naturalWidth)).toBeGreaterThan(0)
    }
    await page.locator('.mit-supporting a[href="/the-omakase#cs-play"]').click()
    await expect(page.locator('#cs-play')).toBeInViewport()
    await page.goto(base + '/mit')
    await page.locator('.mit-supporting a[href="/jugalbandi"]').click()
    for (const name of ['flute','harp','rain']) {
      await page.locator('a[href="#cs-' + name + '-story"]').click()
      await expect(page.locator('#cs-' + name + '-story')).toHaveAttribute('aria-pressed', 'true')
    }
    await page.goto(base + '/mit')
    await page.locator('.mit-supporting a[href="/shuffle#cs-film"]').click()
    await page.locator('.shuffle-stage').scrollIntoViewIfNeeded()
    if (width === 320) await expect(page.locator('.shuffle-stage img')).toBeVisible()
    else await page.locator('.shuffle-controls summary').click()
    await page.locator('.shuffle-controls input').first().press('ArrowRight')
    await expect(page.locator('.shuffle-readout')).toContainText('finals')
    expect(await page.evaluate(() => document.body.scrollWidth)).toBeLessThanOrEqual(width)
    expect(errors).toEqual([])
    console.log(engine.name(), width, 'supporting projects passed')
  } finally { await browser.close() }
}
