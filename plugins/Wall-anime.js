import axios from 'axios'
let handler = async (m, { command, conn, usedPrefix }) => {
  let res = (
    await axios.get(
      `https://raw.githubusercontent.com/Guru322/api/Guru/BOT-JSON/anime-${command}.json`
    )
  ).data
  const images = Array.isArray(res) ? res.filter(url => typeof url === 'string' && url.trim()) : []
  if (!images.length) return m.reply('No wallpapers available.')
  const image = images[Math.floor(images.length * Math.random())]
  return conn.sendFile(m.chat, image, 'wallpaper.jpg', `_${command}_`, m)
  //conn.sendButton(m.chat, `_${command}_`.trim(), author, haha, [['🔄 NEXT 🔄', `${usedPrefix + command}`]], m)
}
handler.command = handler.help = [
  'akira',
  'akiyama',
  'anna',
  'asuna',
  'ayuzawa',
  'boruto',
  'chiho',
  'chitoge',
  'deidara',
  'erza',
  'elaina',
  'eba',
  'emilia',
  'hestia',
  'hinata',
  'inori',
  'isuzu',
  'itachi',
  'itori',
  'kaga',
  'kagura',
  'kaori',
  'keneki',
  'kotori',
  'kurumi',
  'madara',
  'mikasa',
  'miku',
  'minato',
  'naruto',
  'nezuko',
  'sagiri',
  'sasuke',
  'sakura',
]
handler.tags = ['anime']
export default handler
