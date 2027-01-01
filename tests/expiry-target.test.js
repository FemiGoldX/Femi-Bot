import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/owner-delexpired.js'

test('Apply delexpired to the requested group instead of the current chat', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.isGroup = true
  m.chat = 'a@g.us'
  const chats = global.db.data.chats = { 'a@g.us': { expired: 1 }, 'b@g.us': { expired: 2 } }
  await run({ args: ['b@g.us'] })
  assert.equal(chats[m.chat].expired, 1)
  assert.equal(chats['b@g.us'].expired, false)
})
