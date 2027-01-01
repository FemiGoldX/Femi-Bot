import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "google-it": "export default async () => []",
  "node-fetch": "export default async () => { throw Error(\"Unexpected request\") }"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/tools-google.js')

test('Handle empty search results and noninteger menu choices', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  globalThis.wait = 'wait'
  await run({ text: 'empty' })
  assert.match(replies.pop(), /No search results/)
  assert.deepEqual(conn.gogleit, {})
})
