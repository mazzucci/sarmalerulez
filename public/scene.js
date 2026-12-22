import { beat } from './music.js?v=202612221230'
import { batch, blade, cutZone, foldSpan, foldTolerance, rollBase, rise, stitchY, flight, rollZone, tuckZone, spoonsFor } from './recipe.js?v=202612221230'

export const art = {}
const background = document.querySelector('#room')
const foreground = document.querySelector('#scene')
const ctx = foreground.getContext('2d')
const gauge = document.querySelector('#meter').getContext('2d')
const coach = document.querySelector('#coach')
const pi = Math.PI
const clamp = n => Math.max(0,Math.min(1,n))
const ease = n => 1-(1-clamp(n))**3
let w,h,wide,compact,roomHeight,roomWidth,roomLeft,dish,px,py,x,y,size
// Pack eight rolls per layer with the next layer turned across it.
const slots = [[0,.222],[-.137,.108],[.137,.108],[-.143,0],[.143,0],[-.137,-.115],[.137,-.115],[0,-.227]]
const flakes = Array.from({length:95},()=>[Math.random(),Math.random(),Math.random()])
const reduced = matchMedia('(prefers-reduced-motion: reduce)')

export async function load() {
  const files = 'kitchen table board knife pot stack bowl leaf roll burst filling happy wink proud laughing shocked carolers bunica title basket hearth supper hand lid cooked taste'
  await Promise.all(files.split(' ').map(async name=>{
    const img = new Image()
    // Bump when a picture changes, so returning visitors fetch the new one.
    img.src = 'art/'+name+'.webp?v=2026-12-22'
    await img.decode()
    art[name] = img
  }))
}
function fit(canvas) {
  const dpr = Math.min(devicePixelRatio,2)
  canvas.width = Math.round(canvas.clientWidth*dpr)
  canvas.height = Math.round(canvas.clientHeight*dpr)
  const g = canvas.getContext('2d')
  g.setTransform(dpr,0,0,dpr,0,0)
  return g
}
export function arrange(game) {
  backdrop=null
  const bg = fit(background)
  fit(foreground)
  w = foreground.clientWidth
  h = foreground.clientHeight
  wide = w/h >= 1.1
  compact = wide && h<=620
  roomHeight = h*(game ? (compact ? .38 : wide ? .432 : .267) : (wide ? .75 : .428))
  roomWidth = wide ? w : Math.max(w,roomHeight*1.16)
  roomLeft = (w-roomWidth)/2
  const kitchen = art.kitchen
  bg.drawImage(kitchen,roomLeft,0,roomWidth,roomHeight+1)
  bg.drawImage(art.table,0,roomHeight,w,h-roomHeight)
  const shade = bg.createRadialGradient(w*.5,h*.51,h*.12,w*.5,h*.5,Math.hypot(w,h)*.52)
  shade.addColorStop(0,'#21070000')
  shade.addColorStop(.76,'#1d050225')
  shade.addColorStop(1,'#19030099')
  bg.fillStyle=shade
  bg.fillRect(0,0,w,h)
  dish = Math.min(w*.35,h*.149)
  px = w*.5
  py = h*.885
  size = Math.min(w*.62,h*.26)
  x = w/2
  y = h*.619
  if (wide) {
    px = w*.772
    py = h*.605
    size = Math.min(h*.324,w*.236)
    dish = Math.min(h*.295,w*.222)
    y = h*.579
  }
  if(game) {
    // Anchor the cues to the board, independent of the current line's length.
    if(compact) {
      x=w*.61
      y=h*.55
      dish=Math.min(h*.29,w*.20)
      px=w*.862
      py=h*.51
    } else if(wide) {
      y=Math.max(y,Math.min(h*.66,68+Math.min(223,h*.28)+size*.675))
    } else if(h<=620) {
      size=Math.min(size,h*.242)
      y=h*.645
    } else {
      // Portrait: the steps and the meter sit on the board's rim, so the board can take nearly the full width.
      size=Math.min((w-36)/1.434,h*.285)
      const top=88+Math.min(108,h*.13)+32
      y=Math.min(Math.max(top+size*.675,h*.5),py-dish*.5-size*.675)
    }
    coach.classList.toggle('beside',compact)
    coach.style.setProperty('--board-top',Math.round(y-size*.675)+'px')
    for(const [name,value] of [['--bl',x-size*.717],['--br',x+size*.717],['--bcy',y],['--bh',size*1.35]])
      coach.parentElement.style.setProperty(name,Math.round(value)+'px')
    bg.save()
    bg.shadowColor='#260902ce'
    bg.shadowBlur=17
    bg.shadowOffsetY=9
    bg.drawImage(art.board,x-size*.717,y-size*.675,size*1.434,size*1.35)
    bg.restore()
  }
}
function photo(key,cx,cy,width,height=width,angle=0,shadow=0,g=ctx) {
  g.save()
  g.translate(cx,cy)
  g.rotate(angle)
  if (shadow) {
    g.shadowColor='#260902a8'
    g.shadowBlur=shadow
    g.shadowOffsetY=shadow*.6
    g.shadowOffsetX=shadow*.24
  }
  g.drawImage(art[key],-width/2,-height/2,width,height)
  g.restore()
}
function outside(t,s) {
  const playing=s.view==='game'
  const motion=reduced.matches ? 0 : t
  ctx.save()
  ctx.translate(roomLeft,0)
  // The arch and doorway are measured in the source photograph.
  ctx.save()
  ctx.scale(roomWidth/930,roomHeight/423)
  ctx.beginPath()
  ctx.moveTo(689,333);ctx.lineTo(689,141)
  ctx.quadraticCurveTo(692,55,773,26)
  ctx.quadraticCurveTo(860,58,865,142)
  ctx.lineTo(865,333);ctx.closePath()
  ctx.moveTo(398,423);ctx.lineTo(398,157)
  ctx.quadraticCurveTo(415,121,466,108)
  ctx.quadraticCurveTo(520,122,533,157)
  ctx.lineTo(533,423);ctx.closePath()
  ctx.restore()
  ctx.save()
  ctx.clip()
  if(playing && wide) {
    ctx.beginPath()
    ctx.rect(0,0,roomWidth,y-.64*size)
    ctx.clip()
  }
  ctx.fillStyle='#f9fcff'
  for(const [a,b,c] of flakes) {
    ctx.globalAlpha=.45+c*.5
    ctx.beginPath()
    const start=a<.5 ? .42 : .73
    ctx.arc((start+(a%.5)*.42)*roomWidth+Math.sin(motion+b*10)*4, ((b+motion*(.08+c*.13))%1)*roomHeight, .5+1.2*c,0,2*pi)
    ctx.fill()
  }
  ctx.restore()
  if(playing && s.seconds) {
    const enter=reduced.matches ? 1 : ease((t-s.arrival)/.5)
    const width=(wide ? Math.min(roomWidth*.195,roomHeight*.59) : Math.min(w*.36,h*.145))*(.78+.22*enter)
    const cx=wide ? roomWidth*.834 : w-roomLeft-width*.55
    const cy=wide ? roomHeight*(compact ? .92 : .8)-width*.36 : 57+width*.36
    ctx.save()
    ctx.globalAlpha=enter
    photo('carolers',cx,cy,width,width*.727,.02*Math.sin(motion*pi/beat))
    const give=reduced.matches ? 1 : ease((t-s.arrival-.42)/.72)
    ctx.globalAlpha=give
    photo('basket',cx-width*(.8-.34*give),cy+width*(wide ? .20 : .055),width*.39,width*.46,0,3)
    ctx.restore()
  }
  ctx.restore()
}
// Preserve the painted rim. Reveal the glazed interior around a shrinking
// patch of the original filling, with area proportional to the grams left.
function bowl(cx,cy,r,s) {
  ctx.save()
  ctx.translate(cx,cy)
  ctx.rotate(.13)
  photo('bowl',0,0,r,r,0,11)
  const bx=-.015*r, by=-.006*r, radius=r*.36
  const glaze=ctx.createRadialGradient(bx,by+.09*r,.05*r,bx,by,radius)
  for(const [at,color] of [[0,'#fff8df'],[.7,'#e4ccb0'],[.94,'#c09a72'],[1,'#916338']]) glaze.addColorStop(at,color)
  ctx.fillStyle=glaze
  ctx.beginPath()
  ctx.arc(bx,by,radius,0,2*pi)
  ctx.fill()
  if(s.remaining) {
    const portion=radius*Math.sqrt(s.remaining/batch)
    ctx.beginPath()
    for(let i=0;i<96;i++) {
      const a=i*pi/48
      const edge=portion*(.98+.018*Math.sin(7*a)+.014*Math.cos(19*a))
      ctx.lineTo(bx+Math.cos(a)*edge,by+Math.sin(a)*edge)
    }
    ctx.closePath()
    ctx.shadowColor='#522006b0';ctx.shadowBlur=4;ctx.shadowOffsetY=2
    ctx.fillStyle='#862d15';ctx.fill()
    ctx.shadowColor='transparent'
    ctx.clip()
    photo('bowl',0,0,r)
  }
  ctx.restore()
  ctx.save()
  ctx.font='bold '+(compact ? 12 : wide ? 15 : w<360 ? 11 : 12)+'px Georgia,serif'
  const width=ctx.measureText(s.meatLabel).width+18
  const labelX=Math.max(width/2+5,Math.min(w-width/2-5,cx))
  ctx.translate(labelX,cy+r*.47)
  ctx.fillStyle=s.family ? '#871c16' : '#381c0f'
  ctx.strokeStyle='#ffd587';ctx.lineWidth=1.5
  ctx.beginPath();ctx.roundRect(-width/2,-12,width,24,12);ctx.fill();ctx.stroke()
  ctx.textAlign='center';ctx.textBaseline='middle';ctx.fillStyle='#fff3d5'
  ctx.fillText(s.meatLabel,0,1)
  ctx.restore()
}
function ingredients(t,s) {
  const aside = wide ? Math.min(w*.265,h*.46) : w*.322
  const sy = compact ? h*.88 : wide ? h*.57 : py
  const sx = compact ? x : x-aside
  const r = compact ? dish*.68 : wide ? Math.min(dish*.79,w*.178) : Math.min(w*.263,dish*.84)
  props.stack=[sx,sy,r*.58]
  if(s.view==='game' && s.phase===0) beckon(props.stack,t)
  photo('stack',sx,sy,r,r,-.19,10)
  if(s.scraps) lining(sx-r*.12,sy+r*.46,r*.24,s.scraps)
  const bx=compact ? px : wide ? x-aside*1.43 : x+aside, by=compact ? h*.807 : wide ? h*.767 : sy
  props.bowl=[bx,by,r*.58]
  if(s.view==='game' && s.phase===2) beckon(props.bowl,t)
  bowl(bx,by,r,s)
  const land = s.phase===6 ? clamp((t-s.since-s.show)/flight(s)) : 1
  const toPot=s.kind && s.kind!=='chopped' && s.award && !reduced.matches
  const d = dish*(1+(toPot ? .06*Math.sin(land*pi) : 0))
  props.pot=[px,py,d*.5]
  if(s.view==='game' && s.phase===5 && s.taps) beckon(props.pot,t)
  photo('pot',px,py,d,d,0,13)
  ctx.save()
  ctx.beginPath()
  ctx.arc(px,py-.01*d,d*.317,0,2*pi)
  ctx.clip()
  lining(px,py,d*.3,s.scraps)
  const n=s.pot.length-(s.kind!=='chopped' && s.award && land<.94 ? 1 : 0)
  for(let i=Math.max(0,n-24);i<n;i++) {
    const a=Math.floor(i/8)*1.42-.29
    const [u,v]=slots[i%slots.length]
    const cx=px+d*(u*Math.cos(a)-v*Math.sin(a))
    const cy=py+d*(u*Math.sin(a)+v*Math.cos(a))
    const item=s.pot[i]
    sarma(item,cx,cy,d*.313*item.size,a+.045*Math.sin(i*5))
  }
  ctx.restore()
  return land
}
function arrow(cx,cy,angle,scale) {
  ctx.save()
  ctx.translate(cx,cy)
  ctx.rotate(angle)
  ctx.scale(scale,scale)
  ctx.shadowBlur=5
  ctx.shadowColor='#3a1003'
  ctx.lineCap=ctx.lineJoin='round'
  ctx.beginPath()
  ctx.moveTo(-18,0);ctx.lineTo(16,0)
  ctx.moveTo(4,-12);ctx.lineTo(16,0);ctx.lineTo(4,12)
  ctx.lineWidth=9; ctx.strokeStyle='#6a2a11'; ctx.stroke()
  ctx.lineWidth=5; ctx.strokeStyle='#fff5bb'; ctx.stroke()
  ctx.restore()
}
// The blade and the guide sample exactly the same position, including
// the frozen position held between pointer down and release.
const bladePosition=(s,t)=>s.drag?.at ?? blade(s,t)
function meter(t,s) {
  const cutting=s.phase===1
  const zone=s.phase===5 ? tuckZone(s) : s.leaf
  const center=cutting ? (.51-s.leaf.fork)/.54 : zone.center
  const margin=cutting ? cutZone(s)/.54 : zone.margin
  const value=cutting ? (.51-bladePosition(s,t))/.54 : s.amount
  const ctx=gauge, width=300
  ctx.setTransform(2,0,0,2,20,20)
  ctx.clearRect(-10,-10,320,36)
  ctx.beginPath();ctx.roundRect(-5,-5,width+10,26,13)
  ctx.fillStyle='#381c0f';ctx.fill()
  ctx.save()
  ctx.beginPath();ctx.roundRect(0,0,width,16,8);ctx.clip()
  for(const [start,color] of [[0,'#ffc659'],[center-margin,'#65d66b'],[center+margin,'#f4472d']]) {
    ctx.fillStyle=color;ctx.fillRect(start*width,0,width,16)
  }
  for(const edge of [center-margin,center+margin]) {
    ctx.fillStyle='#244622';ctx.fillRect(edge*width-3,0,6,16)
    ctx.fillStyle='#fff8cc';ctx.fillRect(edge*width-1,0,2,16)
  }
  ctx.restore()
  if(s.phase===2) {
    const mark=s.mark*width
    ctx.beginPath()
    ctx.moveTo(mark,-7);ctx.lineTo(mark+7,1);ctx.lineTo(mark,9);ctx.lineTo(mark-7,1);ctx.closePath()
    ctx.strokeStyle='#64300d';ctx.lineWidth=3;ctx.stroke()
    ctx.fillStyle='#ffdc58';ctx.fill()
  }
  ctx.beginPath();ctx.roundRect(value*width-4,-7,8,30,4)
  ctx.strokeStyle='#52220e';ctx.lineWidth=3;ctx.stroke()
  ctx.fillStyle='#fff';ctx.fill()
}
// Project each loose flap around its crease, revealing the shaded underside.
function flap(side,progress,sz) {
  if (progress<=0) return
  ctx.save()
  ctx.scale(side,1)
  const fold = .235*sz
  const angle = Math.min(1,progress)*pi*.94
  const span = Math.cos(angle)*Math.max(1,progress)
  ctx.translate(fold,0)
  ctx.scale(span,1+.065*Math.sin(angle))
  ctx.beginPath()
  ctx.rect(-1,-sz/2,.27*sz,sz)
  ctx.clip()
  // Leave a soft highlight on the rounded crease.
  ctx.filter = span < 0 ? 'brightness(0.86)' : 'none'
  ctx.drawImage(art.leaf,-sz/2-fold,-sz/2,sz,sz)
  if(span<0) {
    const light=ctx.createLinearGradient(0,0,.092*sz,0)
    light.addColorStop(0,'#612c094d')
    light.addColorStop(.34,'#fff4b34d')
    light.addColorStop(1,'#fff4b300')
    ctx.fillStyle=light
    ctx.fillRect(0,-sz*.383,sz*.092,sz*.748)
  }
  ctx.restore()
}
function textBadge(str,cx,cy,color='#ffdd7e') {
  ctx.save()
  ctx.translate(cx,cy)
  ctx.font='bold '+Math.min(26,Math.max(18,size*.1))+'px Georgia,serif'
  ctx.textAlign='center';ctx.textBaseline='middle'
  ctx.lineJoin='round';ctx.strokeStyle='#562011';ctx.lineWidth=6
  ctx.strokeText(str,0,0);ctx.fillStyle=color;ctx.fillText(str,0,0)
  ctx.restore()
}
function sidePlate(cx,cy,r) {
  ctx.save()
  ctx.translate(cx,cy)
  const glaze=ctx.createRadialGradient(0,r*.12,0,0,0,r)
  for(const [pos,color] of [[0,'#fff9e3'],[.62,'#e5d4b6'],[.72,'#bda582'],[.84,'#fff8e6'],[.96,'#e9d5af'],[1,'#957458']]) glaze.addColorStop(pos,color)
  ctx.shadowColor='#3e1805aa';ctx.shadowOffsetY=5;ctx.shadowBlur=9
  ctx.fillStyle=glaze
  ctx.beginPath();ctx.arc(0,0,r,0,2*pi);ctx.fill()
  ctx.shadowBlur=ctx.shadowOffsetY=0
  ctx.strokeStyle='#32507a'
  for(const radius of [.74,.93]) {
    ctx.beginPath();ctx.arc(0,0,r*radius,0,2*pi);ctx.stroke()
  }
  ctx.fillStyle='#365888'
  for(let i=0;i<32;i++) {
    ctx.rotate(pi/16)
    ctx.beginPath();ctx.ellipse(0,r*.835,r*.024,r*.061,.55,0,2*pi);ctx.fill()
  }
  ctx.restore()
}

