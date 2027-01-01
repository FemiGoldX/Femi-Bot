import uploadtoimgur from '../lib/imgur.js'
import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'node:url'
import { randomUUID } from 'node:crypto'

let handler = async m => {
  let q = m.quoted ? m.quoted : m
  let mime = (q.msg || q).mimetype || ''

  if (!mime) {
    throw '✳️ Respond to an image/video'
  }
  let mediaBuffer = await q.download()

  if (mediaBuffer.length > 10 * 1024 * 1024) {
    throw '✴️ Media size exceeds 10 MB. Please upload a smaller file.'
  }

  const format = /^(?:image\/(png|jpe?g|gif)|video\/(mp4))$/i.exec(mime)
  if (!format) return m.reply(`♕ ${mediaBuffer.length} Byte(s) (Unknown)`)

  const tmpDir = fileURLToPath(new URL('../tmp/', import.meta.url))
  fs.mkdirSync(tmpDir, { recursive: true })
  const mediaPath = path.join(tmpDir, `media_${randomUUID()}.${format[1] || format[2]}`)
  fs.writeFileSync(mediaPath, mediaBuffer)
  try {
    const link = await uploadtoimgur(mediaPath)
    const fileSizeMB = (mediaBuffer.length / (1024 * 1024)).toFixed(2)
    return m.reply(`✅ *Media Upload Successful*\n♕ *File Size:* ${fileSizeMB} MB\n♕ *URL:* ${link}`)
  } finally {
    fs.unlinkSync(mediaPath)
  }
}

handler.help = ['tourl']
handler.tags = ['tools']
handler.command = ['url', 'tourl']

export default handler
