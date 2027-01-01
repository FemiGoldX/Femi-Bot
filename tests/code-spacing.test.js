import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "node-fetch": "export default (...args) => globalThis.request(...args)"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/tools-carbon.js')

test('Keep whitespace in multiline code images', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  let code
  globalThis.request = async (_, opts) => {
    code = JSON.parse(opts.body).code
    return { ok: true, buffer: async () => Buffer.alloc(1) }
  }
  conn.sendFile = () => {}
  const text = 'if x:\n    print(x)'
  await run({ text, args: text.split(/\s+/) })
  assert.equal(code, text)
})
