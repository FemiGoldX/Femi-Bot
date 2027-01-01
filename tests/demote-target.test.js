import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-demote.js'

test('Validate demotion targets and wait for the group response', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  let calls = 0
  conn.groupParticipantsUpdate = async () => { calls++; return [{ status: '403' }] }
  await run({ text: 'abc' })
  assert.equal(calls, 0)
  m.quoted = { sender: 'b' }
  await run({ text: '' })
  assert.equal(calls, 1)
  assert.doesNotMatch(replies.pop(), /✅/)
})
