import {isIP} from 'node:net';
const email=value=>!!value&&/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
const https=(value,rootOnly=false)=>{
 try{const u=new URL(value??'');return u.protocol==='https:'&&!u.username&&!u.password&&!u.search&&!u.hash&&(!rootOnly||u.pathname==='/')&&!isIP(u.hostname.replace(/^\[|\]$/g,''))&&!/^(localhost|example\.)|\.(localhost|invalid|test|example|local|internal)$/.test(u.hostname);}catch{return false;}
};
const reviewedText=value=>typeof value==='string'&&value.trim().length>=12&&!/\b(pending|tbd|to be confirmed)\b/i.test(value);
export function publicationChecks(env){
 return [
  ['HTTPS company domain',https(env.SITE_URL,true)],
  ['General contact email',email(env.CONTACT_EMAIL)],
  ['Support email',email(env.SUPPORT_EMAIL||env.CONTACT_EMAIL)],
  ['Privacy email',email(env.PRIVACY_EMAIL||env.SUPPORT_EMAIL||env.CONTACT_EMAIL)],
  ['Hosting provider',!!env.HOSTING_PROVIDER?.trim()],
  ['Hosting privacy URL',https(env.HOSTING_PRIVACY_URL)],
  ['Reviewed hosting retention description',reviewedText(env.HOSTING_DATA_RETENTION)],
  ['Public indexing intentionally enabled',env.SITE_PUBLIC==='true'],
 ];
}
