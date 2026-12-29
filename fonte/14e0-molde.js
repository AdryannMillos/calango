/* ---------- os chefes novos na tela: cada arquivo 14e pinta as peças de um (só quando ele vai aparecer) e diz como ele se mexe ---------- */
const PINTA_CHEFE={},SOLTO={},chefePronto=new Map();
function preparaChefe(id){if(!PINTA_CHEFE[id]||chefePronto.has(id))return false;const antes=new Set(PECAS);ENXUTO=true;try{noTamanho(id,PINTA_CHEFE[id])}finally{ENXUTO=false}chefePronto.set(id,[...PECAS].filter(q=>!antes.has(q)));return true}
/* chefe que ficou longe devolve a memória das peças dele */
function soltaChefe(id){for(const q of chefePronto.get(id)||[]){PECAS.delete(q);for(const k of['c','k','f','c2','k2','f2','t'])if(q[k])q[k].width=q[k].height=0}chefePronto.delete(id)}
/* ao entrar numa sala: o que vive nela fica pronto na hora; o das vizinhas, num momento de folga */
let porVir=[];
/* quem é grande demais para pintar na hora em que aparece: fica pronto na porta da sala */
const CUSTOSOS={e1:()=>prontaLenda('papafigo'),e2:()=>preparaGente('moca'),e6:()=>preparaGente('emparedada')};
const gentesDe=id=>[...new Set(coisas.filter(c=>c.k==='npc'&&c.sala===id&&c.quem!=='bibi'&&(!c.so||c.so())).map(c=>c.quem))];
const moradores=id=>[...new Set(ondeBichos.filter(b=>b.sala===id&&PINTA_MOB[b.t]).map(b=>b.t))];
function preparaSala(id){
 for(const t of moradores(id))prontaBicho(t);CUSTOSOS[id]?.();const c=CHEFE_DA[id];if(c){preparaChefe(c.id);for(const t of c.chama||[])prontaBicho(t)}
 const perto_=porPerto(id).slice(0,14);for(const k of[...chefePronto.keys()])if(!perto_.includes(CHEFES[k].sala))soltaChefe(k);
 porVir=gentesDe(id).map(q=>()=>preparaGente(q));for(const v of perto_.slice(1,7)){for(const t of moradores(v))porVir.push(()=>prontaBicho(t));if(CUSTOSOS[v])porVir.push(CUSTOSOS[v]);for(const q of gentesDe(v))porVir.push(()=>preparaGente(q));const d=CHEFE_DA[v];if(d)porVir.push(()=>preparaChefe(d.id))}
}
function adianta(){while(porVir.length)if(porVir.shift()())return}
/* números da pose que vão atrás do alvo sem dar pulo; anda uma vez por quadro do jogo */
function amacia(e,alvo,v=.24){const o=e.jt||(e.jt={...alvo}),n=Math.min(6,Math.max(0,quadro-(e.jq??quadro)));e.jq=quadro;for(const k in alvo){if(o[k]===undefined)o[k]=alvo[k];const u=1-(1-v)**n;o[k]+=(alvo[k]-o[k])*u}return o}
/* moldura de todos: sombra, clarão de quem apanhou, sinal do golpe, rugido e tontura.
   pinta(g) devolve {olho,boca,topo} no mundo */
function telaDe(id,o){NA_TELA[id]={desenha(g,e,cx,pe){
  let r;const f=q=>{r=o.pinta(q,e,cx,pe)||{}};if(!o.semSombra?.(e))sombraDe(g,cx,pe,o.sombra||e.w*1.6,o.ate||150);o.antes?.(g,e,cx,pe);
  if(e.brilho>3)chapado(g,cx,pe-(o.meio||e.h/2),o.raio||70,'#fff4e6',.72,f);else f(g);
  o.depois?.(g,e,cx,pe,r);e.luz=r;const y=pe-e.h,sin=r.sinal||r.olho||[cx,y];
  if(e.arma>0&&e.modo!=='cai')aviso(g,...sin,.4+e.arma*.6,1.9);
  if(e.modo==='tonta')zonzo(g,r.topo||[cx,y-10]);
  if(e.modo==='urra'||e.modo==='vence')rugido(g,r.boca||[cx,y+8],e.dir,e.modo==='urra'?e.mt:e.mt%92)},
 brilho:o.brilho,luz:o.luz||(e=>[[e.x+e.w/2,e.y+e.h/2,o.claro||104,.6]])}}
