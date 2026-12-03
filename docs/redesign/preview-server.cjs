// Run with Node from any directory. Serves public files on loopback only.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const types = {'.html':'text/html; charset=utf-8','.css':'text/css','.js':'text/javascript','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.mp4':'video/mp4'};
http.createServer((req,res)=>{
  const url = new URL(req.url,'http://localhost');
  const preview = url.pathname.startsWith('/review/');
  const root = path.resolve(__dirname,preview?'mockups':'../../demo');
  let name;
  try { name = decodeURIComponent(preview?url.pathname.slice(8):url.pathname.slice(1)); } catch { res.writeHead(400).end(); return; }
  const file = path.resolve(root,name.endsWith('/')||!name?name+'index.html':name);
  if(!file.startsWith(root+path.sep)||!fs.existsSync(file)){res.writeHead(404).end();return}
  if(fs.statSync(file).isDirectory()){res.writeHead(308,{Location:url.pathname+'/'+url.search}).end();return}
  res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Robots-Tag':'noindex'});
  fs.createReadStream(file).pipe(res);
}).listen(Number(process.env.LNOC_PREVIEW_PORT || 4179),'127.0.0.1');
