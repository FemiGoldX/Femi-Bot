import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/tools-wa.js'

test('Strip device suffixes from WhatsApp contact links', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.quoted = { sender: '12345:7@s.whatsapp.net' }
  m.react = () => {}
  conn.sendMessage = (_, payload) => replies.push(payload.text)
  await run()
  assert.ok(replies[0].endsWith('/12345'))
  await assert.rejects(run({ text: 'abc' }))
})
