let handler = async (m, { conn, args, usedPrefix, command }) => {
  const numbers = global.prems.map(value => String(value).replace(/[^0-9]/g, '')).filter(Boolean)
  const prem = [...new Set(numbers)].map(number => number + '@s.whatsapp.net')
    .filter(jid => jid !== conn.user.jid)
  let teks =
    `▢ *PREMIUM USERS*\n─────────────\n` + prem.map(v => '- @' + v.replace(/@.+/, '')).join`\n`
  m.reply(teks, null, { mentions: conn.parseMention(teks) })
}
handler.help = ['listprem']
handler.tags = ['main']
handler.command = ['listprem', 'premlist', 'listpremium']

export default handler
