import fetch from 'node-fetch'

let itunesHandler = async (m, { conn, text }) => {
  if (!text) throw 'Please provide a song name'

  try {
    let res = await fetch(`https://api.popcat.xyz/itunes?q=${encodeURIComponent(text)}`)

    if (!res.ok) {
      throw new Error(`API request failed with status ${res.status}`)
    }

    let json = await res.json()
    if (!json?.name) return m.reply('No matching track found.')

    console.log('JSON response:', json)

    let songInfo = `*Song Information:*\n
     • *Name:* ${json.name}\n
     • *Artist:* ${json.artist}\n
     • *Album:* ${json.album}\n
     • *Release Date:* ${json.release_date}\n
     • *Price:* ${json.price}\n
     • *Length:* ${json.length}\n
     • *Genre:* ${json.genre}\n
     • *URL:* ${json.url}`

    // Check if thumbnail is present, then send it with songInfo as caption
    if (json.thumbnail) {
      await conn.sendFile(m.chat, json.thumbnail, 'thumbnail.jpg', songInfo, m)
    } else {
      m.reply(songInfo)
    }
  } catch (error) {
    console.error(error)
    return m.reply('The track lookup is unavailable.')
  }
}

itunesHandler.help = ['itunes']
itunesHandler.tags = ['tools']
itunesHandler.command = /^(itunes)$/i

export default itunesHandler