const RETALHO=['#d3402e','#f0b83c','#3f8f5a','#3a6fb0','#c85a92','#f1e2c0','#e8762a','#6a4a9a'];
/* tiras de pano sobrepostas, de baixo para cima, como fantasia de carnaval */
function retalhos(g,forma,x0,x1,y0,y1,l,sem,cores=RETALHO){const r=sorte(sem);g.save();g.clip(new Path2D(forma));for(let y=y1;y>=y0;y-=l*.62)for(let x=x0+(Math.round(y/l)&1?l*.24:0);x<x1;x+=l*.5){const c=cores[r()*cores.length|0],w=l*(.3+r()*.12),h=l*(1.05+r()*.35),t=(r()-.5)*l*.22;g.fillStyle='rgba(27,15,16,.5)';g.beginPath();g.moveTo(x-w-.35,y);g.lineTo(x+w+.35,y);g.lineTo(x+w*.8+t+.35,y+h);g.lineTo(x+t,y+h*.82);g.lineTo(x-w*.8+t-.35,y+h);g.fill();g.fillStyle=c;g.beginPath();g.moveTo(x-w,y);g.lineTo(x+w,y);g.lineTo(x+w*.8+t,y+h*.94);g.lineTo(x+t,y+h*.76);g.lineTo(x-w*.8+t,y+h*.94);g.fill();g.fillStyle='rgba(255,255,255,.18)';g.fillRect(x-w*.6,y+.2,w*.4,h*.6)}g.restore()}
SOLTO.pandeiro=(g,q,x,y,t)=>{const cx=x+q.w/2,cy=y+q.h/2;g.globalCompositeOperation='lighter';clareia(g,'#ffcf6a',cx,cy,16,.35);g.globalCompositeOperation='source-over';for(const c of[1,0])bota(g,BI.pandeiro,cx,cy,q.t*.35,1,1,c)};
SOLTO.tostao=(g,q,x,y,t)=>{for(const c of[1,0])bota(g,BI.tostao,x+q.w/2,y+q.h/2,0,1.7*Math.max(.35,Math.abs(Math.cos(q.t*.2))),1.7,c)};
SOLTO.teia=(g,q,x,y)=>{const cx=x+q.w/2,cy=y+q.h/2,r=6+Math.sin(q.t*.3)*.5;g.fillStyle='#1b0f10';g.beginPath();g.arc(cx,cy,r+1,0,TAU);g.fill();g.fillStyle='#e9ecea';g.beginPath();g.arc(cx,cy,r,0,TAU);g.fill();g.strokeStyle='rgba(110,120,130,.7)';g.lineWidth=.6;for(let i=0;i<4;i++){g.beginPath();g.ellipse(cx,cy,r,r*.4,i*.8+q.t*.12,0,TAU);g.stroke()}g.strokeStyle='rgba(240,244,246,.7)';g.beginPath();g.moveTo(cx,cy);g.lineTo(cx-q.vx*5,cy-q.vy*5);g.stroke()};
SOLTO.visgo=(g,q,x,y)=>{const k=Math.min(1,q.t/8)*Math.min(1,(200-q.t)/24);g.globalAlpha=Math.max(0,k)*.9;const cx=x+q.w/2,b=y+q.h;g.strokeStyle='#eef0ee';g.lineWidth=.8;g.lineCap='round';for(let i=0;i<7;i++){const a=-Math.PI*(i+.5)/7;g.beginPath();g.moveTo(cx,b);g.lineTo(cx+Math.cos(a)*15,b+Math.sin(a)*6);g.stroke()}for(const r of[.4,.72,1]){g.beginPath();g.ellipse(cx,b,15*r,6*r,0,Math.PI,TAU);g.stroke()}g.globalAlpha=1};
SOLTO.espinho=(g,q,x,y)=>{g.save();g.translate(x+q.w/2,y+q.h/2);g.rotate(Math.atan2(q.vy,q.vx));for(const[c,w]of[['#1b0f10',2.4],['#e8b98a',1.1]]){g.strokeStyle=c;g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(-7,0);g.lineTo(5,0);g.stroke()}g.restore()};
SOLTO.chamaChao=(g,q,x,y,t)=>{const k=Math.min(1,q.t/5)*Math.min(1,(44-q.t)/12);if(k<=0)return;for(let i=0;i<7;i++){const s=(i+.5)/7,h=1-Math.abs(s-.5)*1.1;chama(g,x+q.w*s,y+q.h,9*k*h,t+i*17)}};
