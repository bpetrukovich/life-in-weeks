import './style.css'

const COLS = 52
const WEEKS_PER_MONTH = 4
const YEARS_PER_DECADE = 10
const MONTH_GAP = 0
const DECADE_GAP = 10
const ROW_HEIGHT = 5

const BIRTH_DATE = new Date(2006, 4, 4)
const EXPECTED_YEARS_TO_LIVE = 90
const ROWS = EXPECTED_YEARS_TO_LIVE

const now = new Date()
const livedMs = now.getTime() - BIRTH_DATE.getTime()
const weeksLived = Math.floor(livedMs / (7 * 24 * 60 * 60 * 1000))

const monthTracks = Array.from({ length: COLS / WEEKS_PER_MONTH }, (_, m) =>
  Array(WEEKS_PER_MONTH).fill('1fr').join(' ') +
  (m < COLS / WEEKS_PER_MONTH - 1 ? ` ${MONTH_GAP}px` : ''),
).join(' ')

const decadeTracks = Array.from({ length: ROWS / YEARS_PER_DECADE }, (_v, _i) =>
  `${DECADE_GAP}px ${Array(YEARS_PER_DECADE).fill(`${ROW_HEIGHT}px`).join(' ')}`,
).join(' ')

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <h1>life in weeks</h1>
  <div id="board">
    <div id="grid"></div>
  </div>
`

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
  const row = decade * (YEARS_PER_DECADE + 1) + (year % YEARS_PER_DECADE) + 2
  const cell = document.createElement('div')
  cell.className = 'cell'
  if (i < weeksLived) cell.classList.add('passed')
  if (i === weeksLived) cell.classList.add('current')
  cell.style.gridColumn = String(col)
  cell.style.gridRow = String(row)
  frag.appendChild(cell)
}
grid.appendChild(frag)

const decadeFrag = document.createDocumentFragment()
for (let d = 0; d < ROWS / YEARS_PER_DECADE; d++) {
  const label = document.createElement('div')
  label.className = 'axis-label decade'
  label.textContent = String(d * YEARS_PER_DECADE)
  label.style.gridColumn = '1'
  label.style.gridRow = String(d * (YEARS_PER_DECADE + 1) + 1)
  decadeFrag.appendChild(label)
}
grid.appendChild(decadeFrag)
