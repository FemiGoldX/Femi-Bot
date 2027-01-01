let handler = async (m, { conn, text, participants }) => {
  let users = participants.map(u => u.id).filter(v => v !== conn.user.jid)
  if (!m.quoted) throw `✳️ Reply to a message`
  const forward = m.quoted.fakeObj ?? m.quoted.vM
  if (!forward) throw 'Cannot forward this message.'
  return conn.sendMessage(m.chat, { forward, mentions: users })
}

handler.help = ['totag']
handler.tags = ['group']
handler.command = /^(totag|tag)$/i

handler.admin = true
handler.group = true

export default handler
