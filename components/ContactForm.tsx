"use client";
import {useRef,useState} from "react";
import {catalogue} from "@/lib/catalogue";
export function ContactForm({initialSolution="",initialRequest="Discuss a project"}:{initialSolution?:string;initialRequest?:string}){
 const solution=initialSolution,request=initialRequest;
 const [sent,setSent]=useState(false),[error,setError]=useState("");
 const [submitting,setSubmitting]=useState(false);
 const idempotencyRef=useRef("");
 async function submit(e:React.FormEvent<HTMLFormElement>){
   e.preventDefault();
   const d=new FormData(e.currentTarget);
   const name=String(d.get("name")??"").trim();
   const method=String(d.get("method")??"");
   const contact=String(d.get("contact")??"").trim();
   if(!name||!method||!contact){setError("Complete name, preferred contact method and corresponding contact detail.");return}
   setError("");
   setSubmitting(true);
   if(!idempotencyRef.current) idempotencyRef.current=crypto.randomUUID();
   const idempotencyKey=idempotencyRef.current;
   const solutionEntry=catalogue.find(o=>o.slug===d.get("solution"));
   const requestValue=String(d.get("request")??"Discuss a project");
   try{
     const response=await fetch("/api/leads",{
       method:"POST",
       headers:{"Content-Type":"application/json"},
       body:JSON.stringify({
         idempotencyKey,name,
         contactMethod:method==="Email"?"EMAIL":method==="Phone"?"PHONE":"WHATSAPP",
         email:method==="Email"?contact:undefined,
         phone:method==="Phone"||method==="WhatsApp"?contact:undefined,
         businessName:String(d.get("business")??"")||undefined,
         city:String(d.get("city")??"")||undefined,
         preferredTime:String(d.get("time")??"")||undefined,
         solutionId:solutionEntry?.id,
         solutionSlug:solutionEntry?.slug,
         requestType:requestValue==="Request a demo"?"DEMO":requestValue==="Request a quote"?"QUOTE":requestValue==="Help me choose"?"INTEREST":"DISCUSS",
         description:String(d.get("description")??"")||undefined,
         marketingConsent:d.get("marketing")==="on",
       }),
     });
     const result=await response.json();
     if(!response.ok)throw new Error(result.error||"We could not save your request.");
     setSent(true);
   }catch(cause){
     setError(cause instanceof Error?cause.message:"We could not save your request. Please retry.");
   }finally{
     setSubmitting(false);
   }
 }
 if(sent)return <div className="card" role="status" aria-live="polite"><span className="eyebrow">Enquiry saved</span><h2>Thank you. Your request is in the owner inbox.</h2><p>We will use your preferred contact method only to respond to this enquiry.</p><button className="btn ghost" onClick={()=>setSent(false)}>Edit enquiry</button></div>;
 return <form className="card" onSubmit={submit} noValidate><h2>Project enquiry</h2>{error&&<p role="alert" style={{color:"#B42318"}}>{error}</p>}<div className="form-grid"><div className="field"><label htmlFor="name">Name *</label><input id="name" name="name" autoComplete="name" required/></div><div className="field"><label htmlFor="business">Business name</label><input id="business" name="business" autoComplete="organization"/></div><div className="field"><label htmlFor="method">Preferred contact method *</label><select id="method" name="method" required defaultValue=""><option value="" disabled>Select</option><option>Email</option><option>Phone</option></select></div><div className="field"><label htmlFor="contact">Phone or email *</label><input id="contact" name="contact" required/></div><div className="field"><label htmlFor="solution">Relevant solution</label><select id="solution" name="solution" defaultValue={solution}><option value="">Help me choose</option>{catalogue.map(o=><option value={o.slug} key={o.id}>{o.title}</option>)}</select></div><div className="field"><label htmlFor="request">Request type</label><select id="request" name="request" defaultValue={request}><option>Discuss a project</option><option>Request a demo</option><option>Request a quote</option><option>Help me choose</option></select></div><div className="field"><label htmlFor="city">City</label><input id="city" name="city" autoComplete="address-level2"/></div><div className="field"><label htmlFor="time">Preferred time</label><input id="time" name="time"/></div></div><div className="field"><label htmlFor="description">Project description</label><textarea id="description" name="description" rows={5}/></div><label style={{display:"flex",gap:8,fontWeight:400}}><input type="checkbox" name="marketing" style={{width:18}}/>Send occasional marketing updates (optional and separate)</label> <p className="muted"><small>Contact details are used to respond to this enquiry. Do not include patient information, credentials or payment details.</small></p><button className="btn" type="submit" disabled={submitting}>{submitting?"Saving…":"Send enquiry"}</button></form>
}
