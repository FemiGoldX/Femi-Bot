import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/game-math_answer.js'

test('Accept whitespace around numeric maths replies', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  user.exp = 0
  m.quoted = { id: 'q', text: '▢ HOW MUCH IS IT', fromMe: true }
  m.text = '  -5\n'
  conn.math = { room: [m.quoted, { result: -5, bonus: 12 }, 4] }
  await handler.before.call(conn, m)
  assert.equal(user.exp, 12)
  assert.equal(conn.math.room, undefined)
})
