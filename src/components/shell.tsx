import Link from 'next/link';
import {BrandMark} from './brand';
import {site} from '@/data/site';
const navigation=[['Games','/games/'],['About','/about/'],['Contact','/contact/']] as const;
export function Header(){return <>
  {!site.public&&<div className="preview-strip">WEBSITE PREVIEW <span>Public contact and domain are being prepared.</span></div>}
  <header className="site-header"><Link href="/" className="brand" aria-label="Starbit Y home"><BrandMark/><span>Starbit Y</span></Link>
    <nav className="desktop-navigation" aria-label="Main navigation">{navigation.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav>
    <details className="mobile-navigation"><summary aria-label="Open navigation"><i/><i/></summary><nav aria-label="Mobile navigation">{navigation.map(([label,href])=><Link key={href} href={href}>{label}</Link>)}</nav></details>
  </header></>;}
export function Footer(){return <footer className="site-footer"><div className="footer-main"><div><Link href="/" className="brand"><BrandMark/><span>Starbit Y</span></Link><p>A little spark.<br/>A world worth playing.</p></div><nav aria-label="Footer navigation"><Link href="/games/">Our games</Link><Link href="/about/">About the studio</Link><Link href="/contact/">Get in touch</Link></nav><nav aria-label="Legal and support"><Link href="/privacy/">Website privacy</Link><Link href="/games/rollo-racer/privacy/">Rollo Racer privacy</Link><Link href="/games/rollo-racer/support/">Player support</Link>{site.instagram&&<a href={site.instagram} rel="noopener noreferrer">Instagram</a>}{site.youtube&&<a href={site.youtube} rel="noopener noreferrer">YouTube</a>}</nav></div><div className="footer-bottom"><span>© 2026 Starbit Y</span><span>Made for the next adventure.</span></div></footer>;}
export function SectionHeading({eyebrow,title,description}:{eyebrow:string;title:string;description?:string}){return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2>{title}</h2>{description&&<p>{description}</p>}</div>;}
