/* ---------- montagem das salas: o que fica atrás, o chão e o que fica na frente ---------- */
/* árvore com galhos no lugar exato das prateleiras, para subir nela */
function arvoreDeSubir(w,h,E,px,py,linhas,sem,luz,{casca='#8a7362',folhas=['#8f9f4c','#a8a04a','#74863c'],densa=1}={}){
 const r=sorte(sem),cc=lin(casca),fs=folhas.map(lin);
 return pranchaDe(w,h,E,px,py,g=>{
  const copa=[],ramo=(x,y,a,l,q)=>{const n=5,p=linha(x,y,q,n,()=>{a+=(r()-.5)*.55;return{dx:Math.cos(a)*l/n,dy:Math.sin(a)*l/n,w:q*.6}});g.strokeStyle=luzir(cc,luz.dir[0]*.4,-.3,.8,luz,.85);for(let i=0;i<n;i++){g.lineWidth=Math.max(.3,q*(1-i/n));g.beginPath();g.moveTo(p[i].x,p[i].y);g.lineTo(p[i+1].x,p[i+1].y);g.stroke()}for(const o of p.slice(1))if(r()<.8*densa)copa.push([o.x,o.y,r()]);if(l>9)for(let i=0;i<2;i++){const o=p[2+(r()*3|0)];ramo(o.x,o.y,a+(i?-1:1)*(.5+r()*.6),l*.62,q*.6)}};
  for(const L0 of linhas){const pts=[];for(let i=0;i<L0.length-1;i++)for(let j=0;j<5;j++){const t=j/5,a=L0[Math.max(0,i-1)],b=L0[i],c=L0[i+1],d=L0[Math.min(L0.length-1,i+2)],cr=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);pts.push({x:cr(0),y:cr(1),w:cr(2)})}const u=L0[L0.length-1];pts.push({x:u[0],y:u[1],w:u[2]});L0.pts=pts;
   for(const p of pts)if(p.w<10&&r()<.62)ramo(p.x,p.y-p.w*.3,-Math.PI/2+(r()-.5)*2,9+r()*15,1.1)}
  for(const L0 of linhas)comSombra(g,w,h,-px,-py,E,0,1.6,2,.4,q=>tubo(q,L0.pts,{cor:cc,luz,tiras:16,ponta:false,variar:.22,sem:sem+L0.length}));
  manchar(g,w,h,-px,-py,{forca:.42,f:3.2,sem});
  for(const[x,y,q]of copa){const n=3+(q*4|0);for(let i=0;i<n;i++){const a=r()*TAU,s=1+r()*1.2;g.fillStyle=luzir(fs[r()*fs.length|0],Math.cos(a)*.7,-.4+Math.sin(a)*.5,.6,luz,.7+r()*.5);g.save();g.translate(x+Math.cos(a)*2.6,y+Math.sin(a)*2);g.rotate(a);g.beginPath();g.ellipse(0,0,s,s*.46,0,0,TAU);g.fill();g.restore()}}
 });
}
/* estalactites do fundo, presas no teto. São enfeite: rombudas, apagadas e nunca no chão, para não parecerem espinho */
function campoPingentes(r){
 const w=r.w*T,h=r.h*T,q=sorte(r.x*7+r.y),cs=[];
 for(let i=0;i<r.w;i++)for(let j=0;j<r.h-1;j++){
  const a=r.g[j][i],b=r.g[j+1][i];
  if(a==='#'&&(b==='.'||b==='=')){let vao=0;while(j+1+vao<r.h&&r.g[j+1+vao][i]==='.')vao++;if(vao<3)continue;const n=q()<.5?1:2;for(let k=0;k<n;k++)if(q()<.62)cs.push([(i+q())*T,(j+1)*T-5,1,Math.min(vao*T*.34,8+q()**2.2*26),6+q()*9])}
 }
 const m=new Uint8Array(w*h);
 for(const[cx,y0,s,l,wd]of cs)for(let k=0;k<l;k++){const t=k/l,ww=wd*(1-t)**.4*.5+(liso(R.medio,cx*3,k*2.2)-.5)*1.6,x=cx+(liso(R.grosso,cx,k)-.5)*4,y=Math.round(y0+s*k);if(y<0||y>=h||ww<.35)continue;for(let u=Math.max(0,Math.round(x-ww));u<=Math.min(w-1,Math.round(x+ww));u++)m[y*w+u]=1}
 return campoDe((x,y)=>m[(y|0)*w+(x|0)],w,h,1);
}
/* capim que balança atrás e na frente do calango */
function sorteiaMato(r,luz,E,sem,{passo=9,evita=[],alt=[5,13],cores,frente=.45,plantas=[]}={}){
 const q=sorte(sem),tufos=[0,1,2,3,4,5].map(i=>capim(mistura(alt[0],alt[1],i/5),i+sem,luz,E,{n:12+i*4,...(cores?{cores}:{})})),atrasL=[],frenteL=[];
 for(let x=20;x<r.w*T-20;x+=passo*(.4+q()*1.4)){
  const y=r.chao[x|0];if(y>1e5||r.g[Math.floor(y/T-.6)][x/T|0]!=='.')continue;if(evita.some(([a,b])=>x>a*T&&x<b*T))continue;
  const t=tufos[q()*q()*6|0];(q()<frente?frenteL:atrasL).push({p:t,x,y:y+1.5+q()*1.5,f:q()*9,k:.75+q()*.5});
 }
 for(const p of(SEM_LAJE.has(r.id)?[]:prateleiras(r)).concat(topos(r)))for(let x=p.i*T+4;x<(p.i+p.n)*T-3;x+=passo*(.8+q()*2.4))if(q()<.6)(q()<.4?frenteL:atrasL).push({p:tufos[q()*4|0],x,y:p.j*T+1.5,f:q()*9,k:.6+q()*.4});
 return{atras:atrasL,frente:frenteL};
}
/* topos de blocos de rocha onde se pisa */
function topos(r){const out=[];for(let j=2;j<r.h-1;j++)for(let i=1;i<r.w-1;i++)if(r.g[j][i]==='#'&&r.g[j-1][i]==='.'){let k=i;while(k<r.w-1&&r.g[j][k]==='#'&&r.g[j-1][k]==='.')k++;out.push({i,j,n:k-i});i=k}return out}

