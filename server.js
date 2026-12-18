import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(fileURLToPath(import.meta.url));
const types = {'.html':'text/html','.css':'text/css','.js':'text/javascript','.json':'application/json','.svg':'image/svg+xml'};

http.createServer((req,res)=>{
  const pathname = decodeURIComponent(req.url.split('?')[0]);
  const servedPath = pathname === '/' || pathname.startsWith('/a/') ? 'index.html' : pathname;
  const file = path.normalize(path.join(root, servedPath));
  if (!file.startsWith(root)) { res.writeHead(403); res.end('Forbidden'); return; }
  fs.readFile(file,(err,data)=>{
    if (err) { res.writeHead(404); res.end('Not found'); return; }
    res.writeHead(200,{'Content-Type':types[path.extname(file)] || 'application/octet-stream','Cache-Control':'no-cache'});
    res.end(data);
  });
}).listen(4173,'0.0.0.0',()=>console.log('SAATHI GRID: http://localhost:4173'));
