const canvas = document.querySelector('canvas')
const ctx = canvas.getContext('2d')
const modes = document.querySelectorAll('.modes button')
const loading = document.querySelector('#loading')
const hint = document.querySelector('#hint')
const again = document.querySelector('#again')

const lastDrag = 41
const lastFrame = 47
// The center of the filling travels 3.82 units at 128 pixels per unit.
const travel = 3.82 * 128
const frames = []
let leaf, openRoll, audio, drag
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

// The game's straight path, without its scoring guides. Match the footprint
// and travel of the 3D test so the switch preserves the current gesture.
function drawFlat() {
  const width = 480
  const strip = width * .54 / .62
  const y = travel * (.5 - progress)
  const top = -travel / 2 - 80
  const height = travel + 80
  if (progress < 1) {
    ctx.drawImage(leaf, leaf.width * .24, leaf.height * .02,
      leaf.width * .52, leaf.height * .78 * (y - top) / height,
      -strip / 2, top, strip, y - top)
  }
  ctx.drawImage(openRoll, -width / 2, y - width * .225, width, width * .45)
}

ctx.translate(canvas.width / 2, canvas.height / 2)
function paint() {
  ctx.clearRect(-canvas.width / 2, -canvas.height / 2, canvas.width, canvas.height)
  ctx.shadowColor = 'rgba(62, 19, 3, .58)'
  ctx.shadowBlur = 14
  ctx.shadowOffsetY = 10
  ctx.shadowOffsetX = 3
  if (flat) drawFlat()
  else ctx.drawImage(frames[frame], -256, -384)
}

function settle(start) {
  const next = Math.min(lastFrame, lastDrag + 1 + Math.floor((performance.now() - start) / 33))
  if (next !== frame) {
    frame = next
    paint()
  }
  if (frame < lastFrame) requestAnimationFrame(() => settle(start))
  else {
    hint.hidden = true
    again.hidden = false
    if (document.activeElement === canvas) again.focus({preventScroll: true})
  }
}

function roll(value) {
  // Fractional pointer coordinates can leave an exact full stroke just shy of 1.
  progress = value >= .9999 ? 1 : Math.max(0, value)
  const next = Math.round(progress * lastDrag)
  if (flat || next !== frame) {
    frame = next
    paint()
  }
  canvas.setAttribute('aria-valuenow', Math.round(progress * 100))
  if (progress === 1) {
    drag = null
    canvas.setAttribute('aria-disabled', 'true')
    plop()
    requestAnimationFrame(settle)
  }
}

canvas.addEventListener('pointerdown', event => {
  if (!ready || progress === 1 || drag || event.button !== 0) return
  unlockSound()
  canvas.setPointerCapture(event.pointerId)
  drag = {id: event.pointerId, y: event.clientY, distance: travel * canvas.getBoundingClientRect().height / canvas.height}
})

function move(event) {
  if (drag?.id !== event.pointerId) return
  const dy = drag.y - event.clientY
  drag.y = event.clientY
  roll(progress + dy / drag.distance)
}
canvas.addEventListener('pointermove', move)
canvas.addEventListener('pointerup', move)
canvas.addEventListener('lostpointercapture', event => {
  if (drag?.id === event.pointerId) drag = null
})

canvas.addEventListener('keydown', event => {
  if (!ready || progress === 1 || drag) return
  const values = {ArrowUp: progress + 1 / lastDrag, ArrowDown: progress - 1 / lastDrag, Home: 0, End: 1}
  if (!Object.hasOwn(values, event.key)) return
  event.preventDefault()
  unlockSound()
  roll(values[event.key])
})

again.addEventListener('click', () => {
  again.hidden = true
  hint.hidden = false
  canvas.setAttribute('aria-disabled', 'false')
  roll(0)
  canvas.focus({preventScroll: true})
})

modes.forEach((button, index) => button.addEventListener('click', () => {
  flat = index === 1
  for (const mode of modes) mode.setAttribute('aria-pressed', mode === button)
  paint()
}))

async function load(src) {
  const img = new Image()
  img.src = src
  await img.decode()
  return img
}

async function prepare() {
  frames[0] = await load('frames/00.webp')
  paint()
  // Keep every frame decoded before accepting a drag in either direction.
  await Promise.all(Array.from({length: lastFrame}, async (_, i) => {
    const name = String(i + 1).padStart(2, '0')
    frames[i + 1] = await load('frames/' + name + '.webp')
  }))
  ready = true
  canvas.setAttribute('aria-disabled', 'false')
  loading.hidden = true
  hint.hidden = false
}

prepare().then(async () => {
  try {
    [leaf, openRoll] = await Promise.all([load('/art/leaf.webp'), load('/art/roll-open.webp')])
    modes.forEach(button => { button.disabled = false })
  } catch { document.querySelector('.modes').hidden = true }
}).catch(() => {
  loading.textContent = 'Nu s-a încărcat foaia. Reîncarcă pagina.'
})