// The table props the player taps: the pile of leaves, the bowl of filling, the pot.
const props={stack:null,bowl:null,pot:null}
export function propAt(u,v) {
  const cx=x+u*size, cy=y+v*size
  for(const [name,p] of Object.entries(props)) if(p && Math.hypot(cx-p[0],cy-p[1])<p[2]) return name
  return null
}
const toBoard=p=>[(p[0]-x)/size,(p[1]-y)/size]
export const propCenter=name=>props[name] && toBoard(props[name])
// A soft pulsing ring marks the prop to tap next.
function beckon(p,t) {
  if(!p) return
  const pulse=reduced.matches ? .5 : .5+.5*Math.sin(t*5)
  ctx.save()
  ctx.beginPath()
  ctx.arc(p[0],p[1],p[2]*(.98+.06*pulse),0,2*pi)
  ctx.lineWidth=4+3*pulse
  ctx.strokeStyle='#ffd86b'
  ctx.globalAlpha=.55+.4*pulse
  ctx.shadowColor='#ffcf55'
  ctx.shadowBlur=14
  ctx.stroke()
  ctx.restore()
}
export function boardPoint(event) {
  return [(event.clientX-x)/size,(event.clientY-y)/size]
}
function lining(cx,cy,r,count,cooked=false,g=ctx) {
  if(!count) return
  g.save()
  g.translate(cx,cy)
  if(cooked) g.filter='sepia(.6) brightness(.78)'
  for(let i=0;i<Math.min(32,count*6);i++) {
    const a=i*2.4
    const dist=r*(.36+.53*Math.abs(Math.cos(i*.73)))
    photo('leaf',Math.cos(a)*dist,Math.sin(a)*dist,r*.48,r*.13,a+1.18+i%3*.39,1,g)
  }
  g.restore()
}
// The same composite sprite is drawn in the hand, in flight, in both pots
// and on the cooked dish. Faults accumulate independently.
function sarma(item,cx,cy,width,angle=0,cooked=false,g=ctx) {
  const has=f=>item.faults.includes(f)
  g.save()
  g.translate(cx,cy)
  g.rotate(angle+(has('crooked') ? -.39 : 0))
  const key=cooked ? 'cooked' : 'roll'
  // Every fault reshapes the one roll; none adds a second roll beside it.
  const height=width*(has('bulky') ? .58 : has('belly') ? .52 : .45)
  const shadow=Math.min(7,width*.048)
  function cabbage(u,v,a,b,theta) {
    g.save()
    if(cooked) g.filter='sepia(.7) brightness(.74)'
    photo('leaf',u*width,v*width,a*width,b*width,theta,shadow,g)
    g.restore()
  }
  if(has('loose')) {
    cabbage(0,.15,1.03,.72,.12)
    photo(cooked ? 'cooked' : 'filling',0,.27,width*.62,width*.17,.1,0,g)
  }
  if(has('ears')) for(const sign of [-1,1]) cabbage(sign*.33,-.22,.25,.43,sign*.55)
  if(has('bulky')) cabbage(.49,.06,.43,.14,.27)
  photo(key,0,0,width,height,0,shadow,g)
  for(const side of [-1,1]) {
    // Untucked ends: the leaf flares open; the filling stays wrapped inside.
    if(has('open')) cabbage(.45*side,-.025,.28,.53,side*.35)
    const leak=has('squeeze') && item.spill===side
    if(leak || (has('belly') && side===(item.bellySide || item.spill))) {
      const exposed=leak ? .31 : .18
      photo(cooked?'cooked':'filling',width*side*(leak ? .53 : .44),height*(leak ? .15 : has('open') ? 0 : .31),
        width*exposed,width*.15,leak ? side*.42 : pi/2,shadow*.6,g)
    }
  }
  g.restore()
}
// Stand the finished rolls on end. Length shows retained grams and the
// spacing fits the entire batch, including unusually long rounds.
export function drawLineup(canvas,items,grams) {
  const g=canvas.getContext('2d')
  g.clearRect(0,0,canvas.width,canvas.height)
  const step=Math.min(76,(canvas.width-12)/items.length)
  items.forEach((item,i)=>{
    const length=24+grams[i]*2.7
    const cx=canvas.width/2+(i-(items.length-1)/2)*step
    g.save()
    g.translate(cx,canvas.height-22-length/2)
    const thickness=Math.min(1,item.size)
    g.scale(Math.min(thickness,step/(length*(item.faults.length ? .96 : .54))),1)
    sarma(item,0,0,length,-pi/2,false,g)
    g.restore()
    if(item.faults.length) {
      g.fillStyle='#a9391c'
      g.beginPath();g.arc(cx,canvas.height-6,Math.min(5,step*.25),0,2*pi);g.fill()
    }
  })
}
function line(points,color,weight,dash=[]) {
  ctx.save()
  ctx.beginPath()
  for(const [u,v] of points) ctx.lineTo(u,v)
  ctx.strokeStyle=color
  ctx.lineCap=ctx.lineJoin='round'
  ctx.setLineDash(dash)
  ctx.lineWidth=weight
  ctx.stroke()
  ctx.restore()
}
function circle(u,v,r,color,stroke='#fff6ce') {
  ctx.beginPath()
  ctx.arc(u,v,r,0,2*pi)
  ctx.fillStyle=color
  ctx.fill()
  ctx.strokeStyle=stroke
  ctx.lineWidth=2.5
  ctx.stroke()
}
function maskLeaf(s,sz) {
  const bad=s.kind==='split' ? 'half' : s.leaf.bad
  ctx.beginPath()
  ctx.rect(-sz,-sz,sz*2,sz*2)
  if(bad==='hole') {
    ctx.moveTo(.145*sz,.035*sz)
    for(let j=0;j<32;j++) {
      const a=j*pi/16,r=sz*(.137+.012*Math.cos(7*a))
      ctx.lineTo(r*Math.cos(a),r*Math.sin(a)+.035*sz)
    }
  } else if(bad==='half' || bad==='split') {
    const edge=bad==='half' ? .7 : .04
    ctx.moveTo(-.06*sz,.6*sz)
    for(const [u,v] of [[-.04,.23],[-.078,.13],[-.025,.09],[-.054,-.08],[.012,-.15],[-.023,-.2],[.02,-.6],[edge,-.6],[edge+.032,.08],[edge,.6]]) ctx.lineTo(u*sz,v*sz)
  } else if(bad==='scrap') {
    ctx.moveTo(.6*sz,-.6*sz)
    for(const [u,v] of [[-.12,-.56],[.08,-.22],[-.03,-.06],[.18,.10],[.06,.18],[.23,.56],[.6,.6]]) ctx.lineTo(u*sz,v*sz)
  }
  ctx.clip('evenodd')
}
function knife(t,s,sz) {
  const pos=bladePosition(s,t)
  const aligned=Math.abs(pos-s.leaf.fork)<=cutZone(s)
  for(const sign of [-1,1]) {
    const v=(s.leaf.fork+sign*cutZone(s))*sz
    line([[-sz*.255,v],[sz*.255,v]],'#49200e',6)
    line([[-sz*.255,v],[sz*.255,v]],aligned?'#b6ff8e':'#ffecab',3,aligned ? [] : [6,5])
  }
  const v=pos*sz
  line([[-sz*.20,v],[sz*.14,v]],'#461a0c',5)
  line([[-sz*.20,v],[sz*.14,v]],'#fff',2.5)
  photo('knife',sz*.29,v,sz*.15,sz*.64,-pi/2,6)
  arrow(-.36*sz,v,0,.59)
}
function leaf(t,s,discard=0) {
  const dt=t-s.since
  const place=s.phase===1 && dt<.35 && !reduced.matches && props.stack ? ease(dt/.35) : 1
  const from=props.stack ? toBoard(props.stack) : [0,0]
  const sz=size*s.leaf.scale*(s.leaf.bad==='scrap' ? .32 : 1)
  const cut=s.cut!==null ? s.cut*sz : sz*.5
  const drag=s.drag
  ctx.save()
  ctx.translate(x+size*(from[0]*(1-place)-discard*.62),y+size*(from[1]*(1-place)-.48*discard))
  if(place<1) ctx.scale(.45+.55*place,.45+.55*place)
  ctx.rotate(-.16*(1-place)-discard*.8)
  ctx.scale(1-discard*.75,1-discard*.75)
  const folds=s.folds.map((d,i)=>{
    if(d) return d/foldSpan(s)
    if(s.phase===3 && drag?.side===i) return Math.max(0,drag.dx*(i ? -1 : 1)/foldSpan(s))
    if(s.spring?.side===i) return Math.max(0,s.spring.dx*(1-ease((t-s.spring.t)/.28))/foldSpan(s))
    return 0
  })
  ctx.save()
  ctx.beginPath()
  ctx.rect((folds[0] ? -.235 : -.5)*sz,-sz/2,sz*(1-(folds[0]? .265:0)-(folds[1]? .265:0)),sz/2+cut)
  ctx.clip()
  maskLeaf(s,sz)
  photo('leaf',0,0,sz)
  ctx.restore()
  if(s.cut!==null && (s.phase===2 || s.kind==='shortCut')) {
    const fall=ease(dt/.53)
    ctx.save()
    ctx.translate(-fall*sz*.17,fall*sz*.16)
    ctx.globalAlpha=1-fall*.84
    ctx.beginPath()
    ctx.rect(-sz/2,cut,sz,sz)
    ctx.clip()
    photo('leaf',0,0,sz)
    ctx.restore()
    line([[-sz*.26,cut],[sz*.26,cut]],'#fff2bc',2)
    if(dt<.16) photo('knife',sz*.19,cut,sz*.15,sz*.64,-pi/2,6)
  }
  if(s.phase===0) {
    const a=.23*size,b=.115*size
    ctx.beginPath()
    ctx.roundRect(-a,-b,2*a,2*b,b)
    ctx.strokeStyle='#46220caa';ctx.lineWidth=4;ctx.stroke()
    ctx.setLineDash([6,5]);ctx.lineWidth=2;ctx.strokeStyle='#fff4ca';ctx.stroke()
    ctx.setLineDash([])
  } else if(s.phase===1) knife(t,s,sz)
  else if(s.phase===2 || s.phase===3) {
    const width=size*2*foldTolerance(s)
    if(s.phase===2) {
      const goal=size*(.17+.43*s.leaf.center)
      ctx.save()
      ctx.beginPath();ctx.ellipse(0,0,goal/2,goal*.245,0,0,2*pi)
      // A dark dashed ring with a gold core reads on the pale sauerkraut leaf.
      ctx.setLineDash([9,6]);ctx.lineWidth=5;ctx.strokeStyle='#5a1d0b';ctx.globalAlpha=.85;ctx.stroke()
      ctx.lineWidth=2;ctx.strokeStyle='#ffc94d';ctx.globalAlpha=1;ctx.stroke()
      ctx.restore()
      // The latest spoonful flies in from the bowl.
      const fly=clamp((t-s.spoonAt)/.25)
      if(fly<1 && props.bowl) {
        const [bu,bv]=toBoard(props.bowl)
        photo('filling',bu*size*(1-fly),bv*size*(1-fly)-Math.sin(fly*pi)*size*.25,size*.12,size*.06,0,4)
      }
    }
    if(s.phase===3 || (s.phase===2 && s.amount>0)) {
      const d=s.phase===3 ? width : size*(.17+.43*s.amount)
      // An overfolded flap squeezes the filling toward the open side, still in one piece.
      const pushed=s.phase===3 && s.spill
      photo('filling',pushed ? s.spill*sz*.1 : 0,0,d*(pushed ? 1.3 : 1),d*.49,0,6)
    }
    if(s.phase===3) {
      for(let i=0;i<2;i++) {
        const sign=i ? 1 : -1
        ctx.save()
        ctx.beginPath();ctx.rect(-sz,-sz,sz*2,sz+cut);ctx.clip()
        flap(sign,folds[i],sz)
        ctx.restore()
        if(!s.folds[i]) arrow(sign*foldSpan(s)*size*(1-clamp(folds[i])),0,i ? pi : 0,size/228)
      }
      circle(0,0,6,'#944421')
    }
  }
  ctx.restore()
  if(s.kind==='hole' || s.kind==='split') {
    const k=ease(dt/.49)
    photo('filling',x+size*.1*k,y+size*.39*k,size*.42,size*.19,.21*k,6)
  }
}
function rolling(s) {
  const route=[0,...s.leaf.route]
  const progress=s.drag ? clamp(s.drag.dy/rise(s)) : s.stitches.length/2
  const shift=s.drag ? s.drag.dx : s.steer
  const base=y+size*rollBase
  const top=base-size*rise(s)
  const path=q=>{
    const i=q>.5 ? 1 : 0
    return x+size*(route[i]+(route[i+1]-route[i])*(q*2-i))
  }
  const strip=size*.54
  const hStrip=base-top+size*.19
  const img=art.leaf
  const cy=base-progress*size*rise(s)
  // Draw the folded strip along the same path used for the two crossings.
  for(let j=0;j<48;j++) {
    const v=top-size*.19+j*hStrip/48
    if(v>cy) break
    const u=path(clamp((base-v)/(base-top)))
    ctx.drawImage(img,img.width*.24,img.height*(.02+j*.78/48),img.width*.52,img.height*.78/48,
      u-strip/2,v,strip,hStrip/48+1)
  }
  const points=route.map((u,i)=>[x+u*size,base-i*rise(s)*size/2])
  // Keep the whole route visible from the first frame, even on pale leaves.
  line(points,'#482312',compact ? 8 : 13)
  line(points,'#ffdd79',compact ? 4 : 7)
  line(points,'#702718',compact ? 2 : 3,[2,6])
  for(let i=0;i<2;i++) {
    const [u,v]=points[i+1]
    const sample=s.drag?.samples[i] ?? s.stitches[i]
    const color=sample===undefined ? '#743419' : Math.abs(sample-route[i+1])<=rollZone(s) ? '#1d7746' : '#c83619'
    const radius=compact ? Math.max(10,size*.09) : size*.094
    circle(u,v,radius+2,'#ffdf80','#512411')
    circle(u,v,radius-1,color)
    ctx.save()
    ctx.fillStyle='#fff6ce'
    ctx.font='bold '+Math.round(radius*1.38)+'px Arial,sans-serif'
    ctx.textAlign='center'
    ctx.textBaseline='middle'
    ctx.fillText(i+1,u,v+1)
    ctx.restore()
  }
  sarma(s,x+size*shift,cy,rollLength(s))
}
// One roll length on the board from rolling to the result; the tuck closes the ends by a tenth.
const rollLength=s=>size*.62*(s.size || 1)
function tucking(s) {
  const width=rollLength(s)
  const press=s.amount
  const {center}=tuckZone(s)
  // Half the drawn roll: the ends move in as the tuck closes.
  const end=width*(1-.1*Math.min(1,press/center)-.06*Math.max(0,press-center))*.5
  // A roll being dragged to the pot follows the finger.
  const held=s.drag && s.drag.travel>=.06 ? s.drag : null
  const cx=x+(held ? held.dx*size : 0), cy=y-(held ? held.dy*size : 0)
  sarma(s,cx,cy,width*(1-.1*Math.min(1,press/center)-.06*Math.max(0,press-center)))
  if(held) return
  // The sides are already folded in, so the untucked ends show loose leaf, not filling; it closes as you push.
  const open=Math.max(0,1-press/center)
  if(open>0) for(const sign of [-1,1]) {
    ctx.save()
    ctx.globalAlpha=.95
    photo('leaf',cx+sign*(end+size*.02*open),cy,size*(.06+.07*open),size*.17,sign*(.35+.3*open),2)
    ctx.restore()
  }
  // Too long a press squeezes rice out at the ends.
  const spill=Math.max(0,press-center-tuckZone(s).margin)
  if(spill>0) for(const sign of [-1,1]) photo('filling',cx+sign*(end*.98+size*.025),cy+size*.02,size*(.05+.25*spill),size*.08,sign*.4,3)
}
function result(t,s,land) {
  // A thrown-away leaf shakes, holds with its reason in red, then fades before the next leaf.
  const lost=!s.award && s.kind!=='returned'
  const dt=t-s.since
  ctx.save()
  if(lost && !reduced.matches) {
    ctx.translate(Math.sin(dt*42)*7*Math.max(0,1-dt/.45),0)
    ctx.globalAlpha=clamp((s.show+flight(s)-dt)/.35)
  }
  if(s.kind==='burst') photo('burst',x,y,size*.86,size*.59,.12,9)
  else if(s.kind==='thin') {
    // Just cabbage: a roll of the usual length, flat and thin.
    photo('roll',x,y,rollLength(s)*.9,rollLength(s)*.18,0,6)
  } else if(s.kind==='chopped' || !s.award) {
    leaf(t,s,s.kind==='returned' ? Math.sin(land*pi)*.69 : land)
  } else {
    const width=rollLength(s)*.9*(1-land)+dish*.29*land*s.size
    sarma(s,x+(px-x)*land,y+(py-y)*land-size*.21*Math.sin(pi*land),width,land*1.3)
  }
  ctx.restore()
  textBadge(s.award ? s.result+'  +'+s.award : s.result,x,y-size*.41,lost ? '#ffb4a2' : undefined)
  if(s.matched) textBadge(s.matchLabel,x,y+size*.39,'#bdff98')
}
export function cookingStage(age,s) {
  if(!s.pot.length) return age<(s.quick ? .55 : 1.6) ? 'empty' : 'end'
  if(s.quick) return age<.65 ? 'taste' : 'end'
  if(age<1.3) return 'pack'
  if(age<2.7) return 'hearth'
  if(age<3.9) return 'smell'
  return age<5.15 ? 'taste' : 'end'
}

