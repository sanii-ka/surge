import type {Metadata} from "next";
import {Finder} from "@/components/Finder";
import {ToolsWidgets} from "@/components/ToolsWidgets";
export const metadata:Metadata={title:"Tools",description:"Find a solution, compare offerings and estimate time savings locally."};
export default function Page(){return <><section className="section"><div className="container"><span className="eyebrow">Local, no-contact tools</span><h1>Plan the next practical step.</h1><p className="lede">These tools run in your browser. They do not save personal information or gate results behind a form.</p></div></section><section className="section" style={{background:"white"}}><div className="container"><h2>Compare up to three offerings</h2><ToolsWidgets/></div></section><section className="section"><div className="container" style={{maxWidth:760}}><h2>Find my solution</h2><Finder/></div></section></>}
