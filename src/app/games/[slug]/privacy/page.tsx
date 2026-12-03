import {notFound} from 'next/navigation';
import {games,getGame,gamePath} from '@/data/games';
import {GamePrivacy} from '@/components/game-privacy';
import {pageMetadata} from '@/lib/seo';
export const dynamicParams=false;
export const generateStaticParams=()=>games.map(({slug})=>({slug}));
export async function generateMetadata({params}:{params:Promise<{slug:string}>}){const game=getGame((await params).slug);return game?pageMetadata(`${game.name} privacy policy`,'How Rollo Racer handles local progress, offline play, age selection and advertising.',`${gamePath(game.slug)}privacy/`):{};}
export default async function GamePrivacyPage({params}:{params:Promise<{slug:string}>}){if((await params).slug!=='rollo-racer')notFound();return <GamePrivacy/>;}
