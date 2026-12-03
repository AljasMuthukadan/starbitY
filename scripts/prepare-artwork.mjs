// Faithful vector tracing of the supplied geometric mark, plus web-size exports.
// The original image stays unchanged in branding/; no replacement art is generated.
import sharp from 'sharp';
import {readFile,writeFile,mkdir,copyFile} from 'node:fs/promises';
import {resolve} from 'node:path';
import {createHash} from 'node:crypto';
const root=resolve(import.meta.dirname,'..'),source=resolve(root,'branding/starbit-y-original.png');
const {width:sourceWidth,height:sourceHeight}=await sharp(source).metadata();
const box={left:Math.floor(sourceWidth*.25),top:Math.floor(sourceHeight*.2),width:Math.floor(sourceWidth*.5),height:Math.floor(sourceHeight*.46)};
const raw=await sharp(source).extract(box).ensureAlpha().raw().toBuffer({resolveWithObject:true});
const white=(x,y)=>x>=0&&y>=0&&x<raw.info.width&&y<raw.info.height&&Math.min(...raw.data.subarray((y*raw.info.width+x)*4,(y*raw.info.width+x)*4+3))>160;
let minX=raw.info.width,minY=raw.info.height,maxX=0,maxY=0;
for(let y=0;y<raw.info.height;y++)for(let x=0;x<raw.info.width;x++)if(white(x,y)){minX=Math.min(minX,x);minY=Math.min(minY,y);maxX=Math.max(maxX,x);maxY=Math.max(maxY,y);}
if(maxX<=minX||maxY<=minY)throw Error('The supplied mark was not found in its expected region.');
const width=maxX-minX+3,height=maxY-minY+3,edges=new Map(),stride=width+1;
const key=(x,y)=>y*stride+x,point=k=>[k%stride,Math.floor(k/stride)];
const edge=(a,b)=>{if(!edges.has(a))edges.set(a,[]);edges.get(a).push(b);};
for(let y=minY;y<=maxY;y++)for(let x=minX;x<=maxX;x++)if(white(x,y)){
 const px=x-minX+1,py=y-minY+1;
 if(!white(x,y-1))edge(key(px,py),key(px+1,py));
 if(!white(x+1,y))edge(key(px+1,py),key(px+1,py+1));
 if(!white(x,y+1))edge(key(px+1,py+1),key(px,py+1));
 if(!white(x-1,y))edge(key(px,py+1),key(px,py));
}
function simplify(points,tolerance=.9){
 if(points.length<3)return points;
 const a=points[0],b=points.at(-1),dx=b[0]-a[0],dy=b[1]-a[1],length=dx*dx+dy*dy;let distance=0,index=0;
 for(let i=1;i<points.length-1;i++){const p=points[i],t=length?Math.max(0,Math.min(1,((p[0]-a[0])*dx+(p[1]-a[1])*dy)/length)):0,d=(p[0]-a[0]-t*dx)**2+(p[1]-a[1]-t*dy)**2;if(d>distance){distance=d;index=i;}}
 if(distance>tolerance*tolerance)return [...simplify(points.slice(0,index+1),tolerance).slice(0,-1),...simplify(points.slice(index),tolerance)];
 return [a,b];
}
const paths=[];
while(edges.size){const start=edges.keys().next().value,points=[point(start)];let current=start;
 for(let guard=0;guard<100000;guard++){const list=edges.get(current);if(!list?.length)break;const next=list.pop();if(!list.length)edges.delete(current);points.push(point(next));current=next;if(current===start)break;}
 if(points.length>20){const reduced=simplify(points);paths.push('M'+reduced.map(p=>p.join(' ')).join('L')+'Z');}
}
const path=paths.join(''),viewBox=`0 0 ${width} ${height}`;
await writeFile(resolve(root,'src/data/brand-mark.json'),JSON.stringify({viewBox,path})+'\n');
await writeFile(resolve(root,'public/brand/logo-mark.svg'),`<svg xmlns="http://www.w3.org/2000/svg" viewBox="${viewBox}" fill="white"><path d="${path}" fill-rule="evenodd"/></svg>`);
const scale=384/Math.max(width,height),x=(512-width*scale)/2,y=(512-height*scale)/2;
const favicon=`<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512"><rect width="512" height="512" rx="96" fill="#10151d"/><path fill="white" fill-rule="evenodd" d="${path}" transform="translate(${x} ${y}) scale(${scale})"/></svg>`;
await writeFile(resolve(root,'public/brand/favicon.svg'),favicon);
for(const [size,file]of [[32,'favicon-32.png'],[180,'apple-touch-icon.png'],[512,'logo-only-512.png']])await sharp(Buffer.from(favicon)).resize(size,size).png().toFile(resolve(root,'public/brand',file));
await mkdir(resolve(root,'public/images/rollo-racer'),{recursive:true});
await sharp(resolve(root,'../public/assets/launch/sakura-falcon.png')).resize(1200,1200).webp({quality:90}).toFile(resolve(root,'public/images/rollo-racer/sakura.webp'));
await sharp(resolve(root,'../public/racing-icon.png')).resize(384,384).webp({quality:92}).toFile(resolve(root,'public/images/rollo-racer/icon.webp'));
await sharp(resolve(root,'../public/assets/car-cards/rally.webp')).resize(800,800,{fit:'inside',withoutEnlargement:true}).webp({quality:92}).toFile(resolve(root,'public/images/rollo-racer/rally.webp'));
const markTransform=`translate(930 110) scale(${320/height})`;
const ogStudio=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><radialGradient id="g"><stop stop-color="#28436b"/><stop offset="1" stop-color="#10151d"/></radialGradient></defs><rect width="1200" height="630" fill="#10151d"/><ellipse cx="980" cy="270" rx="420" ry="400" fill="url(#g)"/><path d="${path}" fill="#fff1dc" fill-rule="evenodd" transform="${markTransform}"/><text x="70" y="105" fill="#e3b577" font-family="Arial,sans-serif" font-size="20" letter-spacing="4">INDEPENDENT GAME STUDIO</text><text x="65" y="265" fill="#fff1dc" font-family="Arial,sans-serif" font-weight="bold" font-size="92">Starbit Y</text><text x="70" y="350" fill="#a7bbd8" font-family="Arial,sans-serif" font-size="40">A little spark. A big adventure.</text><text x="70" y="540" fill="#d0d6df" font-family="Arial,sans-serif" font-size="24">Discover Rollo Racer.</text></svg>`;
await sharp(Buffer.from(ogStudio)).png().toFile(resolve(root,'public/images/og-studio.png'));
const scene=await sharp(resolve(root,'public/images/rollo-racer/sakura.webp')).resize(730,630,{fit:'cover'}).toBuffer();
const ogGame=`<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630"><defs><linearGradient id="shade"><stop offset=".3" stop-color="#10151d"/><stop offset=".65" stop-color="#10151d" stop-opacity="0"/></linearGradient></defs><rect width="1200" height="630" fill="url(#shade)"/><text x="65" y="110" fill="#e3b577" font-family="Arial,sans-serif" font-size="19" letter-spacing="3">STARBIT Y · ANDROID</text><text x="60" y="255" fill="#fff1dc" font-family="Arial,sans-serif" font-weight="bold" font-size="74">Rollo Racer</text><text x="65" y="330" fill="#fff1dc" font-family="Arial,sans-serif" font-size="32">Your line. Your garage.</text><text x="65" y="540" fill="#d0d6df" font-family="Arial,sans-serif" font-size="21">Arcade racing. Themed roads.</text></svg>`;
await sharp({create:{width:1200,height:630,channels:3,background:'#10151d'}}).composite([{input:scene,left:470,top:0},{input:Buffer.from(ogGame),left:0,top:0}]).png().toFile(resolve(root,'public/images/og-rollo-racer.png'));
await writeFile(resolve(root,'branding/provenance.json'),JSON.stringify({source:'User-provided 1795931879971.png',sha256:createHash('sha256').update(await readFile(source)).digest('hex'),sourceDimensions:[sourceWidth,sourceHeight],logoMark:'Traced only the supplied geometric symbol; original wordmark and source preserved.',favicon:'Logo-only SVG and PNG exports',gameArt:'Existing approved Rollo Racer artwork and game car card; resized for web delivery.'},null,2)+'\n');
console.log(JSON.stringify({markDimensions:[width,height],contours:paths.length,vectorBytes:path.length,webArtPrepared:true}));