/* grupos de velas acesas: pinta as velas no palco e guarda o lugar das chamas */
function acendeVelas(D,k,luz,E,ls){k.chamas=k.chamas||[];for(const[x,y,l]of ls){const v=velinhas(luz,E,l);D.push(g=>por(g,v,x,y+.6));l.forEach(([a,h],i)=>k.chamas.push([x+a,y-h-.6,3,i+(x&3)]))}}

/* dentes de pedra que fecham o salão na hora da luta: uns descem do teto, outros sobem do chão */
const LAMPAS=[104,262,572],FOGAREUS=[332,504];
async function dentesDePedra(luz,E,mat='escorrido'){
 const W=46,H=70,faz=async(ds,cima)=>{const m=campoDe((x,y)=>{const v=cima?y:H-y;return ds.some(([cx,l,a])=>v<a&&Math.abs(x-cx-(liso(R.medio,cx*9,v*1.8)-.5)*3)<(l+(liso(R.medio,cx*3,v*3)-.5)*3)*(1-v/a)**.72)},W,H,1),c=tela(W*E,H*E);
  await pintaMassa(c,m,{mat,luz,ux:cima?40:90,uy:7,E,aspero:.7,faixa:0,bisel:5,claro:1.05,fundo:[900,1000]});
  // a raiz dos dentes some na pedra, sem corte
  const g=c.getContext('2d'),q=g.createLinearGradient(0,cima?0:c.height,0,cima?13*E:c.height-6*E);q.addColorStop(0,'rgba(0,0,0,1)');q.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='destination-out';g.fillStyle=q;g.fillRect(0,0,c.width,c.height);
  return{c,x:W/2,y:cima?0:H,w:W,h:H}};
 return{cima:await faz([[10,7.4,45],[22,8.8,58],[35,7.6,49]],1),baixo:await faz([[5.6,4.6,23],[16,7.6,42],[29,8,45],[40.4,4.4,25]],0)};
}

