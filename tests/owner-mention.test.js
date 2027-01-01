import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/owner-addsudo.js'

test('Resolve the selected owner instead of assuming a quote', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.owner = []
  m.isGroup = true
  m.mentionedJid = ['123@s.whatsapp.net']
  conn.parseMention = () => []
  await run()
  await assert.rejects(run())
  assert.equal(global.owner.length, 1)
  assert.equal(handler.command.test('-owner'), false)
})
