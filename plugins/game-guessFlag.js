import fetch from 'node-fetch'
let timeout = 120000
let poin = 4999
let handler = async (m, { conn, command, usedPrefix }) => {
  conn.tebakbendera = conn.tebakbendera ? conn.tebakbendera : {}
  let id = m.chat
  if (id in conn.tebakbendera) {
    conn.reply(
      m.chat,
      'There are still unanswered questions in this chat',
      conn.tebakbendera[id][0]
    )
    throw false
  }
  let src = await (
    await fetch(
      'https://raw.githubusercontent.com/BochilTeam/database/master/games/tebakbendera2.json'
    )
  ).json()
  if (id in conn.tebakbendera) return
  if (!Array.isArray(src) || !src.length) return m.reply('No flags available.')
  let json = src[Math.floor(Math.random() * src.length)]
  let caption = `*${command.toUpperCase()}*
Timeout *${(timeout / 1000).toFixed(2)} second*
use ${usedPrefix}fhint for hint
Reward: ${poin} XP
    `.trim()
  const pending = [{}, json, poin]
  conn.tebakbendera[id] = pending
  try {
    pending[0] = await conn.sendFile(m.chat, json.img, '', caption, m)
  } catch (error) {
    delete conn.tebakbendera[id]
    throw error
  }
  conn.tebakbendera[id] = [
    pending[0],
    json,
    poin,
    setTimeout(() => {
      if (conn.tebakbendera[id]?.[0] !== pending[0]) return
      conn.reply(m.chat, `Time's up!\nThe answer is *${json.name}*`, conn.tebakbendera[id][0])
      delete conn.tebakbendera[id]
    }, timeout),
  ]
}
handler.help = ['guessflag']
handler.tags = ['game']
handler.command = /^guessflag/i

export default handler
