import { Music } from './music.js?v=202612230727'
import { load, arrange, draw, boardPoint, propAt, eggAt, burst, cookingStage, drawLineup, drawSupper, art } from './scene.js?v=202612230727'
import { batch, duration, minimum, meatUsed, leafPlan, visits, fillSeconds, averagePortion, sizeOf, standardSize, zone, uniformity, rank, thresholds, titleCredit,
  blade, cutZone, foldSpan, foldTolerance, rise, rollZone, spoonsFor, projection, flight } from './recipe.js?v=202612230727'
import { shareMoment, drawDiploma, shareImage } from './moment.js?v=202612230727'
import { lines, tips } from './lines.js?v=202612230727'
import { countVisit } from './visit.js?v=202612230727'

// Set to null to omit the entire results link.
const ENDING_LINK = null

const $ = selector => document.querySelector(selector)
const music = new Music()
const fingers = new Map()
const state = { view:'home', paused:false, line:lines.hello[0], recent:[] }
// The language choice is shared with the recipe and calculator pages, kept in this browser only (no cookie).
let english = false
try { english = localStorage.getItem('sarmale.lang')==='en' } catch { /* Storage may be blocked. */ }
const mouse=matchMedia('(pointer:fine)')
let ready = false
const phraseIndex = {}
const tr = (ro,en) => english ? en : ro
const text = (selector,value) => { $(selector).textContent=value }
const label = (selector,value) => $(selector).setAttribute('aria-label',value)
// Keep a number beside its unit even on the smallest result cards.
function measuredText(selector,value) {
  const parts=value.split(/(1 kg|(?:vreo|about) \d+(?:[.,]\d+)?(?: g)?)/)
  $(selector).replaceChildren(...parts.map((part,i)=>{
    if(i%2===0) return part
    const unit=document.createElement('span')
    unit.textContent=part
    return unit
  }))
}
const sarmale = n => n===1 ? tr('o sarma','1 sarma') : n+tr(n%100>=20 || n%100===0 && n ? ' de sarmale':' sarmale',' sarmale')

// Automated test runs set sarmale.test, so their events are labeled and real players' rounds all count.
let testRun=false
try { testRun=localStorage.getItem('sarmale.test')==='1' } catch { /* Storage may be blocked. */ }
function beacon(k,fields) {
  try {
    navigator.sendBeacon('/api/e',JSON.stringify({k,lang:tr('ro','en'),...fields,...(testRun ? {l:'pmtest'} : {})}))
  } catch { /* Counters are optional, including in private browsers. */ }
}

const ending=$('#ending-link')
if(ENDING_LINK) {
  ending.href=ENDING_LINK.href
  ending.addEventListener('click',()=>beacon('ebbfall'))
  for(const lang of ['ro','en']) {
    ending.querySelector('span').dataset[lang]=ENDING_LINK[lang][0]
    ending.querySelector('b').dataset[lang]=ENDING_LINK[lang][1]
  }
} else ending.remove()

let tipIndex=0
try {
  const saved=Number(localStorage.getItem('sarmale.tip'))
  if(Number.isInteger(saved) && tips[saved]) tipIndex=saved
} catch { /* Cycle in memory when storage is unavailable. */ }

function translate() {
  document.documentElement.lang = tr('ro','en')
  document.title = tr('Sarmale ca la Bunica','Sarmale à la Bunica')
  $('h1 img').alt = document.title
  document.querySelectorAll('[data-ro]').forEach(el=>el.textContent=english ? el.dataset.en : el.dataset.ro)
  label('#language',tr('Switch to English','Schimbă în română'))
  label('#stop',tr('Pauză','Pause'))
  label('#audio',music.muted ? tr('Pornește sunetul','Unmute') : tr('Oprește sunetul','Mute'))
  text('#close span',state.paused ? tr('Continuă','Resume') : tr('Am înțeles','Got it'))
  subtitle()
  if(state.view==='game') guide()
  measuredText('#challenge',challenge ? invitation() :
    tr('Câte sarmale rulezi în 2:30? Contează și cât de bine le faci!', 'How many sarmale can you roll in 2:30? How well you make them counts too!'))
  if(state.view==='reveal') {
    text('#pot-count',sarmale(state.pot.length)+tr(' în oală',' in the pot'))
    state.faultLabels=names()
    cookingCaption()
  }
  label('#moment',tr('Distribuie replica Bunicii','Share Bunica’s line'))
  if(state.view==='end') {
    text('#end h2',lines.titles[state.rank][+english])
    const used=state.remaining ? (batch-state.remaining)+' g' : '1 kg'
    // The round's own count leads; no per-kg estimate (portions differ from kitchen to kitchen).
    text('#total',state.pot.length ? sarmale(state.pot.length)+tr(' în oală!',' in the pot!') : tr('Oala e goală.', 'The pot is empty.'))
    measuredText('#kilo',tr('Ai folosit ','You used ')+used+tr(' de carne',' of meat'))
    text('#score',points(state.score))
    text('time',clock(state.elapsed))
    label('time',tr('Timp de joc','Time played'))
    sizeCard()
    results()
    label('#ratios',tr('Formatul diplomei','Diploma format'))
    label('#end textarea',tr('Copiază rezultatul','Copy your result'))
    if(!$('#end textarea').hidden) $('#end textarea').value=shareText()+'\n'+shareURL()
  }
}
function sizeCard() {
  const pot=state.pot
  $('#sizes').hidden=!pot.length
  if(!pot.length) return
  text('#quality',tr('Uniformitate ','Uniformity ')+state.uniformity+'% · '+state.perfect+tr(state.perfect===1?' perfectă':' perfecte',' perfect'))
  // Include every finished roll, subtracting any filling squeezed out.
  const weight=item=>item.grams-item.lost
  const sorted=[...pot].sort((a,b)=>weight(a)-weight(b) || a.size-b.size)
  const grams=sorted.map(weight)
  const average=grams.reduce((sum,g)=>sum+g,0)/grams.length
  text('#smallest',grams[0]+' g')
  text('#largest',grams.at(-1)+' g')
  text('#average',average.toLocaleString(tr('ro','en'),{maximumFractionDigits:1})+' g')
  label('#lineup',tr('Carne în fiecare sarma, în grame: ','Meat in each roll, in grams: ')+grams.join(', '))
  drawLineup($('#lineup'),sorted,grams)
  const counts=new Map()
  for(const item of pot) for(const fault of item.faults) counts.set(fault,(counts.get(fault)||0)+1)
  const labels=names()
  text('#quirks',[...counts].map(([fault,count])=>labels[fault]+'\u00a0×'+count).join(' · '))
}
const reduced=matchMedia('(prefers-reduced-motion: reduce)')
const clock=n=>Math.floor(n/60)+':'+String(n%60).padStart(2,'0')
const number=n=>n.toLocaleString(tr('ro-RO','en-US'),{useGrouping:true})
const points=n=>number(n)+tr(n===1 ? ' punct' : n%100>=20 || n%100===0 && n ? ' de puncte' : ' puncte',n===1 ? ' point':' points')
function validName(raw) {
  if(!raw || raw.length>48) return ''
  const name=raw.normalize('NFC')
  return [...name].length<=12 && /^\p{L}+(?:-\p{L}+)*$/u.test(name) ? name : ''
}
const query=new URLSearchParams(location.search)
const rawScore=query.get('r')
const challenge=/^-?\d+$/.test(rawScore) ? Math.min(99999,Math.max(1,Number(rawScore))) : null
const challenger=()=>challenge && validName(new URLSearchParams(location.hash.slice(1)).get('by'))
let opponent=challenger()
window.addEventListener('hashchange',()=>{
  opponent=challenger()
  translate()
})
const rolledHint=/^(?:[1-9]\d?|1\d\d)$/.test(query.get('n')) ? Number(query.get('n')) : null
if(challenge && Number(rawScore)===challenge) beacon('challenge',{l:'open'})
countVisit('game')

