const launch=require('./browser.cjs'),assert=require('node:assert/strict')
const touch=process.argv[2]==='touch',prefix=touch?'phone':'desktop'
const viewport=touch ? {width:390,height:844} : {width:1280,height:800}
;(async()=>{
const b=await launch()
try {
 const p=await b.newPage({viewport,isMobile:touch,hasTouch:touch})
 p.setDefaultTimeout(4500)
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.on('console',m=>{if(m.text().includes('Security Policy'))errors.push(m.text())})
 await require('./server.cjs')(p)
 await p.goto('http://localhost:8063/?r=27')
 const c=await p.context().newCDPSession(p)
 const shot=name=>p.screenshot({path:'target/fun/'+prefix+'-'+name+'.png'})
 const sleep=ms=>p.waitForTimeout(ms)
 const x=viewport.width/2,y=touch?522:463
 const finger=(x,id=0)=>({x,y,id})
 const tap=async tx=>touch?p.touchscreen.tap(tx,y):p.mouse.click(tx,y)
 const press=async(ms,two=false)=>{
   if(touch) await c.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:two?[finger(x-68),finger(x+68,1)]:[finger(x)]})
   else {await p.mouse.move(x,y);await p.mouse.down()}
   await sleep(ms)
   if(touch)await c.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
   else await p.mouse.up()
 }
 const leaves=await p.evaluate(async()=>{const seq=(await import('./recipe.js')).leafSequence();return Array.from({length:65},()=>seq.next().value)})
 await p.waitForSelector('#start:enabled')
 await shot('challenge')
 if(touch) await p.click('#audio')
 await p.click('#start')
 const started=Date.now()
 let count=0
 while(Date.now()-started<134000) {
   await p.waitForFunction(()=>document.querySelector('#instruction').textContent==='Pune umplutura'||document.body.dataset.view!=='game')
   if(await p.getAttribute('body','data-view')!=='game') break
   const leaf=leaves[count]
   await sleep(320)
   if(count<6) await shot('leaf-'+count+'-'+leaf.name)
   await press(leaf.beats*625)
   if(await p.innerText('#instruction')==='Îndoaie marginile') {
     await sleep(220)
     await tap(x-78);await sleep(215);await tap(x+78);await sleep(350)
     if(count===0)await shot('roll')
     await press(620)
     await sleep(420)
     await tap(x);await sleep(330)
     if(count===0)await shot('tuck')
     await press(touch && count%3===1 ? 1240 : 620, touch && count%3!==1)
   }
   await sleep(170)
   const output=await p.innerText('#instruction')
   console.log(++count,leaf.name,Math.round((Date.now()-started)/1000),output,await p.innerText('#points'),await p.innerText('#event'))
   if(count<=3 || count===10 || await p.innerText('#event')) await shot('result-'+count)
 }
 await p.waitForSelector('#reveal',{timeout:13000})
 await sleep(640);await shot('reveal')
 await p.waitForSelector('#end');await shot('end')
 console.log('END',await p.innerText('#end'))
 assert.equal(errors.length,0)
 assert.ok(count>=18)
 await p.click('#share')
 console.log('share',await p.inputValue('textarea'),await p.innerText('#share'))
 await p.click('#again')
 assert.equal(await p.innerText('#points'),'0')
 assert.equal(await p.innerText('#count'),'0')
 console.log('PASS')
}finally{await b.close()}
})().catch(e=>{console.error(e);process.exit(1)})
