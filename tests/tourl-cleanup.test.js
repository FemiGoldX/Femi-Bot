import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "fs": "export default { existsSync: () => true, mkdirSync() {}, writeFileSync: p => files.add(p), unlinkSync: p => files.delete(p) }",
  "../lib/imgur.js": "export default async () => { throw Error('upload failed') }"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/tools-tourl.js')

test('Clean up temporary media after failed uploads', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  globalThis.files = new Set()
  m.mimetype = 'image/png'
  m.download = () => Buffer.from('test')
  await assert.rejects(run(), /upload failed/)
  assert.equal(files.size, 0)
})
