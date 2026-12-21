export const batch = 1000
export const duration = 150
export const finale = duration-25
export const minimum = 10
// Grams at the two edges and center of green. Only filling uses a meter.
const huge = {portions:[30,32,34], name:'huge', scale:1.13, center:.72, margin:.14, beats:2}
const normal = {portions:[18,20,22], name:'normal', scale:1, center:.54, margin:.16, beats:1}
const torn = {portions:[15,17,19], name:'torn', scale:.97, center:.46, margin:.105, beats:1}
const small = {portions:[10,11,13], name:'small', scale:.80, center:.36, margin:.15, beats:.5}

// The clock changes the next deal, never a leaf already in the player's hands.
export function leafPlan(day=Math.floor(Date.now()/86400000)) {
  let dealt=0, reject=0
  const defects=['half','hole','split','scrap',day%2 ? 'hole' : 'split']
  return (time,remaining)=>{
    let leaf=time>=finale ? small : time>=95 ? torn : time>=28 ? normal : huge
    if(remaining<leaf.portions[0]) leaf=small
    const bad=reject<defects.length && leaf!==small && dealt>=3+reject*3 ? defects[reject++] : null
    if(!bad) dealt++
    const dir=(dealt+day)%2 ? -1 : 1
    const route=dealt<=3 ? [0,0] : leaf===small ? [.07*dir,.14*dir] :
      dealt>8 && dealt%3!==0 ? [.17*dir,0] : [.09*dir,.18*dir]
    return {...leaf,bad,route,fork:dealt<=4 ? .25 : [.19,.25,.30][(day+dealt)%3]}
  }
}

export function projection(pot) {
  const good=pot.filter(item=>item.kind==='good' || item.kind==='perfect')
  return good.length ? Math.round(batch*good.length/good.reduce((sum,item)=>sum+item.grams,0)) : null
}

export const deviation = (meter,value) => (value-meter.center)/meter.margin
export function zone(meter,value) {
  if(value<meter.center-meter.margin) return -1
  if(value>meter.center+meter.margin) return 1
  return 0
}
export function meatUsed(leaf,fill) {
  const [low,center,high]=leaf.portions
  const delta=Math.max(-1,Math.min(1,deviation(leaf,fill)))
  return Math.round(center+delta*(delta<0 ? center-low : high-center))
}
export function sizeOf(leaf,fill) {
  const base=leaf.name==='small' ? .72 : 1+(leaf.scale-1)*.25
  return base+.18*deviation(leaf,fill)
}
export function sizeMark(leaf,target) {
  const delta=target===null ? 0 : (target-sizeOf(leaf,leaf.center))/.18
  return leaf.center+leaf.margin*Math.max(-.92,Math.min(.92,delta))
}

export function uniformity(pot,targets) {
  if(!pot.length) return 0
  const scores=pot.map(item=>{
    const target=targets[item.family]
    return target===null || item.faults.includes('bulky') ? 0 : Math.max(0,1-Math.abs(item.size-target)/.4)
  })
  return Math.round(100*scores.reduce((sum,n)=>sum+n,0)/pot.length)
}
export function rank(pot,match) {
  const count=pot.reduce((sum,item)=>sum+(item.kind==='flat' ? .5 : 1),0)
  if(!count) return 0
  const value=count*(.7+.003*match)
  return 1+[8,15,20,23].filter(min=>value>=min).length
}

// Geometry uses board units, shared by input and canvas. The moving edge
// of the knife travels from the stem up the leaf and back without a timeout.
export function blade(s,t) {
  const pass=s.family ? .60 : 1.05
  return .51-.54*(1-Math.abs((Math.max(0,t-s.since-(s.family ? .03 : .12))/pass)%2-1))
}
export const cutMargin=.098
export const foldSpan=s=>s.leaf.scale*.43
export const foldTolerance=s=>.125+.12*s.fill
export const rise=s=>s.family ? .41 : .50
export const stitchRadius=.12
export const pushLength=s=>s.family ? .115 : .15
export const squeezeLimit=s=>.86-.12*deviation(s.leaf,s.fill)

export const rollBase=.26
export const stitchY=(s,i)=>rollBase-rise(s)*(i+1)/2
export const flight=s=>s.family ? .14 : .29
