import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../plugins/gp-staff.js'

test('Send the admin list as text when no group photo exists', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  conn.profilePictureUrl = async () => { throw Error('no picture') }
  conn.sendFile = () => assert.fail('missing local image')
  await run({ participants: [{ admin: 'admin', id: '42@s.whatsapp.net' }], groupMetadata: { subject: 'Test' } })
  assert.match(replies[0], /@42/)
})
