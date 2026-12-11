import './style.css'

const COLS = 52
const ROWS = 90
const WEEKS_PER_MONTH = 4
const YEARS_PER_DECADE = 10
const MONTH_GAP = 26
const DECADE_GAP = 26

const monthTracks = Array.from({ length: COLS / WEEKS_PER_MONTH }, (_, m) =>
  Array(WEEKS_PER_MONTH).fill('1fr').join(' ') +
  (m < COLS / WEEKS_PER_MONTH - 1 ? ` ${MONTH_GAP}px` : ''),
).join(' ')

const decadeTracks = Array.from({ length: ROWS / YEARS_PER_DECADE }, (_, d) =>
  Array(YEARS_PER_DECADE).fill('14px').join(' ') +
  (d < ROWS / YEARS_PER_DECADE - 1 ? ` ${DECADE_GAP}px` : ''),
).join(' ')

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `<h1>life in weeks</h1><div id="grid"></div>`

const grid = document.querySelector<HTMLDivElement>('#grid')!
grid.style.gridTemplateColumns = monthTracks
grid.style.gridTemplateRows = decadeTracks

const frag = document.createDocumentFragment()
for (let i = 0; i < COLS * ROWS; i++) {
  const week = i % COLS
  const year = Math.floor(i / COLS)
  const month = Math.floor(week / WEEKS_PER_MONTH)
  const col = month * (WEEKS_PER_MONTH + 1) + (week % WEEKS_PER_MONTH) + 1
  const decade = Math.floor(year / YEARS_PER_DECADE)
  const row = decade * (YEARS_PER_DECADE + 1) + (year % YEARS_PER_DECADE) + 1
  const cell = document.createElement('div')
  cell.className = 'cell'
  cell.style.gridColumn = String(col)
  cell.style.gridRow = String(row)
  frag.appendChild(cell)
}
grid.appendChild(frag)