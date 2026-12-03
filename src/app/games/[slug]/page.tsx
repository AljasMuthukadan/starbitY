import {notFound} from 'next/navigation';
import {games,getGame,gamePath} from '@/data/games';
import {GameDetail} from '@/components/game-detail';
import {pageMetadata} from '@/lib/seo';
export const dynamicParams=false;
export const generateStaticParams=()=>games.map(({slug})=>({slug}));
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const game=getGame((await params).slug);return game?pageMetadata(game.name,game.description,gamePath(game.slug),'/images/og-rollo-racer.png'):{};}
export default async function GamePage({params}:{params:Promise<{slug:string}>}){const game=getGame((await params).slug);if(!game)notFound();return <GameDetail game={game}/>;}
