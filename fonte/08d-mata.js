/* ---------- a floresta do alto da serra ----------
   A subida muda em quatro degraus: pedra seca, neblina, musgo e mata. Lá em cima é a caatinga de inverno: a mesma planta do sertão seco,
   só que verde e com flor, no único lugar em que ainda chove. No fundo fica a mata encantada, que olha para quem passa. */
for(const[n,v]of[['inverno','aurora'],['subida','aurora'],['encanto','mata']])for(const t of[FIRME,CEU,LUZ])t[n]={...t[v]};
Object.assign(CEU,{
 inverno:{alto:[.09,.17,.25],meio:[.26,.4,.46],baixo:[.82,.86,.66],luzCor:[1.3,1.05,.5],lx:.7,ly:.62,nuvem:[.72,.78,.78],sombra:[.15,.23,.3],cob:.5,disco:.1},
 subida:{alto:[.1,.19,.25],meio:[.4,.42,.46],baixo:[1.4,.66,.36],luzCor:[2.2,1.05,.5],lx:.8,ly:.84,nuvem:[.86,.8,.78],sombra:[.2,.25,.31],cob:.5,disco:.1},
 encanto:{alto:[.012,.03,.04],meio:[.03,.085,.09],baixo:[.06,.16,.14],luzCor:[.08,.2,.16],lx:.5,ly:.3,nuvem:[.07,.16,.14],sombra:[.015,.04,.045],cob:.5,disco:0}});
Object.assign(LUZ,{
 inverno:{dir:norma([.4,-.8,.46]),sol:[2.5,2.25,1.6],ceu:[.34,.46,.46],rebote:[.2,.28,.12]},
 subida:{dir:norma([.56,-.62,.55]),sol:[2.45,1.8,1.4],ceu:[.42,.46,.52],rebote:[.28,.24,.2]},
 encanto:{dir:norma([-.3,-.84,.46]),sol:[.95,1.35,1.05],ceu:[.16,.3,.27],rebote:[.06,.16,.12]}});
Object.assign(ARES,{inverno:[[.6,.72,.66],[.56,.68,.5]],subida:[[.76,.66,.68],[.74,.62,.56]],encanto:[[.07,.17,.16],[.04,.1,.1]]});
Object.assign(MATO_DE,{inverno:{passo:5,frente:.45,cores:['#6fa83c','#8cc24a','#4f8a34','#a9cf5c'],alt:[4,11]},encanto:{passo:6,frente:.45,cores:['#2f6a4a','#3f8a5a','#255a44','#5aa06a'],alt:[5,14]},subida:{jeito:matoDaSubida}});
FIRME.inverno.borda={k:.42,l:2.3,cor:[.66,.8,.34]};FIRME.encanto.borda={k:.5,l:2.3,cor:[.3,.7,.5]};FIRME.subida.borda={k:.4,l:2.3,cor:[.98,.74,.56]};
Object.assign(BREU,{inverno:[.014,.011,.007],encanto:[.004,.012,.012]});
Object.assign(CLARAO,{inverno:[210,236,190],subida:[240,214,204],encanto:[120,220,190]});Object.assign(AR_LONGE,{inverno:.24,subida:.34,encanto:.26});
/* na subida, o mato do pé da serra é palha; o de cima é verde */
const VERDE_ATE=22*T;
function matoDaSubida(r,luz,E,evita){
 const f=(sem,o)=>sorteiaMato(r,luz,E,sem,{evita,...o}),seco=f(5,{passo:13,cores:['#b9a07c','#94805f','#d2bb90','#7f6d54'],alt:[4,9]}),verde=f(8,{passo:6,cores:['#7f9a4a','#8cb84a','#5f8a3a','#a3c068'],alt:[4,11]}),q=sorte(3);
 // no meio da subida os dois se misturam
 const sobe=l=>l.filter(m=>q()<suave(VERDE_ATE+3*T,VERDE_ATE-9*T,m.y)),desce=l=>l.filter(m=>m.y>VERDE_ATE-4*T);
 return{atras:[...desce(seco.atras),...sobe(verde.atras)],frente:[...desce(seco.frente),...sobe(verde.frente)]};
}
/* ===== plantas que só existem onde chove ===== */
/* pinta por cima de uma peça pronta */
const enfeitada=(p,f)=>{const g=pincel(p.c);g.save();g.scale(p.E,p.E);g.translate(p.x,p.y);f(g,p);g.restore();return p};
/* o cacto que fulora: uma flor na ponta de cada braço */
const comFlor=(p,n,sem,raio=2.4,cs=['#fff8ea','#f2c94a','#f0dcc8'])=>enfeitada(p,g=>{
 const im=p.c.getContext('2d').getImageData(0,0,p.c.width,p.c.height),W=p.c.width,topo=[];for(let x=0;x<W;x+=2){let y=0;while(y<p.c.height&&im.data[(y*W+x)*4+3]<150)y++;topo.push(y)}
 const ps=[];for(let i=4;i<topo.length-4;i++)if(topo[i]<p.c.height*.72&&[1,2,3,4].every(k=>topo[i]<=topo[i-k]&&topo[i]<=topo[i+k])){if(!ps.length||i*2/p.E-ps[ps.length-1][0]>7)ps.push([i*2/p.E,topo[i]/p.E])}
 for(const[x,y]of ps.slice(0,n))for(let k=0;k<2;k++)for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*(k?.26:.42);g.fillStyle=cs[k?1:i%2?0:2];g.save();g.translate(x-p.x,y-p.y+1);g.rotate(a);g.beginPath();g.ellipse(raio*(k?.8:1.2),0,raio*(k?.8:1.25),raio*.34,0,0,TAU);g.fill();g.restore()}});
