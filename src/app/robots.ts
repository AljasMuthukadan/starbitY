import type {MetadataRoute} from 'next';
import {site,absoluteUrl} from '@/data/site';
export const dynamic='force-static';
export default function robots():MetadataRoute.Robots{return site.public?{rules:{userAgent:'*',allow:'/'},sitemap:absoluteUrl('/sitemap.xml')}:{rules:{userAgent:'*',disallow:'/'}};}
