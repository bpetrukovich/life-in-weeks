import './style.css'

const COLS = 52
const WEEKS_PER_MONTH = 4
const YEARS_PER_DECADE = 10
const GRID_GAP = 3
const DECADE_GAP = 10
const PADDING_Y = 28

const WEEK_MS = 7 * 24 * 60 * 60 * 1000
const BIRTH_DATE = new Date(2006, 4, 4)
const EXPECTED_YEARS_TO_LIVE = 90
const ROWS = EXPECTED_YEARS_TO_LIVE

type LifeStage = {
  name: string
  start: Date
  end: Date
  color: string
}

const LIFE_STAGES: LifeStage[] = [
  { name: 'Детство', start: new Date(2006, 4, 4), end: new Date(2018, 7, 31), color: '#e8a33d' },
  { name: 'Школа', start: new Date(2012, 8, 1), end: new Date(2023, 7, 31), color: '#4a90d9' },
  { name: 'Подростковый возраст', start: new Date(2018, 8, 1), end: new Date(2024, 7, 31), color: '#c95d63' },
  { name: 'Университет', start: new Date(2023, 8, 1), end: new Date(2028, 4, 31), color: '#7e57c2' },
]

const now = new Date()
const weeksLived = Math.floor((now.getTime() - BIRTH_DATE.getTime()) / WEEK_MS)

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `
  <div id="board">
    <div id="legend"></div>
    <div id="grid"></div>
  </div>
`

const grid = document.querySelector<HTMLDivElement>('#grid')!
const legend = document.querySelector<HTMLDivElement>('#legend')!

const weekIndex = (date: Date): number =>
  Math.floor((date.getTime() - BIRTH_DATE.getTime()) / WEEK_MS)

const stageRanges = LIFE_STAGES.map((stage) => ({
  stage,
  startWeek: weekIndex(stage.start),
  endWeek: weekIndex(stage.end),
}))

const stagesForWeek = (i: number): LifeStage[] =>
  stageRanges.filter((r) => i >= r.startWeek && i <= r.endWeek).map((r) => r.stage)

function renderLegend() {
  const frag = document.createDocumentFragment()
  for (const { stage } of stageRanges) {
    const item = document.createElement('div')
    item.className = 'legend-item'
    const swatch = document.createElement('span')
    swatch.className = 'legend-swatch'
    swatch.style.background = stage.color
    const label = document.createElement('span')
    label.textContent = stage.name
    item.append(swatch, label)
    frag.appendChild(item)
  }
  legend.replaceChildren(frag)
}

function rowHeight(legendH: number): number {
  const totalRows = ROWS + ROWS / YEARS_PER_DECADE
  const gaps = (totalRows - 1) * GRID_GAP
  const decadeGaps = (ROWS / YEARS_PER_DECADE) * DECADE_GAP
  const available = window.innerHeight - PADDING_Y - legendH - gaps - decadeGaps
  return Math.floor(available / ROWS)
}

function render() {
  renderLegend()
  const legendH = legend.offsetHeight
  const rh = rowHeight(legendH)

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
    const stages = stagesForWeek(i)
    if (stages.length > 0) {
      cell.classList.add('categorized')
      for (const stage of stages) {
        const seg = document.createElement('div')
        seg.className = 'cell-seg'
        seg.style.background = stage.color
        cell.appendChild(seg)
      }
    }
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