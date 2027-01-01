import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/main-blocklist.js'

test('Distinguish blocklist fetch failures from empty results', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  conn.fetchBlocklist = async () => { throw Error('offline') }
  await assert.rejects(run(), /offline/)
  conn.fetchBlocklist = async () => []
  conn.parseMention = () => []
  await run()
  assert.match(replies[0], /Total .*0/)
})