function invitation() {
  const who=opponent || tr('Cineva','Someone')
  const estimate=rolledHint ? ' ('+sarmale(rolledHint)+')' : ''
  return who+tr(' a făcut ',' scored ')+points(challenge)+estimate+tr('. Ia să te văd!', '. Can you beat that?')
}
function results() {
  const {score,best,rank,roast}=state
  const gain=score-best
  text('#best',best ? tr('Record anterior: ','Previous best: ')+number(best)+
    (gain>0 ? ' · +'+number(gain)+tr(' față de recordul tău',' over your best') : '') :
    score ? tr('Record nou!','New best!') : '')
  const next=lines.titles[rank+1]
  const percent=next ? rank ? Math.floor(100*titleCredit(state.pot,state.uniformity)/thresholds[rank]) : 0 : 100
  const title=next ? tr('Urmează: ','Next: ')+next[+english]+' · '+percent+'%' : tr('Ai ajuns la cel mai înalt titlu!', 'You earned the top title!')
  text('#progress span',title)
  label('#progress progress',title)
  $('#progress progress').value=percent/100
  text('#roast',roast ? roast[+english] : '')
  const won=challenge && score>challenge
  $('#versus').classList.toggle('won',!!won)
  const win=opponent ? tr(/a$/i.test(opponent) ? 'Ai întrecut-o pe '+opponent+'!' : 'Ai câștigat întrecerea cu '+opponent+'!', 'You beat '+opponent+'!') :
    tr('Ai câștigat provocarea!','You won the challenge!')
  text('#versus',!challenge ? '' : won ? '★ '+win+' +'+number(score-challenge) :
    score===challenge ? tr('Egalitate!','A tie!')+' · '+points(challenge) :
    tr('De întrecut: ','To beat: ')+points(challenge)+(opponent ? ' · '+opponent : ''))
  $('#signature').hidden=!score
  if(!score) $('#name-error').hidden=true
}
const by=$('#by')
let played=false
try {
  by.value=validName(localStorage.getItem('sarmale.by'))
  played=!!(localStorage.getItem('sarmale.played') || localStorage.getItem('sarmale.best') || localStorage.getItem('sarmale.best2') || localStorage.getItem('sarmale.tip'))
} catch { /* Keep both choices in this tab if device storage is blocked. */ }

