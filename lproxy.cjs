const http=require('http');
const srv=http.createServer({insecureHTTPParser:true},(req,res)=>{
  const up=http.request({hostname:'127.0.0.1',port:3100,path:req.url,method:req.method,headers:req.headers},r=>{res.writeHead(r.statusCode||502,r.headers);r.pipe(res);});
  up.on('error',e=>{if(!res.headersSent)res.writeHead(502);res.end('lproxy: '+e.message);});
  req.pipe(up);
});
srv.listen(3102,'0.0.0.0',()=>console.log('lproxy 3102->3100'));
