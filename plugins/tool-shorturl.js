import fetch from 'node-fetch'

let handler = async (m, { conn, args, text }) => {
  if (!text) throw '*Please provide a URL or link to shorten.*'

  const response = await fetch(`https://tinyurl.com/api-create.php?url=${encodeURIComponent(args[0])}`)
  if (!response.ok) throw 'Short link service unavailable.'
  const shortUrl1 = (await response.text()).trim()
  if (!shortUrl1) throw `*Error: Could not generate a short URL.*`

  let done =
    `*SHORT URL CREATED!!*\n\n*Original Link:*\n${text}\n*Shortened URL:*\n${shortUrl1}`.trim()

  m.reply(done)
}

handler.help = ['tinyurl', 'shorten'].map(v => v + ' <link>')
handler.tags = ['tools']
handler.command = /^(tinyurl|shorten|short|acortar|corto)$/i
handler.fail = null

export default handler