/* jitirana: cipó de flor que cobre pedra e cerca */
const jitirana=(l,luz,E,sem,cs=['#7a5ad8','#a06ae8','#e07ac8'])=>pranchaDe(l+14,24,E,l/2+7,9,g=>{const r=sorte(sem*19);
 for(let i=0;i<l/2.4;i++){const x=(r()-.5)*l,y=(r()-.5)*6+Math.abs(x/l)*5;g.fillStyle=luzir(lin(['#4f8f34','#6aa83e','#3f7a30'][i%3]),(r()-.5)*.8,-.5,.6,luz,.7+r()*.5);g.save();g.translate(x,y);g.rotate(r()*TAU);g.beginPath();g.moveTo(0,-2.2);g.quadraticCurveTo(2.6,-2.6,2.2,0);g.quadraticCurveTo(1.4,2.2,0,3);g.quadraticCurveTo(-1.4,2.2,-2.2,0);g.quadraticCurveTo(-2.6,-2.6,0,-2.2);g.fill();g.restore()}
 for(let i=0;i<l/9;i++){const x=(i+.5)/(l/9)*l-l/2+(r()-.5)*4,y=(r()-.5)*5+Math.abs(x/l)*4;g.fillStyle=luzir(lin(cs[i%cs.length]),0,-.5,.8,luz,1.1);g.beginPath();g.ellipse(x,y,3,2.7,0,0,TAU);g.fill();g.strokeStyle='rgba(255,240,255,.75)';g.lineWidth=.5;for(let k=0;k<5;k++){const a=k/5*TAU+i;g.beginPath();g.moveTo(x,y);g.lineTo(x+Math.cos(a)*2.4,y+Math.sin(a)*2.2);g.stroke()}g.fillStyle='#fff6d8';g.beginPath();g.arc(x,y,.8,0,TAU);g.fill()}});
