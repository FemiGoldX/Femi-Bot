import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "similarity": "export default () => 0"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { before: handler } = await import('../plugins/game-guessFlag_Ans.js')

test('Ignore flag hint commands and trim guesses before scoring', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  user.exp = 0
  m.quoted = { fromMe: true, isBaileys: true, text: 'use /fhint', id: 'q' }
  conn.tebakbendera = { room: [m.quoted, { name: 'India' }, 10] }
  m.text = '/fhint'
  await handler.call(conn, m)
  assert.equal(replies.length, 0)
  m.text = ' india '
  await handler.call(conn, m)
  assert.equal(user.exp, 10)
})
