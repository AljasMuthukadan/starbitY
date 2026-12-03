import {GameCard} from '@/components/game-card';
import {games} from '@/data/games';
import {pageMetadata,BreadcrumbsData} from '@/lib/seo';
export const metadata=pageMetadata('Our games','Explore games from Starbit Y, starting with the arcade racer Rollo Racer.','/games/');
export default function Games(){return <div className="section-wrap collection-page"><header className="page-heading"><p className="eyebrow">STARBIT Y GAMES</p><h1>Find your next<br/><em>one more go.</em></h1><p>Different worlds. The same spark of play.</p></header><div className="games-list">{games.map(game=><GameCard key={game.slug} game={game} featured/>)}</div><p className="collection-note">This is where our next games will live. For now, meet Rollo Racer.</p><BreadcrumbsData items={[{name:'Home',path:'/'},{name:'Games',path:'/games/'}]}/></div>;}
