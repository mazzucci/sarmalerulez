export const batch = 1000
export const duration = 150
export const finale = duration-25
export const minimum = 10
// Grams at the two edges and center of the green fill zone.
const huge = {portions:[30,32,34], name:'huge', scale:1.13, center:.72, margin:.14}
const normal = {portions:[18,20,22], name:'normal', scale:1, center:.54, margin:.16}
const small = {portions:[10,11,13], name:'small', scale:.80, center:.36, margin:.15}
export const fillSeconds=1.25

function shuffle(items,random) {
  for(let i=items.length-1;i>0;i--) {
    const j=Math.floor(random()*(i+1))
    ;[items[i],items[j]]=[items[j],items[i]]
  }
  return items
}
export function visits(random=Math.random) {
  return [35,80,120].map(time=>time+Math.floor(random()*15)-7)
}

// Deal from a fresh bag each round. Keep the first three offers whole,
// then leave two to four whole leaves between damaged ones.
export function leafPlan(random=Math.random,guided=false) {
  let dealt=0, nextBad=3, bag=[]
  const defects=shuffle(['half','hole','split','scrap',random()<.5 ? 'hole' : 'split'],random)
  const offset=Math.floor(random()*6)
  return (time,remaining)=>{
    const mini=time>=finale || remaining<normal.portions[0]
    let bad=null
    if(!mini && defects.length && dealt>=nextBad) {
      bad=defects.pop()
      nextBad=dealt+2+Math.floor(random()*3)
    } else dealt++
    let leaf=small
    if(!mini) {
      if(!bag.length) bag=shuffle([normal,normal,normal,normal,huge],random)
      // Start the demonstration on a medium leaf without changing the bag.
      if(guided && dealt===1 && bag.at(-1)===huge) bag.unshift(bag.pop())
      leaf=bad ? normal : bag.pop()
      if(remaining<leaf.portions[0]) leaf=small
    }
    const dir=(dealt+offset)%2 ? -1 : 1
    const route=dealt<=3 ? [0,0] : leaf===small ? [.07*dir,.14*dir] :
      dealt>8 && dealt%3!==0 ? [.17*dir,0] : [.09*dir,.18*dir]
    return {...leaf,bad,route,fork:dealt<=4 ? .25 : [.19,.25,.30][(offset+dealt)%3]}
  }
}

// Use the spoonful paid for each roll in the pot. A spill cannot improve yield.
export function averagePortion(pot) {
  return pot.length ? pot.reduce((sum,item)=>sum+item.grams,0)/pot.length : 0
}
export function projection(pot) {
  return pot.length ? Math.round(batch/averagePortion(pot)) : null
}

export const deviation = (meter,value) => (value-meter.center)/meter.margin
export function zone(meter,value) {
  if(value<meter.center-meter.margin) return -1
  if(value>meter.center+meter.margin) return 1
  return 0
}
export function meatUsed(leaf,fill) {
  const [low,center,high]=leaf.portions
  const edge=leaf.center-leaf.margin
  if(fill<edge) return Math.round(low*Math.max(0,fill)/edge)
  const delta=Math.max(-1,Math.min(1,deviation(leaf,fill)))
  return Math.round(center+delta*(delta<0 ? center-low : high-center))
}
export const standardSize=leaf=>leaf.name==='small' ? .72 : 1+(leaf.scale-1)*.25
export function sizeOf(leaf,fill) {
  return standardSize(leaf)+.18*deviation(leaf,fill)
}

export function uniformity(pot) {
  if(!pot.length) return 0
  const scores=pot.map(item=>item.faults.includes('bulky') ? 0 : Math.max(0,1-Math.abs(item.size-item.target)/.4))
  return Math.round(100*scores.reduce((sum,n)=>sum+n,0)/pot.length)
}
export const thresholds=[0,8,15,20,23]
export function titleCredit(pot,match) {
  const count=pot.reduce((sum,item)=>sum+(item.kind==='flat' ? .5 : 1),0)
  return count*(.7+.003*match)
}
export function rank(pot,match) {
  const value=titleCredit(pot,match)
  return value ? thresholds.filter(min=>value>=min).length : 0
}

// Geometry uses board units, shared by input and canvas. The moving edge
// of the knife travels from the stem up the leaf and back without a timeout.
export function blade(s,t) {
  const pass=s.family ? .60 : 1.05
  return .51-.54*(1-Math.abs((Math.max(0,t-s.since-(s.family ? .03 : .12))/pass)%2-1))
}
export const cutMargin=.098
export const cutZone=s=>s.guided ? .214 : cutMargin
export const foldSpan=s=>s.leaf.scale*.43
export const foldTolerance=s=>.125+.12*s.fill
export const rise=s=>s.family ? .41 : .50
export const stitchRadius=.12
export const rollZone=s=>s.guided ? .25 : stitchRadius
export const pushLength=s=>s.family ? .115 : .15
export const squeezeLimit=s=>.86-.12*deviation(s.leaf,s.fill)

export const rollBase=.26
export const stitchY=(s,i)=>rollBase-rise(s)*(i+1)/2
export const flight=s=>s.family ? .14 : .29