/* cortina de cipó com flor, pendurada de cima */
const cipoal=(l,h,luz,E,sem)=>pranchaDe(l+24,h+12,E,l/2+12,4,g=>{const r=sorte(sem*23+1),cs=['#7a5ad8','#a06ae8','#e07ac8','#f2c832'];
 for(let i=0;i<l/7;i++){const x=(i+.5)*7-l/2+(r()-.5)*5,d=h*(.35+r()*.6),b=(r()-.5)*16;g.strokeStyle=luzir(lin(['#5a7a34','#6f8f3c','#4a5f2c'][i%3]),.3,-.3,.8,luz,.8);g.lineWidth=.9+r()*.9;g.beginPath();g.moveTo(x,-4);g.quadraticCurveTo(x+b,d*.55,x+b*.4,d);g.stroke();
  for(let k=1;k<d/5;k++){const u=k*5/d,X=mistura(mistura(x,x+b,u),mistura(x+b,x+b*.4,u),u)+(r()-.5)*5,Y=-4+(d+4)*u;g.fillStyle=luzir(lin(['#5f9a38','#7ab044','#3f7a30'][k%3]),(r()-.5)*.7,-.5,.6,luz,.8+r()*.4);g.beginPath();g.ellipse(X,Y,2.3,1.3,r()*3,0,TAU);g.fill();if(r()<.13){const c=cs[r()*3|0];g.fillStyle=luzir(lin(c),0,-.4,.8,luz,1.1);g.beginPath();g.ellipse(X,Y,2.5,2.3,0,0,TAU);g.fill();g.fillStyle='#fff6d8';g.beginPath();g.arc(X,Y,.7,0,TAU);g.fill()}}}});
/* tronco com cara: aqui só os buracos; quem olha é a tela (olhosDaMata) */
const OLHO_DE_PAU=[13,-2.4];
const troncoComCara=(l,h,onde,luz,E,sem)=>enfeitada(troncoVelho(l,h,luz,E,sem,'#5a5a48'),g=>{g.save();g.translate(0,-onde);g.scale(l/60,l/60);g.lineCap='round';
 for(const q of[-1,1]){g.fillStyle='rgba(10,14,12,.88)';g.beginPath();g.moveTo(q*5,-2);g.quadraticCurveTo(q*13,-12,q*21,-1);g.quadraticCurveTo(q*13,5,q*5,-2);g.fill();g.strokeStyle='rgba(150,170,120,.6)';g.lineWidth=2.4;g.beginPath();g.moveTo(q*3,-9);g.quadraticCurveTo(q*13,-19,q*24,-7);g.stroke()}
 g.fillStyle='rgba(20,22,16,.6)';g.beginPath();g.moveTo(-3,2);g.quadraticCurveTo(-7,15,-3,17);g.quadraticCurveTo(0,20,4,17);g.quadraticCurveTo(6,12,3,2);g.fill();
 g.fillStyle='rgba(8,12,10,.9)';g.beginPath();g.moveTo(-16,27);g.quadraticCurveTo(0,23,17,26);g.quadraticCurveTo(8,38,-2,37);g.quadraticCurveTo(-12,36,-16,27);g.fill();g.strokeStyle='rgba(150,170,120,.5)';g.lineWidth=1.6;g.beginPath();g.moveTo(-19,25);g.quadraticCurveTo(0,20,20,24);g.stroke();g.restore()});
/* árvore velha de dois braços: o galho grosso corre deitado perto do teto, com folha em cima, e é nele que a abelha pendura a casa */
const arvoreMae=(l,h,luz,E,sem,tr=46,casca='#7d6248')=>pranchaDe(l+60,h+30,E,l/2+30,h+14,g=>{const r=sorte(sem*7+2),b=lin(casca),pts=[];
 for(const s of[-1,1])for(const[q,y0,w,k]of[[.98,h-34,13,1],[.6,h-70,9,.8]]){let a=0;const n=16,L=l/2*q,ps=linha(s*tr*.14,-y0+26,w*1.5*(tr/46)**.5,n,t=>({dx:s*L/n,dy:-24*k/n*(1.9-2*t)+Math.sin(t*9+s+sem)*1.4,w:w*(tr/46)**.5*(1-.72*t)}));tubo(g,ps,{cor:b,luz,tiras:14,ponta:false,variar:.3,sem:sem+s+k});for(const p of ps)pts.push(p);
  for(let i=3;i<n;i+=2){const p=ps[i];g.strokeStyle=luzir(b,.2,-.4,.8,luz,.9);g.lineWidth=2.4*(1-i/n)+.7;g.beginPath();g.moveTo(p.x,p.y);const X=p.x+s*(6+r()*12),Y=p.y-12-r()*16;g.quadraticCurveTo(p.x+s*2,p.y-9,X,Y);g.stroke();pts.push({x:X,y:Y})}}
 g.drawImage(troncoVelho(tr,h,luz,E,sem,casca).c,-tr*1.6,-h-4,tr*3.2,h+12);
 const cs=['#4f8a34','#5f9a3a','#79b04a','#93c45a'].map(lin);for(const p of pts)for(let i=0;i<34;i++){const a=r()*TAU,q=Math.sqrt(r()),X=p.x+Math.cos(a)*q*21,Y=p.y-9+Math.sin(a)*q*10;g.fillStyle=luzir(cs[Math.min(3,(.5-Math.sin(a)*q*.6+r()*.5)*3|0)]||cs[0],(r()-.5)*.6,-.5,.6,luz,.7+r()*.4);g.beginPath();g.ellipse(X,Y,2.3+r(),1.2+r()*.5,r()*3,0,TAU);g.fill()}});
