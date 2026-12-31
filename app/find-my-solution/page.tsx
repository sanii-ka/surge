import type {Metadata} from "next";
import {Finder} from "@/components/Finder";
export const metadata:Metadata={title:"Find my solution",description:"Answer three short questions to see a practical solution match."};
export default function Page(){return <section className="section"><div className="container" style={{maxWidth:760}}><span className="eyebrow">Three short questions</span><h1>Find my solution</h1><p className="lede">No email or account required. Your answers stay in memory until you choose to send an enquiry.</p><Finder/></div></section>}
