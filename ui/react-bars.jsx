import React,{useState} from "react";
import {accent,gray,integer,number} from "./layout.jsx";
export function ReactBars({rows,rich=true}) {
 const [active,setActive]=useState(null);
 const current=rows.find(r=>r.county===active);
 const ceiling=Math.max(1,...rows.flatMap(r=>[r.mae_a,r.mae_b]));
 const detail=current ? current.county+" · Last year "+number(current.mae_a)+" · Local trend "+number(current.mae_b)+(rich?" · Error reduction "+number(current.mae_saved)+" renewals · "+integer(current.observed_renewals)+" actual renewals · n = "+current.sample_n+" county-years":"") : "Point at a county or use Tab to see its forecast errors.";
 return <><div className="axis"><span>0</span><span>{number(ceiling)} renewals</span></div>{rows.map(r=><div className="chartline" tabIndex={0} key={r.county} aria-label={r.county+" forecast comparison"} onFocus={()=>setActive(r.county)} onBlur={()=>setActive(null)} onMouseEnter={()=>setActive(r.county)} onMouseLeave={()=>setActive(null)}><span>{r.county}</span><div className="tracks">{[[r.mae_a,gray],[r.mae_b,accent]].map(([v,c])=><div className="bar" key={c} style={{width:(v/ceiling*100)+"%",background:c}}/>)}</div></div>)}<p aria-live="polite" className="tip">{detail}</p></>;
}
