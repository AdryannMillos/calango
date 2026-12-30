/* ---------- o recheio das salas novas: placas, recados, tesouros e bichos escritos junto com a planta de cada uma ---------- */
const cofres=[],naFileira=(r,x,j)=>em(r.id,x*T,j===undefined?alturaDe(r,x):j*T);
for(const r of salas){
 for(const[x,texto,j]of r.placas||[])coisas.push({k:'placa',...naFileira(r,x,j),texto});
 for(const[x,titulo,texto,j,tipo='recado']of r.recados||[])coisas.push({k:tipo,rec:r.id+'-'+x,...naFileira(r,x,j),titulo,texto,faz:t=>{lidos.add(r.id+'-'+x);conversa(t.titulo,[].concat(t.texto),'recado')}});
 for(const[x,nome,j]of r.alavs||[])coisas.push({k:'alav',...naFileira(r,x,j),nome,faz:puxa});
 for(const q of r.ouro||[])ouroOnde.push(q&&[r.id,q[0]*T,q[1]*T-9]);
 (r.caudas||[]).forEach(([x,j],i)=>premios.push({id:`cauda-${r.id}-${i}`,tipo:'cauda',...em(r.id,x*T,j*T-12)}));
 (r.lascas||[]).forEach(([x,j],i)=>premios.push({id:`lasca-${r.id}-${i}`,tipo:'lasca',...em(r.id,x*T,j*T-15)}));
 for(const[id,x,j]of r.tesouros||[])premios.push({id,...(id.startsWith('rot-')?{tipo:'rotulo'}:id.startsWith('amolar')?{tipo:'amolar'}:{}),...em(r.id,x*T,j*T-15)});
 (r.cofres||[]).forEach((q,i)=>{if(q)cofres.push({id:`cofre-${r.id}-${i}`,...naFileira(r,q[0],q[1]),n:q[2]??5})});
 for(const b of(r.bichos||'').split('|')){if(!b.trim())continue;const[t,xy,ab]=b.trim().split(/\s+/),[x,j]=xy.split(',').map(Number),[a,c]=ab?ab.split('-').map(Number):[x-5,x+5],D=MOB[t];
  const lugar=D?.teto||t==='mor'?noTeto(r.id,x*T,j*T):naFileira(r,x,j);ondeBichos.push({t,...lugar,a:a*T,b:c*T})}
}
/* as moedas que entraram no lugar das caudas que saíram: vão no fim da lista, para não trocar o número das que alguém já apanhou */
for(const r of salas)for(const q of r.ouro2||[])ouroOnde.push(q&&[r.id,q[0]*T,q[1]*T-9]);
/* ninguém ronda em cima de uma chegada: quem entra numa sala precisa de chão livre para ver o que tem nela antes de apanhar.
   De cada trecho de ronda sai o pedaço em volta das portas; quem voa ou pende do teto é empurrado para longe delas */
