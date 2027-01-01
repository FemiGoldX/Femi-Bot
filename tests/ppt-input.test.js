import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/game-ppt.js'

test('Normalize rock paper scissors choices before scoring', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.exp = 0
  t.mock.method(Math, 'random', () => 0.1)
  await run({ text: ' Paper ' })
  assert.equal(user.exp, 300)
})
