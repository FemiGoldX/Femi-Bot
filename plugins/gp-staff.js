let handler = async (m, { conn, participants, groupMetadata, args }) => {
  const pp =
    (await conn.profilePictureUrl(m.chat, 'image').catch(_ => null))
  const groupAdmins = participants.filter(p => p.admin)
  const listAdmin = groupAdmins.map((v, i) => `${i + 1}. @${v.id.split('@')[0]}`).join('\n▢ ')
  let text = `
≡ *GROUP ADMINS* _${groupMetadata.subject}_

┌─⊷ *ADMINS*
▢ ${listAdmin}
└───────────
`.trim()
  const mentions = groupAdmins.map(admin => admin.id)
  if (!pp) return conn.reply(m.chat, text, m, { mentions })
  return conn.sendFile(m.chat, pp, 'staff.png', text, m, false, { mentions })
}
handler.help = ['staff']
handler.tags = ['group']
handler.command = ['staff', 'admins', 'listadmin']
handler.group = true
export default handler