/* tapete de folhinha e flor em todo topo de pedra. "ate" é a altura em que ele acaba, descendo */
function tapete(c,ate,v=1,cs=['#5f9a34','#7fb844','#4a8030','#9ccc58','#6fa83c'],fl=['#fff4d8','#e87ab0','#f7c51c']){c.D.push(g=>{const r=sorte(31);
 for(const[X0,X1,f]of[[0,c.r.w*T,X=>c.r.chao[X|0]]].concat(topos(c.r).map(p=>[p.i*T+1,(p.i+p.n)*T-1,()=>p.j*T])))for(let X=X0;X<X1;X+=.55){const Y=f(X);if(Y>1e5||c.r.g[Math.floor(Y/T-.6)]?.[X/T|0]!=='.')continue;const tem=suave(ate,ate-9*T,Y);if(tem<1&&r()>tem)continue;
  const q=r(),d=q*q*6*v;g.fillStyle=luzir(lin(cs[r()*5|0]),(r()-.5)*.6,-.6,.6,c.luz,.62+r()*.5-d*.05);g.beginPath();g.ellipse(X,Y+d-.6,1.5+r()*1.4,.8+r()*.7,r()*.8-.4,0,TAU);g.fill();if(fl&&r()<.012){g.fillStyle=fl[r()*fl.length|0];g.beginPath();g.arc(X,Y-1.6,1.2,0,TAU);g.fill()}}})}
