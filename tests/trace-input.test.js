import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "../lib/uploadImage.js": "export default async () => null",
  "node-fetch": "export default async () => null"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/tools-traceanime.js')

test('Show the image prompt when trace receives text', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  await run()
  assert.match(replies[0], /Respond to an image/)
})
