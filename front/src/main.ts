import './style.css'

const COLS = 52
const WEEKS_PER_MONTH = 4
const YEARS_PER_DECADE = 10
const GRID_GAP = 3
const DECADE_GAP = 10
const PADDING_Y = 28

const BIRTH_DATE = new Date(2006, 4, 4)
const EXPECTED_YEARS_TO_LIVE = 90
const ROWS = EXPECTED_YEARS_TO_LIVE

const now = new Date()
const weeksLived = Math.floor((now.getTime() - BIRTH_DATE.getTime()) / (7 * 24 * 60 * 60 * 1000))

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <div id="board">
    <div id="grid"></div>
  </div>
`

const grid = document.querySelector<HTMLDivElement>('#grid')!

function rowHeight(): number {
  const totalRows = ROWS + ROWS / YEARS_PER_DECADE
  const gaps = (totalRows - 1) * GRID_GAP
  const decadeGaps = (ROWS / YEARS_PER_DECADE) * DECADE_GAP
  const available = window.innerHeight - PADDING_Y - gaps - decadeGaps
  return Math.floor(available / ROWS)
}

function render() {
  const rh = rowHeight()

  const monthTracks = Array.from({ length: COLS / WEEKS_PER_MONTH }, (_, m) =>
    Array(WEEKS_PER_MONTH).fill('1fr').join(' ') +
    (m < COLS / WEEKS_PER_MONTH - 1 ? ' 0px' : ''),
  ).join(' ')

  const decadeTracks = Array.from({ length: ROWS / YEARS_PER_DECADE }, () =>
    `${DECADE_GAP}px ${Array(YEARS_PER_DECADE).fill(`${rh}px`).join(' ')}`,
  ).join(' ')

  grid.style.gridTemplateColumns = monthTracks
  grid.style.gridTemplateRows = decadeTracks
  grid.textContent = ''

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
}

render()
window.addEventListener('resize', render)
