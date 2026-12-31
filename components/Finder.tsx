"use client";
import {useMemo,useState} from "react";
import Link from "next/link";
import {catalogue} from "@/lib/catalogue";
type Answers={industry:string;goal:string;bottleneck:string};
const rules:[string,string,string,string][]=[
 ["service enquiries","service enquiries","follow-up","01"],
 ["retail","stock","purchasing","02"],
 ["retail","online store","payments","03"],
 ["general","vendor approvals","approvals","04"],
 ["general","follow-up","missed callbacks","05"],
 ["restaurant","table ordering","kitchen","06"],
 ["hotel","room availability","availability","07"],
 ["general","repetitive work","copying","08"],
 ["general","common questions","whatsapp","09"],
 ["clinic","appointments","clashes","10"],
 ["real estate","site visits","leads","11"],
 ["real estate","plot layout","buyers","12"]
];
export function Finder(){
 const [step,setStep]=useState(0),[a,setA]=useState<Answers>({industry:"",goal:"",bottleneck:""});
 const [done,setDone]=useState(false);
 const rec=useMemo(()=>{
  const text=`${a.industry} ${a.goal} ${a.bottleneck}`.toLowerCase();
  const exact=rules.find(r=>text.includes(r[0])&&text.includes(r[1])&&text.includes(r[2]));
  return catalogue.find(o=>o.id=== (exact?.[3] || (text.includes("room")?"07":text.includes("restaurant")||text.includes("table")?"06":text.includes("stock")?"02":text.includes("online")?"03":"01")));
 },[a]);
 const q=[
  {title:"What kind of business are you?",choices:["A local service business","A shop or retail seller","A restaurant or café","A hotel or lodge","A clinic","A real estate business","Another general business"]},
  {title:"What is your main goal?",choices:["Service enquiries","Track stock","Sell online","Approve purchases","Improve follow-up","Table orders for the kitchen","Room availability","Automate repetitive work","Answer common WhatsApp questions","Manage appointments","Qualify property leads","Show a plot layout"]},
  {title:"What is causing the biggest bottleneck?",choices:["Missed callbacks","Stock is hard to track","Purchasing needs approval","Kitchen orders arrive late","Room availability is unclear","I copy responses into reports","Repeated WhatsApp questions","Appointment clashes","Property leads go cold","Buyers cannot understand the layout","General follow-up"]}
 ];
 function setChoice(v:string){setA({...a,[["industry","goal","bottleneck"][step]]:v})}
 function next(){if(step<2){setStep(step+1)}else setDone(true)}
 function reset(){setStep(0);setA({industry:"",goal:"",bottleneck:""});setDone(false)}
 if(done&&rec)return <div className="card" aria-live="polite"><span className="eyebrow">Recommended first match</span><h2>{rec.title}</h2><p>{rec.title} fits because you want {a.goal.toLowerCase()} and {a.bottleneck.toLowerCase()}.</p><p className="muted">The next step is to review the scope and discuss it with your team.</p><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><Link className="btn" href={`/solutions/${rec.slug}`}>View {rec.title}</Link><Link className="btn secondary" href={`/contact?solution=${rec.slug}`}>Prefill an enquiry</Link><button className="btn ghost" onClick={reset}>Start again</button></div></div>;
 return <div className="card"><div style={{display:"flex",justifyContent:"space-between"}}><span className="eyebrow">Solution finder · {step+1} of 3</span><button onClick={reset} className="btn ghost">Reset</button></div><h2>{q[step].title}</h2><fieldset style={{border:0,padding:0,margin:"20px 0"}}><legend style={{position:"absolute",clip:"rect(0 0 0 0)"}}>Choose one answer</legend><div className="grid grid-2">{q[step].choices.map(c=>{const selected=a[(["industry","goal","bottleneck"] as const)[step]]===c;return <button key={c} className={`btn ${selected?"":"ghost"}`} aria-pressed={selected} onClick={()=>setChoice(c)}>{c}</button>})}</div></fieldset><div style={{display:"flex",gap:10}}>{step>0&&<button className="btn ghost" onClick={()=>setStep(step-1)}>Back</button>}<button className="btn" disabled={!a[(["industry","goal","bottleneck"] as const)[step]]} onClick={next}>{step===2?"Show recommendation":"Next"}</button><button className="btn ghost" onClick={()=>{setChoice("General");next()}}>Skip</button></div></div>
}
