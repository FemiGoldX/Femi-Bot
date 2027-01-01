import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "../lib/uploadImage.js": "export default async () => 'url'",
  "node-fetch": "export default null"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/tool-resize.js')

test('Validate file lengths and supported media before upload', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  let downloads = 0
  m.download = () => ++downloads
  m.mimetype = 'image/png'
  conn.sendMessage = () => {}
  for (const text of ['-1', 'Infinity', '1.5']) await assert.rejects(run({ text }))
  m.mimetype = 'application/msword.document'
  await assert.rejects(run({ text: '10' }))
  assert.equal(downloads, 0)
})
