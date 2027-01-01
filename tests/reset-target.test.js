import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/owner-resetUser.js'

test('Validate user reset targets before modifying the database', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.db.data.users.b = {}
  conn.reply = (chat, text) => { assert.equal(chat, m.chat); replies.push(text) }
  await run({ text: '' })
  assert.ok(global.db.data.users.b)
  m.quoted = { sender: 'b' }
  await run({ text: '' })
  assert.equal(global.db.data.users.b, undefined)
})
