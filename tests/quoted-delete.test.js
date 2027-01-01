import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-delete.js'

test('Preserve the original message key when deleting bot replies', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.quoted = { vM: { key: { id: 'q', fromMe: true } } }
  m.message = { extendedTextMessage: { contextInfo: { stanzaId: 'q' } } }
  conn.sendMessage = (_, payload) => replies.push(payload.delete)
  await run()
  assert.equal(replies[0].fromMe, true)
  assert.equal(replies[0].id, 'q')
})
