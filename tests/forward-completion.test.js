import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-totag.js'

test('Wait for quoted forwarding before marking tag complete', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.quoted = { vM: { key: { id: 'q' } } }
  conn.user = { jid: 'bot' }
  conn.sendMessage = async (_, payload) => payload.forward
  assert.deepEqual(await run({ participants: [] }), m.quoted.vM)
})
