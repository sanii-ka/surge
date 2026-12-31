import type {Metadata} from "next";
import Link from "next/link";
import {notFound} from "next/navigation";
import {catalogue} from "@/lib/catalogue";
import {SolutionDemo} from "@/components/SolutionDemo";
export function generateStaticParams(){return catalogue.map(o=>({slug:o.slug}))}
export async function generateMetadata({params}:{params:Promise<{slug:string}>}):Promise<Metadata>{const {slug}=await params;const o=catalogue.find(x=>x.slug===slug);if(!o)return {};return {title:o.title,description:o.summary,alternates:{canonical:`/solutions/${o.slug}`}}}
export default async function Solution({params}:{params:Promise<{slug:string}>}){
 const {slug}=await params,o=catalogue.find(x=>x.slug===slug);if(!o)notFound();
 const related=catalogue.filter(x=>o.related.includes(x.id));
 return <><div className="container breadcrumbs"><Link href="/">Home</Link> / <Link href="/solutions">Solutions</Link> / {o.title}</div><section className="section"><div className="container hero-grid"><div><span className="eyebrow">{o.group} · {o.type}</span><h1>{o.title}</h1><p className="lede">{o.answer}</p><div style={{display:"flex",gap:10,flexWrap:"wrap"}}><Link className="btn" href={`/contact?solution=${o.slug}&request=${o.type==="Services"?"Discuss my project":"Request a demo"}`}>{o.type==="Services"?"Discuss my project":"Request a demo"}</Link><Link className="btn secondary" href="/find-my-solution">Find my solution</Link></div></div><SolutionDemo o={o}/></div></section>
 <section className="section" style={{background:"white"}}><div className="container grid grid-2"><div><span className="eyebrow">Who it fits</span><h2>{o.fits}</h2><p>{o.problem}</p></div><div><span className="eyebrow">Short answer</span><h2>{o.summary}</h2></div></div></section>
 <section className="section"><div className="container"><span className="eyebrow">A realistic example</span><h2>What the proposed workflow looks like</h2><ol className="steps">{o.steps.map(s=><li className="step" key={s}>{s}</li>)}</ol></div></section>
 <section className="section" style={{background:"white"}}><div className="container grid grid-2"><div><h2>Proposed scope</h2><ul>{o.scope.map(x=><li key={x}>{x}</li>)}</ul><h2>What you provide</h2><ul>{o.needs.map(x=><li key={x}>{x}</li>)}</ul></div><div><h2>Cost drivers</h2><ul>{o.costDrivers.map(x=><li key={x}>{x}</li>)}</ul><h2>Limitations</h2><ul>{o.limitations.map(x=><li key={x}>{x}</li>)}</ul></div></div></section>
 <section className="section"><div className="container"><h2>Useful questions</h2><div className="faq">{o.faqs.map(([q,a])=><details key={q}><summary>{q}</summary><p>{a}</p></details>)}</div></div></section>
 <section className="section" style={{background:"white"}}><div className="container"><h2>Related solutions</h2><div className="grid grid-3">{related.map(r=><Link className="card" href={`/solutions/${r.slug}`} key={r.id}><span className="tag">{r.type}</span><h3>{r.title}</h3><p className="muted">{r.summary}</p></Link>)}</div></div></section>
 <section className="section"><div className="container"><h2>Ready to discuss this scope?</h2><p className="lede">Tell us your process and requirements. Rates are not published and final scope is agreed before delivery.</p><Link className="btn" href={`/contact?solution=${o.slug}`}>Discuss {o.title}</Link></div></section>
 </>
}
