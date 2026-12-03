import {copyFile,readdir,readFile,stat} from 'node:fs/promises';
import {resolve,join} from 'node:path';

// Next's Windows static exporter can write segment-prefetch filenames as nested
// directories. The browser requests their dot-separated form. Keep the original
// output and add matching files; on correctly generated exports this is a no-op.
// Upstream: https://github.com/vercel/next.js/issues/85374
const out=resolve(import.meta.dirname,'../out');
let aliases=0;
async function flatten(directory,parent,parts){
 for(const entry of await readdir(directory,{withFileTypes:true})){
  const source=join(directory,entry.name),segments=[...parts,entry.name];
  if(entry.isDirectory()){await flatten(source,parent,segments);continue;}
  if(!entry.isFile()||!entry.name.endsWith('.txt'))continue;
  const target=join(parent,segments.join('.'));
  const existing=await stat(target).catch(()=>null);
  if(existing){if(!Buffer.from(await readFile(target)).equals(await readFile(source)))throw Error('Conflicting static segment output: '+target);}
  else{await copyFile(source,target);aliases++;}
 }
}
async function walk(directory){
 for(const entry of await readdir(directory,{withFileTypes:true})){
  if(!entry.isDirectory())continue;
  const path=join(directory,entry.name);
  if(entry.name.startsWith('__next.'))await flatten(path,directory,[entry.name]);
  else await walk(path);
 }
}
await walk(out);
console.log(`Static export prepared; ${aliases} Windows segment-path aliases added.`);
