import { ffmpeg } from '../lib/converter.js'

let handler = async (m, { conn, usedPrefix, command }) => {
  let q = m.quoted ? m.quoted : m
  let media = await q.download?.()
  if (!media) throw '❎ Failed to download media'
  let audio = await ffmpeg(media, ['-vn', '-c:a', 'libmp3lame'], 'mp4', 'mp3')
  if (!audio.data) throw '❎ Error converting'
  try {
    return await conn.sendFile(m.chat, audio.data, 'audio.mp3', '', m, false, {
      mimetype: 'audio/mpeg',
      asDocument: true,
    })
  } finally {
    await audio.delete?.()
  }
}
handler.help = ['tomp3']
handler.tags = ['fun']
handler.command = /^to(mp3|a(udio)?)$/i

export default handler
