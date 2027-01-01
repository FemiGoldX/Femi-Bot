import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/main-listprem.js'

test('Normalize numeric and duplicate premium entries', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.prems = [123, '+1 23', '', 456]
  conn.user = { jid: '456@s.whatsapp.net' }
  conn.parseMention = () => []
  await run()
  assert.deepEqual(replies[0].match(/@\d+/g), ['@123'])
})