// Blend each still onto the table or dark hearth surround just once per shot.
let backdrop
function cookingBackground(key,d,cy,cx=x) {
  if(backdrop===key) return
  backdrop=key
  const g=background.getContext('2d')
  g.save()
  g.clearRect(0,0,w,h)
  if(key!=='table') {
    const img=art[key]
    const height=d*img.height/img.width
    g.drawImage(img,cx-d/2,cy-height/2,d,height)
    g.globalCompositeOperation='destination-in'
    for(const [dx,dy] of [[d/2,0],[0,height/2]]) {
      const fade=g.createLinearGradient(cx-dx,cy-dy,cx+dx,cy+dy)
      const edge=key==='hearth' ? .13 : .042
      fade.addColorStop(0,'transparent')
      fade.addColorStop(edge,'black')
      fade.addColorStop(1-edge,'black')
      fade.addColorStop(1,'transparent')
      g.fillStyle=fade
      g.fillRect(0,0,w,h)
    }
  }
  g.globalCompositeOperation='destination-over'
  if(key==='hearth') {
    g.fillStyle='#260d06'
    g.fillRect(0,0,w,h)
  } else {
    // Use only bare wood behind the serving shot, which has its own linen.
    const width=Math.max(key==='supper' ? w*1.55 : w,h*art.table.width/art.table.height)
    g.drawImage(art.table,x-width/2,0,width,h)
  }
  g.globalCompositeOperation='source-over'
  const shade=g.createLinearGradient(0,0,0,h)
  for(const [p,c] of [[0,'#180500eb'],[.23,'#18050000'],[.68,'#18050000'],[1,'#180500eb']]) shade.addColorStop(p,c)
  g.fillStyle=shade
  g.fillRect(0,0,w,h)
  g.restore()
}

