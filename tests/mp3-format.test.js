import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "../lib/converter.js": "export const toAudio = () => ({ data: 'opus' })\nexport const ffmpeg = (_, args, ext, out) => ({ data: args.includes('libmp3lame') && out })"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { default: handler } = await import('../plugins/audio-tomp3.js')

test('Encode actual MP3 data for tomp3', async t => {
  const replies = []
  const m = { sender: 'a', chat: 'room', reply: text => replies.push(text) }
  const conn = { reply: (_, text) => replies.push(text), getName: id => id }
  const run = (opts = {}) => handler(m, { conn, ...opts })
  m.download = () => Buffer.from('input')
  conn.sendFile = (_, data, name, caption, quote, ptt, options) => replies.push({ data, options })
  await run()
  assert.equal(replies[0].data, 'mp3')
  assert.equal(replies[0].options.mimetype, 'audio/mpeg')
  assert.ok(replies[0].options.asDocument)
})
