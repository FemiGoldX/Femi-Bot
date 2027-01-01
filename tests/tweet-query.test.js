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
const { default: handler } = await import('../plugins/dl-twitter.js')

test('Preserve query parameters in shared post URLs', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.wait = 'wait'
  const text = 'https://x.com/example/status/1?s=1&t=abc#media'
  globalThis.request = async url => {
    replies.push(new URL(url).searchParams.get('url'))
    return Response.json({ media: [] })
  }
  await run({ text })
  assert.equal(replies.at(-1), text)
})
