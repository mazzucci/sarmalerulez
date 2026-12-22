const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const sheet = document.createElement('canvas')
sheet.width = sheet.height = 832
const g = sheet.getContext('2d')
const modes = document.querySelectorAll('.modes button')
const loading = document.querySelector('#loading')
const hint = document.querySelector('#hint')
const fill = document.querySelector('#fill')
const again = document.querySelector('#again')
const titles = ['Pune umplutura', 'Împăturește foaia', 'Rulează sarmaua', 'Sarmaua e gata!']
const frames = {}
const medium = .86
let scale = medium
const sizes = document.querySelector('.sizes')
const travel = 3.98 * 128
const span = 334
const lastDrag = 41
const lastFrame = 47
const folds = [0, 0]
const clamp = (n, max) => Math.max(0, Math.min(max, n))
const number = i => String(i).padStart(2, '0')
let phase = 0
let lastSide = 1
let drag, audio
const springs = [0, 0]
let flat = false
let ready = false
let progress = 0
let frame = 0

function plop() {
  if (!audio || audio.state !== 'running') return
  const t = audio.currentTime
  const tone = audio.createOscillator()
  const volume = audio.createGain()
  tone.frequency.setValueAtTime(340, t)
  tone.frequency.exponentialRampToValueAtTime(124, t + .052)
  tone.frequency.exponentialRampToValueAtTime(92, t + .14)
  volume.gain.setValueAtTime(0, t)
  volume.gain.linearRampToValueAtTime(.19, t + .008)
  volume.gain.exponentialRampToValueAtTime(.0001, t + .17)
  tone.connect(volume).connect(audio.destination)
  tone.start(t)
  tone.stop(t + .18)
}

function unlockSound() {
  try {
    audio ??= new AudioContext()
    if (audio.state === 'suspended') audio.resume().catch(() => {})
  } catch { /* Rolling also works with Web Audio disabled. */ }
}

// Projected travel of the outer edge through the 20-frame turn and three
// extra frames. Sampling by distance keeps the crease under the finger.
const edges = [0, 4, 9, 15, 22, 31, 44, 60, 79, 101, 126, 155, 186,
  218, 251, 284, 315, 342, 364, 378, 384, 394, 403, 412]
function foldFrame(value) {
  const px = value * edges[20]
  return edges.findIndex((edge, i) => i === 23 || px <= (edge + edges[i + 1]) / 2)
}

function drawLayers(close = 0) {
  g.drawImage(frames.base, 184, 0)
  for (const side of [1 - lastSide, lastSide]) {
    const i = foldFrame(folds[side] + (1 - folds[side]) * close)
    const image = frames[(side ? 'r' : 'l') + number(i)]
    const x = side ? 832 - image.width : 0
    if (i > 0) {
      // Limit the moving contact shadow to the food already on the board.
      // At rest the hinge is lit continuously across all three pieces.
      g.save()
      g.globalCompositeOperation = 'source-atop'
      const lift = Math.sin(Math.PI * Math.min(i, 20) / 20)
      g.shadowColor = 'rgba(53, 23, 2, .46)'
      g.shadowBlur = 8 + 23 * lift
      g.shadowOffsetX = 3 + 10 * lift
      g.shadowOffsetY = 5 + 12 * lift
      g.globalAlpha = Math.min(1, i / 8)
      g.drawImage(image, x, 128)
      g.restore()
    }
    g.drawImage(image, x, 128)
  }
}

