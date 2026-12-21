import { beat, duration, Music } from './music.js'
import { load, arrange, draw, endAt } from './scene.js'
import { leafSequence, roll, tuck, sizeOf, sizeMark, timing, zone } from './recipe.js'
import { lines } from './lines.js'

// Set to null to omit the entire results link.
const ENDING_LINK = {
  href:'https://ebbfall.com/',
  ro:['Stelian a făcut și Ebbfall, un joc gratuit de strategie în care un regat medieval înfruntă călători în timp din 2047.', 'Joacă Ebbfall →'],
  en:['Stelian also made Ebbfall, a free strategy game where a medieval Kingdom fights time travelers from 2047.', 'Play Ebbfall →']
}

const $ = selector => document.querySelector(selector)
const music = new Music()
const fingers = new Map()
const state = { view:'home', paused:false, line:lines.hello[0] }
let english = false
let ready = false
const phraseIndex = {}
const tr = (ro,en) => english ? en : ro
const text = (selector,value) => { $(selector).textContent=value }
const label = (selector,value) => $(selector).setAttribute('aria-label',value)
const sarmale = n => n===1 ? tr('o sarma','1 sarma') : n+tr(n%100>=20 || n%100===0 && n ? ' de sarmale':' sarmale',' sarmale')

const ending=$('#ending-link')
if(ENDING_LINK) {
  ending.href=ENDING_LINK.href
  for(const lang of ['ro','en']) {
    ending.querySelector('span').dataset[lang]=ENDING_LINK[lang][0]
    ending.querySelector('b').dataset[lang]=ENDING_LINK[lang][1]
  }
} else ending.remove()

