import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/fun-chacter.js'

test('Avoid undefined arguments when the character command lacks a mention', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.quoted = { sender: '42@s.whatsapp.net' }
  conn.sendMessage = (_, payload) => replies.push(payload.mentions)
  await run({ text: 'test' })
  assert.deepEqual(replies[0], [m.quoted.sender])
})
