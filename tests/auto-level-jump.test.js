import test from 'node:test'
import assert from 'node:assert/strict'
import { before as handler } from '../plugins/_autolevelup.js'

test('Resolve automatic level jumps in a single lookup', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  Object.assign(user, { autolevelup: true, level: 0 })
  let reads = 0
  Object.defineProperty(user, 'exp', { get() { reads++; return 100000 } })
  global.rpg = { role: n => ({ name: String(n) }) }
  await run()
  assert.ok(user.level > 10)
  assert.equal(reads, 1)
  assert.equal(user.role, String(user.level))
})
