import nextEnv from '@next/env';
import {resolve} from 'node:path';
import {publicationChecks} from './publication-config.mjs';
nextEnv.loadEnvConfig(resolve(import.meta.dirname,'..'),false);
const results=publicationChecks(process.env);
for(const [label,pass]of results)console.log(`${pass?'READY':'PENDING'}: ${label}`);
console.log('Also verify hosting retention/privacy text, real store link, public URLs and app-ads.txt before Google submission. No emails, domain, reviews or store approval are invented.');
if(process.argv.includes('--strict')&&results.some(([,pass])=>!pass))process.exitCode=1;
