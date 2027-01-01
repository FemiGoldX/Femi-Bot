const starting = new WeakMap()

let handler = async (m, { conn, args, usedPrefix, command }) => {
  conn.math = conn.math ? conn.math : {}

  if (args.length < 1)
    throw `
  🧮 available difficulties : 
  
${Object.keys(modes).join(' | ')} 

_📌Example : ${usedPrefix + command} normal_
`.trim()
  let mode = args[0].toLowerCase()
  if (!Object.hasOwn(modes, mode))
    throw `
  🧮 available difficulties : 
  
 ${Object.keys(modes).join(' | ')}

_📌Example : ${usedPrefix + command} normal_
`.trim()

  let id = m.chat
  if (id in conn.math)
    return conn.reply(
      m.chat,
      '⚠️ There are still unanswered questions in this chat',
      conn.math[id][0]
    )
  if (!starting.has(conn)) starting.set(conn, new Set())
  const pending = starting.get(conn)
  if (pending.has(id)) return m.reply('A question is already being sent.')
  const math = genMath(mode)
  pending.add(id)
  let question
  try {
    question = await conn.reply(
      m.chat,
      `▢ HOW MUCH IS IT *${math.str}*=\n\n_Time:_ ${(math.time / 1000).toFixed(2)} seconds\n\n🎁 Reward : ${math.bonus} XP`,
      m
    )
  } finally {
    pending.delete(id)
  }
  conn.math[id] = [
    question,
    math,
    4,
    setTimeout(() => {
      if (conn.math[id])
        conn.reply(m.chat, `⏳ Time is over!\nThe answer is : *${math.result}*`, conn.math[id][0])
      delete conn.math[id]
    }, math.time),
  ]
}
handler.help = ['Maths <modes>']
handler.tags = ['game']
handler.command = ['maths', 'math', 'matemáticas', 'ganit']

let modes = {
  noob: [-3, 3, -3, 3, '+-', 15000, 10],
  easy: [-10, 10, -10, 10, '*/+-', 20000, 40],
  normal: [-40, 40, -20, 20, '*/+-', 40000, 150],
  hard: [-100, 100, -70, 70, '*/+-', 60000, 350],
  extreme: [-999999, 999999, -999999, 999999, '*/', 99999, 9999],
  impossible: [-99999999999, 99999999999, -99999999999, 999999999999, '*/', 30000, 35000],
  impossible2: [-999999999999999, 999999999999999, -999, 999, '/', 30000, 50000],
}

let operators = {
  '+': '+',
  '-': '-',
  '*': '×',
  '/': '÷',
}

function genMath(mode) {
  let [a1, a2, b1, b2, ops, time, bonus] = modes[mode]
  let a = randomInt(a1, a2)
  // Both multiplication and division construct the product a * b.
  const limit = Math.floor(Number.MAX_SAFE_INTEGER / Math.max(1, Math.abs(a)))
  let b = randomInt(Math.max(b1, -limit), Math.min(b2, limit + 1))
  let op = pickRandom([...ops])
  // A zero divisor would display 0 ÷ 0 while expecting an arbitrary answer.
  if (op === '/' && b === 0) b = 1
  let result = new Function(`return ${a} ${op.replace('/', '*')} ${b < 0 ? `(${b})` : b}`)()
  if (op == '/') [a, result] = [result, a]
  return {
    str: `${a} ${operators[op]} ${b}`,
    mode,
    time,
    bonus,
    result,
  }
}

function randomInt(from, to) {
  if (from > to) [from, to] = [to, from]
  from = Math.floor(from)
  to = Math.floor(to)
  return Math.floor((to - from) * Math.random() + from)
}

function pickRandom(list) {
  return list[Math.floor(Math.random() * list.length)]
}

handler.modes = modes

export default handler
