//import db from '../lib/database.js'

let handler = async (m, { conn, text }) => {
  const digits = (text || '').replace(/[@+\s-]/g, '')
  const target = m.mentionedJid?.[0] || (digits ? null : m.quoted?.sender) ||
    (/^\d+$/.test(digits) ? digits + '@s.whatsapp.net' : null)
  if (!target) return conn.reply(m.chat, 'Mention a user or reply to their message.', m)
  const users = global.db.data.users
  if (!Object.hasOwn(users, target)) return conn.reply(m.chat, 'User not found.', m)
  delete users[target]
  return conn.reply(m.chat, 'Reset @' + target.split('@')[0], m, { mentions: [target] })
}
handler.help = ['reset <54xxx>']
handler.tags = ['owner']
handler.command = ['reset']
handler.admin = false
handler.rowner = true

export default handler
