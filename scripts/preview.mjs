import {createServer} from 'node:http';
import {readFile,stat} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
const root=resolve(import.meta.dirname,'../out');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.png':'image/png','.webp':'image/webp','.svg':'image/svg+xml','.woff2':'font/woff2','.json':'application/json','.xml':'application/xml','.txt':'text/plain; charset=utf-8','.ico':'image/x-icon'};
createServer(async(req,res)=>{
  try{
    const url=new URL(req.url,'http://127.0.0.1');let path=resolve(root,'.'+decodeURIComponent(url.pathname));
    if(path!==root&&!path.startsWith(root+sep)){res.writeHead(403);res.end();return;}
    const info=await stat(path).catch(()=>null);
    if(info?.isDirectory()){
      if(!url.pathname.endsWith('/')){res.writeHead(308,{Location:url.pathname+'/'});res.end();return;}
      path=resolve(path,'index.html');
    }
    let body=await readFile(path).catch(()=>null),code=200;
    if(!body){body=await readFile(resolve(root,'404.html'));path='404.html';code=404;}
    res.writeHead(code,{'Content-Type':types[extname(path)]??'application/octet-stream','X-Content-Type-Options':'nosniff','Referrer-Policy':'strict-origin-when-cross-origin','Cache-Control':'no-store'});res.end(body);
  }catch{res.writeHead(500);res.end('Preview unavailable');}
}).listen(5188,'127.0.0.1',()=>console.log('Starbit Y preview: http://127.0.0.1:5188/'));
