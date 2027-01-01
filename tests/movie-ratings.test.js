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
const { default: handler } = await import('../plugins/tools-movie.js')

test('Show movie details when ratings or a poster are missing', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  globalThis.request = async () => Response.json({ title: 'Example', poster: 'N/A' })
  await run({ text: 'Example' })
  assert.match(replies[0], /Example/)
})
