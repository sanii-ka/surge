import type {Metadata} from "next";
import Link from "next/link";
export const metadata:Metadata={title:"Industries",description:"Explore practical website, software and automation scenarios for Indian growing businesses."};
const groups=[
 ["Retail","Track stock movements, sell online and follow up with buyers.","02,03,05"],
 ["Restaurants & cafés","Connect table orders to kitchen preparation and billing.","06,02"],
 ["Hotels & lodges","Manage room availability, stays and guest status.","07,09"],
 ["Clinics","Centralise appointments, rescheduling, queues and reminders.","10,09"],
 ["Real estate","Qualify project enquiries, arrange visits and present plots.","11,12"],
 ["General business operations","Make enquiries, approvals and repetitive work visible.","01,04,05,08"]
];
export default function Page(){
 const slugs=["","business-websites","retail-inventory","ecommerce","procurement","crm-lead-generation","resto-order","hotel-management","workflow-automation","whatsapp-automation","clinic-appointments","real-estate-leads","plot-planning-3d"];
 return <>
  <section className="section"><div className="container"><span className="eyebrow">By industry</span><h1>Start with the operation, not a feature list.</h1><p className="lede">Each scenario links to the same catalogue, with proposed scope and limitations clearly stated.</p></div></section>
  <section className="section" style={{background:"white"}}><div className="container grid grid-2">
   {groups.map(([h,p,ids]) => <article className="card accent" key={h}>
    <h2>{h}</h2><p>{p}</p>
    <div style={{display:"flex",gap:8,flexWrap:"wrap"}}>
     {ids.split(",").map(id => <Link className="btn secondary" href={`/solutions/${slugs[Number(id)]}`} key={id}>View solution {id}</Link>)}
    </div>
   </article>)}
  </div></section>
 </>;
}
