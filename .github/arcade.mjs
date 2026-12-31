import {readFileSync, writeFileSync} from 'node:fs'

const dir = process.argv[2] || 'dist'
const header = (w, h) =>
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + w + ' ' + h + '" width="' + w + '" height="' + h + '" font-family="Consolas,monospace" font-weight="bold" fill="#edf7ff"><rect width="100%" height="100%" fill="#080f21"/><style>@media(prefers-reduced-motion:no-preference){.pulse{animation:pulse 2s steps(4) infinite alternate}}@keyframes pulse{to{opacity:.57}}@media(prefers-reduced-motion:reduce){.c,.s,.u{animation:none!important}}</style>'
const text = (x, y, s, t, c = '#edf7ff') =>
  '<text x="' + x + '" y="' + y + '" font-size="' + s + '" fill="' + c + '">' + t + '</text>'

const snake = readFileSync(dir + '/github-contribution-grid-snake-dark.svg', 'utf8').trim()
if (!snake.startsWith('<svg ') || !snake.endsWith('</svg>')) throw Error('SVG de Snake incompleto')

const heart = '<path d="M0 4h4V0h8v4h4V0h8v4h4v12h-4v4h-4v4h-4v4h-4v-4H8v-4H4v-4H0z"/>'
let s = header(920, 320) + '<title>Snake.exe · Contribuciones</title><rect x="7" y="7" width="906" height="306" rx="12" fill="none" stroke="#28528c" stroke-width="3"/>'
s += text(28, 53, 29, '06 / SNAKE.EXE') + text(350, 52, 23, 'CONTRIBUCIONES', '#89cfff')
for (let i = 0; i < 3; i++) {
  s += '<g class="pulse" fill="#a4f5df" transform="translate(' + (776 + i * 41) + ' 28)" style="animation-delay:-' + i * 0.45 + 's">' + heart + '</g>'
}
s += '<g transform="translate(20 62)">' + snake.replace(/<svg [^>]*>/, '<svg viewBox="-16 -32 880 192" width="880" height="192" preserveAspectRatio="xMidYMid meet">').replace(':root{', 'svg{') + '</g>'
s += '<defs><pattern id="crt" width="4" height="4" patternUnits="userSpaceOnUse"><path d="M0 0H4" stroke="#020913" opacity=".16"/></pattern></defs><rect x="20" y="62" width="880" height="192" fill="url(#crt)"/>'
s += text(29, 288, 21, 'PLAYER 01  /  EDUARDOEVZ', '#89cfff') + text(742, 288, 21, '▶ AUTO PLAY', '#a4f5df') + '</svg>'
writeFileSync(dir + '/console.svg', s)

// Public data only. No credentials, private repository names or untrusted SVG text.
const missions = new Map([
  ['CIRYN-1', ['CIRYN-1', 'Rastrear fuentes en un modelo bilingüe', '#ciryn']],
  ['fullstack-27m', ['Nexora', 'Completar código en el cursor con IA', '#nexora']],
  ['AgroEco', ['AgroEco', 'Detectar y ubicar brotes en cultivos', '#agroeco']],
  ['financewise-ai', ['FinanceWise AI', 'Explicar cambios en la rentabilidad', '#financewise']],
  ['Cora', ['Cora', 'Cuidar la salud incluso sin conexión', '#cora']],
  ['Volcanic-2026', ['Volcanic', 'Acompañar la salud de la mujer', '#volcanic']],
])

const fechaManagua = (iso) =>
  new Intl.DateTimeFormat('en-CA', {
    timeZone: 'America/Managua',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date(iso))

let title = 'IA aplicada'
let goal = 'Entrenar modelos pequeños en CPU'
let tag = 'ENFOQUE'
let anchor = '#proyectos'

try {
  const res = await fetch('https://api.github.com/users/eduardoevz/repos?sort=pushed&direction=desc&per_page=100', {
    signal: AbortSignal.timeout(12000),
    headers: {'User-Agent': 'eduardoevz-profile-mission'},
  })
  if (!res.ok) throw Error('GitHub API ' + res.status)
  const latest = (await res.json()).find(
    (r) => !r.private && !r.fork && r.visibility === 'public' && missions.has(r.name) && r.pushed_at,
  )
  if (latest) {
    ;[title, goal, anchor] = missions.get(latest.name)
    tag = 'ÚLTIMO PUSH · ' + fechaManagua(latest.pushed_at)
    console.log('Misión destacada: ' + latest.name + ' → ' + anchor + ' · ' + tag)
  } else {
    console.warn('::warning::La API pública no devolvió un repositorio de misión. Se muestra el enfoque general.')
  }
} catch (err) {
  console.warn('::warning::Sin datos públicos. Se muestra el enfoque general.')
  console.warn(String(err && err.message ? err.message : err))
}

const m =
  header(720, 142) +
  text(24, 35, 21, '03 / CURRENT MISSION', '#89cfff') +
  text(414, 35, 18, tag, '#a4f5df') +
  '<rect class="pulse" x="26" y="65" width="14" height="14" fill="#a4f5df"/>' +
  text(57, 84, 32, title) +
  text(24, 121, 23, goal, '#d5e7ff') +
  '</svg>'
writeFileSync(dir + '/mission.svg', m)
writeFileSync(dir + '/featured-anchor.txt', anchor + '\n')
