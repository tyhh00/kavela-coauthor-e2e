const http=require('http'),fs=require('fs');
const log=s=>{try{fs.appendFileSync('capout.txt',s+'\n')}catch(e){}};
log('=== cap start ===');
const srv=http.createServer({insecureHTTPParser:true},(req,res)=>{
  let b='';req.on('data',d=>b+=d.toString('latin1'));
  req.on('end',()=>{log('OK method='+req.method+' url='+req.url+' httpVer='+req.httpVersion+' rawHeaders='+JSON.stringify(req.rawHeaders)+' bodyLen='+b.length+' body='+JSON.stringify(b.slice(0,300)));res.writeHead(200,{'Content-Type':'text/plain'});res.end('ok');});
});
srv.on('clientError',(err,sock)=>{log('CLIENTERR code='+err.code+' msg='+err.message+' bytesParsed='+err.bytesParsed+' rawPacket='+JSON.stringify((err.rawPacket||Buffer.alloc(0)).toString('latin1')));try{sock.end('HTTP/1.1 400 Bad Request\r\nConnection: close\r\n\r\n')}catch(e){}});
srv.listen(3101,'0.0.0.0',()=>log('LISTENING 3101'));