const florida=(alt,cor,ar,largura=1.45)=>(c,x,y,v=1)=>c.atras(arvoreSeca(alt*v,x|0,c.luz,c.E,{folhas:1,folha:cor,largura}),x,y+5,{},ar);
Object.assign(DECO,{
 // a pedra da subida: barro quente no pé da serra, musgo escorrendo lá em cima
 degraus:c=>{c.D.push(g=>{g.globalCompositeOperation='source-atop';const z=g.createLinearGradient(0,0,0,c.h);for(const[u,k]of[[0,'rgba(64,104,44,.2)'],[.3,'rgba(84,112,64,.14)'],[.52,'rgba(190,184,196,.1)'],[.72,'rgba(206,120,66,.12)'],[1,'rgba(214,104,44,.2)']])z.addColorStop(u,k);g.fillStyle=z;g.fillRect(0,0,c.w,c.h);g.globalCompositeOperation='source-over'});
  for(const t of topos(c.r))if(t.j<20&&c.r.g[t.j+2]?.[t.i]==='#')c.D.push(g=>{g.globalAlpha=suave(22,12,t.j);for(let i=t.i;i<t.i+t.n-1;i+=3.4)por(g,musgoNaPedra(24+(i*7%5)*7,c.luz,c.E,i|0),i*T+3,t.j*T)})},
 tapete:(c,x,y,v=1)=>tapete(c,x,v),relva:(c,x,y,v=1)=>tapete(c,x,v,['#2f6a4a','#3f8a5a','#255a44','#5aa06a','#377a54'],null),
 ipe:florida(118,'#f7c51c',.12),iperosa:florida(112,'#e87ab0',.16),copada:florida(128,'#6fa63a',.14,1.7),catingueira:florida(104,'#8fae3c',.16),
 umbu:(c,x,y,v=1)=>c.atras(enfeitada(arvoreSeca(170*v,5,c.luz,c.E,{folhas:1,folha:'#5f9a34',largura:2}),(g,p)=>{ // o umbu só nasce onde tem folha
  const r=sorte(4),W=p.c.width,H=p.c.height,im=p.c.getContext('2d').getImageData(0,0,W,H).data,tem=(x,y)=>{const X=x*p.E|0,Y=y*p.E|0;return X>0&&Y>0&&X<W&&Y<H&&im[(Y*W+X)*4+3]>200};
  for(let i=0,n=0;i<900&&n<34;i++){const x=r()*p.w,y=r()*p.h*.62;if(!tem(x,y)||!tem(x+3,y+3)||!tem(x-3,y+3)||!tem(x,y-4))continue;n++;g.fillStyle=luzir(lin('#a9bb3c'),0,-.4,.8,c.luz,.95);g.beginPath();g.ellipse(x-p.x,y-p.y,1.8,2,0,0,TAU);g.fill();g.fillStyle='rgba(248,250,200,.5)';g.beginPath();g.arc(x-p.x-.5,y-p.y-.7,.5,0,TAU);g.fill()}}),x,y+5,{},.1),
 fulora:(c,x,y,v=1)=>c.atras(comFlor(mandacaru(88*v,(x|0)*3+1,c.luz,c.E),5,x|0,3.2),x,y+4,{},.06),jitirana:(c,x,y,v=1)=>c.D.push(g=>por(g,jitirana(46*v,c.luz,c.E,x|0),x,y)),
 cipo:(c,x,y,v=1)=>c.atras(cipoal(58,92*v,c.luz,c.E,x|0),x,y,{},.12),
 // o tronco nasce sempre no chão da sala; o número da fileira diz a que altura fica a cara
 cara:(c,x,y,v=1)=>{const b=c.r.chao[x|0],Y=Math.abs(y-b)<T?b+5-(b+10)*.36:y;c.atras(troncoComCara(62*v,b+10,b+5-Y,c.luz,c.E,x|0),x,b+5,{},.12);(c.k.caras=c.k.caras||[]).push([x,Y,62*v/60])},
 tronco:(c,x,y,v=1)=>c.atras(troncoVelho(40*v,y+10,c.luz,c.E,x|0,'#5a5a48'),x,y+5,{},.36),
 feto:(c,x,y,v=1)=>c.atras(samambaia(22*v,x|0,c.luz,c.E,c.r.clima==='encanto'?['#3f8a5a','#5aa870','#2f6a4a']:['#4f8f3a','#6aa844','#3f7a34']),x,y+3,{},.04),
 mae:(c,x,y,v=24)=>c.atras(arvoreMae(v*T,y+10,c.luz,c.E,x|0),x,y+5,{},.12),
 musgo:(c,x,y,v=1)=>c.atras(pedraMusgosa(58*v,34*v,c.luz,c.E,x|0),x,y+4,{},.05)});
