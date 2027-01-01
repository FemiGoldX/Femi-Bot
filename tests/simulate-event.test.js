import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-simulate.js'

test('Validate simulated events before acknowledging them', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.db.data.chats = { room: { welcome: true } }
  await assert.rejects(run({ args: ['oops'], text: 'oops' }))
  assert.equal(replies.length, 0)
  conn.participantsUpdate = async e => replies.push(e.action)
  await run({ args: ['bye'], text: 'bye' })
  assert.equal(replies[0], 'remove')
})
