const http = require('http');
const fs = require('fs');
const path = require('path');
const base = __dirname;
const mime = {'.html':'text/html','.css':'text/css','.js':'application/javascript','.png':'image/png','.jpg':'image/jpeg','.jpeg':'image/jpeg','.svg':'image/svg+xml','.mp4':'video/mp4','.pdf':'application/pdf'};
const server = http.createServer((req,res)=>{
  const urlPath = decodeURIComponent(req.url.split('?')[0]);
  let filePath = path.join(base, urlPath === '/' ? 'index.html' : urlPath);
  if(!filePath.startsWith(base)){res.writeHead(403); return res.end('Forbidden');}
  if(fs.existsSync(filePath) && fs.statSync(filePath).isDirectory()) filePath = path.join(filePath,'index.html');
  fs.readFile(filePath,(err,data)=>{
    if(err){res.writeHead(404,{'Content-Type':'text/plain'}); return res.end('Not found');}
    res.writeHead(200,{'Content-Type':mime[path.extname(filePath).toLowerCase()] || 'application/octet-stream'});
    res.end(data);
  });
});
const port = process.env.PORT || 3000;
server.listen(port,()=>console.log(`Portfolio site running on port ${port}`));
