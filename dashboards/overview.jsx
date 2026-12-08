import React from "react";
import {useQuery} from "@malloyyo/dashboard";
import {Frame,Legend,ChartIntro,Status,number,pct,integer} from "../ui/layout.jsx";
import {ReactBars} from "../ui/react-bars.jsx";
function Metric({title,value,detail,n}){return <article className="kpi"><h2>{title}</h2><strong>{value}</strong><p>{detail}</p><small>n = {n} county-years</small></article>;}
const signed=v=>(v>0?"+":"")+number(v);
export default function Dashboard({givens}){
 const totals=useQuery({query:"scorecard",givens}), counties=useQuery({query:"county_comparison",givens}), years=useQuery({query:"year_comparison",givens});
 const s=totals.rows?.[0];
 const title=!s?.sample_n?"Compare two county renewal forecasts":s.mae_saved>0?"The local trend has the smaller average miss":s.mae_saved<0?"Last year’s count has the smaller average miss":"Both rules have the same average miss";
 return <Frame active="overview" title={title} subtitle="Plan next year’s registration-renewal workload using two forecasts. A repeats last year’s county count. B adds the county’s most recent annual change, with a floor of zero.">
 <Status result={totals}/>{s?.sample_n>0?<><div className="kpis">
 <Metric title="B · Average absolute miss" value={number(s.mae_b)} detail={"A: "+number(s.mae_a)+" · "+number(Math.abs(s.mae_saved))+(s.mae_saved>=0?" fewer":" more")+" renewals per county-year"} n={s.sample_n}/>
 <Metric title="B · Volume-relative error" value={pct(s.wape_b)} detail={"A: "+pct(s.wape_a)+(s.wape_gap==null?"":" · "+number(Math.abs(100*s.wape_gap))+" percentage points "+(s.wape_gap>=0?"lower":"higher"))} n={s.sample_n}/>
 <Metric title="B · Average signed miss" value={signed(s.bias_b)} detail={"A: "+signed(s.bias_a)+" · Change "+signed(s.bias_change)+". Negative means too low."} n={s.sample_n}/>
 </div><section className="card"><h2>Where does the rule change matter most?</h2><ChartIntro/><Legend/><Status result={counties}/>{!!counties.rows?.length&&<ReactBars rows={counties.rows}/>}</section>
 <section className="card"><h2>Check the forecast against each year’s workload</h2><p className="note">The year totals expose over- and underforecasting that a two-year average can hide.</p><Status result={years}/>{!!years.rows?.length&&<div className="tablewrap"><table><thead><tr>{["Forecast year","Observed renewals","A · Last year","B · Local trend","A · Avg. miss","B · Avg. miss","B · Signed miss","County-years"].map(h=><th key={h}>{h}</th>)}</tr></thead><tbody>{years.rows.map(r=><tr key={r.forecast_year}><td>{r.forecast_year}</td><td>{integer(r.observed_renewals)}</td><td>{integer(r.forecast_a)}</td><td>{integer(r.forecast_b)}</td><td>{number(r.mae_a)}</td><td>{number(r.mae_b)}</td><td>{signed(r.bias_b)}</td><td>{r.sample_n}</td></tr>)}</tbody></table></div>}<p className="note">Selected workload: {integer(s.observed_renewals)} renewal transactions. Each forecast uses only earlier calendar years. Source: Washington Department of Licensing.</p></section></>:(!totals.loading&&!totals.error&&<p>No county-years match these filters.</p>)}</Frame>;
}
