let handler = async (m, { conn, participants, usedPrefix, command }) => {
  let kickte = `✳️ Correct use of the command\n*${usedPrefix + command}* @tag`

  const target = m.mentionedJid?.[0] || m.quoted?.sender
  if (!target) return m.reply(kickte)
  const [result] = await conn.groupParticipantsUpdate(m.chat, [target], 'remove')
  if (Number(result?.status) !== 200) return m.reply('Could not remove this participant.')
  m.reply(`✅ User kicked`)
}

handler.help = ['kick @user']
handler.tags = ['group']
handler.command = ['kick', 'expulsar']
handler.admin = true
handler.group = true
handler.botAdmin = true

export default handler
