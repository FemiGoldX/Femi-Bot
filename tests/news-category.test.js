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
const { default: handler } = await import('../plugins/tools-ndtv.js')

test('Choose a populated news category before selecting an article', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.react = () => {}
  t.mock.method(Math, 'random', () => 0)
  globalThis.request = async () => Response.json({ news: [{ articles: [] }, { articles: [{ headline: 'Sample' }] }] })
  conn.sendFile = (_, image, file, caption) => replies.push(caption)
  await run()
  assert.match(replies[0], /Sample/)
})
