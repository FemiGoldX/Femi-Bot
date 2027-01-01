let handler = async (m, { conn, args, usedPrefix, command }) => {
  const who = args[0] || m.chat
  const chat = global.db.data.chats[who]
  if (!chat || !who.endsWith('@g.us')) throw 'Unknown group.'
  chat.expired = false
  m.reply(`✅ Removed expiration days for this group`)
}
handler.help = ['delexpired']
handler.tags = ['owner']
handler.command = /^(delexpired)$/i
handler.rowner = true
handler.group = true

export default handler
