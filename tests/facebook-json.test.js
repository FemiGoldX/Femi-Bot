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
const { default: handler } = await import('../plugins/dl-facebook.js')

test('Parse Facebook metadata before reading the media location', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  globalThis.rwait = globalThis.done = ''
  m.react = () => {}
  const link = 'https://fb.watch/example/?a=1&b=2'
  globalThis.request = async url => {
    if (url === 'fixture') return new Response('mock')
    assert.equal(new URL(url).searchParams.get('url'), link)
    return Response.json({ result: { title: 'test', hd: 'fixture' } })
  }
  conn.sendFile = (_, bytes) => replies.push(bytes.toString())
  await run({ args: [link] })
  assert.deepEqual(replies, ['mock'])
})
