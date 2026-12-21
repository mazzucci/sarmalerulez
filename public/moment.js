// Everything in a postcard comes from the same local sprites as the kitchen.
function wrapped(g,text,font,width) {
  g.font=font
  const rows=['']
  for(const word of text.split(' ')) {
    const next=(rows.at(-1)+' '+word).trim()
    if(g.measureText(next).width>width) rows.push(word)
    else rows[rows.length-1]=next
  }
  return rows
}
function render(art,{face,line},height) {
  const canvas=document.createElement('canvas')
  canvas.width=1080
  canvas.height=height
  const g=canvas.getContext('2d')
  const story=height===1920
  const top=story ? 1000 : 500
  const width=(top+90)*art.kitchen.width/art.kitchen.height
  g.drawImage(art.kitchen,(1080-width)/2,0,width,top+90)
  const glow=g.createRadialGradient(540,top*.62,60,540,top*.65,820)
  glow.addColorStop(0,'#faaf3e55')
  glow.addColorStop(1,'#250600bb')
  g.fillStyle=glow
  g.fillRect(0,0,1080,top+90)
  const portrait=story ? 990 : 500
  g.drawImage(art[face],540-portrait/2,top-portrait+35,portrait,portrait)
  g.fillStyle='#183b31'
  g.fillRect(0,top+70,1080,height-top-70)
  g.beginPath()
  g.roundRect(-8,top,1096,height-top-98,60)
  g.fillStyle='#fff0ce'
  g.fill()
  g.strokeStyle='#9b3622'
  g.lineWidth=3
  g.setLineDash([12,10])
  g.beginPath()
  g.roundRect(18,top+17,1044,height-top-132,42)
  g.stroke()
  g.textAlign='center'
  g.textBaseline='middle'
  const space=height-top-180
  let font=story ? 88 : 68,ro,en
  do {
    font-=2
    ro=wrapped(g,'„'+line[0]+'”','bold '+font+'px Georgia,serif',930)
    en=wrapped(g,line[1],font*.62+'px Arial,sans-serif',915)
  } while((ro.length*1.14+en.length*.78)*font+44>space)
  let y=top+(height-top-98-(ro.length*1.14+en.length*.78)*font-44)/2
  function print(rows,style,color,step) {
    g.font=style
    g.fillStyle=color
    for(const row of rows) { g.fillText(row,540,y+step*.5); y+=step }
  }
  print(ro,'bold '+font+'px Georgia,serif','#611c13',font*1.14)
  g.fillStyle='#ae502e'
  g.fillRect(470,y+20,140,4)
  y+=44
  print(en,font*.62+'px Arial,sans-serif','#744026',font*.78)
  g.font='bold 37px Georgia,serif'
  g.fillStyle='#ffe3a2'
  g.fillText('sarmalerulez.ro · Câte sarmale faci din 1 kg de carne?',540,height-47,1010)
  return canvas
}

export async function shareMoment(art,moment,height,text,url,preview) {
  const canvas=render(art,moment,height)
  const blob=await new Promise(resolve=>canvas.toBlob(resolve,'image/png'))
  const file=new File([blob],'bunica-1080x'+height+'.png',{type:blob.type})
  const imageURL=URL.createObjectURL(blob)
  if(preview) preview.src=imageURL
  const data={files:[file],text,url}
  try {
    if(navigator.share && (!navigator.canShare || navigator.canShare(data))) {
      await navigator.share(data)
      return
    }
  } catch(error) {
    if(error.name==='AbortError') return
  } finally {
    setTimeout(()=>URL.revokeObjectURL(imageURL),60000)
  }
  const message=text+'\n'+url
  try {
    await navigator.clipboard.writeText(message)
  } catch {
    // Keep a selectable copy in the active dialog or the result card.
    const area=document.querySelector(preview ? '#postcard textarea' : '#end textarea')
    area.hidden=false
    area.value=message
    area.focus()
    area.select()
  }
  const a=document.createElement('a')
  a.href=imageURL
  a.download=file.name
  a.click()
}
