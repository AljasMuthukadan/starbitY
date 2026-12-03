import Link from 'next/link';
import Image from 'next/image';
import {BrandMark} from '@/components/brand';
import {SectionHeading} from '@/components/shell';
import {GameCard} from '@/components/game-card';
import {games} from '@/data/games';
import {site} from '@/data/site';
import {pageMetadata,StructuredData} from '@/lib/seo';
export const metadata=pageMetadata('Independent game studio','Meet Starbit Y. Discover Rollo Racer and the playful worlds we are building.','/');
export default function Home(){return <>
  <section className="studio-hero section-wrap"><div className="studio-hero-copy"><p className="eyebrow"><span className="spark-dot"/>INDEPENDENT GAME STUDIO</p><h1>A little spark.<br/><em>A big adventure.</em></h1><p>We build playful worlds for curious players.<br className="desktop-break"/> The kind that make you say, “one more go.”</p><div className="hero-actions"><Link href="/games/" className="button button-cream">Explore our games</Link><Link href="/about/" className="quiet-link">Meet Starbit Y</Link></div></div>
  <div className="studio-hero-visual" aria-hidden="true"><div className="orbital orbital-one"/><div className="orbital orbital-two"/><div className="star-aura"/><BrandMark className="hero-brand-mark"/><i className="tiny-star star-one"/><i className="tiny-star star-two"/><i className="tiny-star star-three"/><span className="hero-caption">A NEW WORLD STARTS WITH A SPARK.</span><span className="pixel pixel-one"/><span className="pixel pixel-two"/></div></section>
  <div className="studio-line"><span>CURIOUS WORLDS</span><b>✦</b><span>PLAYFUL DETAILS</span><b>✦</b><span>ONE MORE GO</span></div>
  <section className="section-wrap games-feature"><div className="section-header"><SectionHeading eyebrow="THE GAMES WE MAKE" title="Your next adventure."/><Link href="/games/" className="quiet-link">All games</Link></div><GameCard game={games[0]!} featured/></section>
  <section className="section-wrap studio-about"><div className="about-visual"><BrandMark/><span className="pixel-pattern" aria-hidden="true"/></div><div><p className="eyebrow">THE STUDIO</p><h2>Small details.<br/>Lasting little moments.</h2><p>Starbit Y is an independent game studio. We care about readable worlds, expressive details and games that feel good to come back to.</p><p>Our first stop is Rollo Racer: themed roads, a growing garage and the simple joy of finding your line.</p><Link href="/about/" className="quiet-link">More about Starbit Y</Link></div></section>
  <section className="section-wrap contact-callout"><p className="eyebrow">LET’S CONNECT</p><h2>Have something in mind?</h2><p>Game questions, ideas or a conversation about what comes next.</p><Link href="/contact/" className="button button-outline">Get in touch</Link></section>
  <StructuredData data={{'@context':'https://schema.org','@type':'WebSite',name:'Starbit Y',url:site.url,description:site.description}}/>
</>;}
