import test from 'node:test'
import assert from 'node:assert/strict'
import handler from '../lib/tictactoe.js'

test('Reject invalid player values before marking the board', async t => {
  const game = new handler()
  for (const player of [0.5, NaN, null]) assert.equal(game.turn(player, 0), -2)
  assert.equal(game.board, 0)
  assert.equal(game.turn(false, 0), 1)
  assert.equal(game.turn(1, 1), 1)
})
