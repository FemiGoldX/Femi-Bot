let handler = async (m, { conn, text }) => {
  let who
  if (m.isGroup) {
    who = m.mentionedJid?.[0] ? m.mentionedJid[0] : m.quoted ? m.quoted.sender : text
  } else {
    who = m.chat
  }
  if (!who || !/^\d+(?:@s\.whatsapp\.net)?$/.test(who)) throw 'Mention a valid user.'
  const id = who.split('@')[0]
  if (global.owner.some(([number]) => number === id)) throw 'This person is already an owner!'
  const name = await conn.getName(id + '@s.whatsapp.net')
  global.owner.push([who.split('@')[0], name, true])
  const caption = `Now @${who.split('@')[0]} has been made an Owner!`
  await conn.reply(m.chat, caption, m, {
    mentions: conn.parseMention(caption),
  })
}
handler.help = ['addowner @user']
handler.tags = ['owner']
handler.command = /^(add|give)(owner|sudo)$/i
handler.owner = true

export default handler
