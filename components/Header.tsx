"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

export function Header() {
  const [open,setOpen]=useState(false);
  const path=usePathname();
  const nav=[["Solutions","/solutions"],["Industries","/industries"],["Tools","/tools"],["About","/about"],["Contact","/contact"]];
  return (
    <header style={{background:"white",borderBottom:"1px solid var(--line)",position:"sticky",top:0,zIndex:20}}>
      <div className="container" style={{display:"flex",alignItems:"center",justifyContent:"space-between",minHeight:72,gap:20}}>
        <Link href="/" aria-label="PW-Surge Technologies home" style={{fontWeight:900,letterSpacing:"-.03em",fontSize:"1.15rem"}}><span style={{color:"var(--blue)"}}>PW</span>-Surge<span style={{color:"var(--gold)"}}>↗</span></Link>
        <button className="btn ghost header-menu" aria-expanded={open} aria-controls="main-nav" onClick={()=>setOpen(!open)}>Menu</button>
        <nav id="main-nav" aria-label="Primary" className={open?"nav open":"nav"}>
          {nav.map(([label,href])=><Link key={href} href={href} aria-current={path===href?"page":undefined}>{label}</Link>)}
          <Link className="btn" href="/contact" data-analytics-action="nav-discuss" data-analytics-placement="header">Discuss a project</Link>
        </nav>
      </div>
    </header>
  );
}
