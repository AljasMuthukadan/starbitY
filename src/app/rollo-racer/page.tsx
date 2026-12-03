import {GameDetail} from '@/components/game-detail';
import {games} from '@/data/games';
import {pageMetadata} from '@/lib/seo';
export const metadata=pageMetadata('Rollo Racer',games[0]!.description,'/games/rollo-racer/','/images/og-rollo-racer.png');
export default function LegacyGame(){return <GameDetail game={games[0]!}/>;}
