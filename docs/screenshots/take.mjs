// Draws the examples of the documentation in Chrome and saves a picture of
// each state. Run it with `npm run docs:screenshots` after a change.
import { fileURLToPath } from 'node:url'

import vue from '@vitejs/plugin-vue'
import { chromium } from 'playwright-core'
import { createServer } from 'vite'

const path = (relative) => fileURLToPath(new URL(relative, import.meta.url))

const shots = [
  { name: 'overflow-nav-wide', page: '/', width: 560, height: 78 },
  { name: 'overflow-nav-narrow', page: '/', width: 360, height: 190, more: 1 },
  { name: 'overflow-nav-current', page: '/contact', width: 360, height: 78 },
]

const server = await createServer({
  root: path('.'),
  configFile: false,
  plugins: [vue()],
  resolve: { alias: { '@trellis': path('../../src') } },
  server: { fs: { allow: [path('../..')] } },
})
await server.listen()
const browser = await chromium.launch({ channel: 'chrome' })

for (const { name, page: url, width, height, more } of shots) {
  const page = await browser.newPage({
    viewport: { width, height },
    deviceScaleFactor: 2,
  })
  await page.goto(new URL(url, server.resolvedUrls.local[0]).href)
  const bar = page.locator('.overflow-nav > .part')
  await bar.first().waitFor()
  if (more) await bar.locator('summary').click()
  await page.screenshot({ path: path(`../images/${name}.png`) })
}

await browser.close()
await server.close()
