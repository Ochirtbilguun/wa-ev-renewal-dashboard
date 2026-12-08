import React,{useEffect,useRef,useState} from "react";
import Plotly from "plotly.js-dist-min";
import {useQuery} from "@malloyyo/dashboard";
import {ComparePage,ChartIntro,Legend,TipSetting,Status,gray,accent,modelA,modelB} from "../ui/layout.jsx";
export default function Dashboard({givens}){
 const result=useQuery({query:"county_comparison",givens});
 const ref=useRef(null);
 const [rich,setRich]=useState(true);
 const [error,setError]=useState("");
 useEffect(()=>{
   const el=ref.current,rows=result.rows;
   if(!el||!rows?.length)return;
   const tip="<b>%{y} County</b><br>A · Last year %{customdata[0]:,.1f}<br>B · Local trend %{customdata[1]:,.1f}"+(rich?"<br>Error reduction %{customdata[2]:,.1f} renewals<br>%{customdata[3]:,} actual renewals<br>n = %{customdata[4]} county-years":"")+"<extra></extra>";
   const data=[[modelA,"mae_a",gray],[modelB,"mae_b",accent]].map(([name,field,color])=>({name,type:"bar",orientation:"h",marker:{color},x:rows.map(r=>r[field]),y:rows.map(r=>r.county),customdata:rows.map(r=>[r.mae_a,r.mae_b,r.mae_saved,r.observed_renewals,r.sample_n]),hovertemplate:tip}));
   let active=true;setError("");
   Plotly.react(el,data,{barmode:"group",showlegend:false,margin:{l:74,r:12,t:4,b:45},height:Math.max(170,38*rows.length+70),xaxis:{rangemode:"tozero",title:{text:"Mean absolute error (renewals)"}},yaxis:{autorange:"reversed",categoryorder:"array",categoryarray:rows.map(r=>r.county)},font:{family:"Segoe UI, sans-serif",color:"#253f45"},hoverlabel:{bgcolor:"#fff"}},{responsive:true,displaylogo:false,displayModeBar:false}).catch(e=>active&&setError(String(e)));
   return ()=>{active=false;Plotly.purge(el);};
 },[result.rows,rich]);
 return <ComparePage id="eval_plotly"><div className="tools"><h2>County forecast error</h2><TipSetting rich={rich} setRich={setRich}/></div><ChartIntro/><Legend/><Status result={result}/>{error&&<p role="alert">{error}</p>}{!!result.rows?.length&&<div ref={ref} aria-label="County forecast errors"/>}</ComparePage>;
}
