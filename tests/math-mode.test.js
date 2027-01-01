import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/game-math.js'

test('Reject inherited properties as math difficulties', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  await assert.rejects(run({ args: ['constructor'] }), /available difficulties/)
})