/* parede clara e lisa, presa à sala: é nela que alguém pintou */
async function paredeLisa(r,E,{mat='calcario',luz=LUZ.fundo,esc=.62,claro=1.16,relevo=.7}={}){
 const c=tela(r.w*T*E,r.h*T*E);await pintaMassa(c,PLANO,{mat,luz,ux:r.x*T+400,uy:r.y*T,E,esc,inteiro:true,claro,relevo,fundo:[900,1000]});
 const m=desfocar(c,3),q=pincel(c);q.globalAlpha=.6;q.drawImage(m,0,0);return c;
}
const MONTA={
 async s(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0];
  A.push(g=>{const q=g.createLinearGradient(0,250,0,288);q.addColorStop(0,'#1a0f0e');q.addColorStop(1,'#050304');g.fillStyle=q;g.fillRect(110,253,52,40)});
  A.push(g=>{por(g,cerca(120,30,2,luz,E),408,ch(408)+4,{esc:.95,alfa:.96});por(g,cerca(80,28,5,luz,E),590,ch(590)+4,{esc:.95});
   por(g,mandacaru(128,1,luz,E),206,ch(206)+4,longe('dourada',.27));por(g,arvoreSeca(86,11,luz,E,{folhas:.4}),70,ch(70)+4,longe('dourada',.2,.9));por(g,mandacaru(74,9,luz,E),574,ch(574)+4,longe('dourada',.27));
   por(g,palma(38,3,luz,E),392,ch(392)+3,longe('dourada',.2));por(g,moita(40,22,2,luz,E),232,ch(232)+3);por(g,moita(34,17,4,luz,E,{seca:.8}),656,ch(656)+3);por(g,moita(26,13,5,luz,E,{seca:.2}),88,ch(88)+3);
   por(g,arvoreDeSubir(290,196,E,146,180,[[[-9,12,30],[-5,-6,20],[-2,-34,15],[-7,-74,12.5],[-4,-108,10],[2,-137.5,8],[22,-137.8,6.4],[34,-141,3],[40,-148,1.4]],[[-5,-66,9],[-22,-88,8.4],[-52,-104.5,7.6],[-94,-105,6.6],[-122,-106.3,4.2],[-134,-110,2],[-140,-117,1]],[[-4,-60,9],[18,-84,8.6],[40,-103.8,8],[66,-104.9,6.8],[92,-106.3,4.2],[103,-111,2],[108,-118,1]],[[-4,-104,8],[-16,-127,7.6],[-34,-138,6],[-46,-141,3],[-52,-148,1.4]]],77,luz,E,{densa:.9}),502,253)});
  D.push(g=>{
   contato(g,304,ch(304)+2,66,4,.55);por(g,casaPote(68,62,1,luz,E,{janela:1}),304,ch(304)+3);por(g,chapeuPalha(70,luz,E),304,176);
   contato(g,248,ch(248)+2,42,3.4,.5);{const h=ch(248)-208+3;por(g,pote(h,36,2,luz,E,{perfil:'emborcado'}),248,ch(248)+3)}
   por(g,cacimba(luz,E),136,256);
   contato(g,446,ch(446)+2,96,3.6,.4);por(g,banca(luz,E),446,ch(446)+2);
   contato(g,632,ch(632)+2,60,3.6,.45);{const h=ch(632)-192;por(g,estante(50,h,luz,E),632,ch(632)+1)}
   por(g,portaoFeira(luz,E),702,ch(700)+3);por(g,placa(luz,E,1),610,ch(610)+2);for(const[x,h,l,e,p]of[[655,26,24,2,'pote'],[672,17,17,3,'panela'],[748,22,20,1,'pote']]){contato(g,x,ch(Math.min(767,x))+3,l,2.6,.5);por(g,pote(h,l,e,luz,E,{perfil:p,sem:x}),x,ch(Math.min(767,x))+4)}
   for(const x of[352,398]){por(g,lamparina(13,luz,E),x,ch(x)+2)}
  });
  k.mato=sorteiaMato(r,luz,E,3,{evita:[[6,11.5],[17.6,20.4],[25.5,31],[41.4,46]],passo:11,frente:.4});
  k.chamas=[[352,ch(352)-10.4,3.2],[398,ch(398)-10.4,3.2]];
 },
 async l(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0];
  // pelo buraco do teto se vê a noite do Lajedo alto
  A.push(g=>{g.save();g.translate(500,-14);g.scale(1.25,1);const q=g.createRadialGradient(0,0,8,0,0,74);q.addColorStop(0,'rgba(10,18,52,1)');q.addColorStop(.42,'rgba(16,26,68,.94)');q.addColorStop(.72,'rgba(40,44,96,.5)');q.addColorStop(1,'rgba(70,60,110,0)');g.fillStyle=q;g.fillRect(-76,0,152,76);g.restore();
   const e=sorte(4);for(let i=0;i<34;i++){const x=446+e()*96,y=e()*36,a=1-Math.hypot((x-500)/82,(y+14)/62);if(a<=0)continue;g.fillStyle=`rgba(220,232,255,${a*(.5+e()*.7)})`;g.beginPath();g.arc(x,y,.25+e()*.5,0,TAU);g.fill()}});
  // o enfeite fica atrás de uma névoa; perto do espinheiro não nasce cacto nenhum
  A.push(g=>{const n=longe('poente',.46);por(g,mandacaru(84,8,luz,E),524,ch(524)+4,n);por(g,arvoreSeca(104,14,luz,E,{folhas:.12}),300,ch(300)+4,n);por(g,arvoreSeca(64,19,luz,E,{folhas:.2}),586,ch(586)+4,n);por(g,palma(26,4,luz,E),92,ch(92)+3,n);
   por(g,caveira(20,luz,E),282,ch(282)+3,longe('poente',.34));por(g,moita(36,18,3,luz,E,{seca:.7}),506,ch(506)+3,n);por(g,moita(26,12,5,luz,E,{seca:.4}),150,ch(150)+3,n)});
  D.push(g=>{por(g,placa(luz,E,-1),136,ch(136)+2);contato(g,600,ch(600)+2,24,3,.4);por(g,placa(luz,E,'c'),600,ch(600)+2);por(g,moita(15,7,6,luz,E,{seca:.3}),345,241);
   contato(g,216,ch(216)+2,48,4,.6);por(g,touceira(36,7.6,4,luz,E,{k:.8}),216,ch(216)+2.2)});
  acendeVelas(D,k,luz,E,[[484,240,[[-5,6],[0,9.5],[4.6,4.6]]],[438,192,[[-4,9],[1,5.4],[5.4,7.6]]],[519,144,[[-5,5],[0,8],[4.4,10]]],[393,96,[[-4,9.6],[.6,5.6],[5,7.4]]],[457,48,[[-3.6,7],[1.4,10]]],[503,48,[[-2,9],[3,5.6]]]]);
  k.mato=sorteiaMato(r,luz,E,8,{evita:[[0,4],[11,16]],passo:13,cores:['#b99a68','#9a7c54','#cdb07a','#7d6a48']});
  k.espinhos=[{p:touceira(38,6.4,21,luz,E),x:216,y:ch(216)+4.6}];k.perigo=[[197,235,ch(216)-3]];
  // o luar desce pelo buraco e bate no chão de quem chega
  k.feixes=[{x:492,y:-16,a:1.36,l:330,w:74,f:.95,cor:[168,198,255]},{x:470,y:-16,a:1.5,l:210,w:34,f:.6,cor:[190,214,255]}];
 },
 async a(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0];
  const ar=longe('luar',.6),p1=await matacao(120,96,21,luz,E,ar),p2=await matacao(76,60,23,luz,E,ar);
  // pelo buraco se vê o fim de tarde do Lajedo, lá embaixo
  A.push(g=>{const q=g.createLinearGradient(0,418,0,380);q.addColorStop(0,'rgba(222,196,214,1)');q.addColorStop(.55,'rgba(150,132,178,.9)');q.addColorStop(1,'rgba(84,84,136,0)');g.fillStyle=q;g.fillRect(340,378,120,42)});
  A.push(g=>{atras(g,desfocada(p1),300,404);por(g,desfocada(p2),500,398);por(g,arvoreSeca(110,17,luz,E,{folhas:.02}),330,ch(330)+4,longe('luar',.4))});
  D.push(g=>{por(g,touceira(250,7.9,40,luz,E,{k:.8}),140,386.2);
   por(g,santuario(luz,E),72,97);por(g,moita(16,8,8,luz,E,{seca:.2}),166,97);por(g,moita(20,9,9,luz,E,{seca:.3}),484,ch(484)+3);
   vara(g,345,387,344,334,3.2,luz,51);vara(g,340,342,349,341,1.8,luz,52);contato(g,312,ch(312)+2,24,3,.4);por(g,placa(luz,E,-1),312,ch(312)+2);contato(g,456,ch(456)+2,24,3,.4);por(g,placa(luz,E,'c'),456,ch(456)+2)});
  k.mato=sorteiaMato(r,luz,E,13,{evita:[[0,17.5],[21.5,28.2]],passo:15,cores:['#8f8a78','#77705e','#a59c84']});
  k.espinhos=[{p:touceira(250,6.5,70,luz,E),x:140,y:388.6}];k.perigo=[[18,266,381]];
  k.chamas=VELAS.map(([x,y,h],i)=>[72+x,97+y-h-1,3,i]);
  acendeVelas(D,k,luz,E,[[250,336,[[-4,8],[.8,5],[5,9.6]]],[154,288,[[-4,5.4],[.6,9],[5,6.6]]],[60,240,[[-3,9],[2,6]]],[196,192,[[-4,7],[1,10],[5.4,5]]],[296,144,[[-4,9.4],[.8,6]]],[336,384,[[-4,6],[1,9]]]]);
  k.feixes=[{x:404,y:424,a:-1.62,l:150,w:52,f:.6,cor:[236,204,220]}];
 },
 async g(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0];
  // o rio passa embaixo: pelo buraco sobe um clarão azulado
  A.push(g=>{const q=g.createLinearGradient(0,584,0,640);q.addColorStop(0,'rgba(8,26,30,0)');q.addColorStop(.42,'rgba(9,32,36,.72)');q.addColorStop(1,'#1f5a5e');g.fillStyle=q;g.fillRect(156,584,72,56)});
  D.push(g=>{por(g,placa(luz,E,1),432,ch(432)+2);por(g,placa(luz,E,'b'),252,ch(252)+2);for(const[x,y]of[[18,ch(18)+2],[106,561]])por(g,lamparina(13,luz,E),x,y);por(g,pote(18,17,3,luz,E,{perfil:'panela'}),146,562);
   for(const[x,y,n]of[[356,97,2],[430,97,4],[24,193,1],[140,385,3],[340,289,5]])por(g,samambaia(8+n*.8,n,luz,E),x,y+1)});
  k.chamas=[[18,ch(18)-10.4,3.2],[106,548.6,3.2]];
  k.feixes=[{x:478,y:20,a:2.62,l:330,w:44,f:.5},{x:478,y:64,a:2.36,l:230,w:26,f:.34}];
 },
 async p(r,A,D,luz,E,k){
  const ch=x=>r.chao[x|0],w=r.w*T,h=r.h*T,c=await paredeLisa(r,E);
  A.push(g=>{g.drawImage(c,0,0,w,h);const q=sorte(3);
   for(const[x,y,s]of[[140,180,62],[284,124,74],[418,168,112],[548,126,74]]){const z=g.createRadialGradient(x,y,0,x,y,s*1.35);z.addColorStop(0,'rgba(214,164,104,.34)');z.addColorStop(.6,'rgba(170,110,70,.16)');z.addColorStop(1,'rgba(120,70,40,0)');g.fillStyle=z;g.fillRect(x-s*1.4,y-s*1.4,s*2.8,s*2.8)}
   for(let i=0;i<34;i++){const x=q()*w,y=q()<.5?q()*70:h-40-q()*50,s=30+q()*50,z=g.createRadialGradient(x,y,0,x,y,s);z.addColorStop(0,'rgba(3,7,10,.5)');z.addColorStop(1,'rgba(3,7,10,0)');g.fillStyle=z;g.fillRect(x-s,y-s,s*2,s*2)}
   // a lenda em quatro quadros; no meio do salão, o sol de riscos onde a onça mora
   g.globalCompositeOperation='multiply';for(const[t,x,y,s]of[[0,140,184,1.06],[1,284,122,1.12],[2,548,124,1.12],[5,418,170,2.12]]){const q=pinturaRupestre(t,s,E);por(g,q,x,y);por(g,q,x,y);g.globalCompositeOperation='lighter';por(g,q,x,y,{alfa:.2});g.globalCompositeOperation='multiply'}
   for(const[x,y,s]of[[66,150,.74],[418,86,.86]]){const q=pinturaRupestre(4,s,E);por(g,q,x,y);g.globalCompositeOperation='lighter';por(g,q,x,y,{alfa:.16});g.globalCompositeOperation='multiply'}g.globalCompositeOperation='source-over'});
  D.push(g=>{for(const x of LAMPAS)por(g,lamparina(13,luz,E),x,ch(x)+2);por(g,placa(luz,E,1),70,ch(70)+2);por(g,pote(20,19,1,luz,E),168,ch(168)+3);por(g,pote(14,14,2,luz,E,{perfil:'moringa'}),182,ch(182)+3);
   for(const x of FOGAREUS)por(g,fogareu(luz,E,62),x,92)});
  k.chamas=[...LAMPAS.map((x,i)=>[x,ch(x)-10.4,3.2,i]),...FOGAREUS.map((x,i)=>[x,87,5.4,i+4])];
  k.dentes=await dentesDePedra(luz,E);
 }
};

