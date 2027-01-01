let handler = async (m, { conn, command, text, usedPrefix, participants }) => {
  const mentionedUser = m.mentionedJid?.[0] || m.quoted?.sender
  if (!mentionedUser) return m.reply('Mention someone or reply to their message.')
  const userChar = [
    'Sigma',
    'Generous',
    'Grumpy',
    'Overconfident',
    'Obedient',
    'Good',
    'Simp',
    'Kind',
    'Patient',
    'Pervert',
    'Cool',
    'Helpful',
    'Brilliant',
    'Sexy',
    'Hot',
    'Gorgeous',
    'Cute',
  ]
  const userCharacterSeletion = userChar[Math.floor(Math.random() * userChar.length)]

  let message = `Character of @${mentionedUser.split('@')[0]}  is *${userCharacterSeletion}* 🔥⚡`

  conn.sendMessage(m.chat, { text: message, mentions: [mentionedUser] }, { quoted: m })
}
handler.help = ['character @tag']
handler.tags = ['fun']
handler.command = /^character$/i

export default handler
