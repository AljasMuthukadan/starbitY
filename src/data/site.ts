const email = (value?: string) => value && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) ? value : '';
function publicUrl(value?: string) {
  try { const url=new URL(value??'');return url.protocol==='https:'&&!url.username&&!url.password?url.href:''; }catch{return '';}
}
export const site = {
  name: 'Starbit Y',
  description: 'Starbit Y is an independent game studio. Discover Rollo Racer, explore our games and find player support.',
  url: publicUrl(process.env.SITE_URL) || 'https://starbit-y-studio.youngaspen4096.chatgpt.site/',
  domainConfigured: !!publicUrl(process.env.SITE_URL),
  public: process.env.SITE_PUBLIC === 'true',
  contactEmail: email(process.env.CONTACT_EMAIL),
  supportEmail: email(process.env.SUPPORT_EMAIL) || email(process.env.CONTACT_EMAIL),
  privacyEmail: email(process.env.PRIVACY_EMAIL) || email(process.env.SUPPORT_EMAIL) || email(process.env.CONTACT_EMAIL),
  hostingProvider: process.env.HOSTING_PROVIDER?.trim() || '',
  hostingPrivacyUrl: publicUrl(process.env.HOSTING_PRIVACY_URL),
  hostingRetention: process.env.HOSTING_DATA_RETENTION?.trim() || '',
  instagram: publicUrl(process.env.INSTAGRAM_URL),
  youtube: publicUrl(process.env.YOUTUBE_URL),
  updated: '2026-12-02',
};
export const absoluteUrl=(path:string)=>new URL(path,site.url).href;
