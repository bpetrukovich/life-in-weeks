const COLS = 90
const ROWS = 52

const app = document.querySelector<HTMLDivElement>('#app')!
app.innerHTML = `<h1>life in weeks</h1><div id="grid"></div>`

const grid = document.querySelector<HTMLDivElement>('#grid')!
grid.style.gridTemplateColumns = `repeat(${COLS}, 1fr)`

const frag = document.createDocumentFragment()
for (let i = 0; i < COLS * ROWS; i++) {
  const cell = document.createElement('div')
  cell.className = 'cell'
  frag.appendChild(cell)
}
grid.appendChild(frag)