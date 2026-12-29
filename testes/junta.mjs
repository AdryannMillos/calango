// junta várias fotos numa folha: junta.mjs saida.jpg colunas largura foto1 foto2 …
import {abre,FOTOS} from './nav.mjs';import {readFileSync} from 'node:fs';import path from 'node:path';
const [out,cols,larg,...fs]=process.argv.slice(2);const n=await abre({w:400,h:300});await n.vai('about:blank',50);
await n.canvas(out,`(async()=>{const I=await Promise.all(${JSON.stringify(fs.map(f=>'data:image/jpeg;base64,'+readFileSync(path.join(FOTOS,f)).toString('base64')))}.map(s=>new Promise(r=>{const i=new Image;i.onload=()=>r(i);i.src=s})));const C=${cols},L=${larg},hs=[];I.forEach((im,i)=>{const r=i/C|0;hs[r]=Math.max(hs[r]||0,im.height*L/im.width)});const c=document.createElement('canvas');c.width=(L+6)*C;c.height=hs.reduce((a,b)=>a+b+6,0);const g=c.getContext('2d');g.fillStyle='#888';g.fillRect(0,0,c.width,c.height);I.forEach((im,i)=>{const r=i/C|0;g.drawImage(im,(i%C)*(L+6),hs.slice(0,r).reduce((a,b)=>a+b+6,0),L,im.height*L/im.width)});return c})()`);
await n.fecha();process.exit(0);
