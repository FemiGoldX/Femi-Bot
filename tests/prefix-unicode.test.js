import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/owner-setprefix.js'

test('Accept a single supplementary Unicode symbol as a command prefix', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  await run({ text: '🟢' })
  assert.equal(global.prefix.exec('🟢help')[0], '🟢')
  assert.equal(global.prefix.test('🟠help'), false)
  await assert.rejects(run({ text: '!!' }))
})
