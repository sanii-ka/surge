"use client";
import {useState} from "react";
import Link from "next/link";
const modes={
  resto:{title:"Resto Order",link:"/solutions/resto-order",steps:["Table 4","Kitchen ticket","Bill"],states:["Ready to order","Order sent","Preparing"]},
  retail:{title:"Retail stock",link:"/solutions/retail-inventory",steps:["Stock 12","Sale 3","Stock 9"],states:["Receive stock","Record sale","Updated"]},
  property:{title:"Property enquiry",link:"/solutions/real-estate-leads",steps:["New enquiry","Qualify","Site visit"],states:["New","Ready to follow up","Site visit scheduled"]}
};
export function WorkflowPreview(){
 const [mode,setMode]=useState<keyof typeof modes>("resto");
 const [step,setStep]=useState(0);
 const m=modes[mode];
 const keys=Object.keys(modes) as Array<keyof typeof modes>;
 function change(next:keyof typeof modes){setMode(next);setStep(0)}
 return (
  <div className="visual" aria-label={`${m.title} sample workflow`}>
   <span className="tag" style={{background:"rgba(255,255,255,.12)",color:"white"}}>Sample workflow</span>
   <h2 style={{marginTop:18,fontSize:"1.65rem"}}>{m.title}</h2>
   <div className="visual-line" />
   <div className="visual-stage" aria-live="polite">
    {m.steps.map((x,i)=><div className="visual-node" key={x} style={{borderColor:i<=step?"var(--gold)":undefined}}><strong>{x}</strong><small>{i<=step?m.states[i]: "Waiting"}</small></div>)}
   </div>
   <p style={{marginTop:24}}>{m.states[step]} · {step===2?"Workflow complete":"Next step available"}</p>
   <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
    <button className="btn" onClick={()=>setStep(step===2?0:step+1)}>{step===2?"Reset workflow":"Move to next step"}</button>
    <button className="btn ghost" style={{color:"white",borderColor:"#72849A"}} onClick={()=>setStep(0)}>Reset</button>
   </div>
   <div style={{display:"flex",gap:14,marginTop:24,flexWrap:"wrap"}}>
    {keys.map(k=><button key={k} onClick={()=>change(k)} aria-pressed={k===mode} style={{color:"white",background:"transparent",border:0,borderBottom:k===mode?"2px solid var(--gold)":"2px solid transparent",padding:"6px 0",cursor:"pointer"}}>{modes[k].title}</button>)}
   </div>
   <p style={{marginTop:18}}><Link href={m.link} style={{textDecoration:"underline"}}>Explore {m.title} →</Link></p>
  </div>
 );
}
