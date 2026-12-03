import Image from 'next/image';
import Link from 'next/link';
import type {Game} from '@/data/games';
import {gamePath} from '@/data/games';
export function GameCard({game,featured=false}:{game:Game;featured?:boolean}){return <article className={`game-card ${featured?'game-card-featured':''}`}>
  <Link href={gamePath(game.slug)} className="game-card-art" aria-label={`Explore ${game.name}`}><Image src={game.artwork} alt="A white Rollo Racer car drifting beneath a red gate on a cherry-blossom road" width={1200} height={1200} sizes="(max-width: 740px) 100vw, 55vw"/><span className="game-art-label">{game.platform} · ARCADE RACING</span></Link>
  <div className="game-card-copy"><p className="eyebrow">OUR FIRST GAME</p><h3>{game.name}</h3><p className="game-tagline">{game.tagline}</p><p>{game.description}</p><span className="release-status"><i/>{game.status}</span><Link className="button button-red" href={gamePath(game.slug)}>Explore the game</Link><div className="game-card-links"><Link href={`${gamePath(game.slug)}support/`}>Player support</Link><Link href={`${gamePath(game.slug)}privacy/`}>Game privacy</Link></div></div>
</article>;}
