import React,{useMemo,useState} from "react";
import {useQuery,VegaChart} from "@malloyyo/dashboard";
import {ComparePage,Legend,TipSetting,ChartIntro,Status,accent,gray,number,integer} from "../ui/layout.jsx";
export default function Dashboard({givens}){
 const result=useQuery({query:"county_comparison",givens});
 const [rich,setRich]=useState(true);
 const [county,setCounty]=useState(null);
 const selected=result.rows?.find(r=>r.county===county);
 const spec=useMemo(()=>({
   height:{step:36},mark:{type:"bar"},
   transform:[{fold:["mae_a","mae_b"],as:["rule","error"]}],
   encoding:{
     y:{field:"county",type:"nominal",sort:{field:"mae_a",op:"max",order:"descending"},axis:{title:null}},
     yOffset:{field:"rule",sort:["mae_a","mae_b"]},
     x:{field:"error",type:"quantitative",scale:{zero:true},axis:{title:"Mean absolute error (renewals)",format:",.0f"}},
     color:{field:"rule",type:"nominal",scale:{domain:["mae_a","mae_b"],range:[gray,accent]},legend:null},
     tooltip:[{field:"county",title:"County"},{field:"mae_a",title:"A · Last year",format:",.1f"},{field:"mae_b",title:"B · Local trend",format:",.1f"},...(rich?[{field:"mae_saved",title:"Error reduction",format:",.1f"},{field:"observed_renewals",title:"Actual renewals",format:",.0f"},{field:"sample_n",title:"Scored county-years"}]:[])]
   },config:{view:{stroke:null},axis:{labelFontSize:12,titleFontSize:12}}
 }),[rich]);
 return <ComparePage id="eval_vega"><div className="tools"><h2>County forecast error</h2><TipSetting rich={rich} setRich={setRich}/></div><ChartIntro/><Legend/><Status result={result}/>{!!result.rows?.length&&<div onMouseOver={e=>{setCounty(e.target.__data__?.datum?.county??null);}} onMouseLeave={()=>setCounty(null)}><VegaChart spec={spec} data={result.rows}/><p className="tip">{selected?selected.county+" · Last year "+number(selected.mae_a)+" · Local trend "+number(selected.mae_b)+(rich?" · Error reduction "+number(selected.mae_saved)+" renewals · "+integer(selected.observed_renewals)+" actual renewals · n = "+selected.sample_n+" county-years":""):"Point at a bar to see its forecast errors."}</p></div>}</ComparePage>;
}
