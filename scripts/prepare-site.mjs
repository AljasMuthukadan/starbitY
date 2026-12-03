import {readFile,writeFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import nextEnv from '@next/env';
import {publicationChecks} from './publication-config.mjs';
const root=resolve(import.meta.dirname,'..');
nextEnv.loadEnvConfig(root,false);
if(process.env.SITE_PUBLIC==='true'){
  const missing=publicationChecks(process.env).filter(([,ready])=>!ready).map(([label])=>label);
  if(missing.length)throw Error('Public export refused. Complete: '+missing.join(', ')+'. Preview builds stay noindex.');
}
const pkg=JSON.parse(await readFile(resolve(root,'package.json'),'utf8'));
await writeFile(resolve(root,'public/version.json'),JSON.stringify({name:'Starbit Y website',version:pkg.version,released:'2026-12-02'},null,2)+'\n');
console.log('Preparing Starbit Y '+pkg.version+(process.env.SITE_PUBLIC==='true'?' public export':' private/noindex preview'));
