let handler = async (m, { conn, usedPrefix, text, command }) => {
  let waLin = ''
  if (text) {
    waLin = text.replace(/[^0-9]/g, '')
  } else if (m.quoted) {
    waLin = m.quoted.sender.split(/[:@]/)[0].replace(/[^0-9]/g, '')
  } else if (m.mentionedJid && m.mentionedJid[0]) {
    waLin = m.mentionedJid[0].split(/[:@]/)[0].replace(/[^0-9]/g, '')
  } else {
    throw `Please provide a number, quote a user, or mention a user`
  }
  if (!waLin) throw 'Please provide a valid number.'
  const waLink = `https://wa.me/${waLin}`
  const message = `*WhatsApp Link:*\n${waLink}`

  await conn.sendMessage(m.chat, { text: message }, { quoted: m })

  m.react('✅')
}

handler.help = ['wa']
handler.tags = ['tools']
handler.command = ['wa']

export default handler
