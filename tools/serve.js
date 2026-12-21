const http=require('http'),https=require('https'),fs=require('fs'),path=require('path');
const ROOT=process.argv[2],PORT=+process.argv[3]||8080,MIR=process.argv[4];
const T={'.html':'text/html; charset=utf-8','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.woff2':'font/woff2','.webmanifest':'application/manifest+json','.mp3':'audio/mpeg'};
http.createServer((q,s)=>{let u=decodeURIComponent(q.url.split('?')[0]);if(u==='/')u='/index.html';let f=path.join(ROOT,u);if(!(fs.existsSync(f)&&fs.statSync(f).isFile())&&MIR)f=path.join(MIR,u);
 if(!u.startsWith('/api/')&&fs.existsSync(f)&&fs.statSync(f).isFile()){s.writeHead(200,{'content-type':T[path.extname(f)]||'application/octet-stream'});return fs.createReadStream(f).pipe(s)}
 const r=https.request({host:'werd-seven.vercel.app',path:q.url,method:q.method,headers:{accept:q.headers.accept||'*/*'}},x=>{s.writeHead(x.statusCode,x.headers);x.pipe(s)});r.on('error',e=>{s.writeHead(502);s.end(String(e))});q.pipe(r)}).listen(PORT);
