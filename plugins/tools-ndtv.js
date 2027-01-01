import fetch from 'node-fetch'

let handler = async (m, { conn }) => {
  try {
    let res = await fetch(
      'https://ndtvapi.vercel.app/general?category=latest&field=headline,description,url'
    )
    if (!res.ok) throw await res.text()
    let data = await res.json()
    if (!data.news || !data.news.length) throw new Error('No news available.')

    const available = data.news.filter(category => category?.articles?.length)
    if (!available.length) throw new Error('No articles available.')
    const newsCategory = available[Math.floor(Math.random() * available.length)]
    let articles = newsCategory.articles

    if (!articles.length) throw new Error('No news available in the selected category.')

    let randomArticleIndex = Math.floor(Math.random() * articles.length)
    let newsItem = articles[randomArticleIndex]

    let newsInfo = `•───── ୨❀୧ ─────•
    ❖ 𝑺𝑻𝑨𝑻𝑼𝑺: Active
    ㋡ 𝑪𝑹𝑬𝑨𝑻𝑶𝑹: GURU
    ☞ 𝑯𝑬𝑨𝑫𝑳𝑰𝑵𝑬: ${newsItem.headline}
    ${newsItem.description}
    🔗 𝑹𝑬𝑨𝑫 𝑴𝑶𝑹𝑬: ${newsItem.url}
    •───── ୨❀୧ ─────•`

    let thumbnail =
      'https://yt3.ggpht.com/-L8AxmJwZuy8/AAAAAAAAAAI/AAAAAAAAAAA/eZRzS7tRVX0/s900-c-k-no/photo.jpg'

    await conn.sendFile(m.chat, thumbnail, 'thumbnail.jpg', newsInfo, m)

    m.react('✅')
  } catch (e) {
    console.error(e)
    m.react('❌')
  }
}

handler.help = ['news']
handler.tags = ['news']
handler.command = ['ndtv']

export default handler
