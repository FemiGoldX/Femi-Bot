import test from 'node:test'
import assert from 'node:assert/strict'
import { register } from 'node:module'

const mocks = {
  "@whiskeysockets/baileys": "export default {}"
}
const loader = `
  const mocks = ${JSON.stringify(mocks)}
  export function resolve(name, context, next) {
    if (!Object.hasOwn(mocks, name)) return next(name, context)
    return { shortCircuit: true, url: 'data:text/javascript,' + encodeURIComponent(mocks[name]) }
  }
`
register('data:text/javascript,' + encodeURIComponent(loader))
const { all: handler } = await import('../plugins/_templateResponse.js')

test('Ignore incomplete interactive replies', async t => {
  for (const paramsJson of [undefined, '{', 'null', '{}']) {
    await handler({ message: { interactiveResponseMessage: { nativeFlowResponseMessage: { paramsJson } } } })
  }
})
