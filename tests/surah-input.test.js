import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "node-fetch": "export default (...args) => globalThis.request(...args)",
  "@vitalets/google-translate-api": "export async function translate(text) { return { text } }"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/Quran-surah.js')

test('Parse the full surah name after the command', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  const asma = { ar: { short: 'x' }, en: { short: 'Sample Name' } }
  let count = 0
  globalThis.request = async () => {
    count++
    return Response.json({ data: count === 1 ? [{ number: 1, asma }] : { asma, type: {}, tafsir: {} } })
  }
  m.text = '/surah  Sample Name'
  await run()
  assert.equal(count, 2)
})
