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
const { default: handler } = await import('../plugins/Bible.js')

test('Keep spaces in multiword Bible references', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  let path
  globalThis.request = async url => {
    path = decodeURIComponent(new URL(url).pathname)
    return Response.json({ verses: [], text: 'sample' })
  }
  m.text = '/bible 1 John 3:16'
  await run()
  assert.equal(path, '/1 John 3:16')
})
