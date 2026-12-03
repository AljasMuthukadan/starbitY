export interface Game {
  slug: string; name: string; tagline: string; description: string;
  platform: string; status: string; artwork: string; icon: string;
}
export const games: readonly Game[] = [{
  slug:'rollo-racer', name:'Rollo Racer', tagline:'Your line. Your garage.',
  description:'Find the gap, collect Rollo Coins and make the next drive your own. An arcade racing game with themed roads, traffic, hazards and a growing garage.',
  platform:'Android', status:'Preparing for Google Play',
  artwork:'/images/rollo-racer/sakura.webp', icon:'/images/rollo-racer/icon.webp',
}];
export const getGame=(slug:string)=>games.find(game=>game.slug===slug);
export const gamePath=(slug:string)=>`/games/${slug}/`;