function steam(t,cx,cy,d) {
  ctx.save()
  ctx.globalCompositeOperation='screen'
  for(let i=0;i<10;i++) {
    const k=(t*.72+i*.3)%1
    const r=d*(.024+.06*k)
    const u=cx+d*(Math.cos(i*4)*.125+.035*Math.sin(k*6+i))
    const v=cy-d*k*.28
    const mist=ctx.createRadialGradient(u,v,0,u,v,r)
    mist.addColorStop(0,'rgba(255,242,219,'+.24*Math.sin(pi*k)+')')
    mist.addColorStop(1,'#ffecd600')
    ctx.fillStyle=mist
    ctx.fillRect(u-r,v-r,2*r,2*r)
  }
  ctx.restore()
}

// Three rolls across the middle, then two rings. Rotate successive layers.
function packPot(items,cx,cy,d,age,cooked,g=ctx) {
  let lastX,lastY
  const n=items.length
  const scale=.81+.19*Math.min(1,n/27)
  for(let i=0;i<n;i++) {
    const slot=i%24
    const layer=Math.floor(i/24)
    const angle=layer*1.47-.31+(slot<3 ? 0 : slot<11 ? (slot-3)*pi/4 : (slot-11)*2*pi/13)
    const radius=d*scale*(slot<3 ? [0,-.062,.062][slot] : slot<11 ? .126 : .202)
    const settle=cooked ? 1 : ease((age-.38*i/n)/.21)
    if(!settle) break
    const u=cx-Math.sin(angle)*radius
    const v=cy+Math.cos(angle)*radius
    const length=d*scale*(slot<3 ? .145 : .115)*(.32+.68*items[i].size)*(items[i].faults.length ? 1.10 : 1)
    const dx=!cooked && i===n-1 ? d*.22*(1-settle) : 0
    lastX=u+dx
    lastY=v-d*.055*(1-settle)
    g.globalAlpha=settle
    sarma(items[i],lastX,lastY,length,angle+.12*Math.sin(i*5),cooked,g)
    g.globalAlpha=1
  }
  if(!cooked && lastX!==undefined && age<.88 && age>.38*(n-1)/n) {
    const leave=clamp((age-.55)/.33)
    const width=d*1.52
    g.globalAlpha=Math.min(1, (age-.38*(n-1)/n)*15, (1-leave)*3)
    photo('hand',lastX+width*.426+d*.47*leave,lastY-width*.043-d*.07*leave,width,width/3,0,8,g)
    g.globalAlpha=1
  }
}
// A close-up of the actual misshapen rolls keeps small details legible
// even on the phone. Show another group when the lid comes off.
function closeUps(s,cooked,d,cy) {
  if(!s.examples.length) return
  const offset=s.stage==='taste' ? 6 : cooked ? 3 : 0
  const start=offset<s.examples.length ? offset : 0
  const items=s.examples.slice(start,start+3)
  const stride=wide ? Math.min(h*.18,165) : Math.min(w*.31,156)
  const width=Math.min(stride*.70,h*.104)
  const gap=cy-d*.42-h*.135
  if(!wide && gap<width*.95) return
  ctx.save()
  ctx.textAlign='center'
  ctx.font='bold '+Math.min(17,Math.max(12,width*.17))+'px Georgia,serif'
  ctx.lineJoin='round'
  ctx.strokeStyle='#3d190c'
  ctx.lineWidth=4
  ctx.fillStyle='#ffe7ae'
  items.forEach(([fault,item],i)=>{
    const at=stride*(i-(items.length-1)/2)
    const u=wide ? x-d*.64 : x+at
    const v=wide ? cy+at : h*.135+gap*.45
    sarma(item,u,v,width,-.08,cooked)
    const label=s.faultLabels[fault]
    ctx.strokeText(label,u,v+width*.56,stride*.94)
    ctx.fillText(label,u,v+width*.56,stride*.94)
  })
  ctx.restore()
}
function revealPot(t,s) {
  const age=t-s.revealAt
  const cy=h*.475
  if(s.stage==='hearth') {
    const d=Math.min(w*1.32,h*1.12)
    cookingBackground('hearth',d,h*.5)
    const fire=ctx.createRadialGradient(x,h*.5+d*.28,0,x,h*.5+d*.28,d*.48)
    fire.addColorStop(0,'#ff912a')
    fire.addColorStop(1,'#ff510000')
    ctx.save()
    ctx.globalCompositeOperation='screen'
    ctx.globalAlpha=.23+.07*Math.sin(age*19)+.04*Math.sin(age*33)
    ctx.fillStyle=fire
    ctx.fillRect(0,0,w,h)
    ctx.restore()
    steam(age,x,h*.5-d*.175,d)
    return
  }
  const serving=s.stage==='smell'||s.stage==='taste'
  const d=Math.min(w*.93,h*.76)
  const center=x+(wide ? 0 : .04*d)
  if(serving) {
    if(backdrop!=='supper') {
      cookingBackground('supper',d*2,cy+.076*d,center)
      cookedRolls(background.getContext('2d'),s,center,cy,d)
    }
  } else {
    cookingBackground('table',d,cy)
    photo('pot',center,cy,d*.81,d*.81,0,18)
    lining(center,cy,d*.224,s.scraps)
    packPot(s.packed,center,cy,d,age,false)
  }
  closeUps(s,serving,d,cy)
  if(s.quick || !s.pot.length) return
  const lift=serving ? ease((age-2.7)/.56) : 1-ease((age-.78)/.42)
  if(lift<1) {
    const width=d*(.63+.12*lift)
    ctx.globalAlpha=clamp((1-lift)*3)
    photo('lid',center+lift*d*.73,cy-lift*d*.41,width,width,lift*.62,10+lift*24)
    ctx.globalAlpha=1
  }
  if(serving) steam(age,center,cy,d)
}
// Reuse the serving shot and the actual cooked rolls on the diploma.
export function drawSupper(g,s,cy,d) {
  const cx=g.canvas.width/2
  g.drawImage(art.supper,cx-d,cy-.424*d,2*d,d)
  cookedRolls(g,s,cx,cy,d)
}
function cookedRolls(g,s,cx,cy,d) {
  lining(cx,cy,d*.224,s.scraps,true,g)
  packPot(s.packed,cx,cy,d,0,true,g)
}

