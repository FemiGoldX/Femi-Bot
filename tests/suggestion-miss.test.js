import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "didyoumean": "export default () => null",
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
const { before: handler } = await import('../plugins/_similarity.js')

test('Skip command suggestions without a prefix or match', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  global.plugins = {}
  m.text = '!unrecognised'
  conn.getName = () => assert.fail('no suggestion to address')
  await run()
  await run({ match: [['!']] })
})
