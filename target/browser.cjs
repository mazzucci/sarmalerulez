const {chromium}=require('playwright-core')
const fs=require('node:fs')
module.exports=()=>{
  const shim=process.cwd()+'/target/offline.so'
  if(process.env.OFFLINE_CHROMIUM!=='1' || !fs.existsSync(shim)) return chromium.launch()
  return chromium.launch({env:{...process.env,LD_PRELOAD:shim},args:['--disable-gpu','--no-zygote','--single-process']})
}
