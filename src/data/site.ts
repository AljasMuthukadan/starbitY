import publicConfig from './public-config.json';
const email = (value?: string) => value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : '';
const contactEmail = email(process.env.CONTACT_EMAIL) || publicConfig.contactEmail;
function publicUrl(value?: string) {
  try { const url=new URL(value??'');return url.protocol==='https:'&&!url.username&&!url.password?url.href:''; }catch{return '';}
}
export const site = {
  name: 'Starbit Y',
  description: 'Starbit Y is an independent game studio. Discover Rollo Racer, explore our games and find player support.',
  url: publicUrl(process.env.SITE_URL) || publicConfig.siteUrl,
  domainConfigured: !!(publicUrl(process.env.SITE_URL) || publicUrl(publicConfig.siteUrl)),
  public: process.env.SITE_PUBLIC === undefined ? publicConfig.isPublic : process.env.SITE_PUBLIC === 'true',
  contactEmail,
  supportEmail: email(process.env.SUPPORT_EMAIL) || contactEmail,
  privacyEmail: email(process.env.PRIVACY_EMAIL) || email(process.env.SUPPORT_EMAIL) || contactEmail,
  hostingProvider: process.env.HOSTING_PROVIDER?.trim() || publicConfig.hostingProvider,
  hostingPrivacyUrl: publicUrl(process.env.HOSTING_PRIVACY_URL) || publicConfig.hostingPrivacyUrl,
  hostingRetention: process.env.HOSTING_DATA_RETENTION?.trim() || publicConfig.hostingRetention,
  instagram: publicUrl(process.env.INSTAGRAM_URL),
  youtube: publicUrl(process.env.YOUTUBE_URL),
  updated: '2026-12-03',
};
export const absoluteUrl=(path:string)=>new URL(path,site.url).href;