// A fingertip is the contact point. The demonstration never feeds input back
// into the board. Its clock also runs before the player starts the round.
const hand=new Path2D('M-5 22 V0 C-5 -7 5 -7 5 0 V12 Q10 8 14 13 Q20 10 23 16 Q32 14 32 24 V34 Q32 40 26 48 H1 L-14 30 C-20 22 -12 17 -5 22 Z')
function demonstrate(t,s) {
  if(!(s.guided || s.hinted) || s.phase===6 || s.drag) return
  const dt=s.startedAt===null ? performance.now()/1000 : t-s.since
  const cycle=reduced.matches ? .35 : dt%1.5
  const phase=s.phase
  let u=0,v=0,press=cycle>.29 && cycle<.64
  const drag=clamp((cycle-.24)/.86)
  if(phase===1) {
    v=s.leaf.fork*s.leaf.scale
    press=Math.abs(bladePosition(s,t)-s.leaf.fork)<.065
  } else if(phase===0 || (phase===2 && s.spoons<spoonsFor(s.leaf))) {
    ;[u,v]=toBoard(props[phase ? 'bowl' : 'stack'] || [x,y,0])
  } else if(phase===2) {
    u=-foldSpan(s)*(1-drag)
    press=drag>0 && drag<1
  } else if(phase===3) {
    const side=s.folds[0] ? 1 : s.folds[1] || reduced.matches ? -1 : Math.floor(dt/1.5)%2 ? 1 : -1
    u=side*foldSpan(s)*(1-drag)
    press=drag>0 && drag<1
  } else if(phase===4) {
    if(s.stitches.length) {
      u=s.leaf.route[1]
      v=stitchY(s,1)
    } else {
      u=s.leaf.route[0]*Math.min(drag*2,1)+(s.leaf.route[1]-s.leaf.route[0])*Math.max(0,drag*2-1)
      v=rollBase-rise(s)*drag
      press=drag>0 && drag<1
    }
  } else if(phase===5) {
    if(s.amount>=tuckZone(s).center-tuckZone(s).margin && props.pot) [u,v]=toBoard(props.pot)
  }
  const scale=Math.max(.64,Math.min(1.22,size/205))
  ctx.save()
  ctx.translate(x+size*u,y+size*v)
  ctx.scale(scale,scale)
  ctx.globalAlpha=.94
  if(press) {
    circle(0,0,14,'#ffcf5544','#fff4a7')
    circle(0,0,6,'#fff5c9','#753018')
  }
  ctx.translate(0,press || reduced.matches ? 3 : 12+4*Math.cos(cycle*5))
  ctx.rotate(-.34)
  ctx.shadowBlur=5
  ctx.shadowColor='#341408'
  ctx.lineJoin='round'
  ctx.lineWidth=5
  ctx.strokeStyle='#55220f'
  ctx.stroke(hand)
  ctx.fillStyle='#fff1ca'
  ctx.fill(hand)
  ctx.shadowBlur=0
  ctx.fillStyle='#a72719'
  ctx.fillRect(0,43,28,9)
  ctx.fillStyle='#ffd269'
  for(let i=0;i<4;i++) ctx.fillRect(2+7*i,46,4,3)
  ctx.restore()
}
export function draw(t,s) {
  ctx.clearRect(0,0,w,h)
  if(s.view==='reveal') return revealPot(t,s)
  outside(t,s)
  if(s.view!=='game') return
  const land=ingredients(t,s)
  if(s.phase>=1 && s.phase<=3) leaf(t,s)
  if(s.phase===1 || s.phase===5) meter(t,s)
  if(s.phase===4) rolling(s)
  if(s.phase===5) tucking(s)
  if(s.phase===6) result(t,s,land)
  demonstrate(t,s)
}
