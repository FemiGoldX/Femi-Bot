import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/owner-delprem.js'

test('Remove the same premium record that matched the request', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.db.data.users.a = {}
  global.prems = ['+12 34', '56']
  m.isGroup = true
  m.mentionedJid = ['1234@s.whatsapp.net']
  await run()
  assert.deepEqual(global.prems, ['56'])
  await assert.rejects(run())
  assert.deepEqual(global.prems, ['56'])
})
