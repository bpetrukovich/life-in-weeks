import './style.css'

const COLS = 52
const ROWS = 90
const WEEKS_PER_MONTH = 4
const YEARS_PER_DECADE = 10
const MONTH_GAP = 8
const DECADE_GAP = 16
const ROW_HEIGHT = 16

const monthTracks = Array.from({ length: COLS / WEEKS_PER_MONTH }, (_, m) =>
  Array(WEEKS_PER_MONTH).fill('1fr').join(' ') +
  (m < COLS / WEEKS_PER_MONTH - 1 ? ` ${MONTH_GAP}px` : ''),
).join(' ')

const decadeTracks = Array.from({ length: ROWS / YEARS_PER_DECADE }, (_, d) =>
  Array(YEARS_PER_DECADE).fill(`${ROW_HEIGHT}px`).join(' ') +
  (d < ROWS / YEARS_PER_DECADE - 1 ? ` ${DECADE_GAP}px` : ''),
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
    <div id="left-axis"></div>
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
  const row = decade * (YEARS_PER_DECADE + 1) + (year % YEARS_PER_DECADE) + 1
  const cell = document.createElement('div')
  cell.className = 'cell'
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

const leftAxis = document.querySelector<HTMLDivElement>('#left-axis')!
leftAxis.style.gridTemplateRows = decadeTracks
const leftFrag = document.createDocumentFragment()
for (let d = 0; d < ROWS / YEARS_PER_DECADE; d++) {
  const row = d * (YEARS_PER_DECADE + 1) + 1
  const label = document.createElement('div')
  label.className = 'axis-label left'
  label.textContent = String(d * YEARS_PER_DECADE)
  label.style.gridRow = String(row)
  leftFrag.appendChild(label)
}
leftAxis.appendChild(leftFrag)