/* ===== o que se vê ao longe ===== */
/* planta do fundo é pintada uma vez só, já com a cor da distância, e repetida em todas as salas da mata: refazer dezenas delas por sala pesava no passeio */
const PLANTADAS={},plantaUma=(nome,E,ar,arCor,f)=>PLANTADAS[nome+E]||(PLANTADAS[nome+E]=(p=>{const c=tela(p.c.width,p.c.height),g=c.getContext('2d');g.drawImage(p.c,0,0);g.globalCompositeOperation='source-atop';g.fillStyle=`rgba(${arCor.map(paraTela)},${ar})`;g.fillRect(0,0,c.width,c.height);return{...p,c}})(f()));
const COPAS=[['#6fa63a',1.6],['#8fae3c',1.5],['#5f9a34',1.8],['#f2c02a',1.45],['#7aa844',1.5],['#e08ab8',1.45]];
/* caatinga de inverno: serra na névoa e morro verde, com ipê e mandacaru em flor */
FUNDO.inverno=async({sala,E,luz,junta,med})=>{
 const cl='inverno',cs=['#5f9a38','#7fb446','#4f8a34','#f2c832','#8cbc4c','#e08ab8','#6aa43e'],S=sala.x*3+sala.y,r=sorte(S+1),q=Math.min(E,2)/2; // céu e serra ao longe são mancha macia: metade dos pontos dá o mesmo desenho
 {const[w,h]=med(.04,.08);junta(await pintaCeu(cl,w,h,q),.04,.08)}
 {const[w,h]=med(.1,.16);junta(await serra({w,h,E:q,perfil:mesas(S+3,w,3,34,70,h*.78),luz,esc:3.2,ar:[.5,.86],arCor:ARES[cl][0],relevo:.7,mat:'humus'}),.1,.16)}
 // cada morro sai de dentro de um lençol de névoa
 const nevoa=(g,w,h,pf,a)=>{for(let i=0;i<w/38;i++){const x=(i+r())*38,y=pf(x)+14+r()*16,s=44+r()*46,z=g.createRadialGradient(0,0,0,0,0,1);z.addColorStop(0,`rgba(226,238,232,${a})`);z.addColorStop(1,'rgba(226,238,232,0)');g.save();g.translate(x,y);g.scale(s,s*.26);g.fillStyle=z;g.fillRect(-1,-1,2,2);g.restore()}};
 {const[w,h]=med(.22,.26),pf=morros(S+1,h*.86,22,.8);junta(camada(w,h,E,g=>{for(let i=0;i<w/9;i++){const x=r()*w;galhada(g,x,pf(x),36+r()*34,i+S,nevoada(cl,'#6a5a48',.7),{esp:.8,n:2,folha:nevoada(cl,cs[[0,1,2,4,6][i%5]],.62),densa:1.3})}chaoFundo(g,w,h,pf,nevoada(cl,'#6f9a40',.6),nevoada(cl,'#5a7a3a',.42));for(let i=0;i<w/6;i++){const x=r()*w;g.fillStyle=nevoada(cl,cs[i%3],.54);g.beginPath();g.ellipse(x,pf(x)+4+r()*18,5+r()*9,2+r()*2,0,0,TAU);g.fill()}nevoa(g,w,h,pf,.5)}),.22,.26)}
 {const[w,h]=med(.42,.46),pf=morros(S+9,h*.95,16,.9),AR=ARES[cl][1],copa=COPAS.map(([folha,largura],i)=>plantaUma('copa'+i,E,.5,AR,()=>arvoreSeca(96+i%3*16,i*5+2,luz,E*.7,{folhas:1,folha,largura}))),cacto=i=>plantaUma('cacto'+i,E,.4,AR,()=>comFlor(mandacaru([84,72,94,78][i],i+3,luz,E),4,i,2.6)),tufo=i=>plantaUma('tufo'+i,E,.4,AR,()=>moita(30,15,i,luz,E,{seca:0,cores:['#5f9a38','#7ab044','#4a8030']}));junta(camada(w,h,E,g=>{
  for(let i=0,n=Math.ceil(w/44);i<n;i++){const x=(i+.1+r()*.8)*44;por(g,copa[(i*4+S)%7%6],x,pf(x)+4,{esc:.62+r()*.4,vira:r()<.5})}
  for(let i=0;i<Math.max(1,w/240);i++){const x=(i+.2+r()*.6)*240;por(g,cacto((i+S)%4),x,pf(x)+4,{vira:r()<.5})}
  chaoFundo(g,w,h,pf,nevoada(cl,'#7aa83e',.4),nevoada(cl,'#4f7430',.26));for(let i=0;i<w/11;i++){const x=r()*w;por(g,tufo(i%6),x,pf(x)+3+r()*5,{esc:.4+r()*.6,vira:r()<.5})}nevoa(g,w,h,pf,.36)}),.42,.46)}
};
/* a serra que se sobe: quatro patamares, do cacto à copa, com um banco de neblina no meio */
FUNDO.subida=async({sala,E,luz,junta,med})=>{
 const cl='subida',S=7,r=sorte(S),q=Math.min(E,2)/2,AR=ARES[cl];
 {const[w,h]=med(.04,.34);junta(await pintaCeu(cl,w,h,q),.04,.34)}
 // o sertão seco, lá embaixo
 {const[w,h]=med(.1,.44);junta(await serra({w,h,E:q,perfil:mesas(S+3,w,4,26,62,h*.8),luz,esc:3.2,ar:[.3,.62],arCor:[.86,.44,.3],relevo:.7,mat:'granito'}),.1,.44)}
 // o banco de neblina: de baixo é teto, de cima é mar
 {const[w,h]=med(.2,.5),c=await marDeNuvem(w,h,h*.42,E/2,8,[1.2,1.08,1.06],[.78,.7,.73],[.48,.44,.49]),g=pincel(c),z=g.createLinearGradient(0,c.height*.49,0,c.height*.64);z.addColorStop(0,'rgba(0,0,0,0)');z.addColorStop(1,'#000');g.globalCompositeOperation='destination-out';g.fillStyle=z;g.fillRect(0,c.height*.49,c.width,c.height);junta(c,.2,.5)}
 // o paredão, em degraus
 {const[w,h]=med(.42,.6),D=[[w*.3,h*.21],[w*.47,h*.41],[w*.64,h*.61],[w*.83,h*.8]],base=h*.985;
  const pf=x=>{let y=D[0][1];D.forEach(([a],i)=>{y=mistura(y,D[i+1]?.[1]??base,suave(a,a+15,x+(liso(R.medio,y*2+i*31,7)-.5)*10))});return y-(liso(R.medio,x*1.6+9,40)-.5)*7-(liso(R.fino,x*2.2,12)-.5)*2.4};
  const pedra=await serra({w,h,E:E/2,perfil:pf,luz,esc:1.5,ar:[.2,.34],arCor:AR[0],mat:'granito'}),c=tela(w*E,h*E),g=pincel(c);g.scale(E,E);g.drawImage(pedra,0,0,w,h);
  // musgo em cima, neblina no meio, barro quente embaixo
  g.globalCompositeOperation='source-atop';{const z=g.createLinearGradient(0,h*.18,0,h);for(const[u,k]of[[0,'rgba(96,136,78,.5)'],[.26,'rgba(112,146,100,.4)'],[.44,'rgba(214,208,212,.42)'],[.6,'rgba(206,176,164,.26)'],[.76,'rgba(206,116,72,.22)'],[1,'rgba(196,98,56,.3)']])z.addColorStop(u,k);g.fillStyle=z;g.fillRect(0,0,w,h)}g.globalCompositeOperation='source-over';
  const op=(ar,k=0)=>({ar,arCor:k?[.62,.72,.6]:entre(AR[0],AR[1],.4)}),em=(p,x,o)=>atras(g,p,x,pf(x)+5,o); // o pé de cada planta fica atrás da beira da pedra
  // 1: copa verde lá em cima
  const copa=[2,4,0,3].map(i=>plantaUma('copa-da-serra'+i,E,.3,[.62,.72,.6],()=>arvoreSeca(104,i*7+3,luz,E*.8,{folhas:1,folha:COPAS[i][0],largura:COPAS[i][1]})));
  for(let i=0;i<9;i++){const x=(i+.2+r()*.6)*D[0][0]/9;em(copa[i%4],x,{esc:.66+r()*.34,vira:r()<.5})}
  for(let i=0;i<D[0][0]*1.1;i++){const x=r()*D[0][0];g.fillStyle=cor([[112,156,70],[86,130,58],[136,176,82],[98,144,64]][i%4],1);g.beginPath();g.ellipse(x,pf(x)+r()*r()*7-1.4,1.5+r()*2,.9+r()*1.1,r()*1.2-.6,0,TAU);g.fill()}
  // cipó escorrendo do primeiro para o segundo degrau
  for(let i=0;i<12;i++){const x=D[0][0]-6+r()*18,y=pf(D[0][0]-8)+2+r()*6,l=16+r()*52;g.strokeStyle=cor([[96,136,66],[78,116,56]][i&1],1);g.lineWidth=.8+r()*.8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+5+r()*5,y+l*.5,x+3+r()*8,y+l);g.stroke()}
  // 2: samambaia, musgo e o fio d'água
  {const a=D[0][0]+18,b=D[1][0]-4;for(let i=0;i<5;i++)em(i&1?pedraMusgosa(30,17,luz,E,i):samambaia(15+r()*7,i+2,luz,E,['#5f8a44','#7aa650','#4a7438']),mistura(a,b,(i+.5)/5),op(.24,1));g.globalCompositeOperation='destination-over';galhada(g,mistura(a,b,.55),pf(mistura(a,b,.55))+4,46,17,nevoada(cl,'#5a4a42',.4),{n:3,folha:cor([128,158,92],1),densa:1.1});g.globalCompositeOperation='source-over';
   const x=D[1][0]+9,z=g.createLinearGradient(0,D[1][1],0,D[2][1]);z.addColorStop(0,'rgba(226,246,250,.85)');z.addColorStop(1,'rgba(226,246,250,.15)');g.fillStyle=z; // fio cheio, e não risco: risco em degradê faz a placa de vídeo parar para aprender
   for(let i=0;i<4;i++){const l=.65-i*.1;g.beginPath();g.moveTo(x-4+i*2.4-l,D[1][1]+1);g.quadraticCurveTo(x+4+i*2-l,D[1][1]+20,x+5+i*2.2-l,D[2][1]+4);g.lineTo(x+5+i*2.2+l,D[2][1]+4);g.quadraticCurveTo(x+4+i*2+l,D[1][1]+20,x-4+i*2.4+l,D[1][1]+1);g.fill()}}
  // 3: pau pelado, quase sumido
  {const a=D[1][0]+22,b=D[2][0]-4;em(arvoreSeca(48,4,luz,E,{folhas:.1}),mistura(a,b,.3),op(.56));em(arvoreSeca(34,9,luz,E,{folhas:.05}),mistura(a,b,.82),op(.62))}
  // 4: cacto e pedra seca
  {const a=D[2][0]+20,b=D[3][0]-4;em(mandacaru(50,3,luz,E),mistura(a,b,.36),op(.36));em(moita(18,9,2,luz,E,{seca:.8}),mistura(a,b,.8),op(.34));em(mandacaru(34,8,luz,E),D[3][0]+34,op(.3));em(moita(24,12,4,luz,E,{seca:.6}),w-14,op(.3))}
  junta(c,.42,.6)}
};
/* mata encantada: tronco atrás de tronco, e olho de dois em dois no escuro */
FUNDO.encanto=async({sala,E,junta,med})=>{
 const S=sala.x*3+sala.y,r=sorte(S+1),cl='encanto';
 {const[w,h]=med(.04,.08);junta(await pintaCeu(cl,w,h,Math.min(E,2)),.04,.08)}
 const ve=(fx,fy,t,n,l0,l1,quantos)=>{const[w,h]=med(fx,fy),olhos=[];
  const c=camada(w,h,E,g=>{for(let i=0;i<w/n;i++){const x=(i+r()*.8)*n;troncoMata(g,x,h,l0+r()*(l1-l0),nevoada(cl,'#16241e',t),nevoada(cl,'#3a5a48',t),i+S,nevoada(cl,'#1f3a2c',t))}
   folhagem(g,w,h*(.24+(1-t)*.14),Math.min(n/4.2,20),['#0f2a20','#1a4030','#28583e','#3a7450'].map(c=>nevoada(cl,c,t)),r);const pf=morros(S+fx*90,h*.93,14,1);chaoFundo(g,w,h,pf,nevoada(cl,'#1f4a34',t),nevoada(cl,'#0c1e18',t*.7));
   const z=g.createLinearGradient(0,h*.5,0,h);z.addColorStop(0,'rgba(120,190,170,0)');z.addColorStop(1,`rgba(120,190,170,${.34*t+.1})`);g.fillStyle=z;g.fillRect(0,h*.5,w,h*.5)});
  for(let i=0;i<quantos;i++)olhos.push([(i+.2+r()*.6)*w/quantos,h*(.3+r()*.4),1.4+r()*1.6,r()]);
  junta(c,fx,fy,{olhos})};
 ve(.12,.16,.76,36,5,11,5);ve(.26,.3,.48,70,11,21,5);ve(.46,.5,.2,150,22,40,4);
};
