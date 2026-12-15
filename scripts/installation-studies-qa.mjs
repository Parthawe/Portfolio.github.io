import { chromium, webkit, expect } from '@playwright/test'
import { mkdirSync } from 'node:fs'
import assert from 'node:assert/strict'

const base = process.env.QA_BASE_URL || 'http://127.0.0.1:5199'
const dir = process.env.QA_OUTPUT_DIR || '/tmp/installation-studies'
mkdirSync(dir, { recursive: true })
for (const [engine, width, fallback] of [
  [chromium, 1440, false],
  [webkit, 390, false],
  [chromium, 320, true],
]) {
  if (process.env.QA_WIDTH && width !== +process.env.QA_WIDTH) continue
  const browser = await engine.launch()
  try {
    const page = await browser.newPage({
      viewport: { width, height: width === 1440 ? 990 : 844 },
      hasTouch: width < 600,
      reducedMotion: width === 390 ? 'reduce' : 'no-preference',
    })
    const errors = []
    page.on('pageerror', (e) => errors.push(e.message))
    page.on('console', (m) => {
      if (/Shader Error|VALIDATE_STATUS/.test(m.text())) errors.push(m.text())
    })
    await page.addInitScript(
      ({ fallback, width }) => {
        localStorage.setItem('theme', width === 390 ? 'dark' : 'light')
        localStorage.setItem('portfolio-analytics-consent-v1', 'denied')
        if (fallback) {
          const get = HTMLCanvasElement.prototype.getContext
          HTMLCanvasElement.prototype.getContext = function (name, ...args) {
            return name.includes('webgl') ? null : get.call(this, name, ...args)
          }
        }
      },
      { fallback, width },
    )
    const snap = async (name, locator) => {
      if (locator) await locator.evaluate((el) => el.scrollIntoView({ block: 'center', behavior: 'instant' }))
      await page.waitForTimeout(500)
      assert(
        await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth + 1),
        name + ' viewport fit',
      )
      await page.screenshot({ path: dir + '/' + name + width + '.jpg', quality: 89 })
    }
    for (const slug of ['enigma', 'black-hole']) {
      await page.goto(base + '/mit', { waitUntil: 'domcontentloaded' })
      const link = page.locator('a[href="/' + slug + '#cs-film"]:visible').first()
      await link.click()
      await page.waitForURL('**/' + slug + '#cs-film')
      const film = page.locator('#cs-film video')
      await expect(film).toBeInViewport({ ratio: 0.6, timeout: 12000 })
      await page.waitForTimeout(900)
      await snap(slug)
      await film.evaluate(async (el) => {
        el.muted = true
        await el.play()
        el.pause()
      })
      if (slug === 'enigma') {
        const host = page.locator('.project-study')
        await host.evaluate((el) => el.scrollIntoView({ behavior: 'instant' }))
        if (!fallback) {
          const canvas = host.locator('.physical-world-stage canvas')
          await canvas.scrollIntoViewIfNeeded()
          await expect(canvas).toHaveAttribute('data-enigma-output', '0', { timeout: 15000 })
          await host.getByLabel('Type a letter').fill('F')
          await expect(canvas).toHaveAttribute('data-enigma-output', '5')
          await page.waitForTimeout(1200)
          await snap('sculpture', canvas)
          for (const [i, label] of ['Input', 'Mixing', 'Alphabet'].entries()) {
            await host.getByRole('button', { name: label, exact: true }).click()
            await expect(canvas).toHaveAttribute('data-enigma-view', String(i + 1))
            await expect(canvas).toHaveAttribute('data-enigma-camera', 'ready', { timeout: 10000 })
            await snap('layer' + i, canvas)
          }
        } else await expect(host.getByText(/Choose Signal explanation above/)).toBeVisible()
        await host.getByRole('button', { name: 'Signal explanation' }).click()
        await expect(host.getByLabel('Draw a capital letter')).toBeVisible()
        const input = host.getByLabel('Type a letter')
        await input.fill('Y')
        await expect(host.locator('output')).toHaveText('Output · Y')
        await snap('signal', host.locator('.enigma-diagram-layers'))
        continue
      }
      const clock = page.locator('.bh-clock')
      await clock.scrollIntoViewIfNeeded()
      if (!fallback) {
        const el = clock.locator('canvas')
        await expect(el).toHaveAttribute('data-time-trap', /.+/, { timeout: 15000 })
        const state = async () => JSON.parse(await el.getAttribute('data-time-trap'))
        const before = await state()
        await page.waitForTimeout(1150)
        const after = await state()
        if (width === 390) {
          assert.equal(before.reference, after.reference)
          await page.getByRole('button', { name: 'Step clocks' }).click()
          await expect.poll(async () => (await state()).reference).toBe(1)
        } else assert(after.reference > before.reference)
      }
      await snap('clock', clock)
      await page.getByRole('slider', { name: 'Distance from black hole' }).fill('0')
      await expect(page.getByText('Right clock · 15% speed')).toBeVisible()
      await page.locator('.cs-expand-preview-btn').first().click()
      const grid = page.locator('.bh-fabric')
      await grid.scrollIntoViewIfNeeded()
      await page.getByRole('button', { name: 'Add mass' }).click()
      await expect(grid.locator(fallback ? 'svg' : 'canvas')).toBeVisible()
      await snap('fabric', grid)
      const sky = page.locator('.bh-sky')
      await snap('ring', sky)
      const pixels = () => sky.locator('canvas').evaluate((el) => el.toDataURL().slice(-4096))
      const initial = await pixels()
      await sky.press('ArrowRight')
      await sky.press('ArrowRight')
      await expect.poll(pixels).not.toEqual(initial)
      await snap('lens', sky)
      await sky.press('Home')
      await expect.poll(pixels).toEqual(initial)
      const stage = page.getByRole('button', { name: 'Ringdown', exact: true })
      await stage.click()
      await expect(stage).toHaveAttribute('aria-pressed', 'true')
      await snap('relief', page.locator('.bh-relief'))
    }
    assert.deepEqual(errors, [])
    console.log(engine.name(), width, 'passed')
  } finally {
    await browser.close()
  }
}
