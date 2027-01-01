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
const { default: handler } = await import('../plugins/dl-instagram.js')

test('Handle empty Instagram results and image carousel entries', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.wait = 'wait'
  let media = []
  globalThis.request = async () => Response.json({ media })
  const start = () => run({ text: 'example' })
  await assert.rejects(start(), /No video/)
  media = [null, { type: 'image', url: 'a' }, { type: 'video', url: 'b' }]
  conn.sendFile = (_, url) => replies.push(url)
  await start()
  assert.deepEqual(replies.slice(-2), ['a', 'b'])
})
