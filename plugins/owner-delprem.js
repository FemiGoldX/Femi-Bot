//import db from '../lib/database.js'

let handler = async (m, { conn, usedPrefix, command, text }) => {
  let who
  if (m.isGroup)
    who = m.mentionedJid?.[0]
      ? m.mentionedJid[0]
      : m.quoted
        ? m.quoted.sender
        : text
          ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net'
          : false
  else who = text ? text.replace(/[^0-9]/g, '') + '@s.whatsapp.net' : m.chat
  let user = global.db.data.users[who]
  if (!who) return m.reply(`✳️ Mention the user\n\n📌 *Example* :\n${usedPrefix + command} @tag`)
  const number = who.split('@')[0].replace(/\D/g, '')
  const index = global.prems.findIndex(v => String(v).replace(/\D/g, '') === number)
  if (!number || index < 0) throw 'This user is not premium.'
  global.prems.splice(index, 1)
  conn.reply(m.chat, `✅ Premium removed \n\n@${who.split('@')[0]} you are no longer premium`, m, {
    mentions: [who],
  })
}
handler.help = ['delprem @user']
handler.tags = ['owner']
handler.command = ['delprem', 'delpremium']

handler.group = true
handler.rowner = true

export default handler
