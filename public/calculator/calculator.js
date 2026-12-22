const byId = id => document.getElementById(id)
const write = (id, value) => { byId(id).textContent = value }
const selected = name => document.querySelector('input[name="' + name + '"]:checked').value
const sizes = {
  mici:  { perKg: 100, perAdult: 10, cabbage: 3, litres: 7, batch: 10 },
  medii: { perKg: 40,  perAdult: 4,  cabbage: 2, litres: 6, batch: 5 },
  mari:  { perKg: 25,  perAdult: 3,  cabbage: 2, litres: 6, batch: 5 }
}

function calculate(amount, byGuests, size) {
  const { perKg, perAdult, cabbage, litres, batch } = sizes[size]
  const rolls = byGuests ? Math.ceil(amount * perAdult / batch) * batch : amount
  const kg = Math.max(0.5, Math.ceil(rolls * 4 / perKg) / 4)
  const onion = kg * 200
  const kraut = Math.ceil(kg * cabbage * 2) / 2
  const volume = kg * litres
  const pots = volume > 15 ? Math.ceil(volume / 10) : 1
  const capacity = [3, 4, 5, 6, 8, 10, 12, 15].find(n => n >= volume / pots)
  return {
    rolls, perAdult, adults: Math.floor(rolls / perAdult), kg,
    rice: Math.ceil(kg * 100 / 10) * 10,
    onion, onions: Math.max(1, Math.round(onion / 100)),
    kraut, heads: Math.max(1, Math.round(kraut)),
    smoked: Math.round(kg * 400 / 50) * 50, low: kg * 200, high: kg * 600,
    tomato: Math.round(kg * 400 / 50) * 50,
    spices: Math.round(kg * 2) / 2, salt: [kg, kg * 1.5],
    dill: Math.ceil(kg), bay: Math.max(2, Math.round(kg * 3)),
    pots, capacity, stove: capacity >= 10 ? '2½–3' : '2–3'
  }
}

const english = () => document.documentElement.lang === 'en'
const tr = (ro, en) => english() ? en : ro
const decimal = n => tr(String(n).replace('.', ','), String(n))
const metric = g => g >= 1000 ? decimal(g / 1000) + ' kg' : g + ' g'
const range = (a, b) => (a < 1000 && b >= 1000 ? metric(a) : decimal(a >= 1000 ? a / 1000 : a)) + '–' + metric(b)
const plural = (n, one, many) => n === 1 ? one : many
const numberOf = (n, one, many) => n + (n % 100 >= 20 || n > 0 && n % 100 === 0 ? ' de ' : ' ') + plural(n, one, many)

// Display spoon amounts to the nearest quarter, including the salt range.
function fraction(n, thirds = false) {
  const glyphs = thirds ? ['', '⅓', '⅔'] : ['', '¼', '½', '¾']
  const parts = Math.round(n * glyphs.length)
  return (Math.floor(parts / glyphs.length) || '') + glyphs[parts % glyphs.length] || '0'
}
function weight(g) {
  return metric(g) + tr('', ' (' + fraction(g * 2.2 / 1000) + ' lb)')
}
function riceAmount(g) {
  const cups = g / 200
  const distance = parts => Math.abs(cups - Math.round(cups * parts) / parts)
  const amount = fraction(cups, distance(3) < distance(4))
  return metric(g) + tr('', ' (' + amount + (cups <= 1 ? ' cup)' : ' cups)'))
}

