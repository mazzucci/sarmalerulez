// Serve by intercepted Playwright requests when a loopback listener is unavailable.
const fs=require('node:fs'),path=require('node:path')
const csp=fs.readFileSync('public/_headers','utf8').match(/Content-Security-Policy: (.*)/)[1]
const types={'.js':'text/javascript','.webp':'image/webp','.css':'text/css','.html':'text/html','.mp3':'audio/mpeg'}
function serve(url) {
  const file='public'+(new URL(url,'http://localhost').pathname.replace(/\/$/,'/index.html'))
  const type=types[path.extname(file)]
  if(!type||!fs.existsSync(file))return {status:404,body:'missing'}
  return {status:200,headers:{'content-type':type,'content-security-policy':csp},body:fs.readFileSync(file)}
}
module.exports=page=>page.route('**/*',route=>route.fulfill(serve(route.request().url())))
if(require.main===module) require('node:http').createServer((req,res)=>{
 const {status,headers,body}=serve(req.url)
 res.writeHead(status,headers).end(body)
}).listen(8063,'127.0.0.1')
