// Session 09: screenshots the checkout feature through headless Chrome (CDP over the built-in WebSocket).
// Usage: node scripts/session-09-preview/shoot.mjs <baseUrl> <outDir>
import { spawn } from 'node:child_process'
import { mkdirSync, writeFileSync } from 'node:fs'

const [base = 'http://localhost:4319', out = '/tmp/session-09-shots'] = process.argv.slice(2)
mkdirSync(out, { recursive: true })
const port = 9339
const chrome = spawn('google-chrome', ['--headless=new', '--no-sandbox', '--disable-gpu', `--remote-debugging-port=${port}`, '--user-data-dir=/tmp/session-09-chrome', 'about:blank'], { stdio: 'ignore' })
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

let targets
for (let i = 0; i < 50; i++) {
  try { targets = await (await fetch(`http://127.0.0.1:${port}/json`)).json(); break } catch { await sleep(200) }
}
const page = targets.find((t) => t.type === 'page')
const ws = new WebSocket(page.webSocketDebuggerUrl)
await new Promise((r) => ws.addEventListener('open', r))
let id = 0
const pending = new Map()
const errors = []
ws.addEventListener('message', (e) => {
  const m = JSON.parse(e.data)
  if (m.id && pending.has(m.id)) { pending.get(m.id)(m); pending.delete(m.id) }
  if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description)
  if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) errors.push(`${m.params.response.status} ${m.params.response.url}`)
})
const send = (method, params = {}) => new Promise((r) => { const i = ++id; pending.set(i, r); ws.send(JSON.stringify({ id: i, method, params })) })
await send('Runtime.enable'); await send('Network.enable'); await send('Page.enable')

const evaluate = async (expr) => {
  const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })
  if (r.result?.exceptionDetails) throw new Error(`${expr}\n${JSON.stringify(r.result.exceptionDetails)}`)
  return r.result?.result?.value
}
const helpers = `
  window.$fill = (sel, v) => { const el = document.querySelector(sel); const proto = el.tagName === 'SELECT' ? HTMLSelectElement : el.tagName === 'TEXTAREA' ? HTMLTextAreaElement : HTMLInputElement;
    Object.getOwnPropertyDescriptor(proto.prototype, 'value').set.call(el, v); el.dispatchEvent(new Event('input', { bubbles: true })); el.dispatchEvent(new Event('change', { bubbles: true })) };
  window.$click = (text) => { const b = [...document.querySelectorAll('button,label,a')].find((x) => x.textContent.trim().startsWith(text)); if (!b) throw new Error('no ' + text); b.click() };
  window.$imgs = () => [...document.images].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.src);
`
async function shot(name, width, height = 900, full = false) {
  await sleep(500)
  const broken = await evaluate('$imgs()')
  if (broken.length) errors.push(`broken images in ${name}: ${broken}`)
  let clip
  if (full) {
    const h = await evaluate(`Math.max(document.documentElement.scrollHeight, ...[...document.querySelectorAll('[role=dialog]')].map(d => d.scrollHeight))`)
    await send('Emulation.setDeviceMetricsOverride', { width, height: Math.min(h, 4000), deviceScaleFactor: 1, mobile: width < 500 })
    await sleep(300)
  }
  const r = await send('Page.captureScreenshot', { format: 'png', clip })
  writeFileSync(`${out}/${name}.png`, Buffer.from(r.result.data, 'base64'))
  if (full) await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 500 })
}
async function go(url, width, height = 900) {
  await send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: 1, mobile: width < 500 })
  await send('Page.navigate', { url })
  await sleep(1500)
  await evaluate(helpers)
}

for (const [w, h, tag] of [[1440, 900, 'desktop'], [390, 844, 'mobile']]) {
  await go(`${base}/?seed&view=cart`, w, h)
  await shot(`${tag}-01-drawer`, w, h)
  await evaluate(`$click('Add order note')`)
  await evaluate(`$fill('textarea', 'Please gift wrap — happy birthday!')`)
  await evaluate(`$fill('input[placeholder="Discount code"]', 'nope')`); await evaluate(`$click('Apply')`)
  await shot(`${tag}-02-drawer-invalid-code`, w, h)
  await evaluate(`$fill('input[placeholder="Discount code"]', 'overit10')`); await evaluate(`$click('Apply')`)
  await evaluate(`document.querySelector('[aria-label^="Quick add Washed Dad Cap"]')?.click()`)
  await shot(`${tag}-03-drawer-promo-upsell`, w, h)
  await evaluate(`$click('Checkout')`)
  await shot(`${tag}-04-information`, w, h, true)
  await evaluate(`$click('Continue to Shipping')`)
  await shot(`${tag}-05-information-errors`, w, h)
  for (const [sel, v] of [['input[autocomplete=email]', 'ana@example.com'], ['input[autocomplete=given-name]', 'Ana'], ['input[autocomplete=family-name]', 'Silva'], ['input[autocomplete=address-line1]', 'Rua Garrett 10'], ['input[autocomplete=postal-code]', '1200-123'], ['input[autocomplete=address-level2]', 'Lisboa']])
    await evaluate(`$fill('${sel}', '${v}')`)
  await evaluate(`$click('Continue to Shipping')`)
  await evaluate(`$click('Express')`)
  await shot(`${tag}-06-shipping`, w, h, true)
  await evaluate(`$click('Continue to Payment')`)
  await evaluate(`$fill('input[autocomplete=cc-number]', '4000000000000002')`)
  await evaluate(`$fill('input[autocomplete=cc-exp]', '1229')`)
  await evaluate(`$fill('input[autocomplete=cc-csc]', '123')`)
  await evaluate(`$fill('input[autocomplete=cc-name]', 'Ana Silva')`)
  await shot(`${tag}-07-payment`, w, h, true)
  await evaluate(`$click('Review Order')`)
  await evaluate(`$click('Place Order')`)
  await shot(`${tag}-08-review-terms-error`, w, h, true)
  await evaluate(`document.querySelector('input[type=checkbox]').click()`)
  await evaluate(`$click('Place Order')`)
  await shot(`${tag}-09-processing`, w, h)
  await sleep(1800)
  await shot(`${tag}-10-declined`, w, h)
  await evaluate(`$fill('input[autocomplete=cc-number]', '4242424242424242')`)
  await evaluate(`$click('Review Order')`)
  await evaluate(`$click('Place Order')`)
  await sleep(2000)
  await shot(`${tag}-11-confirmation`, w, h, true)
  const cart = await evaluate(`localStorage.getItem('overit.cart.v1')`)
  console.log(tag, 'cart after order:', cart)
}

console.log(errors.length ? `ERRORS:\n${errors.join('\n')}` : 'no runtime errors, no 4xx, no broken images')
ws.close()
chrome.kill()
process.exit(0)
