import { chromium } from 'playwright-core'
import { preview } from 'vite'
import assert from 'node:assert/strict'

const browser = await chromium.launch({ channel: process.env.QA_BROWSER || 'chrome' })
const server = await preview({ preview: { host: '127.0.0.1', open: false } })
try {
  for (const width of [360, 390]) {
    const page = await browser.newPage({
      viewport: { width, height: width === 360 ? 800 : 844 },
      hasTouch: true, isMobile: true, deviceScaleFactor: 3
    })
    const session = await page.context().newCDPSession(page)
    await session.send('Emulation.setCPUThrottlingRate', { rate: 4 })
    await page.addInitScript(() => {
      window.metrics = { lcp: 0, shift: 0, longestTask: 0 }
      for (const type of ['largest-contentful-paint', 'layout-shift', 'longtask']) {
        new PerformanceObserver(list => {
          for (const entry of list.getEntries()) {
            if (type === 'largest-contentful-paint') metrics.lcp = Math.round(entry.startTime)
            if (type === 'layout-shift' && !entry.hadRecentInput) metrics.shift += entry.value
            if (type === 'longtask') metrics.longestTask = Math.max(metrics.longestTask, entry.duration)
          }
        }).observe({ type, buffered: true })
      }
    })
    await page.goto(server.resolvedUrls.local[0])
    await page.waitForSelector('h1')
    await page.evaluate(() => document.fonts.ready)
    await page.waitForTimeout(2000)
    const metrics = await page.evaluate(() => {
      const headings = [...document.querySelectorAll('h1,h2,h3,h4,h5,h6')].map(el => Number(el.tagName[1]))
      return { ...window.metrics, headings, scripts: performance.getEntriesByType('resource')
        .filter(r => r.name.endsWith('.js')).map(r => r.name.split('/').pop()) }
    })
    console.log(width, metrics.lcp, 'ms LCP,', metrics.shift, 'CLS,', metrics.longestTask, 'ms longest task', metrics.scripts)
    assert.equal(metrics.headings.filter(n => n === 1).length, 1)
    assert(metrics.headings.every((n,i,a) => n <= (a[i-1] || 0) + 1))
    assert(metrics.lcp > 0 && metrics.shift < .1)
    assert(!metrics.scripts.some(name => name.startsWith('ProjectArt')))
    await page.close()
  }
} finally {
  await browser.close()
  server.httpServer.close()
}

