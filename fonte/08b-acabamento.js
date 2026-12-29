/* ---------- acabamento das salas: redes, feixes de sol e o que passa perto da câmera ---------- */
/* feixe de sol entrando por um buraco */
function pintaFeixe(l,w,c=[255,226,170]){
 const t=tela(w*2,l),g=t.getContext('2d'),i=g.createImageData(t.width,t.height);
 for(let y=0,p=0;y<t.height;y++)for(let x=0;x<t.width;x++,p+=4){const v=y/l,u=(x/t.width-.5)*2,q=.5+v*.5,d=Math.max(0,1-(u/q)**2),r=.62+.5*liso(R.medio,x*2.4/(q+.2),y*.12+60);i.data[p]=c[0];i.data[p+1]=c[1];i.data[p+2]=c[2];i.data[p+3]=255*d*d*(1-v)**1.15*suave(0,.05,v)*r*.8}
 g.putImageData(i,0,0);return t;
}
/* acabamento de uma sala recém-pintada: postes da rede, feixes e o que passa na frente da câmera */
const BANDEIRAS={s:[[338,176,386,140,9],[388,140,470,108,13],[522,110,590,140,10],[660,128,592,140,9]],a:[[345,336,450,326,9]],
 v1:[[40,150,120,96,18],[200,150,330,96,22],[474,74,606,130,16],[700,120,868,96,20]],v2:[[60,190,130,120,14],[190,124,262,130,8],[330,184,470,158,16],[546,86,650,160,14]],v7:[[176,96,384,74,26],[384,74,592,96,26]],k5:[[176,90,420,70,22],[420,70,636,96,22]],
 f:[[14,150,208,140,20],[240,140,276,93,5],[332,93,370,140,5],[430,140,452,94,5],[492,94,722,142,26]],o:[[132,96,480,96,20]]};
/* cordas com fitas de promessa penduradas na beira do buraco: [x, y, comprimento, semente] */
const PROMESSAS={l:[[538,40,126,1],[530,30,84,2.4],[546,60,72,4.1]],a:[[344,337,34,3.3],[454,318,40,5.2],[447,316,26,1.7],[470,96,46,2.2],[518,176,38,4]],n:[[300,214,34,1.2],[332,214,26,3.6],[508,214,30,2.3]]};
/* na arena nada passa na frente da câmera: a luta tem de ficar à vista. Buraco no chão também não se tampa */
const NADA_NA_FRENTE={p:[[150,650]],o:[[60,520]],n:[[200,704]],t:[[150,620]],g:[[120,270]],f:[[600,736]]};
/* salas novas: a arena e os buracos do chão ficam sempre à vista, e a boca de cima ganha fita de promessa */
for(const r of salas)if(r.nova){const v=[],P=[];r.g.forEach(l=>l.forEach((c,i)=>{if(c==='P'||c==='V')P.push(i)}));if(P.length)v.push([Math.min(...P)*T-10,(Math.max(...P)+1)*T+10]);if(r.chefe&&!P.length)v.push([0,r.w*T]);for(const o of Object.values(r.portas))if(o.lado==='b')v.push([o.a*T-34,(o.a+o.n)*T+34]);NADA_NA_FRENTE[r.id]=v;
 for(const o of Object.values(r.portas))if(o.lado==='c'&&r.velas)PROMESSAS[r.id]=[[o.a*T+3,14,44,o.a*.7],[(o.a+o.n)*T-3,12,36,o.a*1.3]]}
function acaba(r,k,E){
 const luz=LUZ[r.clima],g=pincel(k.palco);g.scale(E,E);k.mato=k.mato||{atras:[],frente:[]};fechos(r,k,luz,E);
 for(const d of redes)if(d.sala===r.id){const x=d.x-r.x*T,y=d.y-r.y*T;for(const l of[-1,1]){contato(g,x+l*28,y+1,12,2,.5);vara(g,x+l*29,y+3,x+l*27.4,y-39,3.5,luz,41+l);corda(g,[[x+l*29.2,y-35],[x+l*25.8,y-33.6]],1.3,luz);corda(g,[[x+l*29.2,y-33.4],[x+l*25.8,y-35]],1.3,luz)}}
 // boca de cima em céu aberto: um facho desce por ela e dá para ver lá de baixo por onde se sobe
 if(CEU_ABERTO.has(r.clima))for(const o of Object.values(r.portas))if(o.lado==='c'&&o.para)(k.feixes=k.feixes||[]).push({x:(o.a+o.n/2)*T,y:-16,a:Math.PI/2+((o.a%5)-2)*.012,l:Math.min(r.h*T,270),w:o.n*10+10,f:{branca:.5,aurora:.6,vazante:.6,mata:.7,inverno:.6,subida:.6,dourada:.8}[r.clima]||1,cor:CLARAO[SALA[o.para.sala].clima]});
 for(const f of k.feixes||[])f.c=pintaFeixe(f.l,f.w,f.cor||(r.id==='p'||r.id==='c'?[226,240,232]:[255,226,170]));
 // silhuetas desfocadas bem perto da câmera
 const esc=v=>v.map(x=>x*.2),som={dir:luz.dir,sol:esc(luz.sol),ceu:esc(luz.ceu),rebote:esc(luz.rebote)},E2=Math.min(E,2),q=sorte(r.x+5),w=r.w*T,h=r.h*T,borrado=p=>({...p,c:desfocar(p.c,2)}),ls=[];
 if(['gruta','ocre','azul','barragem'].includes(r.clima)){
  // pedras redondas: nada pontudo passa na frente da câmera, para ninguém achar que é espinho
  const pedra=(l,a)=>borrado(pranchaDe(l+16,a+16,E2,l/2+8,a+8,g=>{g.fillStyle=SOMBRA_DE[r.clima]||'#04080a';g.beginPath();g.moveTo(-l/2,4);g.bezierCurveTo(-l*.52,-a*.62,-l*.3,-a,-l*.04,-a*.96);g.bezierCurveTo(l*.26,-a*.92,l*.5,-a*.6,l/2,4);g.fill()}));
  const ds=[pedra(64,26),pedra(96,34),pedra(44,20)];
  for(let x=30;x<w;x+=90+q()*130){if(NADA_NA_FRENTE[r.id]?.some(([a,b])=>x>a&&x<b))continue;ls.push({p:ds[q()*3|0],x,y:h+14})}
 }else if(r.clima==='forno'||r.clima==='casarao'){
  const ds=[[34,30,1,'pote'],[46,40,4,'pote'],[26,30,1,'panela']].map(([a,l,e,f],i)=>borrado(pote(a,l,e,som,E2,{perfil:f,sem:i})));for(let x=40;x<w;x+=110+q()*120){if(NADA_NA_FRENTE[r.id]?.some(([a,b])=>x>a&&x<b))continue;ls.push({p:ds[q()*3|0],x,y:h+16})}
 }else{
  const ps=VERDES.has(r.clima)&&r.clima!=='subida'?[samambaia(26,3,som,E2),moita(52,26,5,som,E2,{seca:0}),samambaia(34,7,som,E2)]:r.clima==='vazante'?[taboa(44,som,E2,3),moita(44,22,5,som,E2),capim(40,4,som,E2,{n:34})]:[capim(38,3,som,E2,{n:30}),moita(44,24,5,som,E2),moita(60,30,3,som,E2)],bs=ps.map(borrado);
  for(let x=20;x<w;x+=110+q()*150)if(!NADA_NA_FRENTE[r.id]?.some(([a,b])=>x>a&&x<b))ls.push({p:bs[q()*3|0],x,y:h+8+q()*6});
 }
 k.perto=ls;
}
