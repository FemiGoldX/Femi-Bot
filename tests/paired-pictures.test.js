import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "node-fetch": "export default (...args) => globalThis.request(...args)"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/Wall-couplepp.js')

test('Check both profile pictures before sending the first half', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  globalThis.request = async url => ({
    json: async () => [{ cowo: 'first', cewe: 'second' }],
    ok: url !== 'second', buffer: async () => Buffer.alloc(1),
  })
  let sends = 0
  conn.sendFile = () => { sends++ }
  await run()
  assert.equal(sends, 0)
})
