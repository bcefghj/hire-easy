import puppeteer from 'puppeteer-core'

const CHROME = '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'
const BASE = 'http://localhost:4188'
const OUT = '/tmp/pinyi_shots'
import { mkdirSync } from 'fs'
mkdirSync(OUT, { recursive: true })

const browser = await puppeteer.launch({ executablePath: CHROME, headless: 'new', args: ['--no-sandbox'] })

async function shot(name, { width, height, hash, wait = 1500 }) {
  const page = await browser.newPage()
  await page.setViewport({ width, height, deviceScaleFactor: 2, isMobile: width < 900, hasTouch: width < 900 })
  await page.goto(`${BASE}/#${hash}`, { waitUntil: 'networkidle2' })
  await new Promise((r) => setTimeout(r, wait))
  await page.screenshot({ path: `${OUT}/${name}.png` })
  console.log('shot', name)
  await page.close()
}

// 手机模式（窄）
await shot('phone_dashboard', { width: 390, height: 844, hash: '/dashboard' })
await shot('phone_pool', { width: 390, height: 844, hash: '/pool' })
await shot('phone_chat', { width: 390, height: 844, hash: '/chat', wait: 800 })
await shot('phone_more', { width: 390, height: 844, hash: '/more' })
await shot('phone_report', { width: 390, height: 844, hash: '/report' })
// 电脑模式（宽）
await shot('desktop_dashboard', { width: 1440, height: 900, hash: '/dashboard' })
await shot('desktop_pool', { width: 1440, height: 900, hash: '/pool' })

await browser.close()
console.log('done')
