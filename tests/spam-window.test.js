import test from 'node:test'
import assert from 'node:assert/strict'
import { before as handler } from '../plugins/_Antispam.js'

test('Count the first message after an idle interval', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  global.db.data.chats = { room: { antiSpam: true } }
  Object.assign(m, { msg: {}, message: {}, key: { remoteJid: m.chat }, mtype: 'textMessage' })
  const bot = {}
  const { performance } = await import('perf_hooks')
  t.mock.method(performance, 'now', () => 20000)
  t.mock.method(global, 'setTimeout', () => 1)
  for (let i = 0; i < 4; i++) await handler.call(bot, m)
  assert.ok(!user.banned)
  await handler.call(bot, m)
  assert.equal(user.banned, true)
})
