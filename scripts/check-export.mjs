import assert from 'node:assert/strict';
import {mkdir,readFile,writeFile,stat} from 'node:fs/promises';
import {resolve,sep,extname} from 'node:path';
import {chromium} from '@playwright/test';
const filesOnly=process.argv.includes('--files');
const liveIndex=process.argv.indexOf('--url'),liveUrl=liveIndex>=0?process.argv[liveIndex+1]:null;
if(filesOnly&&liveUrl)throw Error('Choose local export files or a live URL');
if(liveUrl&&new URL(liveUrl).protocol!=='https:')throw Error('Live checks require HTTPS');
const origin=filesOnly?'https://starbity.invalid':liveUrl?new URL(liveUrl).origin:'http://127.0.0.1:5188',root=resolve(import.meta.dirname,'..'),out=resolve(root,'out'),folder=resolve(root,'artifacts/qa',liveUrl?'live':'export');
const build=JSON.parse(await readFile(resolve(out,'version.json'),'utf8'));
assert.ok(build.siteUrl,'Rebuild before checking: version metadata must contain the configured site URL');
const canonicalOrigin=new URL(build.siteUrl).origin,expectedPublic=build.public===true;
await mkdir(folder,{recursive:true});
const routes=['/','/games/','/about/','/contact/','/privacy/','/games/rollo-racer/','/games/rollo-racer/privacy/','/games/rollo-racer/support/','/rollo-racer/','/rollo-racer/privacy/','/rollo-racer/support/'];
const browser=await chromium.launch({channel:'chrome',headless:true});
const report={mode:filesOnly?'local-export-files':liveUrl?'live-website':'loopback-server',origin,expectedPublic,version:build.version,errors:[],externalRequests:[],httpErrors:[],pages:[],links:[],functional:[],artwork:[]};
const routeFiles=async route=>{
 const url=new URL(route.request().url());if(url.origin!==origin)return route.abort();
 if(!filesOnly)return route.continue();
 let file=resolve(out,'.'+decodeURIComponent(url.pathname));
 if(file!==out&&!file.startsWith(out+sep))return route.abort();
 const info=await stat(file).catch(()=>null);if(info?.isDirectory())file=resolve(file,'index.html');
 let body=await readFile(file).catch(()=>null),status=200;
 if(!body){file=resolve(out,'404.html');body=await readFile(file);status=404;}
 const contentType={'.html':'text/html','.js':'text/javascript','.css':'text/css','.png':'image/png','.svg':'image/svg+xml','.webp':'image/webp','.woff2':'font/woff2','.txt':'text/plain','.json':'application/json'}[extname(file)]??'application/octet-stream';
 return route.fulfill({body,status,contentType});
};
try{
 const context=await browser.newContext();
 await context.route('**/*',routeFiles);
 const page=await context.newPage();page.on('pageerror',error=>report.errors.push(error.message));
 page.on('response',response=>{if(response.status()>=400&&!response.url().includes('/this-page-does-not-exist/'))report.httpErrors.push({url:response.url(),status:response.status()});});
 page.on('request',request=>{if(new URL(request.url()).origin!==origin)report.externalRequests.push(request.url());});
 const links=new Set();
 for(const [width,height]of [[320,568],[375,812],[412,915],[768,1024],[1024,768],[1440,900],[2560,1440]]){
  await page.setViewportSize({width,height});
  for(const path of routes){
   const response=await page.goto(origin+path,{waitUntil:'domcontentloaded'});assert.equal(response.status(),200,path);
   await page.evaluate(()=>document.fonts.ready);
   await page.waitForFunction(()=>document.title.length>0,null,{timeout:10000});
   await page.evaluate(()=>Promise.all([...document.images].map(image=>{image.loading='eager';return image.decode().catch(()=>{});})))
   assert.equal(await page.locator('h1').count(),1,path);
   assert.match(await page.locator('h1').evaluate(node=>getComputedStyle(node).fontFamily),/display/i,'Bundled heading font must be used, not overridden by a fallback');
   const metadata=await page.evaluate(()=>({title:document.title,description:document.querySelector('meta[name=description]')?.content,canonical:document.querySelector('link[rel=canonical]')?.href,robots:document.querySelector('meta[name=robots]')?.content,og:document.querySelector('meta[property="og:image"]')?.content,width:innerWidth,scrollWidth:document.documentElement.scrollWidth,images:[...document.images].map(image=>({src:image.getAttribute('src'),ok:image.complete&&image.naturalWidth>0})),structured:[...document.querySelectorAll('script[type="application/ld+json"]')].map(script=>JSON.parse(script.textContent))}));
   assert.ok(metadata.title.includes('Starbit Y'),JSON.stringify(metadata));assert.ok(metadata.description?.length>30);assert.equal(new URL(metadata.canonical).origin,canonicalOrigin);assert.match(metadata.robots,expectedPublic?/(^|,\s*)index(?:,|$)/:/noindex/);assert.ok(metadata.og?.endsWith('.png'));
   const showsPreview=(await page.locator('body').innerText()).includes('WEBSITE PREVIEW');assert.equal(showsPreview,!expectedPublic,'Preview label must match the actual build mode');
   assert.ok(metadata.scrollWidth<=width+1,`Horizontal overflow ${path} at ${width}`);assert.ok(metadata.images.every(image=>image.ok),JSON.stringify(metadata.images));
   assert.ok(metadata.structured.some(item=>item['@type']==='Organization'));
   const hrefs=await page.locator('a[href]').evaluateAll(nodes=>nodes.map(node=>node.getAttribute('href')));hrefs.filter(href=>href.startsWith('/')).forEach(href=>links.add(href.split('#')[0]||'/'));
   report.pages.push({path,width,height,overflow:false,title:metadata.title});
   if([375,1440].includes(width)&&['/','/games/rollo-racer/','/contact/'].includes(path))await page.screenshot({path:`${folder}/${path==='/'?'home':path.includes('rollo')?'rollo-racer':'contact'}-${width}.png`,fullPage:true});
  }
 }
 for(const path of links){
  const target=resolve(out,'.'+decodeURIComponent(path)+(path.endsWith('/')?'index.html':''));
  assert.ok(target.startsWith(out+sep));assert.ok((await stat(target)).isFile(),path);report.links.push(path);
 }
 await page.setViewportSize({width:375,height:812});await page.goto(origin);
 await page.locator('.mobile-navigation summary').click();assert.equal(await page.locator('.mobile-navigation').getAttribute('open'),'');
 await page.locator('.mobile-navigation nav a[href="/games/"]').click();await page.waitForURL(origin+'/games/');report.functional.push('Mobile menu navigates to Games');
 await page.getByRole('link',{name:'Explore the game',exact:true}).click();await page.waitForURL(origin+'/games/rollo-racer/');
 await page.getByRole('link',{name:'Player support',exact:true}).first().click();await page.waitForURL(origin+'/games/rollo-racer/support/');
 const question=page.locator('.support-questions details').first();assert.equal(await question.getAttribute('open'),null);await question.locator('summary').click();assert.equal(await question.getAttribute('open'),'');assert.ok((await question.innerText()).includes('Normal racing'));report.functional.push('Game collection, product and support routes work; FAQ opens');
 const missing=await page.goto(origin+'/this-page-does-not-exist/');assert.equal(missing.status(),404);assert.ok((await page.locator('h1').innerText()).includes('isn’t here'));report.functional.push('Unknown paths return a real 404');
 const noJs=await browser.newContext({javaScriptEnabled:false});await noJs.route('**/*',routeFiles);const staticPage=await noJs.newPage();await staticPage.goto(origin+'/games/rollo-racer/');assert.equal(await staticPage.locator('h1').count(),1);assert.ok((await staticPage.locator('main').innerText()).includes('The road works offline'));await noJs.close();report.functional.push('Product content is present without JavaScript');
 const textFile=async name=>{if(!liveUrl)return readFile(resolve(out,name),'utf8');const response=await fetch(origin+'/'+name,{headers:{'User-Agent':'StarbitY-WebsiteCheck/0.1 (+https://starbity.aljasmuthukadan.workers.dev)'},signal:AbortSignal.timeout(15000)});assert.equal(response.status,200,name);return response.text();};
 const robots=await textFile('robots.txt');assert.match(robots,expectedPublic?/Allow: \/\s/:/Disallow: \/\s/);
 const sitemap=await textFile('sitemap.xml');assert.equal(sitemap.includes('<url>'),expectedPublic);if(expectedPublic)assert.ok(sitemap.includes(canonicalOrigin),'Public sitemap must use the deployed address');
 const ads=await textFile('app-ads.txt');assert.match(ads,/google\.com, pub-3870436206445672, DIRECT, f08c47fec0942fa0/);
 const manifest=JSON.parse(await textFile('version.json')),pkg=JSON.parse(await readFile(resolve(root,'package.json'),'utf8'));assert.equal(manifest.version,pkg.version);assert.equal(manifest.public,expectedPublic);assert.equal(new URL(manifest.siteUrl).origin,canonicalOrigin);
 await page.goto(origin+'/contact/');assert.equal(await page.locator('a[href="mailto:starbityworks@gmail.com"]').count(),3,'One inbox must serve all approved contact roles');
 report.functional.push(`${expectedPublic?'Public indexing':'Preview noindex'}, robots, sitemap, app-ads.txt, contact inbox and version checked`);
 assert.deepEqual(report.errors,[]);assert.deepEqual(report.externalRequests,[]);report.passed=true;
}finally{await browser.close();await writeFile(resolve(folder,'report.json'),JSON.stringify(report,null,2));}
console.log(JSON.stringify({mode:report.mode,pages:report.pages.length,links:report.links.length,errors:report.errors,httpErrors:report.httpErrors.length,externalRequests:report.externalRequests,functional:report.functional},null,2));