function translate() {
  document.documentElement.lang = tr('ro','en')
  document.title = tr('Sarmale pentru Bunica','Sarmale for Bunica')
  $('h1 img').alt = document.title
  document.querySelectorAll('[data-ro]').forEach(el=>el.textContent=english ? el.dataset.en : el.dataset.ro)
  label('#language',tr('Switch to English','Schimbă în română'))
  label('#stop',tr('Pauză','Pause'))
  label('#audio',music.muted ? tr('Pornește sunetul','Unmute') : tr('Oprește sunetul','Mute'))
  text('#close span',state.paused ? tr('Continuă','Resume') : tr('Am înțeles','Got it'))
  subtitle()
  if(state.view==='game') guide()
  if(state.view==='end') {
    text('#end h2',tr('Ai rulat ','You rolled ')+sarmale(state.count)+'!')
    text('#total',state.score+tr(' puncte',' points')+'  ·  '+state.perfect+tr(state.perfect===1?' perfectă':' perfecte',' perfect'))
    label('textarea',tr('Copiază rezultatul','Copy your result'))
  }
}
function subtitle() {
  const root=state.view==='end' ? 'blockquote' : '.bubble'
  text(root+' strong',state.line[+english])
  text(root+' em',state.line[+!english])
  $(root+' em').lang = tr('en','ro')
}
function speak(group,face) {
  const i = phraseIndex[group] ?? 0
  state.line=lines[group][i%lines[group].length]
  phraseIndex[group]=i+1
  $('#face').src='art/'+face+'.webp'
  subtitle()
}
function teach(group,face='happy') {
  if(state.taught.has(group)) return
  state.taught.add(group)
  speak(group,face)
}
function status() {
  text('#serie',state.streak>1 ? tr('Serie ','Streak ')+state.streak+' · ×'+(state.multiplier/100).toFixed(2) : '')
  text('#event',state.order ? tr('♪ O sarma pentru colindători!','♪ One for the carolers!') :
    state.gift ? tr('♪ Mulțumim! +50','♪ Thank you! +50') :
    state.rush ? tr('Ultima tavă! ×2','Last tray! ×2') : '')
  $('time').classList.toggle('rush',state.rush)
}
function moments(t) {
  if(t>=[18,64,110][state.visit]) {
    state.visit++
    state.order=true
    speak('carolers','happy')
    status()
  }
  if(!state.rush && t>=duration-20) {
    state.rush=true
    speak('rush','proud')
    status()
  }
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
function vibrate(ms) {
  if(!reduced.matches && navigator.vibrate) {
    try { navigator.vibrate(ms) } catch { /* Optional on touch devices. */ }
  }
}
function land() {
  state.landed=true
  music.effect(state.gift ? 'perfect' : 'land')
  vibrate(14)
  if(!reduced.matches) $('#points').animate([{scale:'1.35',color:'#ffe078'},{scale:'1'}],{duration:240})
}
function guide() {
  status()
  state.matchLabel=tr('La fel ca celelalte!','Same size!')+' +25'
  state.beatLabel=tr('Pe ritm!','On beat!')
  state.sizeLabel=tr('Măsura','Size')
  const step=state.phase
  const results={
    burst:tr('Poc!','Pop!'), thin:tr('Numai varză!', 'Just cabbage!'),
    good:tr('Bună!','Tasty!'), perfect:'Perfect!', flat:tr('Sarma turtită','Squashed sarma')
  }
  state.result=results[state.kind]
  const tips={
    burst:tr('Mai puțină umplutură!', 'A little less filling!'),
    thin:tr('Ține apăsat mai mult!', 'Hold a little longer!'),
    loose:tr('Prea lejeră','Too loose'), pancake:tr('Prea strânsă','Too tight'),
    open:tr('S-a desfăcut','It opened up'), squeeze:tr('A ieșit orezul','Rice squeezed out')
  }
  const hold=tr('Ține apăsat și dă drumul pe verde','Hold and release in the green')
  const aim=state.target ? tr('Ține apăsat până la semnul auriu','Hold to the gold mark in the green') : hold
  const folding=state.left!==null ? tr('Acum dreapta!','Now the right!') :
    state.right!==null ? tr('Acum stânga!','Now the left!') :
    tr('Atinge marginile sau glisează spre centru','Tap the sides or swipe inward')
  const points='+'+state.award+tr(' puncte',' points')
  const instructions=[
    [tr('Pune umplutura','Add filling'),aim],
    [tr('Îndoaie marginile','Fold the sides'),folding],
    [tr('Rulează sarmaua','Roll it up'),aim],
    [tr('Taie cotorul','Trim the rib'),tr('Atinge o dată ca să tai cu cuțitul', 'Tap once to cut with the knife')],
    [tr('Îndeasă capetele','Tuck both ends'),state.touch ? tr('Ține ambele capete. Dă drumul pe verde!','Hold both ends. Release in the green!') : hold],
    [state.result,tips[state.kind] ?? (state.fault ? tips[state.fault]+' · ' : '')+points]
  ]
  text('#instruction',instructions[step][0])
  text('#hint',instructions[step][1])
  const completed=state.kind==='burst' || state.kind==='thin' ? 1 : step
  document.querySelectorAll('.steps i').forEach((el,i)=>el.className=i===step ? 'current' : i<completed ? 'done':'')
}
function screen(view) {
  state.view=document.body.dataset.view=view
  arrange(view==='game')
  translate()
}
function setMeter(meter) {
  state.meter=meter
  state.mark=meter && sizeMark(meter,state.leaf,state.fill,state.target)
  cancelHold()
}
function cancelHold() {
  fingers.clear()
  state.hold=null
  state.amount=0
  state.both=false
  state.side=null
}
function resetLeaf(now) {
  const leaf=state.leaves.next().value
  Object.assign(state,{leaf,phase:0,gift:false,fill:0,tension:roll.center,left:null,right:null,
    since:now,hits:0,precise:0,flash:-10,kind:null,award:0,fault:null,cutAt:null})
  setMeter(leaf)
  guide()
  if(leaf.name!=='normal') speak(leaf.name,'happy')
  else if(!now) teach('fill')
  else if(state.target) teach('match')
  else speak('hello','happy')
}
function start() {
  if(!ready) return
  music.start()
  Object.assign(state,{paused:false,count:0,score:0,perfect:0,pot:[],history:[],target:null,
    streak:0,multiplier:100,visit:0,order:false,rush:false,leaves:leafSequence(),offsets:[],taught:new Set(),touch:matchMedia('(pointer: coarse)').matches})
  resetLeaf(0)
  screen('game')
  $('textarea').hidden=true
  $('time').textContent='2:20'
  text('#points',0)
  text('#count',0)
  document.activeElement.blur()
}
function finish() {
  fingers.clear()
  music.effect('end')
  state.line=lines.end[state.count===0 ? 0 : state.score<1200 ? 1 : state.score<2700 ? 2 : 3]
  screen('end')
}
function pause() {
  if(!active()) return
  state.paused=true
  music.pause()
  cancelHold()
  translate()
  $('#manual').showModal()
}
function active() { return state.view==='game' && !state.paused && music.time()<duration }
function grade(t) {
  state.grade=timing(state.offsets,t,beat)
  if(state.grade) {
    state.hits++
    state.flash=t
    if(state.grade===2) state.precise++
  }
}
function advance(t) {
  state.phase++
  state.since=t
  setMeter([null,null,roll,null,tuck][state.phase])
  if(state.phase===1) { vibrate(10); teach('fold') }
  if(state.phase===2) teach('roll')
  if(state.phase===3) {
    state.rolled=t
    if(state.fault) speak(state.fault,'shocked')
    else teach('trim')
  }
  if(state.phase===4) {
    vibrate(9)
    state.cutAt=t
    teach(state.touch ? 'tuck' : 'mouse')
  }
  music.effect(state.phase===1 ? 'plop' : state.phase===4 ? 'snip' : state.grade===2 ? 'perfect' : 'fold')
  guide()
}
function resolveRoll(t,kind) {
  setMeter(null)
  state.phase=5
  state.since=t
  state.kind=kind
  const good=kind==='perfect' || kind==='good'
  const size=sizeOf(state.leaf,state.fill,state.tension)
  state.size=size
  state.matched=good && state.target!==null && Math.abs(size-state.target)<=.085
  const first=good && state.target===null
  if(first) state.target=size
  moments(t)
  state.gift=state.order && good
  state.order=false
  state.streak=good ? state.streak+1 : 0
  state.multiplier=100+Math.min(5,Math.max(0,state.streak-1))*5
  const base=100+state.hits*6+(kind==='perfect' ? 20 : 0)
  const earned=good ? Math.round(base*state.multiplier/100)+(state.matched ? 25 : 0)+(state.gift ? 50 : 0) :
    kind==='flat' ? base/2 : 0
  state.award=earned*(state.rush ? 2 : 1)
  state.show=good ? 1.05 : 1.36
  const item={kind,size,fault:state.fault,gift:state.gift}
  state.history.push(item)
  if(state.award) {
    state.count++
    state.score+=state.award
    if(kind==='perfect') state.perfect++
    if(!state.gift) state.pot.push(item)
    state.landed=false
    const box=$('#points').getBoundingClientRect()
    state.counter={x:box.x+box.width/2,y:box.y+box.height/2}
  }
  text('#count',state.count)
  text('#points',state.score)
  status()
  let reaction=kind
  if(state.fault) reaction=state.fault
  else if(first) reaction='first'
  else if([3,5,10].includes(state.streak)) reaction='streak'+state.streak
  else if(state.gift) reaction='thanks'
  else if(good && !state.matched) reaction=size>state.target ? 'big' : 'tiny'
  else if(state.streak===2 && !state.taught.has('serie')) {
    reaction='serie'
    state.taught.add('serie')
  }
  speak(reaction,kind==='burst' ? 'shocked' : !good ? 'laughing' : kind==='perfect' ? 'proud' : 'happy')
  if(kind==='burst') {
    vibrate(40)
    if(!reduced.matches) board.animate([0,-5,4,-3,2,0].map(dx=>({transform:'translateX('+dx+'px)'})),{duration:190})
  }
  music.effect(kind)
  guide()
}
function amountAt(t) {
  const speed=state.meter.center/(state.meter.beats*beat)
  return Math.min(1,(t-state.hold)*speed*(state.phase===4 && !state.both ? .5 : 1))
}
function begin(id,x,y,touch=false) {
  if(!active() || state.phase===5) return
  const t=music.time()
  if(state.phase===3) {
    grade(t)
    return advance(t)
  }
  const side=touch && state.phase===4 ? endAt(x,y) : null
  if(state.phase===4 && touch && !side) return
  if(state.hold!==null) {
    if(!side || state.both || side==='middle' || state.side==='middle' || side===state.side) return
    // Preserve the pressure already applied before the second thumb joined.
    state.hold=t-(t-state.hold)/2
    state.both=true
  } else if(state.meter) {
    state.hold=t
    state.side=side
    state.both=!touch
  }
  fingers.set(id,{x,y,phase:state.phase})
}
function fold(side,t) {
  if(state.phase!==1 || state[side]!==null) return
  grade(t)
  state[side]=t
  if(state.left!==null && state.right!==null) advance(t)
  else { music.effect('fold'); guide() }
}
function release(id,x,y) {
  const start=fingers.get(id)
  fingers.delete(id)
  if(!start || !active() || start.phase!==state.phase) return
  const t=music.time(), dx=x-start.x, dy=y-start.y
  const min=Math.min(innerWidth*.075,36)
  if(state.phase===1) {
    if(Math.hypot(dx,dy)<=min) fold(start.x<innerWidth/2 ? 'left' : 'right',t)
    else if(Math.abs(dx)>Math.abs(dy)*.7) {
      if(dx>0 && start.x<=innerWidth*.56) fold('left',t)
      if(dx<0 && start.x>=innerWidth*.44) fold('right',t)
    }
    return
  }
  if(state.hold===null) return
  const value=amountAt(t), miss=zone(state.meter,value)
  grade(t)
  if(state.phase===0) {
    state.fill=value
    if(miss) return resolveRoll(t,miss<0 ? 'thin' : 'burst')
  } else if(state.phase===2) {
    state.tension=value
    state.size=sizeOf(state.leaf,state.fill,value)
    if(miss) state.fault=miss<0 ? 'loose' : 'pancake'
  } else if(state.phase===4) {
    if(miss) state.fault=miss<0 ? 'open' : 'squeeze'
    return resolveRoll(t,state.fault ? 'flat' : state.precise>=4 ? 'perfect' : 'good')
  }
  advance(t)
}
const board=$('#scene')
board.addEventListener('pointerdown',event=>{
  if(event.button!==0 || !active()) return
  board.setPointerCapture(event.pointerId)
  begin(event.pointerId,event.clientX,event.clientY,event.pointerType==='touch')
})
board.addEventListener('pointerup',e=>release(e.pointerId,e.clientX,e.clientY))
board.addEventListener('pointercancel',e=>{
  if(fingers.has(e.pointerId)) cancelHold()
})
board.addEventListener('contextmenu',event=>event.preventDefault())
document.addEventListener('keydown',event=>{
  if(event.repeat || !active() || event.target.closest('button')) return
  const t=music.time()
  if(event.code==='Escape') pause()
  if(event.code==='Space') { event.preventDefault(); begin('key',0,0) }
  if(event.code==='ArrowRight') fold('left',t)
  if(event.code==='ArrowLeft') fold('right',t)
})
document.addEventListener('keyup',e=>{if(e.code==='Space')release('key',0,0)})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.addEventListener('resize',()=>{if(ready)arrange(state.view==='game')})
$('#start').onclick=$('#again').onclick=start
$('#language').onclick=()=>{english=!english; $('#language').blur(); translate()}
$('#audio').onclick=()=>{
  music.setMuted(!music.muted)
  $('#audio use').setAttribute('href',music.muted?'#silent':'#sound')
  $('#audio').blur()
  translate()
}
$('#stop').onclick=pause
$('#help').onclick=()=>$('#manual').showModal()
$('#close').onclick=()=>$('#manual').close()
$('#manual').onclose=()=>{
  if(state.paused) {
    music.resume()
    state.paused=false
    document.activeElement.blur()
  }
}
$('#share').onclick=async()=>{
  const url=location.origin+location.pathname.replace(/index\.html$/, '')
  const message=tr('Am rulat ','I rolled ')+sarmale(state.count)+tr(' pentru Bunica. Mă întreci? 🎄',' for Bunica. Can you beat me? 🎄')
  if(navigator.share) {
    try { await navigator.share({text:message,url}); return }
    catch(error) { if(error.name==='AbortError') return }
  }
  try {
    await navigator.clipboard.writeText(message+' '+url)
    text('#share span',tr('Copiat!','Copied!'))
  } catch {
    const area=$('textarea')
    area.hidden=false
    area.focus()
    area.value=message+' '+url
    area.select()
  }
}
function frame() {
  if(!state.paused) {
    let t=performance.now()/1000
    if(state.view==='game') {
      t=music.time()
      music.schedule()
      moments(t)
      if(state.hold!==null) {
        state.amount=amountAt(t)
        if(state.phase===4 && !state.both && t-state.hold>.24) teach('fallback')
      }
      if(state.phase===5) {
        if(state.award && !state.landed && t-state.since>=state.show+.34) land()
        if(t-state.since>state.show+.37) resetLeaf(t)
      }
      const remaining=Math.max(0,Math.ceil(duration-t))
      const clock=Math.floor(remaining/60)+':'+String(remaining%60).padStart(2,'0')
      if($('time').textContent!==clock) text('time',clock)
      if(t>=duration) finish()
    }
    draw(t,state)
  }
  requestAnimationFrame(frame)
}
translate()
await Promise.all([load(), music.prepare()])
ready=true
screen('home')
$('#start').disabled=false
frame()
