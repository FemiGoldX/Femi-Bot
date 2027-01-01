import fetch from 'node-fetch'

let handler = async (m, { conn, usedPrefix, args, command, text }) => {
  if (!text) throw `You need to give the URL of Any Instagram video, post, reel, image`
  m.reply(wait)

  let res
  try {
    res = await fetch(`https://api.guruapi.tech/insta/v1/igdl?url=${text}`)
  } catch (error) {
    throw `An error occurred: ${error.message}`
  }

  let api_response = await res.json()

  const mediaArray = Array.isArray(api_response?.media)
    ? api_response.media.filter(item => item?.url && ['video', 'photo', 'image'].includes(item.type))
    : []
  if (!mediaArray.length) throw 'No video or image found.'

  for (const { type: mediaType, url: mediaURL } of mediaArray) {
    let cap = `HERE IS THE ${mediaType.toUpperCase()} >,<`

    if (mediaType === 'video') {
      await conn.sendFile(m.chat, mediaURL, 'instagram.mp4', cap, m)
    } else {
      await conn.sendFile(m.chat, mediaURL, 'instagram.jpg', cap, m)
    }
  }
}

handler.help = ['instagram']
handler.tags = ['downloader']
handler.command = /^(instagram|igdl|ig|insta)$/i

export default handler
