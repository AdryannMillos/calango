// a viagem não pode deixar nada fora do lugar: chegada no chão, tela limpa, memória solta, menu no meio, botão e toque para chegar logo
import {jogo} from './base.mjs';
const[,,parte='1']=process.argv,fone=parte==='3';
const n=await jogo({w:fone?390:1100,h:fone?844:760,movel:fone,arq:process.env.ARQ||'jogo.html',salas:[]});let ruim=0;const diz=(ok,t)=>{if(!ok)ruim++;console.log((ok?'ok   ':'RUIM ')+t)};
await n.js(`comeca(1);zera();if(filme)fechaFolheto();p.rest=false;for(const k in PARADAS)pontos.add(k);entraSala(SALA.v1,true);estado='jogo';window.zz_ate=async(f,ms=9000)=>{const a=performance.now();while(!f()&&performance.now()-a<ms)await new Promise(r=>setTimeout(r,16));return !!f()};1`);
await n.js(`zz_ate(()=>estado==='jogo'&&escuro<=0)`);
const vai=async(k,extra='')=>JSON.parse(await n.js(`(async()=>{const a=performance.now();vaiDeCarona('${k}');await zz_ate(()=>carona?.aberta);${extra}await zz_ate(()=>!carona,14000);const ms=performance.now()-a;await new Promise(r=>setTimeout(r,200));const o=naFileira(SALA['${k}'],PARADAS['${k}'][1]),s=document.getElementById('viagem');return JSON.stringify({ms:Math.round(ms),sala:cur.id,estado,longe:Math.abs(p.x-o.x),chao:p.onGround,pe:Math.round(p.y+20-o.y),espinho:!!espinheiro(p),escondida:s.hidden,hud:getComputedStyle(document.getElementById('hud')).visibility+getComputedStyle(document.getElementById('hud')).display,fixas:fixas.size,texto:document.getElementById('quadra').textContent.length,conv:!!conv,espera:estado==='espera'})})()`));
const certo=(r,k,m)=>diz(r.sala===k&&r.estado==='jogo'&&r.longe<60&&r.chao&&Math.abs(r.pe)<6&&!r.espinho&&r.escondida&&/^visibleflex/.test(r.hud)&&r.fixas===0&&!r.texto,m+' '+JSON.stringify(r));
if(parte==='1'){for(const k of['g','k1','u1','e1'])certo(await vai(k),k,'viagem inteira para '+k)}
if(parte==='2'){for(const k of['b1','w1','a4','v1'])certo(await vai(k),k,'viagem inteira para '+k)}
if(parte==='3'||parte==='4'){
 // botão chega logo
 let r=await vai('g',`await zz_ate(()=>carona.n>26&&cena.g);const zz_x=carona.n;toques.a=1;`);certo(r,'g','botão no meio');diz(r.ms<4600,'com botão durou '+r.ms+' ms');
 r=await vai('k1',`document.getElementById('viagem').click();`);certo(r,'k1','toque na gravura');diz(r.ms<4600,'com toque durou '+r.ms+' ms');
 // menu no meio
 r=JSON.parse(await n.js(`(async()=>{vaiDeCarona('v1');await zz_ate(()=>carona?.aberta&&carona.n>20);abreCaderno('mapa');const a=carona.n;await new Promise(r=>setTimeout(r,500));const parado=carona.n===a,c=document.getElementById('caderno').getBoundingClientRect(),q=document.elementFromPoint(c.left+c.width/2,c.top+c.height/2);const porCima=!!q.closest('#caderno');fechaCaderno();await zz_ate(()=>!carona,14000);await new Promise(r=>setTimeout(r,200));return JSON.stringify({parado,porCima,sala:cur.id,estado,pausado:!!pausado})})()`));
 diz(r.sala==='v1'&&r.estado==='jogo'&&!r.pausado&&(r.porCima||!r.parado),'caderno no meio (abre por cima, ou espera a viagem acabar) '+JSON.stringify(r));
 // letra não sai do papel
 r=JSON.parse(await n.js(`(()=>{const q=document.getElementById('quadra'),v=document.getElementById('viagem'),m=[];v.hidden=false;v.classList.add('on');for(const[k,ls]of Object.entries(QUADRAS)){q.textContent='';for(const l of ls)junta(q,el('span','',l));const V=v.getBoundingClientRect(),e=document.getElementById('estrada').getBoundingClientRect();for(const s of q.children){const b=s.getBoundingClientRect();if(b.left<V.left+4||b.right>V.right-4||b.bottom>V.bottom-1)m.push(k+': '+s.textContent)}if(e.height<V.height*.5)m.push(k+' gravura baixa '+e.height)}const f=getComputedStyle(q).fontSize;v.hidden=true;v.classList.remove('on');q.textContent='';return JSON.stringify({m,f})})()`));
 diz(!r.m.length,'letra dentro do papel '+JSON.stringify(r));
}
console.log(ruim?ruim+' problemas':'tudo certo',n.logs.join('\n').slice(0,600));await n.fecha();process.exit(0);
