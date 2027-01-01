import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/owner-un-block.js'

test('Route unblock to the correct WhatsApp action', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.mentionedJid = ['b']
  const actions = []
  conn.updateBlockStatus = async (_, action) => actions.push(action)
  for (const command of ['unblock', 'block']) await run({ command })
  assert.deepEqual(actions, ['unblock', 'block'])
})
