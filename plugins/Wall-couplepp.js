import fetch from 'node-fetch'
let handler = async (m, { conn }) => {
  let data = await (
    await fetch('https://raw.githubusercontent.com/KazukoGans/database/main/anime/ppcouple.json')
  ).json()
  let cita = data[Math.floor(Math.random() * data.length)]

  if (!cita?.cowo || !cita?.cewe) return m.reply('No pair available.')
  const pair = await Promise.all([fetch(cita.cowo), fetch(cita.cewe)])
  if (pair.some(response => !response.ok)) return m.reply('Could not load both images.')
  const [cowi, ciwi] = await Promise.all(pair.map(response => response.buffer()))
  await conn.sendFile(m.chat, cowi, '', '♂️', m)
  await conn.sendFile(m.chat, ciwi, '', '♀️', m)
}
handler.help = ['ppcouple', 'ppcp']
handler.tags = ['img']
handler.command = ['couplepp', 'ppcouple', 'ppcp']

export default handler
