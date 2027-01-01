import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/econ-gamble.js'

test('Use one settlement timer per roulette round', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.credit = 5000
  const timers = []
  t.mock.method(global, 'setTimeout', callback => timers.push(callback))
  const bet = () => run({ args: ['500', 'red'] })
  await bet()
  await bet()
  assert.equal(timers.length, 1)
  timers.shift()()
  await bet()
  assert.equal(timers.length, 1)
})
