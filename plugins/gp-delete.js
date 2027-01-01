let handler = async (m, { conn, usedPrefix, command }) => {
  if (!m.quoted) throw `✳️ Reply to the message you want to delete`
  const key = m.quoted.vM?.key ?? m.quoted.fakeObj?.key
  const context = m.message?.extendedTextMessage?.contextInfo
  const id = key?.id ?? m.quoted.id ?? context?.stanzaId
  if (!id) throw 'Missing quoted message ID'
  return conn.sendMessage(m.chat, {
    delete: {
      remoteJid: m.chat, id,
      fromMe: key?.fromMe ?? Boolean(m.quoted.fromMe),
      participant: key?.participant ?? context?.participant ?? m.quoted.sender,
    },
  })
}
handler.help = ['delete']
handler.tags = ['group']
handler.command = /^del(ete)?$/i
handler.group = false
handler.admin = true
handler.botAdmin = true

export default handler
