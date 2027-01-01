let handler = async (m, { conn, usedPrefix, command, text }) => {
  const number = text?.trim().replace(/^@/, '')
  const target = number
    ? (/^\d{11,13}$/.test(number) ? number + '@s.whatsapp.net' : null)
    : m.quoted?.sender
  if (!target) return m.reply('Mention a participant or reply to their message.')
  const [result] = await conn.groupParticipantsUpdate(m.chat, [target], 'demote')
  m.reply(Number(result?.status) === 200 ? '✅ User demoted' : 'Could not demote this participant.')
}
handler.help = ['demote (@tag)']
handler.tags = ['group']
handler.command = ['demote', 'degradar']
handler.group = true
handler.admin = true
handler.botAdmin = true
handler.fail = null

export default handler
