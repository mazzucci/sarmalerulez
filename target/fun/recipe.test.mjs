import assert from 'node:assert/strict'
import { batch, minimum, meatUsed, nextLeaf, leafSequence, rank, roll, sizeMark, sizeOf, timing, tuck, uniformity, zone } from '../../public/recipe.js'

const sequence = seed => {
  const leaves=leafSequence(seed)
  return Array.from({length:26},()=>leaves.next().value)
}
const leaves=sequence(23)
assert.deepEqual(leaves,sequence(23))
assert.notDeepEqual(leaves,sequence(24))
assert.deepEqual(leaves.slice(0,2).map(leaf=>leaf.name),['normal','normal'])
for(let i=2;i<leaves.length;i+=4) {
  assert.deepEqual(leaves.slice(i,i+4).map(leaf=>leaf.name).sort(),['huge','normal','small','torn'])
}
for(const leaf of leaves) {
  assert.equal(zone(leaf,0),-1)
  assert.equal(zone(leaf,1),1)
  assert.equal(zone(leaf,leaf.center),0)
  assert.ok(2*leaf.margin*.625*leaf.beats/leaf.center>=.25)
  for(const target of [.75,.92,1,1.08,1.25]) {
    const fill=sizeMark(leaf,leaf,0,target)
    const tension=sizeMark(roll,leaf,fill,target)
    assert.equal(zone(leaf,fill),0)
    assert.equal(zone(roll,tension),0)
    assert.ok(Math.abs(sizeOf(leaf,fill,tension)-target)<.085)
  }
  assert.ok(sizeOf(leaf,leaf.center,roll.center-.1)>sizeOf(leaf,leaf.center,roll.center+.1))
}
assert.equal(zone(tuck,tuck.center*.5),-1)
assert.equal(zone(tuck,tuck.center),0)
const offsets=[]
assert.equal(timing(offsets,.11,.625),1)
assert.equal(timing(offsets,.11+.625,.625),2)
assert.equal(timing(offsets,.11+.625*2+.07,.625),2)
assert.equal(timing(offsets,.3,.625),0)
assert.equal(offsets.length,2)
const history=[{kind:'good',size:1},{kind:'flat',size:.8},{kind:'perfect',size:1,gift:true},{kind:'burst',size:.2}]
assert.equal(uniformity(history,1),83)
assert.equal(uniformity(history,null),0)
const good=n=>Array.from({length:n},()=>({kind:'good'}))
assert.equal(rank([],0),0)
assert.equal(rank([{kind:'burst'},{kind:'thin'}],100),0)
assert.equal(rank([{kind:'flat'}],0),1)
for(const [i,cutoff] of [8,15,20,23].entries()) {
  assert.equal(rank(good(cutoff-1),100),i+1)
  assert.equal(rank(good(cutoff),100),i+2)
}
assert.equal(rank(good(24),95),5)
assert.equal(rank(good(24),75),4)
assert.equal(rank([...good(19),{kind:'flat'},{kind:'flat'}],100),4)
assert.equal(batch,500)
assert.equal(minimum,10)
assert.equal(meatUsed(leaves[0],leaves[0].center),20)
assert.equal(nextLeaf(leafSequence(),10).name,'small')
for(const leaf of leaves) {
  assert.deepEqual([-1,0,1].map(n=>meatUsed(leaf,leaf.center+n*leaf.margin)),leaf.portions)
  assert.ok(meatUsed(leaf,1)>leaf.portions[2])
  for(let i=1;i<=100;i++) {
    assert.ok(meatUsed(leaf,i/100)>=meatUsed(leaf,(i-1)/100))
  }
}
function yieldAt(seed,delta) {
  let grams=batch,n=0
  const seq=leafSequence(seed)
  while(grams>=minimum) {
    const leaf=nextLeaf(seq,grams)
    grams-=meatUsed(leaf,leaf.center+delta*leaf.margin)
    n++
  }
  return n
}
for(let seed=0;seed<1000;seed++) {
  const normal=yieldAt(seed,0)
  assert.ok(normal>=22 && normal<=26)
  assert.ok(yieldAt(seed,-.8)>30)
  assert.ok(yieldAt(seed,.8)<normal)
}
console.log('Recipe checks passed')
