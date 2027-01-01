//import db from '../lib/database.js'

let handler = async (m, { conn, participants, groupMetadata }) => {
  const pp =
    (await conn.profilePictureUrl(m.chat, 'image').catch(_ => null)) || './Assets/Gurulogo.jpg'
  const {
    isBanned,
    welcome,
    detect,
    sWelcome,
    sBye,
    sPromote,
    sDemote,
    antiLink,
    delete: del,
  } = global.db.data.chats[m.chat]
  const groupAdmins = participants.filter(p => p.admin)
  const listAdmin = groupAdmins.map((v, i) => `${i + 1}. @${v.id.split('@')[0]}`).join('\n')
  const owner =
    groupMetadata.owner ||
    groupAdmins.find(p => p.admin === 'superadmin')?.id ||
    null
  let text = `
┌──「 *INFO GROUP* 」
▢ *♻️ID:*
   • ${groupMetadata.id}
▢ *🔖NAME* : 
• ${groupMetadata.subject}
▢ *👥Members* :
• ${participants.length}
▢ *🤿Group Owner:*
• ${owner ? '@' + owner.split('@')[0] : 'Unknown'}
▢ *🕵🏻‍♂️Admins:*
 ${listAdmin}
▢ *🪢 group configuration:*
• ${isBanned ? '✅' : '❎'} Banned
• ${welcome ? '✅' : '❎'} Welcome
• ${detect ? '✅' : '❎'} Detector
• ${del ? '❎' : '✅'} Anti Delete
• ${antiLink ? '✅' : '❎'} Anti Link WhatsApp

*▢  📬 message settings:*
• Welcome: ${sWelcome}
• Farewell: ${sBye}
• Promoted: ${sPromote}
• Degraded: ${sDemote}

▢ *📌Description* :
   • ${groupMetadata.desc?.toString() || 'unknown'}
`.trim()
  conn.sendFile(m.chat, pp, 'pp.jpg', text, m, false, {
    mentions: [...new Set([...groupAdmins.map(v => v.id), owner].filter(Boolean))],
  })
}

handler.help = ['infogp']
handler.tags = ['group']
handler.command = ['infogrupo', 'groupinfo', 'infogp']
handler.group = true

export default handler
