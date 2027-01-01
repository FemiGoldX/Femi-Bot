import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "../lib/converter.js": "export const toPTT = data => ({ data })"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/audio-toptt.js')

test('Read nested quoted media for voice note conversion', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.quoted = { msg: { mimetype: 'audio/mpeg' }, download: () => Buffer.from('input') }
  conn.sendFile = (...args) => replies.push(args)
  await run()
  assert.equal(replies[0][2], 'audio.ogg')
})
