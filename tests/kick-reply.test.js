import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-kick.js'

test('Handle quoted kick targets and rejected removals', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.quoted = { sender: 'b' }
  conn.groupParticipantsUpdate = async (_, targets) => {
    assert.deepEqual(targets, ['b'])
    return [{ status: '404' }]
  }
  await run()
  assert.doesNotMatch(replies.pop(), /✅/)
})
