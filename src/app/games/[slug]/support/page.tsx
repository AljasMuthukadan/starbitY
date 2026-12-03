import {notFound} from 'next/navigation';
import {games,getGame,gamePath} from '@/data/games';
import {GameSupport} from '@/components/game-support';
import {pageMetadata} from '@/lib/seo';
export const dynamicParams=false;
export const generateStaticParams=()=>games.map(({slug})=>({slug}));
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const game=getGame((await params).slug);return game?pageMetadata(`${game.name} support`,'Help with offline racing, daily rewards, unavailable ads and local progress.',`${gamePath(game.slug)}support/`):{};}
export default async function GameSupportPage({params}:{params:Promise<{slug:string}>}){if((await params).slug!=='rollo-racer')notFound();return <GameSupport/>;}
