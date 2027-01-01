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
const { default: handler } = await import('../plugins/dl-gitclone.js')

test('Preserve repository names ending in git', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  globalThis.request = async () => new Response(null, { headers: { 'content-disposition': 'attachment; filename=repo.zip' } })
  conn.sendFile = (_, url) => replies.push(url)
  for (const suffix of ['', '.git', '/?tab=readme']) {
    await run({ args: ['https://github.com/example/mygit' + suffix] })
    assert.equal(replies.at(-1), 'https://api.github.com/repos/example/mygit/zipball')
  }
})
