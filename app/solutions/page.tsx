import Link from "next/link";
import {catalogue} from "@/lib/catalogue";
export const metadata={title:"Solutions",description:"Browse PW-Surge websites, business software and automations by outcome, industry or solution."};
export default function Solutions({searchParams}:{searchParams:Promise<Record<string,string|string[]|undefined>>}){return <SolutionsClient searchParams={searchParams}/>}
import {SolutionsClient} from "@/components/SolutionsClient";