function render() {
  const mode = selected('mode')
  const byGuests = mode === 'guests'
  const field = byId(mode)
  const amount = field.valueAsNumber
  const valid = field.validity.valid
  byId('guests-label').hidden = !byGuests
  byId('rolls-label').hidden = byGuests
  byId('minus').setAttribute('aria-label', tr('Scade', 'Decrease'))
  byId('plus').setAttribute('aria-label', tr('Adaugă', 'Increase'))
  byId('minus').disabled = amount <= Number(field.min)
  byId('plus').disabled = amount >= Number(field.max)
  field.setAttribute('aria-invalid', String(!valid))
  byId('results').hidden = !valid
  document.querySelector('.yield').hidden = !valid
  const hint = byGuests
    ? tr('Alege un număr întreg între 1 și 200 de invitați.', 'Choose a whole number from 1 to 200 guests.')
    : tr('Alege un număr întreg între 5 și 3000 de sarmale.', 'Choose a whole number from 5 to 3000 sarmale.')
  write('message', valid ? '' : hint)
  if (!valid) return

  const size = selected('size')
  const r = calculate(amount, byGuests, size)
  write('count', (byGuests ? tr('vreo ', 'about ') : '') +
    tr(numberOf(r.rolls, 'sarma', 'sarmale'), r.rolls + ' sarmale'))
  const portions = tr('Ajung pentru vreo ' + numberOf(r.adults, 'adult', 'adulți'),
    'Enough for about ' + r.adults + plural(r.adults, ' adult', ' adults'))
  const perPerson = r.perAdult + (size === 'mici'
    ? tr(' de adult, cât degetul mic', ' per adult, little-finger size')
    : tr(' sarmale de adult', ' sarmale per adult'))
  write('portions', byGuests ? perPerson : portions)
  write('meat-value', weight(r.kg * 1000))
  write('rice-value', riceAmount(r.rice))
  write('onion-value', weight(r.onion))
  write('onion-value-note', tr('Vreo ' + numberOf(r.onions, 'ceapă medie', 'cepe medii') + '.',
    'About ' + r.onions + plural(r.onions, ' medium onion.', ' medium onions.')))
  write('cabbage-value', weight(r.kraut * 1000))
  write('cabbage-value-note', tr('Vreo ' + numberOf(r.heads, 'căpățână medie', 'căpățâni medii') + '.',
    'About ' + r.heads + plural(r.heads, ' medium head.', ' medium heads.')))
  write('smoke-value', weight(r.smoked))
  write('smoke-value-note', range(r.low, r.high) + tr(', după gust.', ', to taste.'))
  write('juice-value', r.tomato + ' ml' + tr('', ' (' + fraction(r.tomato / 1000 * 1.06) + ' qt)'))

  const each = fraction(r.spices) + tr(plural(r.spices, ' linguriță', ' lingurițe'), ' tsp')
  const salt = r.salt.map(n => fraction(n)).join('–')
  write('spices', each)
  write('spices-note', tr(
    'Câte ' + each + ' de cimbru uscat, boia dulce și piper. Sare după gust (' + salt + ' lingurițe), ' +
      numberOf(r.dill, 'legătură', 'legături') + ' de mărar și ' + numberOf(r.bay, 'foaie', 'foi') + ' de dafin.',
    each + ' each of dried thyme, sweet paprika and pepper. Salt to taste (' + salt + ' tsp), ' +
      r.dill + plural(r.dill, ' bunch', ' bunches') + ' of dill and ' + r.bay + ' bay leaves.'))
  const pot = r.capacity + ' L' + tr('', ' (' + fraction(r.capacity * 1.06) + ' qt)')
  write('pot-value', r.pots === 1 ? pot : tr(numberOf(r.pots, 'oală', 'oale') + ' de ', r.pots + ' pots of ') + pot)
  write('time', r.stove + tr(' ore', ' hours'))
  const oven = size === 'mici' ? tr('până la 5', 'up to 5') : '3–4'
  write('time-note', tr(
    'Pe aragaz, la foc mic, din clipa în care încep să fiarbă. La cuptor, ' + oven +
    ' ore la 150–180 °C, cu capac. În oală de lut, 4–5 ore. Sunt gata când varza se taie ușor cu furculița.',
    'On the stove, from the start of a gentle simmer. In the oven, ' + oven +
    ' hours at 150–180 °C (300–350 °F), covered. In a clay pot, 4–5 hours. They’re done when the cabbage cuts easily with a fork.'))
}

for (const button of ['minus', 'plus']) {
  byId(button).addEventListener('click', () => {
    const input = byId(selected('mode'))
    if (button === 'minus') input.stepDown()
    else input.stepUp()
    render()
  })
}
byId('controls').addEventListener('input', render)
document.addEventListener('languagechange', render)
render()
byId('controls').hidden = false
byId('directions').hidden = false
