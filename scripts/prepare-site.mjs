import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import nextEnv from '@next/env';
import {publicationChecks} from './publication-config.mjs';
import publicConfig from '../src/data/public-config.json' with {type:'json'};
const root=resolve(import.meta.dirname,'..');
nextEnv.loadEnvConfig(root,false);
const isPublic=process.env.SITE_PUBLIC===undefined?publicConfig.isPublic:process.env.SITE_PUBLIC==='true';
if(isPublic){
  const missing=publicationChecks(process.env).filter(([,ready])=>!ready).map(([label])=>label);
  if(missing.length)throw Error('Public export refused. Complete: '+missing.join(', ')+'. Preview builds stay noindex.');
}
const pkg=JSON.parse(await readFile(resolve(root,'package.json'),'utf8'));
await writeFile(resolve(root,'public/version.json'),JSON.stringify({name:'Starbit Y website',version:pkg.version,released:'2026-12-03',siteUrl:process.env.SITE_URL||publicConfig.siteUrl,public:isPublic},null,2)+'\n');
console.log('Preparing Starbit Y '+pkg.version+(isPublic?' public export':' private/noindex preview'));
