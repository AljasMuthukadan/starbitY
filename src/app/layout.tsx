import type {Metadata} from 'next';
import localFont from 'next/font/local';
import {Header,Footer} from '@/components/shell';
import {site,absoluteUrl} from '@/data/site';
import {StructuredData} from '@/lib/seo';
import './globals.css';
const body=localFont({src:[{path:'../fonts/barlow-400.woff2',weight:'400'},{path:'../fonts/barlow-600.woff2',weight:'600'}],variable:'--font-body',display:'swap'});
const display=localFont({src:'../fonts/barlow-display.woff2',weight:'700',variable:'--font-display',display:'swap'});
export const metadata:Metadata={metadataBase:new URL(site.url),title:{default:'Starbit Y · Independent game studio',template:'%s · Starbit Y'},description:site.description,applicationName:'Starbit Y',icons:{icon:[{url:'/brand/favicon.svg',type:'image/svg+xml'},{url:'/brand/favicon-32.png',sizes:'32x32',type:'image/png'}],apple:'/brand/apple-touch-icon.png'},robots:{index:site.public,follow:site.public},formatDetection:{telephone:false},openGraph:{type:'website',locale:'en_US',siteName:site.name,title:site.name,description:site.description,url:site.url,images:[{url:'/images/og-studio.png',width:1200,height:630}]},twitter:{card:'summary_large_image',title:site.name,description:site.description,images:['/images/og-studio.png']}};
export default function RootLayout({children}:{children:React.ReactNode}){return <html lang="en" className={`${body.variable} ${display.variable}`}><body><a className="skip-link" href="#main">Skip to content</a><Header/><main id="main">{children}</main><Footer/><StructuredData data={{'@context':'https://schema.org','@type':'Organization',name:site.name,url:site.url,logo:absoluteUrl('/brand/logo-mark.svg'),description:site.description,...(site.contactEmail?{email:site.contactEmail}:{}),sameAs:[site.instagram,site.youtube].filter(Boolean)}}/></body></html>;}
