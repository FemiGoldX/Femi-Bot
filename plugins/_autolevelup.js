//import db from '../lib/database.js'
import { findLevel } from '../lib/levelling.js'

export async function before(m, { conn }) {
  let user = global.db.data.users[m.sender]
  if (!user.autolevelup) return !0
  let before = user.level * 1
  const target = findLevel(user.exp, global.multiplier)
  if (!Number.isFinite(target)) return
  if (before >= 0 && target > before) user.level = target
  user.role = global.rpg.role(user.level).name
  if (before !== user.level) {
    m.reply(
      `
*▢ LEVEL UP*

 *${before}* ‣  *${user.level}*
 ROLE : *${user.role}*
 
 _to deactivate write_
_*/off autolevelup*_
	`.trim()
    )
  }
}