// A flat comparison using the game's leaf, filling and open-roll artwork.
function drawFlat() {
  const {leaf, filling, open} = frames
  if (phase >= 2 && progress > 0) {
    const y = 416 + 1.90 * 128 - progress * travel
    if (progress < 1) g.drawImage(leaf, leaf.width * .26, 0, leaf.width * .48,
      leaf.height * .83 * (y - 86) / 573, 225, 86, 382, y - 86)
    g.drawImage(open, 194, y - 100, 444, 200)
    return
  }
  const leafAtRest = () => g.drawImage(leaf, 8, 72, 816, 730)
  if (!phase) return leafAtRest()
  g.save()
  g.beginPath()
  g.rect(224, 0, 384, 832)
  g.clip()
  leafAtRest()
  g.restore()
  g.drawImage(filling, 235, 570, 362, 178)
  for (const side of [1 - lastSide, lastSide]) {
    const hinge = side ? 607 : 225
    g.save()
    g.translate(hinge, 0)
    g.scale(1 - 2 * folds[side], 1)
    g.translate(-hinge, 0)
    g.beginPath()
    g.rect(side ? hinge : 0, 0, 225, 832)
    g.clip()
    if (folds[side] > .5) g.filter = 'brightness(.86)'
    leafAtRest()
    g.restore()
  }
}

function paint() {
  g.clearRect(0, 0, 832, 832)
  if (flat) drawFlat()
  else if (!phase) g.drawImage(frames.flat, 0, 0)
  else if (phase === 1 || !progress) drawLayers()
  else if (frame < 2 && folds.some(f => foldFrame(f) !== 20)) {
    // Compress any extra overlap during the first few pixels of upward travel.
    drawLayers(clamp(progress * lastDrag, 1))
  } else g.drawImage(frames[number(frame)], 184, 0)

  // Apply the board shadow once to the assembled silhouette.
  const size = sheet.width * scale
  ctx.clearRect(0, 0, canvas.width, canvas.height)
  ctx.shadowColor = 'rgba(62, 19, 3, .58)'
  ctx.shadowBlur = 14
  ctx.shadowOffsetY = 10
  ctx.shadowOffsetX = 3
  ctx.drawImage(sheet, (canvas.width - size) / 2, (canvas.height - size) / 2, size, size)
}

function update() {
  document.querySelector('h1').textContent = titles[phase]
  document.querySelectorAll('li').forEach((item, i) => {
    if (phase === i) item.setAttribute('aria-current', 'step')
    else item.removeAttribute('aria-current')
    item.classList.toggle('past', i < phase)
  })
  fill.hidden = phase !== 0
  again.hidden = phase !== 3
  hint.hidden = phase === 0 || phase === 3
  const side = folds[0] >= .93 ? 'right' : folds[1] >= .93 ? 'left' : 'both'
  hint.className = phase === 2 ? 'roll' : side
  hint.querySelector('strong').textContent = phase === 2 ? 'Glisează în sus' :
    side === 'left' ? 'Trage din stânga' : side === 'right' ? 'Trage din dreapta' : 'Trage spre mijloc'
  hint.querySelector('span').textContent = phase === 2 ? 'În jos, ca să desfaci foaia.' :
    side === 'both' ? 'Începe cu oricare dintre margini.' : 'Adu marginea peste carne.'
  canvas.setAttribute('aria-label', titles[phase])
  canvas.setAttribute('aria-keyshortcuts', ['Enter Space', 'ArrowLeft ArrowRight',
    'ArrowUp ArrowDown Home End', ''][phase])
  canvas.setAttribute('aria-disabled', progress === 1)
  canvas.dataset.step = phase
  paint()
}

function settle(start) {
  const next = Math.min(lastFrame, lastDrag + 1 + Math.floor((performance.now() - start) / 33))
  if (frame !== next) {
    frame = next
    paint()
  }
  if (frame < lastFrame) requestAnimationFrame(() => settle(start))
  else {
    phase = 3
    update()
    if (document.activeElement === canvas) again.focus({preventScroll: true})
  }
}

function roll(value) {
  progress = value >= .9999 ? 1 : clamp(value, 1)
  frame = Math.round(progress * lastDrag)
  paint()
  if (progress === 1) {
    drag = null
    canvas.setAttribute('aria-disabled', 'true')
    plop()
    requestAnimationFrame(settle)
  }
}

function addFilling() {
  if (!ready || phase) return
  unlockSound()
  phase = 1
  update()
  canvas.focus({preventScroll: true})
}
fill.addEventListener('click', addFilling)
canvas.addEventListener('click', addFilling)

