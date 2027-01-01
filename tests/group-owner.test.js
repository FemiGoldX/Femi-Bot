import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-groupInfo.js'

test('Avoid showing the group ID as an unknown owner', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.chat = '123@g.us'
  global.db.data.chats = { [m.chat]: {} }
  conn.profilePictureUrl = async () => null
  conn.sendFile = (_, image, file, text, msg, flag, opts) => replies.push(opts.mentions)
  await run({ participants: [], groupMetadata: { id: m.chat } })
  assert.deepEqual(replies[0], [])
})
