import type {MetadataRoute} from 'next';
import {site,absoluteUrl} from '@/data/site';
import {games,gamePath} from '@/data/games';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{if(!site.public)return [];return ['/','/games/','/about/','/contact/','/privacy/',...games.flatMap(({slug})=>[gamePath(slug),`${gamePath(slug)}privacy/`,`${gamePath(slug)}support/`])].map(path=>({url:absoluteUrl(path),lastModified:new Date(site.updated),changeFrequency:path.includes('privacy')?'yearly':'monthly',priority:path==='/'?1:path==='/games/'?.9:path.includes('/privacy/')?.3:.7}));}
