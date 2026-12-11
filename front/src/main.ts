import './style.css'

const COLS = 52
const WEEKS_PER_MONTH = 4
const YEARS_PER_DECADE = 10
const MONTH_GAP = 0
const DECADE_GAP = 16
const ROW_HEIGHT = 16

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

const monthNames = Array.from({ length: COLS / WEEKS_PER_MONTH }, (_, m) => {
  const middleWeek = m * WEEKS_PER_MONTH + WEEKS_PER_MONTH / 2
  const date = new Date(Date.UTC(2024, 0, 1 + middleWeek * 7))
  return date.toLocaleString('en-US', { month: 'short' })
})

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <h1>life in weeks</h1>
  <div id="board">
    <div id="top-axis"></div>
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

const topAxis = document.querySelector<HTMLDivElement>('#top-axis')!
topAxis.style.gridTemplateColumns = monthTracks
const topFrag = document.createDocumentFragment()
for (let m = 0; m < COLS / WEEKS_PER_MONTH; m++) {
  const label = document.createElement('div')
  label.className = 'axis-label top'
  label.textContent = monthNames[m]
  label.style.gridColumn = `${m * (WEEKS_PER_MONTH + 1) + 1} / span ${WEEKS_PER_MONTH}`
  topFrag.appendChild(label)
}
topAxis.appendChild(topFrag)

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
