"use client";
import {useState} from "react";
import type {Offering} from "@/lib/catalogue";
export function SolutionDemo({o}:{o:Offering}){
 const [step,setStep]=useState(0);
 const labels:{[key:string]:string[]}={
  website:["Service page","Work evidence","Enquiry"],retail:["Stock 12","Sale 3","Stock 9"],ecommerce:["Browse","Add to cart","Track order"],procurement:["Request","Compare quotes","Approve"],crm:["Lead captured","Owner assigned","Follow-up"],resto:["Table 4","Kitchen ticket","Preparing"],hotel:["Room available","Reservation","Guest checked in"],automation:["Form submitted","Approval routed","Report updated"],whatsapp:["Question received","Routine answer","Person handoff"],clinic:["Slot selected","Appointment confirmed","Queue updated"],property:["Project enquiry","Buyer qualified","Site visit scheduled"],plot:["Supplied concept","Plot information","3D view"]
 };
 const items=labels[o.demo]||o.steps.slice(0,3);
 return <div className="visual"><span className="tag" style={{background:"rgba(255,255,255,.12)",color:"white"}}>Sample workflow · {o.title}</span><h2 style={{marginTop:18}}>See the proposed route</h2><div className="visual-line"/><div className="visual-stage" aria-live="polite">{items.map((x,i)=><div className="visual-node" key={x} style={{borderColor:i<=step?"var(--gold)":undefined}}><strong>{x}</strong><small>{i<step?"Complete":i===step?"Current":"Next"}</small></div>)}</div><p style={{marginTop:24}}>{step===items.length-1?"Workflow example complete.":"Move through the example without submitting data."}</p><div style={{display:"flex",gap:8}}><button className="btn" onClick={()=>setStep(step===items.length-1?0:step+1)}>{step===items.length-1?"Reset":"Next step"}</button><button className="btn ghost" style={{color:"white",borderColor:"#72849A"}} onClick={()=>setStep(0)}>Reset</button></div></div>
}