function releaseFold(side) {
  cancelAnimationFrame(springs[side])
  if (folds[side] > 0 && folds[side] < .08) {
    const start = performance.now()
    const from = folds[side]
    const bounce = now => {
      const t = clamp((now - start) / 175, 1)
      folds[side] = from * (1 - t) ** 2
      paint()
      if (t < 1) springs[side] = requestAnimationFrame(bounce)
    }
    springs[side] = requestAnimationFrame(bounce)
  }
  if (folds.every(f => f >= .93)) phase = 2
  update()
}

canvas.addEventListener('pointerdown', event => {
  if (!ready || !phase || progress === 1 || drag || event.button !== 0) return
  unlockSound()
  canvas.setPointerCapture(event.pointerId)
  const box = canvas.getBoundingClientRect()
  const side = Number(event.clientX >= box.x + box.width / 2)
  cancelAnimationFrame(springs[side])
  drag = {id: event.pointerId, side, x: event.clientX, y: event.clientY,
    origin: folds[side], unit: box.width / canvas.width * scale}
})

function move(event) {
  if (drag?.id !== event.pointerId) return
  if (phase === 2) {
    const dy = drag.y - event.clientY
    drag.y = event.clientY
    if (dy) roll(progress + dy / (drag.unit * travel))
  } else {
    const {side, origin, unit, x} = drag
    const dx = (event.clientX - x) * (side ? -1 : 1)
    const value = clamp(origin + dx / (span * unit), edges[23] / edges[20])
    if (folds[side] === value) return
    const changed = flat || lastSide !== side || foldFrame(folds[side]) !== foldFrame(value)
    lastSide = side
    folds[side] = value
    if (changed) paint()
  }
}
canvas.addEventListener('pointermove', move)
canvas.addEventListener('pointerup', move)
canvas.addEventListener('lostpointercapture', event => {
  if (drag?.id !== event.pointerId) return
  if (phase === 1) releaseFold(drag.side)
  drag = null
})

canvas.addEventListener('keydown', event => {
  if (!ready || progress === 1 || drag) return
  const key = event.key
  if (!phase && ['Enter', ' '].includes(key)) addFilling()
  else if (phase === 1 && ['ArrowLeft', 'ArrowRight'].includes(key)) {
    lastSide = Number(key === 'ArrowLeft')
    folds[lastSide] = 1
    releaseFold(lastSide)
  } else if (phase === 2) {
    const values = {ArrowUp: progress + 1 / lastDrag, ArrowDown: progress - 1 / lastDrag, Home: 0, End: 1}
    if (!Object.hasOwn(values, key)) return
    roll(values[key])
  } else return
  event.preventDefault()
  unlockSound()
})

again.addEventListener('click', () => {
  phase = progress = frame = 0
  folds.fill(0)
  update()
  fill.focus({preventScroll: true})
})

sizes.addEventListener('click', event => {
  const button = event.target.closest('button')
  if (!button || drag) return
  scale = medium * Number(button.dataset.scale)
  for (const size of sizes.children) size.setAttribute('aria-pressed', size === button)
  paint()
})

modes.forEach((button, index) => button.addEventListener('click', () => {
  flat = index === 1
  for (const mode of modes) mode.setAttribute('aria-pressed', mode === button)
  paint()
}))

async function load(key, src = 'frames/' + key + '.webp') {
  const img = new Image()
  img.src = src
  await img.decode()
  frames[key] = img
}

async function prepare() {
  await load('flat')
  paint()
  const sequence = (length, prefix = '') => Array.from({length}, (_, i) => load(prefix + number(i)))
  await Promise.all([load('base'), ...sequence(24, 'l'), ...sequence(24, 'r'), ...sequence(48)])
  ready = true
  sizes.hidden = false
  loading.hidden = true
  update()
}

prepare().then(async () => {
  try {
    await Promise.all([load('leaf', '/art/leaf.webp'), load('open', '/art/roll-open.webp'),
      load('filling', '/art/filling.webp')])
    modes.forEach(button => { button.disabled = false })
  } catch { document.querySelector('.modes').hidden = true }
}).catch(() => {
  loading.textContent = 'Nu s-a încărcat foaia. Reîncarcă pagina.'
})
