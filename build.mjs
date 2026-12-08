import {execFileSync} from "node:child_process";
import {readdirSync,readFileSync,writeFileSync} from "node:fs";
import {fileURLToPath} from "node:url";
const root=fileURLToPath(new URL("./",import.meta.url));
process.chdir(root);
function cli(args){execFileSync(process.platform==="win32"?"malloyyo.cmd":"malloyyo",args,{cwd:root,stdio:"inherit",shell:process.platform==="win32"});}
cli(["sql","-f","prepare.sql"]);
cli(["lint"]);
cli(["dashboard","bundle","--out","docs","--duckdb","bundled","--no-serve"]);
// Earlier Windows bundles used backslashes in dashboard metadata and skipped the local table map.
for(const f of readdirSync("docs").filter(f=>f.endsWith(".html"))){
 const path="docs/"+f,html=readFileSync(path,"utf8");
 const fixed=html.replace(/window\.__DASHBOARD__ = (.+);/,(_,json)=>{
  const d=JSON.parse(json); d.entryFile=d.entryFile.replaceAll("\\","/"); return "window.__DASHBOARD__ = "+JSON.stringify(d)+";";
 });
 if(fixed!==html)writeFileSync(path,fixed);
}
const models="docs/assets/model-files.js",src=readFileSync(models,"utf8");
const mapped=src.replace(/window\.__TABLE_FILES__ = (.+);/,(_,json)=>{
 const files=JSON.parse(json);
 for(const f of ["county_forecasts.parquet","ev_activity.parquet"])files["docs/"+f]="./"+f;
 return "window.__TABLE_FILES__ = "+JSON.stringify(files)+";";
});
if(!mapped.includes('"docs/county_forecasts.parquet":"./county_forecasts.parquet"'))throw Error("The bundled forecast table is missing.");
writeFileSync(models,mapped);