function saveSignature() {
  if(!state.score) return true
  const name=validName(by.value)
  if(by.value && !name) {
    $('#name-error').hidden=false
    by.setAttribute('aria-invalid','true')
    by.focus()
    return false
  }
  try {
    if(name) localStorage.setItem('sarmale.by',name)
    else localStorage.removeItem('sarmale.by')
  } catch { /* The input still works. */ }
  return true
}
function resetShare() {
  $('#name-error').hidden=true
  by.removeAttribute('aria-invalid')
  $('#end textarea').hidden=true
  text('#share span',tr('Provoacă familia!','Challenge your family!'))
}
by.oninput=resetShare
function shareURL() {
  const url=new URL('https://sarmalerulez.ro/')
  if(state.view==='end' && state.score) {
    url.searchParams.set('r',state.score)
    if(state.pot.length) url.searchParams.set('n',state.pot.length)
    const name=validName(by.value)
    if(name) url.hash='by='+encodeURIComponent(name)
  }
  return url.href
}
function shareText() {
  const n=state.pot.length
  const quote=state.bestLine[+english]
  return [
    tr('👵 Sunt ','👵 I’m ')+lines.titles[state.rank][+english]+'!',
    n ? tr('🥬 Am rulat ','🥬 I rolled ')+sarmale(n)+tr(' în ',' in ')+clock(state.elapsed) :
      tr('🥬 Oala mea e goală!', '🥬 My pot is empty!'),
    '⭐ '+points(state.score)+tr(' · uniformitate ',' · uniformity ')+state.uniformity+'%',
    tr('„','“')+quote+'”',
    tr('Ia să te văd pe tine! 😂','Let’s see what you can do! 😂')
  ].join('\n')
}
function screen(view) {
  state.view=document.body.dataset.view=view
  arrange(view==='game')
  translate()
}
function subtitle() {
  const root=state.view==='end' ? 'blockquote' : '.bubble'
  const line=state.line
  $(root).hidden=!line
  text(root+' strong',line ? line[+english] : '')
  text(root+' em','')
}
function challengeLine() {
  return state.line && ['close','level','ahead'].includes(state.moment?.group) && roundTime()-state.spokeAt<2.4
}
function explainingBonus() {
  return state.line===lines.luck[0] && roundTime()-state.spokeAt<2.6
}
// A line stays up long enough to read it, even when the next leaf arrives.
const readTime=line=>1.5+line[+english].length*.045
const reading=()=>state.line && roundTime()-state.spokeAt<readTime(state.line)
function clearLine() {
  // Give the first song's explanation a chance to be read between gestures.
  if(explainingBonus() || challengeLine() || reading()) return
  state.line=null
  subtitle()
}
const favourites=new Set([lines.open[0],lines.crooked[0],lines.hole[0],lines.half[0],
  lines.burst[0],lines.perfect[1],lines.loose[0],lines.belly[0]])
const jokes=new Set([lines.chopped[1],lines.big[1],lines.trim[1],lines.trim[2],
  lines.thin[3],lines.thin[4],lines.good[3],lines.good[7],lines.perfect[7],lines.bulky[1]])
const humour={first:4,miniFirst:4,close:5,level:5,ahead:6,ears:10,shortCut:9,squeeze:9,scrap:8,thin:7,bulky:7,split:7,
  big:6,tiny:6,returned:6,perfect:5,good:4,streak10:8,streak5:7,streak3:6,serie:6,burst:5}
