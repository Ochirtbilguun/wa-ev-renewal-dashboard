import {createServer} from "node:http";
import {createReadStream,statSync} from "node:fs";
import {fileURLToPath} from "node:url";
import path from "node:path";
import {spawn} from "node:child_process";
const root=fileURLToPath(new URL("./docs/",import.meta.url));
const types={".html":"text/html; charset=utf-8",".css":"text/css",".js":"application/javascript",".wasm":"application/wasm",".parquet":"application/octet-stream",".txt":"text/plain"};
const server=createServer((req,res)=>{
 try{
  const url=new URL(req.url,"http://localhost");
  const name=decodeURIComponent(url.pathname).replace(/^\/+/,"")||"overview.html";
  const asset=path.resolve(root,name),rel=path.relative(root,asset);
  if(rel.startsWith(".."+path.sep)||rel===".."||path.isAbsolute(rel))throw Error();
  const info=statSync(asset);if(!info.isFile())throw Error();
  res.writeHead(200,{"Content-Type":types[path.extname(asset)]||"application/octet-stream","Content-Length":info.size});
  createReadStream(asset).on("error",()=>res.destroy()).pipe(res);
 }catch{res.writeHead(404);res.end("File not found");}
});
server.on("error",e=>{if(e.code==="EADDRINUSE")server.listen(0,"127.0.0.1");else throw e;});
server.listen(4178,"127.0.0.1",()=>{
 const url="http://127.0.0.1:"+server.address().port+"/overview.html";
 console.log("Open "+url+" · Leave this window open while using the dashboard. Press Ctrl+C to close.");
 if(process.argv.includes("--open")&&process.platform==="win32")spawn("rundll32.exe",["url.dll,FileProtocolHandler",url],{detached:true,stdio:"ignore"}).unref();
});
