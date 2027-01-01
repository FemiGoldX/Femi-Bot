import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "axios": "export default { get: async () => ({ data: [{ wrk: 'job' }] }) }"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/econ-work.js')

test('Enforce the work cooldown across concurrent requests', async t => {
  const user = {}
  global.db = { data: { users: { a: user } } }
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  user.credit = user.lastwork = 0
  t.mock.method(Math, 'random', () => 0.5)
  const results = await Promise.allSettled([run(), run()])
  assert.equal(user.credit, 1000)
  assert.equal(results.filter(r => r.status === 'fulfilled').length, 1)
})
