const launch=require('./browser.cjs'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await launch()
 try {
 const p=await browser.newPage({viewport:{width:320,height:568},hasTouch:true,isMobile:true,reducedMotion:'reduce'})
 const errors=[]
 p.on('pageerror',e=>errors.push(e))
 await require('./server.cjs')(p)
 await p.addInitScript(()=>{
   window.AudioContext=undefined
   window.testMs=0
   performance.now=()=>testMs
   for(const name of ['localStorage']) Object.defineProperty(window,name,{get(){throw Error('Unavailable')}})
   for(const name of ['clipboard','share']) Object.defineProperty(navigator,name,{value:undefined})
 })
 await p.goto('http://localhost:8063/?r=1')
 const shot=name=>p.screenshot({path:'target/fun/'+name+'.png'})
 const at=ms=>p.evaluate(ms=>{window.testMs=ms;return new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))},ms)
 await p.waitForSelector('#start:enabled')
 await shot('compact-challenge')
 await p.click('#start')
 const x=160,y=352
 async function perfect(t) {
   await at(t);await p.mouse.move(x,y);await p.mouse.down()
   await at(t+625);await p.mouse.up()
   await at(t+1250);await p.mouse.click(x-50,y)
   await at(t+1875);await p.mouse.click(x+50,y)
   await at(t+2500);await p.mouse.down()
   await at(t+3125);await p.mouse.up()
   await at(t+3750);await p.mouse.click(x,y)
   await at(t+4375);await p.mouse.down()
   await at(t+5000);await p.mouse.up()
   await at(t+5300)
   assert.equal(await p.innerText('#instruction'),'Perfect!')
 }
 await perfect(625)
 assert.equal(await p.innerText('#points'),'156')
 await at(18000);await at(64000);await at(110000)
 await perfect(120000)
 await shot('compact-perfect')
 assert.equal(await p.innerText('#points'),String(156+(164+25+50)*2))
 await at(140000);await at(142200)
 await shot('compact-end')
 await p.click('#share')
 const share=await p.inputValue('textarea')
 console.log(share)
 assert.match(share,/🟩🟩/)
 assert.match(share,/r=2$/)
 assert.deepEqual(errors,[])
 console.log('PASS')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
