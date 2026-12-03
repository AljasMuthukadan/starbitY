import {isIP} from 'node:net';
import publicConfig from '../src/data/public-config.json' with {type:'json'};
const email=value=>!!value&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const https=(value,rootOnly=false)=>{
 try{const u=new URL(value??'');return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&(!rootOnly||u.pathname==='/')&&!isIP(u.hostname.replace(/^\[|\]$/g,''))&&!/^(localhost|example\.)|\.(localhost|invalid|test|example|local|internal)$/.test(u.hostname);}catch{return false;}
};
const reviewedText=value=>typeof value==='string'&&value.trim().length>=12&&!/\b(pending|tbd|to be confirmed)\b/i.test(value);
export function publicationChecks(env){
 const contact=env.CONTACT_EMAIL||publicConfig.contactEmail;
 return [
  ['HTTPS website address (assigned host address or custom domain)',https(env.SITE_URL||publicConfig.siteUrl,true)],
  ['General contact email',email(contact)],
  ['Support email',email(env.SUPPORT_EMAIL||contact)],
  ['Privacy email',email(env.PRIVACY_EMAIL||env.SUPPORT_EMAIL||contact)],
  ['Hosting provider',!!(env.HOSTING_PROVIDER?.trim()||publicConfig.hostingProvider)],
  ['Hosting privacy URL',https(env.HOSTING_PRIVACY_URL||publicConfig.hostingPrivacyUrl)],
  ['Reviewed hosting retention description',reviewedText(env.HOSTING_DATA_RETENTION||publicConfig.hostingRetention)],
  ['Public indexing intentionally enabled',env.SITE_PUBLIC===undefined?publicConfig.isPublic:env.SITE_PUBLIC==='true'],
 ];
}