const LONGE={e:5.5,d:5.5,b:5,c:2.6};
for(const d of ondeBichos){
 const r=SALA[d.sala],D=MOB[d.t],anda=D?D.chao:d.t==='esc'||d.t==='gal',Y=d.y-r.y*T;let x=d.x-r.x*T;
 const pisa=x=>{const i=Math.floor(x/T),j=Math.floor((Y+3)/T);if(i<1||i>=r.w-1)return null;const a=r.chao[x|0];if(a<1e5&&Math.abs(a-Y)<14)return a;return'#=T'.includes(r.g[j]?.[i])&&!'#'.includes(r.g[j-1]?.[i])?Y:null};
 const zonas=[];for(const o of Object.values(r.portas)){if(!o.para)continue;const L=LONGE[o.lado]*T;
  if(o.lado==='e'||o.lado==='d'){const pe=Math.min(o.piso,(o.a+o.n)*T);if(anda?Math.abs(Y-pe)<40:Math.abs(Y-pe+20)<60)zonas.push(o.lado==='e'?[-99,L]:[r.w*T-L,1e5])}
  else{const cai=o.lado==='b'?r.h*T:pisoAbaixo((r.x+o.a+o.n/2)*T,r.y*T+4,16)-r.y*T;if(o.lado==='b'?Y>(r.h-(anda?6:9))*T:Math.abs(Y-cai)<(anda?34:80)||!anda&&Y<cai)zonas.push([o.a*T-L,(o.a+o.n)*T+L])}}
 if(!zonas.length)continue;
 if(anda){let P=[[d.a,d.b]];for(const[u,v]of zonas)P=P.flatMap(([a,b])=>[[a,Math.min(b,u)],[Math.max(a,v),b]].filter(q=>q[1]-q[0]>=T*1.5));
  if(!P.length){for(let k=1;k<30&&!P.length;k++)for(const l of[-1,1]){const n=x+l*k*T/2;if(pisa(n)!==null&&pisa(n+l*T)!==null&&!zonas.some(([u,v])=>n>u&&n<v)){P=[[Math.min(n,n+l*2*T),Math.max(n,n+l*2*T)]];break}}}
  if(!P.length)continue;const q=P.find(([a,b])=>x>=a&&x<=b)||P.sort((a,b)=>b[1]-b[0]-a[1]+a[0])[0],n=trava(x,q[0]+4,q[1]-4),y=pisa(n);if(y===null)continue;
  d.a=q[0];d.b=q[1];d.x=r.x*T+n;d.y=r.y*T+y}
 else{const z=zonas.find(([u,v])=>x>u&&x<v);if(!z)continue;const livre=n=>n>T&&n<r.w*T-T&&!zonas.some(([u,v])=>n>u&&n<v)&&r.g[Math.floor((Y+8)/T)]?.[Math.floor(n/T)]==='.'&&(!D?.teto&&d.t!=='mor'||r.g[Math.floor((Y-4)/T)]?.[Math.floor(n/T)]==='#');
  for(let k=0;k<40;k++){const n=[z[0]-k*4,z[1]+k*4].find(livre);if(n!==undefined){d.x=r.x*T+n;break}}}
}
const lidos=new Set(),CAUDAS=premios.filter(q=>q.tipo==='cauda').length,LASCAS=premios.filter(q=>q.tipo==='lasca').length;
const quantos=t=>premios.filter(q=>q.tipo===t&&peguei.has(q.id)).length;
/* o que se apanha encostando. Cauda perdida é ligeira; tesouro para tudo e mostra o que é */
function apanhaPremio(){
 for(const q of premios)if(q.sala===cur.id&&temPremio(q.id)&&bate(p,{x:q.x-9,y:q.y-14,w:18,h:32})){
  peguei.add(q.id);
  if(q.tipo==='cauda'){const n=quantos('cauda');som('caudinha');tremor=2;faisca(q.x,q.y,22,['#7fe6f2','#d8fbff','#ffc93c'],2.4);msg(`Cauda perdida: ${n} de ${CAUDAS}. ${FAMILIAS[DONOS[q.id.slice(6)].f][1]}`+(n===1?' Vó Jabota, no Terreiro, sabe quem é o dono.':''),n===1?460:260);return}
  zeraPose();p.vx=0;estado='pega';pegaT=0;pegaO=q.tipo&&q.tipo!=='rotulo'?q.tipo:q.id;som('tesouro');pegaDiz=(PREMIO[q.tipo]||PREMIO[q.id])(q);tremor=5;faisca(q.x,q.y,30,['#bfe0a0','#ffc93c','#fff1c1'],3);return
 }
}
/* o que está na frente dele e pede um poder: diz uma vez o que é e, quando ele já sabe como, diz como */
function dicaDaFrente(){
 if(p.t%6||!p.onGround||p.caixa||cur.chefe&&lutando())return;
 const s=p.face,pe=p.y+p.h,tx=Math.floor((s>0?p.x+p.w+10:p.x-10)/T),ty=Math.floor((pe-5)/T);
 // buraco de um bloco só, bem na altura do pé
 if(!firme(tx,ty)&&firme(tx,ty-1)&&!firme(tx-s,ty-1)&&!firme(tx-s,ty)&&!cabe(tx*T+3,pe-20))umaVez(p.gaveta?'fresta1':'fresta0',p.gaveta?'Fresta baixa: {aperte fechar}. Ele se fecha na caixa e desliza.':'Fresta baixa demais para um calango em pé. Deitado, dentro da caixa, quem sabe.');
 const cx=(p.x+5)/T-cur.x,y=pe/T-cur.y;
 for(const o of cur.obs){if(quebradas.has(o.id))continue;const dx=Math.max(o.x-cx,cx-o.x-o.w,0);
  if(o.k==='a'){if(dx<=.2&&Math.abs(y-o.y)<.3)umaVez(p.bomba?'podre1':'podre0',p.bomba?'Assoalho podre. Segure {baixo} e {aperte fogo}: a bombinha abre o buraco.':'Assoalho podre: range, mas aguenta um calango. Só cede com um bom estouro.')}
  else if(dx<4&&y>o.y&&y<=o.y+o.h+.1){
   if(o.k==='D')umaVez(p.busca?'candeia1':'candeia0',p.busca?'Porta de candeia só abre com fogo. {Aperte fogo}: um busca-pé resolve.':'Porta de candeia: só abre com fogo. Quem mexe com fogo na Vila mora nos telhados.');
   if(o.k==='B'&&dx<3&&p.chifre&&p.gaveta)umaVez('rachada3','Parede rachada: {aperte fechar} e deslize nela, de chifre na frente.')}}
}
function dicasDoCaminho(){
 dicaDaFrente();
 const lx=p.x-cur.x*T,s=cur.id;
 if(s==='l'){if(!peguei.has('riscada')&&lx<560&&lx>430)umaVez('velas','Velas acesas e fitas penduradas: tem caminho lá pra cima.');if(lx<306&&lx>126&&p.onGround)umaVez('pula','Espinho de ponta vermelha machuca. Segure o pulo para passar.')}
 if(s==='f'&&lx>560&&p.onGround)umaVez('buraco','Tem um buraco no chão: é por ele que se desce para a olaria.');
 if(s==='r'&&p.molhado)umaVez('rio','A água é rasa e só empurra. Onde ela borbulha, vem peixe pulando.');
 if(s==='a'&&peguei.has('riscada')&&p.plat&&lx>352&&lx<400)umaVez('desce','Para descer, ande até o buraco. Em qualquer prateleira, {baixo} com {pular} também desce.');
 if(cur.escuro&&!p.candeeiro)umaVez('escuro','Breu fechado. Com um candeeiro dava para enxergar o caminho.');
}
