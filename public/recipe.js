// Meter positions are fractions of the bar. Time to the center is in beats.
const normal = {name:'normal', scale:1, center:.54, margin:.16, beats:1}
const leaves = [
  normal,
  {name:'small', scale:.80, center:.36, margin:.15, beats:.5},
  {name:'huge', scale:1.13, center:.72, margin:.14, beats:2},
  {name:'torn', scale:.97, center:.46, margin:.105, beats:1}
]
export const roll = {center:.56, margin:.16, beats:1}
export const tuck = {center:.61, margin:.17, beats:1}

// Ease in with two plain leaves. A shuffled bag keeps each day's mix fair.
export function* leafSequence(seed = Math.floor(Date.now()/86400000)) {
  yield normal
  yield normal
  while(true) {
    const bag = [...leaves]
    while(bag.length) {
      seed = (Math.imul(seed,1664525)+1013904223) >>> 0
      yield bag.splice(Math.floor(seed/4294967296*bag.length),1)[0]
    }
  }
}

export const deviation = (meter,value) => (value-meter.center)/meter.margin
export function zone(meter,value) {
  if(value<meter.center-meter.margin) return -1
  if(value>meter.center+meter.margin) return 1
  return 0
}

// A fuller leaf makes a larger roll, and a tighter wind compresses it.
// Invert the same formula for the gold marks on the two gauges.
export function sizeOf(leaf,fill,tension) {
  return 1 + (leaf.scale-1)*.25 + .18*deviation(leaf,fill) - .14*deviation(roll,tension)
}
export function sizeMark(meter,leaf,fill,target) {
  if(!target || meter===tuck) return meter.center
  const atCenter = sizeOf(leaf,meter===leaf ? leaf.center : fill,roll.center)
  const delta = (target-atCenter)/(meter===leaf ? .18 : -.14)
  return meter.center + meter.margin*Math.max(-.92,Math.min(.92,delta))
}

export function timing(offsets,t,beat) {
  const offset=t-Math.round(t/beat)*beat
  const mean=offsets.reduce((sum,n)=>sum+n,0)/(offsets.length || 1)
  // Grade against prior taps only. Ignore off-beat gestures for calibration.
  if(Math.abs(offset)>.17) return 0
  offsets.push(offset)
  if(offsets.length>8) offsets.shift()
  return Math.abs(offset-mean)<=.08 ? 2 : 1
}
