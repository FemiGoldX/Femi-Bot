import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "@whiskeysockets/baileys": "export const areJidsSameUser = (a,b) => a === b",
  "awesome-phonenumber": "export default null"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/econ-leaderboard.js')

test('Limit leaderboard mentions to displayed group members', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.prems = []
  user.level = 1
  global.db.data.users.b = { level: 2 }
  conn.profilePictureUrl = conn.fetchStatus = async () => null
  conn.reply = (_, text, quoted, options) => replies.push(options.mentions)
  await run({ args: [], participants: [{ id: 'a' }] })
  assert.deepEqual(replies, [['a']])
})