function speak(group,face='happy',fresh=false) {
  const pool=lines[group], start=phraseIndex[group] ?? 0
  let k=0
  // A reaction skips lines heard in the last four; when all were, Bunica stays quiet.
  if(fresh) while(k<pool.length && state.recent.includes(pool[(start+k)%pool.length])) k++
  if(k===pool.length) return
  const line=pool[(start+k)%pool.length]
  phraseIndex[group]=start+k+1
  state.recent=[...state.recent,line].slice(-4)
  const priority=favourites.has(line) ? 15 : jokes.has(line) ? 9 : humour[group] || 1
  state.line=line
  state.spokeAt=roundTime()
  state.moment={line,face,priority,group}
  if(!state.quotes.has(line)) state.quotes.set(line,state.moment)
  $('#face').src='art/'+face+'.webp'
  $('#talk').classList.remove('said')
  void $('#talk').offsetWidth
  $('#talk').classList.add('said')
  $('#moment').classList.remove('glow')
  if(priority>=6) {
    void $('#moment').offsetWidth
    $('#moment').classList.add('glow')
  }
  subtitle()
}
// Teach after the current line has been read, so a reaction is never cut off by an instruction.
function say(group) {
  if(reading()) state.queued={group,leaf:state.leaf}
  else teach(group)
}
function teach(group) {
  if(challengeLine() || state.taught.has(group) || (explainingBonus() && steps.includes(group))) return
  state.taught.add(group)
  speak(group)
}
function names() {
  return {
    half:tr('Ruptă în două','Torn in half'),hole:tr('Foaie găurită','Hole in the leaf'),
    split:tr('Cotor crăpat','Split rib'),scrap:tr('Foaie minusculă','Tiny scrap'),
    shortCut:tr('Prea scurtă','Too short'),chopped:tr('La tocat!','Chopped!'),
    returned:tr('Foaie bună!','A keeper!'),bulky:tr('Gogoloșată, cu codiță','Lumpy with a tail'),
    belly:tr('Cu burtă','Potbelly'),ears:tr('Cu urechi','Rabbit ears'),loose:tr('Derulată','Unrolled'),
    crooked:tr('Strâmbă','Crooked'),open:tr('Desfăcută','Open ends'),squeeze:tr('A ieșit orezul','Rice squeezed out'),
    burst:tr('Poc!','Pop!'),thin:tr('Numai varză!','Just cabbage!'),good:tr('Bună!','Nice!'),perfect:tr('Perfectă!','Perfect!')
  }
}
function resultLabel(kind,labels) {
  const step={
    half:0,hole:0,scrap:0,split:0,returned:0,shortCut:1,bulky:1,thin:2,burst:2,
    ears:3,belly:3,crooked:4,loose:4,squeeze:5,open:5
  }[kind]
  if(step===undefined) return labels[kind]
  const where=tr(['la ales','la tăiat','la umplut','la îndoit','la rulat','la capete'],
    ['choosing','trimming','filling','folding','rolling','tucking'])
  return labels[kind]+' — '+where[step]
}
function status() {
  text('#serie',state.streak>1 ? tr('Serie ','Streak ')+state.streak : '')
  text('#event',state.carolBonus ? tr('♪ Colindă +50','♪ Carol +50') :
    state.seconds ? tr('♪ +50 / sarma bună · ','♪ +50 / good roll · ')+state.seconds+' s' :
    state.family ? tr('Moldovenești','Moldovan rolls') : '')
  const weight=state.remaining===batch ? '1 kg' : state.remaining+' g'
  state.meatLabel=tr('Mai ai '+weight+' de carne',weight+' of meat left')
  text('#meat',state.remaining+' g')
  text('#points',number(state.score))
  if(challenge) {
    const gap=challenge-state.score
    text('#target','🎯 '+number(challenge)+' · '+(gap>0 ? tr('mai ai ','to go ')+number(gap) :
      gap===0 ? tr('egalitate','tied') : tr('ai trecut! +','ahead! +')+number(-gap)))
  }
  text('#count',state.pot.length)
}
function updateClock(t) {
  const left=Math.max(0,Math.ceil(duration-playTime(t)))
  if(left!==state.left) {
    state.left=left
    text('#clock-left',clock(left))
    $('#timer').classList.toggle('urgent',left<=25)
  }
  while(t>=state.visits[state.visit]) {
    const mark=state.visits[state.visit]
    state.visit++
    state.arrival=mark
    state.singUntil=mark+15
    if(t<state.singUntil) speak(state.visit===1 ? 'luck' : 'carolers')
  }
  const seconds=Math.max(0,Math.ceil(state.singUntil-t))
  if(seconds!==state.seconds) {
    state.seconds=seconds
    if(!seconds && !state.family && state.phase!==6) speak('thanks')
    status()
  }
}
function guide() {
  status()
  state.matchLabel=state.matched ? tr('La fel! +25','Same size! +25') : ''
  $('#guide').classList.toggle('timed',state.phase===1)
  $('#game').classList.toggle('timed',state.phase===1)
  const labels=names()
  const kind=state.kind==='flat' ? state.faults.at(-1) : state.kind
  state.result=labels[kind]
  const leaf=state.leaf
  text('#leaf-tag',leaf.bad ? tr('Foaie stricată · bună de tocat','Damaged leaf · chop it') :
    leaf.name==='huge' ? tr('Foaie mare · vreo 4 linguri','Large leaf · about 4 spoonfuls') :
    leaf.name==='small' ? tr('Foaie mică · vreo 2 linguri','Small leaf · about 2 spoonfuls') :
    tr('Foaie mijlocie · vreo 3 linguri','Medium leaf · about 3 spoonfuls'))
  const desktop=mouse.matches
  const side=state.folds[0] ? tr('Trage dreapta peste carne','Drag the right over the filling') :
    state.folds[1] ? tr('Trage stânga peste carne','Drag the left over the filling') :
    tr('Trage fiecare margine la mijlocul cărnii','Drag each side to the middle of the filling')
  const cost=state.grams ? '−'+state.grams+' g' : tr('Fără carne pierdută','No meat lost')
  const instructions=[
    [tr('Ia o foaie','Take a leaf'),tr('Atinge teancul de foi','Tap the pile of leaves')],
    [tr('Taie cotorul','Trim the rib'),desktop ? tr('Clic când lama e între linii','Click when the blade is between the lines') :
      tr('Atinge când lama e între cele două linii','Tap when the blade is between the lines')],
    [tr('Pune umplutura','Add filling'),tr('Atinge castronul, lingură cu lingură, până la conturul punctat · Apoi îndoaie marginile','Tap the bowl, a spoonful at a time, up to the dotted outline · Then fold the sides')],
    [tr('Îndoaie marginile','Fold the sides'),side],
    [tr('Rulează în sus','Roll upwards'),tr('Glisează în sus, drept','Slide straight up')],
    [tr('Îndeasă capătul','Tuck the end'),tr('Atinge capătul deschis ca să-l împingi înăuntru','Tap the open end to push it in')],
    [resultLabel(kind,labels),state.award ? (state.faults.length>1 ? state.faults.slice(0,-1).map(f=>labels[f]).join(' · ')+' · ' : '')+'+'+state.award+tr(' puncte',' points') :
      state.kind==='returned' ? tr('Încearcă din nou','Try again') : cost+tr(' · Ia altă foaie',' · Take another leaf')]
  ]
  $('#guide').classList.toggle('outcome',state.phase===6)
  text('#instruction',instructions[state.phase][0])
  text('#hint',instructions[state.phase][1])
}
// The round keeps time even when the browser suspends its audio context.
function startClock() {
  if(state.startedAt!==null) return
  state.startedAt=performance.now()
  music.start()
}
// Play time leaves out the moments a finished or thrown-away sarma is on show.
function playTime(t) { return state.guided ? 0 : t-state.idle-(state.phase===6 ? t-state.since : 0) }
function roundTime() { return state.startedAt===null ? 0 : ((state.paused ? state.pausedAt : performance.now())-state.startedAt)/1000 }
function active() { return state.view==='game' && !state.paused }
function cancelInput() {
  fingers.clear()
  state.hold=null
  state.drag=null
}
function deal(t,returned=false) {
  if(state.phase===6) state.idle+=t-state.since
  // After the practice sarma the round clock starts from 2:30.
  if(state.guided) state.idle=t
  const leaf=returned ? state.leaf : state.next(playTime(t),state.remaining)
  const family=+(leaf.name==='small')
  const target=standardSize(leaf)
  state.guided=state.firstRound && !state.pot.length && !leaf.bad
  if(!returned && state.pot.length<3) leaf.margin+=.035
  if(state.guided) leaf.margin=Math.min(.39,1-leaf.center-.04,leaf.center-.04)
  Object.assign(state,{leaf,family,target,phase:0,amount:0,spoons:0,spoonAt:-9,taps:0,tapAt:-9,carolBonus:0,matched:false,fill:0,grams:0,lost:0,
    since:t,hinted:false,freshFault:false,kind:null,award:0,faults:[],cut:null,folds:[0,0],lastSide:1,
    roll:0,slides:0,drift:0,rolledAt:null,
    spring:null,mark:leaf.center,precise:true,size:1,spill:0,bellySide:0,ends:[false,false]})
  cancelInput()
  clearLine()
  if(state.startedAt===null) speak(state.guided ? 'practice' : 'take')
  if(leaf.bad==='half' && !returned) teach('warn')
  state.queued=null
  if(!family && leaf.name!=='normal' && state.startedAt!==null) say(leaf.name)
  if(family && !state.taught.has('finale')) {
    state.taught.add('finale')
    speak('finale','wink')
  }
  guide()
}
function start() {
  if(!ready) return
  const again=state.view==='end'
  const firstRound=!played
  played=true
  try { localStorage.setItem('sarmale.played','1') } catch { /* Memory only. */ }
  Object.assign(state,{firstRound,firstGood:false,paused:false,startedAt:null,remaining:batch,score:0,perfect:0,pot:[],line:null,
    streak:0,visit:0,seconds:0,idle:0,phase:0,guided:false,recent:[],singUntil:0,visits:visits(),next:leafPlan(Math.random,firstRound),taught:new Set(),quotes:new Map(),scraps:0,left:null})
  phraseIndex.burst=0
  deal(0)
  updateClock(0)
  screen('game')
  // The knife sweeps on the round clock, so it runs from the start button.
  startClock()
  beacon('start',again ? {l:'again'} : {})
  if(!validName(by.value)) by.value=''
  resetShare()
  document.activeElement.blur()
}
const steps=['take','trim','fill','fold','roll','tuck']
function hintIfIdle(t) {
  if(state.phase===6 || fingers.size || state.hinted || t-Math.max(state.since,state.spokeAt)<2.6) return
  state.hinted=true
  const hint=state.phase===2 && state.leaf.name!=='normal' && !state.leaf.bad ? state.leaf.name : steps[state.phase]
  speak(hint)
}
function advance(t) {
  cancelInput()
  state.phase++
  state.amount=0
  state.since=t
  state.hinted=false
  // A fault reported by this gesture is fresh feedback for the transition.
  if(!state.freshFault) clearLine()
  state.freshFault=false
  if(!state.faults.length && !state.family) say(steps[state.phase])
  music.effect(['','fold','snip','plop','fold','fold'][state.phase])
  guide()
}
function fault(kind,side=0) {
  if(!state.faults.includes(kind)) state.faults.push(kind)
  if(side) {
    if(kind==='belly') state.bellySide=side
    state.spill=side
    state.lost+=3
  }
  speak(kind,'laughing',true)
  state.freshFault=true
}
function result(t,kind,wait) {
  cancelInput()
  state.completed=state.phase+(state.award ? 1 : 0)
  state.phase=6
  state.since=t
  state.kind=kind
  state.show=wait
  if(challenge && state.award) {
    const gap=challenge-state.score
    const before=gap+state.award
    if(gap<0 && before>=0) speak('ahead','proud')
    else if(!gap) speak('level','wink')
    else if(gap>0 && gap<=Math.max(200,challenge*.1)) teach('close')
  }
  guide()
}
function discard(t,kind) {
  if(kind==='chopped') { state.award=20; state.score+=state.award }
  else if(kind!=='returned') state.streak=0
  if(kind!=='returned') state.scraps++
  speak(kind,kind==='chopped' ? 'proud' : kind==='hole' || kind==='burst' ? 'shocked' : 'laughing',true)
  music.effect(kind==='chopped' || kind==='shortCut' ? 'snip' : 'flat')
  if(kind==='burst' && !reduced.matches) board.animate([0,-5,4,-3,2,0].map(dx=>({transform:'translateX('+dx+'px)'})),{duration:190})
  result(t,kind,kind==='chopped' || kind==='returned' ? .10 : 1.5)
}
function resolveRoll(t) {
  const good=!state.faults.length
  const kind=good ? state.precise ? 'perfect' : 'good' : 'flat'
  const first=good && !state.pot.some(item=>item.family===state.family && item.kind!=='flat')
  const standard=Math.abs(state.size-state.target)<=.085
  state.matched=good && !first && standard
  state.streak=good ? state.streak+1 : 0
  state.carolBonus=good && t<state.singUntil ? 50 : 0
  const series=Math.min(25,5*(state.streak-1))
  state.award=good ? (state.precise ? 150 : 100)+series+(state.matched ? 25 : 0)+state.carolBonus : 50
  const {size,target,family,grams,lost,faults,spill,bellySide}=state
  const item={kind,size,target,family,grams,lost,faults,spill,bellySide}
  state.pot.push(item)
  state.score+=state.award
  if(kind==='perfect') state.perfect++
  if(good) {
    if(!state.firstGood) {
      state.firstGood=true
      beacon('start',{l:'first-good'})
    }
    const reaction=!standard ? size>target ? 'big' : 'tiny' : first ? family ? 'miniFirst' : 'first' :
      [3,5,10].includes(state.streak) ? 'streak'+state.streak : state.streak===2 ? 'serie' : kind
    speak(reaction,state.precise ? 'proud' : 'happy',true)
  } else if(!state.line || state.moment.group!==faults.at(-1)) speak(faults.at(-1),'laughing',true)
  music.effect(kind)
  if(!reduced.matches) {
    try { navigator.vibrate?.(12) } catch { /* Optional feedback. */ }
  }
  result(t,kind,state.family ? .6 : good ? .95 : 1.2)
}
function reveal(t) {
  cancelInput()
  state.revealAt=t
  // Put distinctive shapes on the upper layer where they'll still be visible.
  state.packed=[...state.pot].sort((a,b)=>a.faults.length-b.faults.length)
  const examples=new Map()
  for(const item of state.packed) {
    for(const fault of item.faults) if(!examples.has(fault)) examples.set(fault,item)
  }
  state.examples=[...examples]
  state.uniformity=uniformity(state.pot)
  state.rank=rank(state.pot,state.uniformity)
  state.elapsed=Math.min(duration,Math.floor(playTime(t)))
  state.projected=projection(state.pot)
  const mean=averagePortion(state.pot)
  // Normal leaves hold about 25 g: well above that is hearty, well below is Moldovan-small.
  state.roast=mean>=30 ? lines.hearty[Math.floor(Math.random()*lines.hearty.length)] :
    state.pot.length>=2 && mean<=19 && state.uniformity>=85 ? lines.moldova[0] : null
  beacon('end',{n:state.pot.length,kg:state.projected ?? 0,u:state.uniformity,s:state.elapsed})
  state.quick=reduced.matches
  state.stage=cookingStage(0,state)
  state.best=0
  try {
    // Records from before the December 22 scoring changes stay under the old key.
    const best=Number(localStorage.getItem('sarmale.best2'))
    if(Number.isSafeInteger(best) && best>0) state.best=best
    if(state.score>state.best) localStorage.setItem('sarmale.best2',String(state.score))
  } catch { /* Private browsing may disable storage. */ }
  music.stop()
  music.effect('end')
  // Straight to the results: the cooking sequence was too many screens in a row.
  state.view='reveal'
  finish()
}
function cookingCaption() {
  const stage=state.stage
  $('#reveal').dataset.stage=stage
  const serving=stage==='smell' || stage==='taste'
  text('#reveal h2',stage==='hearth' || (serving && state.quick) ?
    tr('3 ore mai târziu…','3 hours later…') : serving ? tr('Poftă bună!', 'Enjoy!') : tr('Gata, punem oala la foc!', 'Time to put the pot on!'))
  const line=serving ? lines[stage][0] : lines.end[state.rank]
  text('#verdict',stage==='hearth' ? '' : line[+english])
  $('#cook').src='art/'+(stage==='taste' ? 'taste' : state.rank>=4 ? 'proud' : 'happy')+'.webp'
}
// A tap or key still in flight at the final whistle must not skip the oven ending.
let revealOpened=0
const skip=()=>{if(performance.now()-revealOpened>1000) finish()}
function finish() {
  if(state.view!=='reveal') return
  state.line=tips[tipIndex]
  tipIndex=(tipIndex+1)%tips.length
  try { localStorage.setItem('sarmale.tip',String(tipIndex)) } catch { /* In memory only. */ }
  state.portrait=state.rank>=4 ? 'proud' : state.rank ? 'happy' : 'laughing'
  $('#end img').src='art/'+state.portrait+'.webp'
  makeCards()
  screen('end')
  // A tap still in flight at the final whistle must not press a results button.
  document.body.dataset.settling=''
  setTimeout(()=>delete document.body.dataset.settling,1000)
  $('.result').scrollTop=0
}
function pause(dialog=true) {
  if(!active()) return
  state.pausedAt=performance.now()
  state.paused=true
  if(state.startedAt!==null) music.pause()
  cancelInput()
  translate()
  if(dialog) showHelp()
}
function cut(t,at) {
  if(['half','scrap'].includes(state.leaf.bad)) return discard(t,state.leaf.bad)
  state.cut=at
  const diff=at-state.leaf.fork
  if(diff < -cutZone(state)) return discard(t,'shortCut')
  if(diff > cutZone(state)) fault('bulky')
  if(Math.abs(diff)>.065) state.precise=false
  advance(t)
}
// One spoonful from the bowl: about a third of a medium leaf's filling, give or take.
function spoon(t) {
  state.amount=Math.min(1.25,state.amount+state.leaf.center/spoonsFor(state.leaf)*(.78+Math.random()*.44))
  state.spoons++
  state.spoonAt=t
  music.effect('plop')
}
// Push one end of the roll in. An open end closes; a closed one squeezes the rice out.
function push(t,side) {
  if(state.ends[side]) {
    state.ends[side]=false
    state.tapAt=t
    music.effect('fold')
    if(!state.ends.some(Boolean)) tuck(t)
  } else if(!state.faults.includes('squeeze')) {
    fault('squeeze',side ? -1 : 1)
    music.effect('flat')
  }
}
function fill(t) {
  const value=state.fill=state.amount
  state.grams=Math.min(state.remaining,meatUsed(state.leaf,value))
  state.remaining-=state.grams
  if(state.leaf.bad==='hole') return discard(t,'hole')
  const miss=zone(state.leaf,value)
  if(miss) return discard(t,miss<0 ? 'thin' : 'burst')
  state.size=sizeOf(state.leaf,value)+(state.faults.includes('bulky') ? .24 : 0)
  if(Math.abs(value-state.mark)>.2*state.leaf.margin) state.precise=false
  advance(t)
}
function fold(t,side,dx) {
  if(state.folds[side]) return
  const off=dx-foldSpan(state)
  const tolerance=state.guided ? .32 : foldTolerance(state)
  if(off < -tolerance) {
    // A flick barely started springs back; a real but short fold stays, and that end of the roll will be open.
    if(dx < foldSpan(state)*.35) {
      state.spring={side,dx,t}
      music.effect('fold')
      speak('spring')
      return
    }
    state.ends[side]=true
    speak('shortFold','laughing',true)
    state.freshFault=true
  }
  if(state.leaf.bad==='split') return discard(t,'split')
  if(off>tolerance) fault('belly',side ? -1 : 1)
  if(Math.abs(off)>.09) state.precise=false
  state.folds[side]=dx
  state.spring=null
  if(state.folds.every(Boolean)) {
    if(!state.faults.includes('belly') && !state.ends.some(Boolean) && Math.abs(state.folds[0]-state.folds[1])>(state.guided ? .34 : .14)) fault('ears')
    advance(t)
  } else { state.freshFault=false; music.effect('fold'); guide() }
}
function roll(t,delta) {
  state.roll=Math.max(0,Math.min(1,state.roll+delta))
  if(state.roll<1-1e-6) return
  state.roll=1
  state.rolledAt=t
  if(state.slides>1 || state.drift>.075) state.precise=false
  if(state.slides>3) fault('loose')
  if(state.drift>rollZone(state)) fault('crooked')
  // Closed ends: Bunica takes it to the pot. An open end waits for the player to push it in.
  if(state.ends.some(Boolean)) advance(t)
  else { cancelInput(); resolveRoll(t) }
}
// Into the pot, rescued or not: an end left open counts against it.
function tuck(t) {
  if(state.ends.some(Boolean)) fault('open')
  resolveRoll(t)
}
const board=$('#scene')
function begin(id,x,y) {
  startClock()
  const t=roundTime()
  if(!active() || playTime(t)>=duration || state.phase===6 || fingers.size) return
  const prop=propAt(x,y)
  // The table: take a leaf from the pile, spoon filling from the bowl, finish in the pot.
  if(state.phase===0) {
    if(prop==='stack' || id==='key') {
      state.takenAt=t
      advance(t)
    }
    return
  }
  if(state.phase===2) {
    if(prop==='bowl' || id==='key') return spoon(t)
    if(!state.spoons) return
    fill(t)
    if(state.phase!==3) return
  }
  // Rescue: tap an open end to push it in; the pot (tap, or drag the roll there) finishes as it is.
  if(state.phase===5 && (prop==='pot' || id==='enter')) return tuck(t)
  const side=+(x>0)
  if(state.phase===3 && state.folds[side]) return
  if(state.phase===3) state.lastSide=side
  const p={x,y,down:t,side,dx:0,dy:0,phase:state.phase,at:blade(state,t),sliding:false,travel:0}
  fingers.set(id,p)
  state.drag=p
}
function move(p,x,y) {
  const dx=x-p.x,dy=p.y-y
  p.travel=Math.max(p.travel,Math.hypot(dx,dy))
  if(p.phase===4) {
    const t=roundTime()
    if(playTime(t)>=duration) return
    // Use each movement once, including the last one on pointerup. Count
    // strokes that actually turn the leaf, so a tap isn't a restart.
    const delta=(dy-p.dy)/rise(state)
    if(!p.sliding && (delta>0 || (delta<0 && state.roll>0))) {
      p.sliding=true
      state.slides++
    }
    state.drift=Math.max(state.drift,Math.abs(dx))
    roll(t,delta)
  }
  p.dx=dx
  p.dy=dy
}
function release(id,x,y) {
  const p=fingers.get(id), t=roundTime()
  if(!p || !active() || p.phase!==state.phase || playTime(t)>=duration) return
  updateClock(t)
  move(p,x,y)
  fingers.delete(id)
  state.drag=null
  const {side,dx,travel}=p
  switch(p.phase) {
    case 1:
      if(travel<(state.guided ? .19 : .11)) cut(t,p.at)
      break
    case 3: fold(t,side,dx*(side ? -1 : 1)); break
    case 5:
      if(travel<.06) push(t,side)
      else if(propAt(x,y)==='pot') tuck(t)
      break
  }
}
board.addEventListener('pointerdown',e=>{
  if(e.button!==0 || !active()) return
  // Easter eggs in the kitchen: a sparkle and a word from Bunica, never a game input.
  const egg=eggAt(e.clientX,e.clientY)
  if(egg) {
    burst(e.clientX,e.clientY,egg,performance.now()/1000)
    speak('egg'+egg[0].toUpperCase()+egg.slice(1),'wink',true)
    music.effect('plop')
    return
  }
  board.setPointerCapture(e.pointerId)
  begin(e.pointerId,...boardPoint(e))
})
board.addEventListener('pointermove',e=>{
  const p=fingers.get(e.pointerId)
  if(p) move(p,...boardPoint(e))
})
board.addEventListener('pointerup',e=>release(e.pointerId,...boardPoint(e)))
board.addEventListener('pointercancel',e=>{if(fingers.has(e.pointerId)) cancelInput()})
board.addEventListener('contextmenu',e=>e.preventDefault())
document.addEventListener('keydown',e=>{
  if(e.repeat && !(state.phase===4 && e.code==='ArrowUp')) return
  if(state.view==='reveal' && ['Space','Enter','Escape'].includes(e.code)) {
    e.preventDefault()
    return skip()
  }
  if(!active() || e.target.closest('button')) return
  const t=roundTime()
  if(e.code==='Escape') { e.preventDefault(); return pause() }
  if(playTime(t)>=duration || fingers.size) return
  if(e.code==='Space' && state.phase<3) { e.preventDefault(); begin('key',0,0) }
  if(e.code==='Enter' && state.phase===5) { e.preventDefault(); begin('enter',0,0) }
  const dir=e.code==='ArrowRight' ? 1 : e.code==='ArrowLeft' ? -1 : 0
  if(state.phase===4 && e.code==='ArrowUp') {
    e.preventDefault()
    roll(t,1/8)
  }
  if(!dir) return
  if(state.phase===2 && state.spoons) { fill(t); if(state.phase===3) begin('foldKey',-dir*foldSpan(state),0) }
  else if(state.phase===5) push(t,+(dir>0))
  else if(state.phase===3) begin('foldKey',-dir*foldSpan(state),0)
})
document.addEventListener('keyup',e=>{
  if(e.code==='Space') release('key',0,0)
  const p=fingers.get('foldKey')
  if(p && e.code===(p.side ? 'ArrowLeft' : 'ArrowRight')) release('foldKey',p.x+keyTravel(p,roundTime()),0)
})
document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
window.addEventListener('resize',()=>{if(ready)arrange(state.view==='game')})
$('#start').onclick=$('#again').onclick=start
$('#language').onclick=()=>{
  english=!english
  try { localStorage.setItem('sarmale.lang',english ? 'en' : 'ro') } catch { /* Memory only. */ }
  $('#language').blur()
  translate()
}
$('#audio').onclick=()=>{
  music.setMuted(!music.muted)
  $('#audio use').setAttribute('href',music.muted?'#silent':'#sound')
  $('#audio').blur()
  translate()
}
$('#stop').onclick=()=>pause()
$('#skip').onclick=skip
function showHelp() {
  $('#quit').hidden=!state.paused
  $('#manual').showModal()
  $('.instructions').scrollTop=0
}
$('#help').onclick=showHelp
$('#close').onclick=()=>$('#manual').close()
// Quit from the pause menu: drop the round and go home without resuming the music.
$('#quit').onclick=()=>{
  state.paused=false
  state.startedAt=null
  cancelInput()
  music.stop()
  $('#manual').close()
  screen('home')
}
$('#manual').onclose=()=>{
  if(state.paused) {
    if(state.startedAt!==null) {
      state.startedAt+=performance.now()-state.pausedAt
      music.resume()
    }
    state.paused=false
    document.activeElement.blur()
  }
}
$('#share').onclick=async()=>{
  if(!saveSignature()) return
  beacon('share',{l:'result'})
  const url=shareURL(), message=shareText()
  if(navigator.share) {
    try { await navigator.share({text:message,url}); return }
    catch(error) { if(error.name==='AbortError') return }
  }
  try {
    await navigator.clipboard.writeText(message+'\n'+url)
    text('#share span',tr('Copiat!','Copied!'))
  } catch {
    const area=$('#end textarea')
    area.hidden=false
    area.focus()
    area.value=message+'\n'+url
    area.select()
  }
}
const award=$('#award')
const certificate=$('#award canvas')
function showDiploma(height) {
  for(const button of document.querySelectorAll('#ratios button')) button.setAttribute('aria-pressed',Number(button.dataset.height)===height)
  const yieldText=state.pot.length ? sarmale(state.pot.length)+tr(' în ',' in ')+clock(state.elapsed) : tr('Oala e goală','Empty pot')
  drawDiploma(certificate,height,art,state.portrait,(g,y,d)=>drawSupper(g,state,y,d),{
    heading:$('#award-title').textContent,title:(validName(by.value) ? validName(by.value)+' — ' : '')+lines.titles[state.rank][+english],yieldText,
    score:points(state.score),quality:tr('Uniformitate ','Uniformity ')+state.uniformity+'%',
    footer:tr('Câte sarmale rulezi în 2:30?', 'How many sarmale can you roll in 2:30?')
  })
}
$('#diploma').onclick=()=>{
  if(!saveSignature()) return
  $('#award textarea').hidden=true
  showDiploma(certificate.height===1920 ? 1920 : 1350)
  award.showModal()
}
for(const button of document.querySelectorAll('#ratios button')) button.onclick=()=>showDiploma(Number(button.dataset.height))
$('#back').onclick=()=>award.close()
$('#send-award').onclick=()=>{
  beacon('share',{l:'diploma'})
  shareImage(certificate,'diploma',shareText(),shareURL(),$('#award textarea'))
}
let pictureHeight=1080
// The challenge text quotes Bunica's best line of the round.
function makeCards() {
  const ranked=[...state.quotes.values()].sort((a,b)=>b.priority-a.priority)
  state.bestLine=ranked[0].line
}
$('#moment').onclick=()=>{
  if(!active()) return
  pause(false)
  $('#postcard textarea').hidden=true
  $('#postcard').showModal()
  const show=height=>{
    text('#other-format span',height===1080 ? tr('Distribuie și ca poveste','Share as a story too') : tr('Distribuie și ca pătrat','Share as a square too'))
    $('#other-format').onclick=()=>show(height===1080 ? 1920 : 1080)
    beacon('share',{l:'moment'})
    shareMoment(art,state.moment,height,state.moment.line[+english],shareURL(),$('#postcard img'))
  }
  show(pictureHeight)
}
$('#resume').onclick=()=>$('#postcard').close()
$('#postcard').onclose=$('#manual').onclose
function keyTravel(p,t) { return (p.side ? -1 : 1)*Math.min(.84,(t-p.down)*.88) }
function frame() {
  if(!state.paused) {
    let t=performance.now()/1000
    if(state.view==='game') {
      t=roundTime()
      updateClock(t)
      hintIfIdle(t)
      if(state.queued && !reading()) {
        const {group,leaf}=state.queued
        state.queued=null
        if(leaf===state.leaf && state.phase!==6) teach(group)
      }
      if(state.startedAt!==null) music.schedule(state.singUntil)
      const key=fingers.get('foldKey')
      if(key) key.dx=keyTravel(key,t)
      if(playTime(t)>=duration) reveal(t)
      else if(state.phase===6 && t-state.since>=state.show+flight(state)) {
        if(state.remaining<minimum) reveal(t)
        else {
          if(state.award) music.effect('land')
          deal(t,state.kind==='returned')
        }
      }
    } else if(state.view==='reveal') {
      t=roundTime()
      const stage=cookingStage(t-state.revealAt,state)
      if(stage==='end') finish()
      else if(stage!==state.stage) {
        state.stage=stage
        cookingCaption()
      }
    }
    draw(t,state)
  }
  requestAnimationFrame(frame)
}
translate()
// A slow connection sees how far the kitchen is from ready; a fast one never sees the bar.
const loading=$('#loading')
const shown=setTimeout(()=>{loading.hidden=false},1000)
await Promise.all([load(share=>{
  loading.querySelector('i').style.width=Math.round(share*100)+'%'
  loading.querySelector('b').textContent=Math.round(share*100)+'%'
}), music.prepare()])
clearTimeout(shown)
loading.hidden=true
ready=true
screen('home')
$('#start').disabled=false
frame()
