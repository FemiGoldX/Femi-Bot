let handler = async (m, { conn, usedPrefix, command, args: [event], text }) => {
  let chat = global.db.data.chats[m.chat]
  if (!chat.welcome)
    throw `✳️ To use this command you must activate the Welcomes with *${usedPrefix}on* welcome`
  let te = `
  ┌─⊷ *EVENTS*
  ▢ welcome
  ▢ bye
  ▢ promote
  ▢ demote
  └───────────
  
  📌 Example :
  
  *${usedPrefix + command}* welcome @user`

  if (!event) return await m.reply(te)

  let mentions = text.replace(event, '').trimStart()
  let who = mentions ? conn.parseMention(mentions) : []
  let part = who.length ? who : [m.sender]
  let act = false
  switch (event.toLowerCase()) {
    case 'add':
    case 'bienvenida':
    case 'invite':
    case 'welcome':
      act = 'add'
      break
    case 'bye':
    case 'despedida':
    case 'leave':
    case 'remove':
      act = 'remove'
      break

    case 'promote':
    case 'promover':
      act = 'promote'
      break

    case 'demote':
    case 'degradar':
      act = 'demote'
      break

    default:
      throw te
  }
  await conn.participantsUpdate({
    id: m.chat,
    participants: part,
    action: act,
  })
  m.reply(`✅ Simulated ${event}`)
}
handler.help = ['simulate <event> @user']
handler.tags = ['group']
handler.command = ['simular', 'simulate']
handler.admin = true
handler.group = true

export default handler
