import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-promote.js'

test('Check participant status before announcing a promotion', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  for (const status of ['403', '200']) {
    conn.groupParticipantsUpdate = async () => [{ status }]
    await run({ text: '@12345678901' })
    assert.equal(replies.pop().includes('✅'), status === '200')
  }
})
