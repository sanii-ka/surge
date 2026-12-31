import Link from "next/link";
export function Footer(){
  const links=[["Solutions","/solutions"],["Industries","/industries"],["Tools","/tools"],["Guides","/guides"],["About","/about"],["Contact","/contact"],["Privacy","/privacy"],["Terms","/terms"]];
  return <footer className="footer"><div className="container footer-grid">
    <div><strong style={{fontSize:"1.35rem"}}><span style={{color:"#84A6FF"}}>PW</span>-Surge Technologies</strong><p style={{color:"#D9E3EF",maxWidth:"35ch"}}>Building Tomorrow’s Digital Businesses</p></div>
    {[[links[0],links[1],links[2]],[links[3],links[4],links[5]],[links[6],links[7]]].map((g,i)=><div key={i}>{g.map(([t,h])=><p key={h}><Link href={h}>{t}</Link></p>)}</div>)}
    </div><div className="container"><small>© {new Date().getFullYear()} PW-Surge Technologies. Public website foundation.</small></div></footer>
}
