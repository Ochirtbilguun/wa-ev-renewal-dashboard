import React from "react";
import { Controls } from "@malloyyo/dashboard";

export const integer = new Intl.NumberFormat("en-US", {maximumFractionDigits:0}).format;
export const number = new Intl.NumberFormat("en-US", {minimumFractionDigits:1, maximumFractionDigits:1}).format;
export const pct = x => x == null ? "—" : number(100*x) + "%";
export const accent = "#08716b";
export const gray = "#73838b";
export const modelA = "A · Last year";
export const modelB = "B · Local trend";
const css = `
*{box-sizing:border-box}.evdash{--dash-fg:#172f36;--dash-muted:#4b626a;--dash-accent:#08716b;--dash-control-bg:white;--dash-controls-bg:white;--dash-border:#c6d4d4;background:#f4f6f4;color:#172f36;min-height:100vh;font:15px/1.45 "Segoe UI",Arial,sans-serif;padding:22px clamp(12px,4vw,56px) 40px}
.evdash main{max-width:1120px;margin:auto}.evdash h1,.evdash h2,.evdash p{margin:0}.evdash h1{font:500 clamp(31px,4.3vw,53px)/1.08 Georgia,serif;letter-spacing:-.035em;margin:14px 0 7px}
.evdash h2{font:600 21px/1.18 "Segoe UI",sans-serif}.evdash p.sub,.evdash .note{color:#465d64}.evdash .sub{margin-bottom:12px}
.evdash .filters{padding:4px 0 8px;display:flow-root}.evdash .card,.evdash .kpi{background:#fff;border:1px solid #cbd8d7;border-radius:9px;padding:18px 20px;margin-top:14px;min-width:0}
.evdash .kpis{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px}.evdash .kpi strong{display:block;color:#08655f;font-size:clamp(27px,3vw,40px);line-height:1.15}.evdash .kpi h2{font-size:15px;margin:0 0 8px}.evdash .kpi p{font-size:13px;margin-top:5px}.evdash .legend{display:flex;gap:15px;flex-wrap:wrap;font-size:13px;margin:12px 0}.evdash i{width:14px;height:8px;display:inline-block;margin-right:5px}
.evdash .chartline{display:grid;grid-template-columns:98px 1fr;gap:12px;align-items:center;margin:8px 0}.evdash .tracks{border-left:1px solid #86999d;display:grid;gap:3px}.evdash .bar{height:9px}.evdash .chartline:focus,.evdash .chartline:hover{outline:2px solid #5da69f;outline-offset:2px}.evdash .tip{padding:10px;background:#edf5f2;min-height:44px;font-size:14px}.evdash .tablewrap{overflow-x:auto}.evdash table{border-collapse:collapse;width:100%;font-variant-numeric:tabular-nums;margin-top:10px}.evdash th,.evdash td{padding:7px 9px;border-bottom:1px solid #dce4e2;text-align:right;white-space:nowrap}.evdash th:first-child,.evdash td:first-child{text-align:left}
.evdash nav{display:flex;gap:12px;flex-wrap:wrap;margin:0 0 14px}.evdash nav a{color:#235b5c;font-weight:600;text-underline-offset:3px}.evdash nav a[aria-current]{color:#1d3336;text-decoration:none}.evdash .tools{display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap}.evdash select{padding:4px 6px;font:inherit}.evdash small{color:#4b626a}.evdash .axis{margin-left:110px;display:flex;justify-content:space-between;color:#52676b;font-size:12px}.evdash .chartbox{overflow-x:auto}.evdash .error{color:#922b24}
@media(max-width:650px){.evdash{padding:13px}.evdash .kpis{grid-template-columns:1fr;gap:0}.evdash .kpi{padding:11px 14px}.evdash .kpi strong{font-size:27px}.evdash .card{padding:14px}.evdash .chartline{grid-template-columns:76px 1fr}.evdash .axis{margin-left:88px}}
`;
export function Frame({title,subtitle,active,children}) {
 const pages=[["overview","Decision dashboard"],["eval_vega","Vega-Lite"],["eval_react","React"],["eval_plotly","Plotly"]];
 return <div className="evdash"><style>{css}</style><main><nav aria-label="Views">{pages.map(([file,label])=><a key={file} href={"./"+file+".html"} target="_top" aria-current={active===file?"page":undefined}>{label}</a>)}</nav><h1>{title}</h1><p className="sub">{subtitle}</p><div className="filters"><Controls/></div>{children}</main></div>;
}
export function Legend(){return <div className="legend"><span><i style={{background:gray}}/>{modelA}</span><span><i style={{background:accent}}/>{modelB}</span></div>;}
export function ChartIntro(){return <p className="note">Mean absolute error in renewals per county-year. Shorter bars are better. Up to eight counties, ranked by the baseline error. Use the county filter to see another county.</p>;}
export function TipSetting({rich,setRich}){return <label>Hover details <select aria-label="Hover details" value={rich?"context":"compact"} onChange={event=>setRich(event.target.value==="context")}><option value="context">With context</option><option value="compact">Compact</option></select></label>;}
export function Status({result}){return result.error?<p className="error" role="alert">{String(result.error)}</p>:result.loading?<p>Loading county forecasts…</p>:!result.rows?.length?<p>No county-years match these filters.</p>:null;}
export function ComparePage({id,children}){return <Frame active={id} title="Where does a trend forecast reduce the miss?" subtitle="Compare the two forecasts for the same counties and years."><section className="card">{children}</section></Frame>;}
