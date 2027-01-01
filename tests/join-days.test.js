import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/owner-join.js'

test('Validate rental duration before joining and initialize new chat records', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.db.data.chats = {}
  global.owner = []
  t.mock.method(global, 'setTimeout', fn => fn())
  let attempts = 0
  conn.groupAcceptInvite = async () => { attempts++; throw Error('offline') }
  const text = 'https://chat.whatsapp.com/abcdefghijklmnopqrst'
  await assert.rejects(run({ text, args: [text, '-1'], isOwner: true }))
  assert.equal(attempts, 0)
  assert.ok(!handler.command.includes('invite'))
})