/* peça do fundo fora de foco */
const desfocada=(p,k=1)=>({...p,c:desfocar(p.c,k)});
/* como a pedra firme se destaca em cada clima: beirada acesa, miolo escuro */
const FIRME={dourada:{corte:3.6,pinga:6,borda:{k:.22,l:2.2,cor:[1.05,.6,.3]}},poente:{corte:3,pinga:5,fundo:[10,66],borda:{k:.32,l:2.2,cor:[.92,.52,.36]}},luar:{corte:2.2,pinga:5,fundo:[7,40],borda:{k:.58,l:2.3,cor:[.36,.42,.62]}},gruta:{corte:2.4,pinga:4.5,fundo:[6,34],borda:{k:.72,l:2.5,cor:[.42,.45,.4]}},forno:{corte:2.6,pinga:4,fundo:[6,36],borda:{k:.62,l:2.4,cor:[.86,.44,.2]}},aurora:{corte:3,pinga:5,fundo:[10,60],borda:{k:.36,l:2.2,cor:[1,.7,.6]}}};
/* salas com parede própria: o fundo não anda com a câmera */
const COM_PAREDE=new Set(['p','q','o']);
/* pinta a sala inteira; "conta" recebe o progresso de 0 a 1 */
async function pintaSala(r,E,conta=()=>{}){
 const luz=LUZ[r.clima],w=r.w*T,h=r.h*T,k={},A=[],D=[],op={mat:ROCHA[r.id],luz,ux:r.x*T,uy:r.y*T,E,escuro:BREU[r.clima]||[.012,.008,.008],...FIRME[r.clima]},gruta=r.clima==='gruta'||r.clima==='ocre'||r.clima==='azul',dentro=DENTRO.has(r.clima);
 k.cam=COM_PAREDE.has(r.id)?[]:await pintaFundo(r,E);conta(.45);
 await(MONTA[r.id]||vesteSala)(r,A,D,luz,E,k,op);conta(.6);
 const c=tela(w*E,h*E),g=pincel(c);
 for(const f of A){g.save();g.scale(E,E);f(g);g.restore();if(cansou())await pausa()}
 const junta=async(campo,o)=>{const t=tela(w*E,h*E);await pintaMassa(t,campo,{...op,...o});
  // debaixo da terra, a pedra firme joga sombra larga na parede do fundo; o enfeite não joga nenhuma
  if(dentro&&!o.enfeite){g.save();const s=tela(w,h),q=pincel(s);q.drawImage(t,0,0,w,h);q.globalCompositeOperation='source-in';q.fillStyle=SOMBRA_DE[r.clima];q.fillRect(0,0,w,h);for(const[n,a]of[[3,.62],[2,.6]]){g.globalAlpha=a;g.drawImage(desfocar(s,n),-1.5*E,2.5*E,w*E,h*E)}g.restore()}
  g.drawImage(o.enfeite?desfocar(t,1):t,0,0)};
 if(gruta)await junta(campoPingentes(r),{mat:'escorrido',aspero:.7,faixa:0,bisel:5,claro:.62,fundo:[900,1000],corte:9,borda:null,enfeite:1,nevoa:{cor:ARES[r.clima][0],t:()=>.34}});
 const lj=SEM_LAJE.has(r.id)?null:campoLajes(r);if(lj)await junta(lj,{aspero:1.2,faixa:2.2});conta(.75);
 await junta(campoRocha(r),{quina:dentro?9:7});conta(.92);
 for(const f of D){g.save();g.scale(E,E);f(g);g.restore();if(cansou())await pausa()}
 k.palco=c;k.w=w;k.h=h;conta(1);return k;
}
