import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../lib/queque.js'

test('Separate queue item notifications from reserved event names', async t => {
  const queue = new handler()
  queue.add('error')
  queue.unqueue()
  assert.equal(queue.getSize(), 0)
})
