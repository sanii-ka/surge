"use client";
import {useEffect,useState} from "react";

export function TrackingPreferences(){
 const [enabled,setEnabled]=useState(false);
 useEffect(()=>setEnabled(localStorage.getItem("pw-tracking-consent")==="granted"),[]);
 function update(value:boolean){
   localStorage.setItem("pw-tracking-consent",value?"granted":"denied");
   setEnabled(value);
 }
 return <div className="card" aria-live="polite"><h2>Optional first-party analytics</h2><p>Status: <strong>{enabled?"Enabled":"Disabled"}</strong></p><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><button className="btn" onClick={()=>update(true)}>Enable analytics</button><button className="btn ghost" onClick={()=>update(false)}>Disable analytics</button></div><p className="muted">Disabling analytics does not prevent an enquiry. No names, phone numbers, email addresses or message contents are sent to analytics.</p></div>;
}
