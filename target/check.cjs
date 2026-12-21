const launch=require('./browser.cjs'),assert=require('node:assert/strict')
;(async()=>{
 const browser=await launch()
 try {
 const p=await browser.newPage({viewport:{width:390,height:844},isMobile:true,hasTouch:true})
 const errors=[]
 p.on('pageerror',e=>{errors.push(e);console.error(e)})
 p.on('console',m=>{if(m.text().includes('Security Policy'))errors.push(m.text())})
 await require('./server.cjs')(p)
 await p.addInitScript(()=>{
   window.AudioContext=undefined
   window.testMs=0
   performance.now=()=>testMs
   Object.defineProperty(navigator,'share',{value:async payload=>{window.shared=payload}})
 })
 const cd=await p.context().newCDPSession(p)
 const shot=name=>p.screenshot({path:'target/fun/'+name+'.png'})
 const text=sel=>p.innerText(sel)
 const url='http://localhost:8063/'
 let t=0
 async function at(ms) {
   t=ms
   await p.evaluate(ms=>{window.testMs=ms;return new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve())))},ms)
 }
 const tick=ms=>at(t+ms)
 const tap=x=>p.touchscreen.tap(x,522)
 const down=(...xs)=>cd.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:xs.map((x,id)=>({x,id,y:522}))})
 const up=()=>cd.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]})
 const hold=async(ms,two=false)=>{await (two?down(128,262):down(195));await tick(ms);await up()}
 for(const [value,expected] of [['', ''],['99abc',''],['7.1',''],['-5','o sarma'],['0','o sarma'],['122','99 de sarmale'],['27','27 de sarmale']]) {
   await p.goto(url+'?r='+value);await p.waitForSelector('#start:enabled')
   assert.equal(await text('#challenge'),expected?'Ai fost provocat: bate '+expected+'!':'')
 }
 await p.click('#help');await shot('how-to');await p.click('#close')
 const leaves=await p.evaluate(async()=>{const seq=(await import('./recipe.js')).leafSequence();return Array.from({length:36},()=>seq.next().value)})
 await p.click('#start')
 await down(195);await tick(320);await p.click('#stop');await up()
 await p.click('#close');await p.waitForTimeout(100)
 await tap(195);await tick(320);await shot('thin')
 assert.equal(await text('#instruction'),'Numai varză!')
 await tick(1800);await hold(1210);await tick(240);await shot('burst')
 assert.equal(await text('#instruction'),'Poc!')
 assert.equal(await text('#points'),'0')
 let i=2
 async function make(fault,pressure=625,rate=1) {
   await tick(1800)
   const leaf=leaves[i++]
   await hold(leaf.beats*625*rate)
   assert.equal(await text('#instruction'),'Îndoaie marginile')
   if(i===3) {
     await down(99);await cd.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:[{x:193,y:522,id:0}]});await up()
   } else await tap(99)
   await tick(125);await tap(292);await tick(250)
   assert.equal(await text('#instruction'),'Rulează sarmaua')
   await hold(fault==='loose'?190:fault==='pancake'?1110:625)
   await tick(400);await tap(195);await tick(340)
   assert.equal(await text('#instruction'),'Îndeasă capetele')
   if(fault==='fallback') {
     await down(195);await tick(625);await shot('one-finger')
     assert.match(await text('.bubble strong'),/Cu ambele/)
     await tick(625);await up()
   } else if(fault==='space') {
     await p.keyboard.down('Space');await tick(625);await p.keyboard.up('Space')
   } else {
     await down(127,263);await tick(pressure)
     if(fault==='both')await shot('two-fingers')
     await up()
   }
   await tick(450)
   await shot(fault)
   console.log(i,t,leaf.name,fault,await text('#instruction'),await text('#hint'),await text('#event'))
 }
 for(const [name,ms,hint] of [['loose',625,'Prea lejeră'],['pancake',625,'Prea strânsă'],['open',170,'S-a desfăcut'],['squeeze',1000,'A ieșit orezul']]) {
   await make(name,ms)
   assert.equal(await text('#instruction'),'Sarma turtită')
   assert.ok((await text('#hint')).startsWith(hint))
   assert.equal(await text('#serie'),'')
 }
 assert.equal(await text('#count'),'4')
 await make('fallback')
 await make('both')
 await make('space')
 assert.equal(await text('#count'),'7')
 await at(64000);await shot('order')
 await make('gift')
 assert.match(await text('#event'),/Mulțumim/)
 await make('oversize',625,1.17)
 await at(110000)
 await make('gift2')
 await at(120000)
 await shot('rush')
 assert.match(await text('#event'),/Ultima/)
 await make('double')
 await at(140000);await tick(690);await shot('mixed-reveal')
 await tick(2100);await shot('mixed-end')
 assert.equal(await p.getAttribute('body','data-view'),'end')
 await p.click('#share')
 const share=await p.evaluate(()=>window.shared)
 console.log(share)
 assert.equal(share.url,'https://sarmalerulez.ro/?r=11')
 assert.match(share.text,/🥬💥🟫🟫🟫🟫/)
 const best=await p.evaluate(()=>localStorage.getItem('sarmale.best'))
 assert.ok(Number(best)>0)
 await p.click('#language');await shot('mixed-english')
 assert.match(await text('#quality'),/Same size/)
 await p.click('#again')
 await tick(140000);await tick(2200)
 assert.ok((await text('#best')).includes(best))
 await shot('empty-end')
 assert.deepEqual(errors,[])
 console.log('PASS')
 }finally{await browser.close()}
})().catch(e=>{console.error(e);process.exit(1)})
