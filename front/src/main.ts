import './style.css'

const COLS = 52
const ROWS = 90

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `<h1>life in weeks</h1><div id="grid"></div>`

const grid = document.querySelector<HTMLDivElement>('#grid')!

const frag = document.createDocumentFragment()
for (let i = 0; i < COLS * ROWS; i++) {
  const cell = document.createElement('div')
  cell.className = 'cell'
  frag.appendChild(cell)
}
grid.appendChild(frag)