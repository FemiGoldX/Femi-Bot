import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "@whiskeysockets/baileys": "export default {}"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/owner-setprivacy.js')

test('Require whole menu selections for privacy changes', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  let changes = []
  conn.updateLastSeenPrivacy = async value => changes.push(value)
  for (const args of [['1.5', '1'], ['1', '1x'], ['1', '2']]) await run({ args })
  assert.deepEqual(changes, ['contacts'])
})
