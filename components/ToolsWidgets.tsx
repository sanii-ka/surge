"use client";
import {useMemo,useState} from "react";
import {catalogue} from "@/lib/catalogue";
export function ToolsWidgets(){
 const [ids,setIds]=useState(["01","02","03"]);
 const [runs,setRuns]=useState("10"),[before,setBefore]=useState("30"),[after,setAfter]=useState("10");
 const selected=catalogue.filter(o=>ids.includes(o.id));
 const r=Number(runs),b=Number(before),a=Number(after);
 const valid=[r,b,a].every(Number.isFinite)&&r>=0&&b>=0&&a>=0;
 const hours=valid?r*(b-a)*52/12/60:0;
 function toggle(id:string){setIds(ids.includes(id)?ids.filter(x=>x!==id):ids.length<3?[...ids,id]:ids)}
 return <><div className="card"><h3>Choose up to three</h3><div className="grid grid-3">{catalogue.map(o=><label key={o.id} style={{display:"flex",gap:8,fontWeight:600}}><input type="checkbox" checked={ids.includes(o.id)} onChange={()=>toggle(o.id)} style={{width:18}}/>{o.title}</label>)}</div></div><div className="table-wrap" style={{margin:"24px 0"}}><table><thead><tr><th>Offering</th><th>Purpose</th><th>Workflow</th><th>Required inputs</th><th>Scope</th></tr></thead><tbody>{selected.map(o=><tr key={o.id}><td><strong>{o.title}</strong></td><td>{o.summary}</td><td>{o.steps.join(" → ")}</td><td>{o.needs.join("; ")}</td><td>{o.scope.join("; ")}</td></tr>)}</tbody></table></div><div className="card" style={{maxWidth:760}}><h3>Time-savings estimator</h3><p className="muted">Runs per week × (minutes before − minutes after) × 52 ÷ 12 ÷ 60.</p><div className="form-grid">{[["Runs per week",runs,setRuns],["Minutes before",before,setBefore],["Minutes after",after,setAfter]].map(([l,v,s])=><div className="field" key={l as string}><label>{l as string}</label><input type="number" min="0" step="any" value={v as string} onChange={e=>(s as (v:string)=>void)(e.target.value)}/></div>)}</div>{!valid?<p role="alert">Enter zero or positive numbers.</p>:a>b?<p role="alert">This workflow takes more time; estimated savings are negative.</p>:<p aria-live="polite"><strong>{hours.toFixed(1)} hours saved per month</strong></p>}<small className="muted">Assumes 52 weeks per year and 12 months per year. This is an estimate, not a saving guarantee.</small></div></>
}
