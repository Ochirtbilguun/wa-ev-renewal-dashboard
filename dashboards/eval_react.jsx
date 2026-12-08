import React,{useState} from "react";
import {useQuery} from "@malloyyo/dashboard";
import {ComparePage,Legend,TipSetting,ChartIntro,Status} from "../ui/layout.jsx";
import {ReactBars} from "../ui/react-bars.jsx";
export default function Dashboard({givens}){
 const result=useQuery({query:"county_comparison",givens});
 const [rich,setRich]=useState(true);
 return <ComparePage id="eval_react"><div className="tools"><h2>County forecast error</h2><TipSetting rich={rich} setRich={setRich}/></div><ChartIntro/><Legend/><Status result={result}/>{!result.loading && result.rows?.length>0 && <ReactBars rows={result.rows} rich={rich}/>}</ComparePage>;
}
