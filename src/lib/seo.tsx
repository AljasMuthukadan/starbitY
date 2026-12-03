import type {Metadata} from 'next';
import {site,absoluteUrl} from '@/data/site';
export function pageMetadata(title:string,description:string,path:string,image='/images/og-studio.png'):Metadata {
  return {title:{absolute:path==='/'?`Starbit Y · ${title}`:`${title} · Starbit Y`},description,alternates:{canonical:absoluteUrl(path)},
    openGraph:{title:`${title} · Starbit Y`,description,url:absoluteUrl(path),siteName:site.name,type:'website',locale:'en_US',images:[{url:absoluteUrl(image),width:1200,height:630,alt:title}]},
    twitter:{card:'summary_large_image',title,description,images:[absoluteUrl(image)]},
    robots:{index:site.public,follow:site.public},
  };
}
export function StructuredData({data}:{data:Record<string,unknown>}) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(data).replace(/</g,'\\u003c')}}/>;
}
export function BreadcrumbsData({items}:{items:{name:string;path:string}[]}) {
  return <StructuredData data={{'@context':'https://schema.org','@type':'BreadcrumbList',itemListElement:items.map((item,index)=>({'@type':'ListItem',position:index+1,name:item.name,item:absoluteUrl(item.path)}))}}/>;
}
