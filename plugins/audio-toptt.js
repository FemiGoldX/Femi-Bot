import { toPTT } from '../lib/converter.js'

let handler = async (m, { conn, usedPrefix, command }) => {
  let q = m.quoted ? m.quoted : m
  let mime = (q.msg || q).mimetype || ''
  if (!/video|audio/.test(mime))
    throw `✳️ Reply to the audio you want to convert to voice memo with :\n *${usedPrefix + command}*`
  let media = await q.download?.()
  if (!media) throw '❎ Failed to download media'
  let audio = await toPTT(media, 'mp4')
  if (!audio.data) throw '❎ Error converting'
  try {
    return await conn.sendFile(m.chat, audio.data, 'audio.ogg', '', m, true, { mimetype: 'audio/ogg; codecs=opus' })
  } finally {
    await audio.delete?.()
  }
}
handler.help = ['toav']
handler.tags = ['fun']

handler.command = ['toav', 'tovn']

export default handler
