import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "@vitalets/google-translate-api": "export async function translate(text, opts) { return { text: opts.to + \" \" + text } }"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/tools-translate.js')

test('Preserve regional language tags and quoted translation text', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.quoted = { text: 'Hello' }
  await run({ args: ['zh-CN'] })
  assert.deepEqual(replies, ['zh-CN Hello'])
  delete m.quoted
  await assert.rejects(run({ args: ['en'] }))
})
