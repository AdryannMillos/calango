/* ---------- xilogravura: a abertura e os finais são um folheto de cordel. Tudo é madeira entalhada:
   tinta preta, papel e três cores chapadas, um pouco fora de registro como na prensa ---------- */
const XL=(()=>{
 const K='#1d1412',P='#efdfba',V='#b5361f',O='#dc9a28',A='#2b7d8b',padrao=new Map(),camadas=new Map(),figuras=new Map();
 let Q=2; // pontos de tela por unidade: a gravura tem 400 por 400
 /* um bloco riscado à goiva: base de uma cor, talhos de outra */
 function goiva(base,talho,ang=0,n=46,esp=1.5,sem=3){
  const k=[base,talho,ang,n,esp,sem].join();let q=padrao.get(k);if(q)return q;const L=120,c=tela(L*2,L*2),g=pincel(c),r=sorte(sem*97+n);g.scale(2,2);if(base){g.fillStyle=base;g.fillRect(0,0,L,L)}g.fillStyle=talho;
  for(let i=0;i<n;i++){const x=r()*L,y=r()*L,l=7+r()*20,w=esp*(.5+r()*.7),a=ang+(r()-.5)*.14;for(const dx of[-L,0,L])for(const dy of[-L,0,L]){g.save();g.translate(x+dx,y+dy);g.rotate(a);g.beginPath();g.moveTo(0,0);g.quadraticCurveTo(l*.7,-w,l,-w*.3);g.lineTo(l,w*.4);g.quadraticCurveTo(l*.6,w*.8,0,0);g.fill();g.restore()}}
  q=g.createPattern(c,'repeat');q.setTransform(new DOMMatrix().scale(.5));padrao.set(k,q);return q;
 }
 const cam=(g,s)=>{if(typeof s==='string')return new Path2D(s);const q=new Path2D();s.forEach(([x,y],i)=>q[i?'lineTo':'moveTo'](x,y));return q};
 /* cor chapada um tiquinho fora do lugar, e por cima o contorno na tinta preta */
 function forma(g,s,c,{l=2.2,k=K,d=1,aberto=0}={}){const q=cam(g,s);if(!aberto&&Array.isArray(s))q.closePath();if(c){g.save();g.translate(d*1.1,d*.8);g.fillStyle=c;g.fill(q);g.restore()}if(l){g.strokeStyle=k;g.lineWidth=l;g.lineJoin='miter';g.miterLimit=3;g.lineCap='round';g.stroke(q)}}
 const linha=(g,s,c=K,l=1.6)=>{g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.lineJoin='round';g.stroke(cam(g,s))};
 const bola=(g,x,y,rx,ry=rx,c=K,a=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,Math.max(0,rx),Math.max(0,ry),a,0,TAU);g.fill()};
 /* beira de faca: quebra a linha em pedaços e tira cada ponto do lugar */
 function rude(ps,amp=2,passo=9,sem=1){const r=sorte(sem),o=[];for(let i=0;i<ps.length-1;i++){const[a,b]=ps[i],[c,d]=ps[i+1],n=Math.max(1,Math.round(Math.hypot(c-a,d-b)/passo));for(let k=0;k<n;k++)o.push([mistura(a,c,k/n)+(k?(r()-.5)*amp:0),mistura(b,d,k/n)+(k?(r()-.5)*amp*2:0)])}o.push(ps[ps.length-1]);return o}
 const chao=(g,ps,c,o={})=>forma(g,[...rude(ps,o.amp??2,o.passo??11,o.sem??2),[410,412],[-10,412]],c,{l:o.l??2.4,d:0});
 /* o que não se mexe é entalhado uma vez só */
 function parado(g,chave,fn){const k=chave+'@'+Q;let c=camadas.get(k);if(!c){if(camadas.size>7)camadas.delete(camadas.keys().next().value);c=tela(400*Q,400*Q);const q=pincel(c);q.scale(Q,Q);fn(q);camadas.set(k,c)}g.drawImage(c,0,0,400,400)}
 /* os bonecos do jogo passados para a madeira: claro vira papel, escuro vira tinta, e o meio-tom vira risco */
 function gravado(chave,w,h,fn,{z=5,a=-.7,per=6.5,corte=.4}={}){
  let q=figuras.get(chave);if(q){figuras.delete(chave);figuras.set(chave,q);return q}const c=tela(w*z,h*z),g=pincel(c);g.scale(z,z);const e=ENXUTO;GRANDE=true;ENXUTO=false;try{fn(g)}finally{GRANDE=false;ENXUTO=e}
  const im=g.getImageData(0,0,c.width,c.height),d=im.data,W=c.width,ca=Math.cos(a)/per,sa=Math.sin(a)/per,cores=[K,P,V,O,A].map(rgb);
  for(let i=0,n=d.length;i<n;i+=4){
   if(d[i+3]<120){d[i+3]=0;continue}const x=(i>>2)%W,y=(i>>2)/W|0,r=d[i],b=d[i+1],l=d[i+2],mx=Math.max(r,b,l),mn=Math.min(r,b,l),s=mx?(mx-mn)/mx:0,u=x*ca+y*sa,tri=Math.abs(u-Math.floor(u)-.5)*2,v=(.32*r+.56*b+.12*l)/255+(tri-.5)*.3;
   let q=0;if(v>=corte)q=s>.42?mx===r?(b>r*.56?3:2):mx===b&&b>l*1.25?3:4:s>.3&&mx===r&&v<.72?3:1;const k=cores[q];d[i]=k[0];d[i+1]=k[1];d[i+2]=k[2];d[i+3]=255;
  }
  g.putImageData(im,0,0);q={c,w,h};figuras.set(chave,q);if(figuras.size>36)figuras.delete(figuras.keys().next().value);return q;
 }
 /* põe a gravura com o pé em (x,y) */
 const poe=(g,q,x,y,s=1,vira=1,a=0,px=.5,py=1)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(vira*s,s);g.drawImage(q.c,-q.w*px,-q.h*py,q.w,q.h);g.restore()};
 /* o calango de armadura, na pose que se pedir */
 const heroi=(nome,u=0,o={},ex={})=>gravado('heroi'+nome+(u|0)+JSON.stringify(o)+JSON.stringify(ex),92,74,g=>calango(g,40,64,1,{pose:poseDe(nome,u,o),t:u,traje:'cangaceiro',arma:'fosforo',cauda:true,garras:true,puxa:0,...ex}),{z:6});
 /* gente da vila, desenhada pelos pedaços de sempre */
 const pessoa=(id,t=20,fala=false,vez=1)=>gravado('p'+id+(t|0)+fala+vez,130,96,g=>{g.translate(62,88);if(id==='cururu'){sapo(g,0,0,{t});return}preparaGente(id);const l=[];TRACO_GENTE[id](l,t,fala,g,{vez});desenhaPecas(g,l)},{z:4});
 /* ---- paisagem ---- */
 function sol(g,x,y,r,t,{cor=O,raio=V,n=16,cara='calma',boca=0}={}){
  g.save();g.translate(x,y);for(let i=0;i<n;i++){const a=i/n*TAU+t*.004,L=r*(i%2?1.78:1.5)*(1+.05*Math.sin(t*.08+i*2)),w=TAU/n*.36,f=(b,q)=>[Math.cos(b)*q,Math.sin(b)*q];forma(g,i%2?[f(a-w,r*1.1),f(a,L),f(a+w,r*1.1)]:[f(a-w*.8,r*1.1),f(a-w*.9,r*1.32),f(a+w*.3,L),f(a+w*.9,r*1.26),f(a+w*.8,r*1.1)],i%2?raio:K,{l:i%2?1.4:0,d:.6})}
  bola(g,0,0,r*1.03);bola(g,1,1,r*.95,r*.95,cor);g.save();g.beginPath();g.arc(0,0,r*.96,0,TAU);g.clip();g.fillStyle=goiva(null,K,-.8,70,1.3,8);g.beginPath();g.moveTo(r*.2,r);g.quadraticCurveTo(r*.95,r*.5,r*.72,-r*.7);g.lineTo(r*1.2,-r);g.lineTo(r*1.2,r*1.2);g.fill();g.restore();
  const z=r/40;g.scale(z,z);const brava=cara==='brava';for(const s of[-1,1]){forma(g,`M${s*6} -5C${s*9} -11 ${s*19} -11 ${s*22} -4C${s*18} 0 ${s*10} 0 ${s*6} -5Z`,P,{l:1.8,d:0});bola(g,s*14+(brava?1:0),-4.6,3.4,3.6);linha(g,brava?`M${s*4} -10L${s*24} -17`:cara==='triste'?`M${s*5} -17C${s*10} -15 ${s*18} -12 ${s*25} -8`:`M${s*5} -13C${s*10} -18 ${s*18} -18 ${s*24} -12`,K,3.4)}
  linha(g,'M-1-4C-3 4-5 8-2 9.6C0 10.6 3 10 4 8.4',K,2);if(boca){bola(g,0,19,5+boca*2,5.5+boca*2);bola(g,0,19,2.6+boca,3+boca,V)}else linha(g,brava||cara==='triste'?'M-13 22C-6 16 6 16 13 22':'M-14 16C-7 25 7 25 14 16',K,2.6);for(const s of[-1,1])for(let i=0;i<3;i++)linha(g,`M${s*(20+i*3)} ${7+i*3}l${s*4} 2`,K,1.3);g.restore();
 }
 const nuvem=(g,x,y,s,c=P)=>{g.save();g.translate(x,y);g.scale(s,s);forma(g,'M-40 8C-52 6-50-8-38-7C-38-20-20-24-13-14C-6-26 14-24 16-11C26-18 40-10 36 0C46 1 45 10 36 9Z',c,{l:2/s,d:0});linha(g,'M-30-4C-26-12-18-12-14-6M-4-10C2-17 11-14 12-6M22-4C28-8 33-4 31 1M-26 4h20M4 4h22',K,1.1/s);g.restore()};
 const passaro=(g,x,y,s,t)=>{const a=Math.sin(t*.22)*5;linha(g,`M${x-9*s} ${y-a*s}Q${x-4*s} ${y-5*s} ${x} ${y}Q${x+4*s} ${y-5*s} ${x+9*s} ${y-a*s}`,K,2.2*s)};
 function casa(g,x,y,w,h,c,{porta=.5,jan=[],luz=0,barra=V}={}){
  forma(g,[[x,y],[x,y-h],[x+w,y-h],[x+w,y]],c);g.fillStyle=barra;g.fillRect(x+1.5,y-h*.16,w-1.5,h*.16);linha(g,`M${x} ${y-h*.16}H${x+w}`,K,1.4);
  const R=h*.5;forma(g,[[x-6,y-h+2],[x+w*.1,y-h-R],[x+w*.9,y-h-R],[x+w+6,y-h+2]],K,{d:0});for(let j=0;j<3;j++)for(let i=0;i<Math.round(w/7);i++){const u=(j+.5)/3,a=mistura(x+w*.1,x-6,u),b=mistura(x+w*.9,x+w+6,u),X=mistura(a,b,(i+.5+(j&1)*.4)/Math.round(w/7));linha(g,`M${X-2.2} ${y-h-R+R*u-1.6}q2.2 4 4.4 0`,P,1)}
  if(porta!==null){const X=x+w*porta-w*.1,L=Math.min(13,w*.24);forma(g,[[X,y],[X,y-h*.6],[X+L,y-h*.6],[X+L,y]],luz?O:K,{d:0,l:2});if(!luz){linha(g,`M${X+L*.33} ${y-2}V${y-h*.55}M${X+L*.66} ${y-2}V${y-h*.55}`,P,.8)}}
  for(const j of jan){const X=x+w*j-4.5,Y=y-h*.62;forma(g,[[X,Y],[X+9,Y],[X+9,Y+9.5],[X,Y+9.5]],luz?O:K,{d:0,l:1.8});linha(g,`M${X+4.5} ${Y}v9.5M${X} ${Y+4.7}h9`,luz?K:P,1)}
 }
 function capela(g,x,y,s,t=0,c=P){
  g.save();g.translate(x,y);g.scale(s,s);forma(g,'M-22 0L-22-44C-20-52-12-50-11-58C-8-70 8-70 11-58C12-50 20-52 22-44L22 0Z',c);linha(g,'M-22-42C-18-49-9-47-8-56C-6-64 6-64 8-56C9-47 18-49 22-42',A,2.4);linha(g,'M0-70V-86M-5-80H5',K,2.8);
  forma(g,'M-7 0V-18C-7-26 7-26 7-18V0Z',K,{d:0});linha(g,'M0-1V-22',P,1);for(const q of[-15,15])forma(g,`M${q-3}-20V-27C${q-3}-31 ${q+3}-31 ${q+3}-27V-20Z`,K,{d:0,l:1.4});g.save();g.translate(0,-50);g.rotate(Math.sin(t*.09)*.4);forma(g,'M-4.6 6C-3 3-3-3 0-3C3-3 3 3 4.6 6Z',O,{l:1.5});bola(g,0,7.4,1.4);g.restore();g.fillStyle=V;g.fillRect(-21,-5,13,5);g.fillRect(8,-5,13,5);g.restore();
 }
 const bandeiras=(g,x0,y0,x1,y1,t,n=11,f=16)=>{const pt=u=>[mistura(x0,x1,u),mistura(y0,y1,u)+Math.sin(u*Math.PI)*f];linha(g,Array.from({length:17},(_,i)=>pt(i/16)),K,1.3);for(let i=0;i<n;i++){const[x,y]=pt((i+.5)/n),b=Math.sin(t*.07+i*1.3)*1.6;forma(g,[[x-4,y],[x+4,y+.4],[x+4+b,y+10],[x+b,y+7],[x-4+b,y+10]],[V,O,A,P][i%4],{l:1.3,d:.4})}};
 function mandacaru(g,x,y,h,{flor=0,vira=1,c=K,sem=0}={}){
  g.save();g.translate(x,y);const z=h/100;g.scale(z*vira,z);const F=goiva(c,P,Math.PI/2,64,1.7,5+sem),o={d:0,l:1.6/z,k:c===K?P:K};
  forma(g,'M-9 2L-9-90C-8-101 8-101 9-90L9 2Z',F,o);forma(g,'M-9-34L-24-38C-34-41-36-52-34-68C-33-77-20-77-20-68L-20-56C-20-50-14-50-9-49Z',F,o);forma(g,'M9-22L21-26C30-29 33-39 32-53C31-62 19-62 19-53L18-43C18-38 13-37 9-36Z',F,o);
  for(const[a,b]of[[0,-99],[-27,-76],[26,-61]])if(flor)for(let i=0;i<5;i++){const w=-Math.PI/2+(i-2)*.5;forma(g,[[a,b+3],[a+Math.cos(w-.16)*8,b+Math.sin(w-.16)*9],[a+Math.cos(w)*12,b+Math.sin(w)*13],[a+Math.cos(w+.16)*8,b+Math.sin(w+.16)*9]],V,{l:1,d:0})}g.restore();
 }
 function arvoreSeca(g,x,y,h,sem=1,c=K){const r=sorte(sem);g.lineCap='round';const ramo=(x,y,a,l,w,n)=>{const X=x+Math.cos(a)*l,Y=y+Math.sin(a)*l;g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo((x+X)/2+(r()-.5)*l*.4,(y+Y)/2,X,Y);g.stroke();if(n>0)for(let i=0;i<(r()<.45?3:2);i++)ramo(X,Y,a+(i-.6)*(.5+r()*.5)+(r()-.5)*.3,l*(.62+r()*.18),w*.62,n-1)};ramo(x,y,-Math.PI/2+(r()-.5)*.2,h*.36,h*.09,4)}
 const caveira=(g,x,y,s)=>{g.save();g.translate(x,y);g.scale(s,s);forma(g,'M-12-20C-26-20-32-30-30-40C-26-32-18-29-9-29L9-29C18-29 26-32 30-40C32-30 26-20 12-20C11-10 7-4 6 1C3 4-3 4-6 1C-7-4-11-10-12-20Z',P,{d:0,l:2/s});for(const q of[-1,1]){bola(g,q*7,-17,3.2,4);bola(g,q*2.4,-1.5,1.1,1.8)}linha(g,'M0-26V-8M-4-6L-3-2M4-6L3-2',K,1.2/s);g.restore()};
 /* água corrente: faixa azul com cristas de papel */
 function agua(g,y0,y1,t,{x0=-6,x1=406,sem=4,topo=1}={}){g.fillStyle=A;g.fillRect(x0,y0,x1-x0,y1-y0);if(topo)linha(g,`M${x0} ${y0}H${x1}`,K,2.4);const n=Math.max(1,Math.round((y1-y0)/11));g.save();g.beginPath();g.rect(x0,y0,x1-x0,y1-y0);g.clip();g.lineCap='round';for(let j=0;j<n;j++){const y=y0+7+j*11,k=1+j*.09,L=34*k,v=t*(.35+j*.05)*(j%2?1:.8);for(let x=x0-L*2+((v+j*17)%(L*2));x<x1+L;x+=L*2){g.strokeStyle=j%3===1?K:P;g.lineWidth=(j%3===1?1.4:2)*Math.min(1.6,k);g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+L*.25,y-4*k,x+L*.5,y);g.quadraticCurveTo(x+L*.75,y+4*k,x+L*.96,y);g.stroke()}}g.restore()}
 const peixe=(g,x,y,s,a,c=O)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);forma(g,'M12 0C7-7-3-7-8-1L-15-6L-13 0L-15 6L-8 1C-3 7 7 7 12 0Z',c,{l:1.6/s});bola(g,7,-1.4,1.3);linha(g,'M3-4C1-1 1 1 3 4M-1-4.4C-3-1-3 1-1 4.4M-5-3C-6-1-6 1-5 3',K,1);g.restore()};
 /* chão rachado: placas de barro com fendas grossas, menores lá no fundo */
 function rachado(g,y0,y1,sem=1,c=O){g.fillStyle=c;g.fillRect(-4,y0,408,y1-y0);const r=sorte(sem),L=[];let y=y0,h=7;while(y<y1+30){const n=Math.max(4,Math.round(400/(h*2.3))),f=[];for(let i=0;i<=n;i++)f.push([(i+(r()-.5)*.6+(L.length&1)*.5)/n*440-20,y+(r()-.5)*h*.5]);L.push(f);y+=h;h*=1.28}for(let j=0;j<L.length;j++){const w=1+j*.42;linha(g,L[j],K,w);if(L[j+1])for(const[a,b]of L[j]){let m=null;for(const q of L[j+1])if(!m||Math.abs(q[0]-a)<Math.abs(m[0]-a))m=q;linha(g,[[a,b],[(a+m[0])/2+(r()-.5)*6,(b+m[1])/2],m],K,w)}}}
 const lua=(g,x,y,r)=>{forma(g,`M${x+r*.5} ${y-r*.9}A${r} ${r} 0 1 0 ${x+r*.5} ${y+r*.9}A${r*.86} ${r*.86} 0 0 1 ${x+r*.5} ${y-r*.9}Z`,P,{l:0,d:0});bola(g,x-r*.42,y-r*.22,r*.1,r*.13);linha(g,`M${x-r*.2} ${y}L${x-r*.02} ${y+r*.12}L${x-r*.24} ${y+r*.2}M${x-r*.52} ${y+r*.42}Q${x-r*.34} ${y+r*.56} ${x-r*.12} ${y+r*.46}`,K,r*.07)};
 const astro=(g,x,y,r,c=P,n=4)=>{g.fillStyle=c;g.beginPath();for(let i=0;i<n*2;i++){const a=i/(n*2)*TAU-Math.PI/2,q=i%2?r*.34:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*q,y+Math.sin(a)*q)}g.fill()};
 /* cauda largada: anéis de cor, ponta fina. P é a linha do meio */
 function rabo(g,ps,w,c=A,k=K){const n=ps.length-1;g.lineCap='round';for(const f of[0,1])for(let i=0;i<n;i++){const u=i/n,W=w*(1-u*.84);g.strokeStyle=f?(i%3===2?P:c):k;g.lineWidth=W+(f?0:3.4);g.beginPath();g.moveTo(...ps[i]);g.lineTo(...ps[i+1]);g.stroke()}}
 const curva=(x,y,L,a,t,{n=16,amp=.5,on=3.4,v=.1}={})=>{const o=[[x,y]];let b=a;for(let i=1;i<=n;i++){const u=i/n;b=a+Math.sin(t*v-u*on)*amp*(.3+u);const[X,Y]=o[i-1];o.push([X+Math.cos(b)*L/n,Y+Math.sin(b)*L/n])}return o};
 /* o filhote: cabeça grande, faixa nas costas e a cauda azul */
 function filhote(g,x,y,s,t,{corre=0,ar=0,cauda=1,olho=1,boca=0,vira=1,acena=0,cor=O,veste=0}={}){
  g.save();g.translate(x,y);g.scale(s*vira,s);const a=corre?t*.42:0,b=corre?Math.abs(Math.sin(a))*2:Math.sin(t*.09)*.5,w=o=>({l:1.7/Math.sqrt(s),...o});g.translate(0,-b);
  if(cauda)rabo(g,curva(-5,-8,26,Math.PI+(ar?-.5:.18),t,{v:corre?.34:.12,amp:.5}),6.4,A);else forma(g,'M-4-11L-9-9.4L-8-6L-4-6Z',V,w({}));
  const perna=(q,k)=>{const f=ar?.7:Math.sin(a+k)*.9*(corre?1:0);g.save();g.translate(q,-5+b*.4);g.rotate(-f);forma(g,'M-2-1L2-1L1.6 5L5 6.6L-1.6 6.6Z',cor,w({}));g.restore()};perna(-2.4,Math.PI);perna(2,0);
  forma(g,'M-6-5C-8-12-5-19 1-19C6-19 7-12 6-6C4-2-3-2-6-5Z',cor,w({}));g.fillStyle=P;g.beginPath();g.ellipse(3.2,-9.6,2.4,5,.1,0,TAU);g.fill();linha(g,'M-4.8-6C-6-12-4-16-1-18',K,2.4);
  const m=acena?-1.9+Math.sin(t*.3)*.4:corre?Math.sin(a)*.8:.5;g.save();g.translate(3.4,-14);g.rotate(m);linha(g,'M0 0L7 2',K,4.4);linha(g,'M0 0L6.6 1.8',cor,2.3);g.restore();if(veste){caixa(g,1,-10.4,.36,0);g.save();g.translate(6.4,-12.6);g.rotate(.7);linha(g,'M0 0L7 2',K,4.4);linha(g,'M0 0L6.6 1.8',cor,2.3);g.restore()}
  forma(g,'M-7-19C-9-28-1-33 7-31C14-29 19-24 18-21C17-18 10-16.4 4-16C-1-15.6-6-15.4-7-19Z',cor,w({}));linha(g,'M-6.4-22C-5-28 0-31 6-30.4',K,2.6);bola(g,6.6,-25,4.4,4.6);bola(g,6.8,-25,3.4,3.6,P);if(olho)bola(g,8,-24.6,1.9,2.4);else linha(g,'M4.4-24.6Q7-22.6 9.6-24.6',K,1.3);
  if(boca)forma(g,'M8-19.6C11-20 14-20.4 16.6-20.6C15-16.6 10-16 8-19.6Z',V,{l:1.2,d:0});else linha(g,'M8-19.4C11-18.6 14.6-19 17-20.6',K,1.3);g.restore();
 }
 /* cabeças de quem vai no caminhão */
 const CAB=[g=>{forma(g,'M-7 4C-9-6-3-11 3-9C8-8 13-2 15 1C12 4 2 5-7 4Z',K,{d:0,l:0});forma(g,'M-4-8L-7-15L0-10Z',K,{d:0,l:0});bola(g,4,-3,1.5,1.5,P)},
  g=>{bola(g,0,-3,8,7.4);bola(g,-5,-9,3,3.4);bola(g,3,-10,3,3.4);bola(g,3,-4,1.5,1.7,P);linha(g,'M6 0l6-1M6 1.4l6 1',P,.8)},
  g=>{bola(g,0,-3,6.6,7);forma(g,'M5-5L13-2L5 0Z',O,{l:1.2,d:0});forma(g,'M-4-9L-3-15L0-11L2-16L4-9Z',V,{l:1,d:0});bola(g,2.4,-5,1.5,1.5,P)},
  g=>{forma(g,'M-5 4C-8-6-3-11 3-10C8-8 12-2 12 2C8 5 0 5-5 4Z',K,{d:0,l:0});linha(g,'M-2-10C-5-18-12-18-13-13M2-10C3-19-3-22-7-19',K,2.8);linha(g,'M9 4L8 10',K,2.4);bola(g,3,-4,1.4,1.4,P)},
  g=>{bola(g,0,-3,7.4,7.6);for(const s of[-1,1])bola(g,s*3.4,-4,2.8,3,P);for(const s of[-1,1])bola(g,s*3.4,-4,1.2,1.4);forma(g,'M-1.6-1L1.6-1L0 3Z',O,{l:.8,d:0});forma(g,'M-7-8L-8-14L-2-10ZM7-8L8-14L2-10Z',K,{d:0,l:0})},
  g=>{bola(g,0,-1,7,5.6);forma(g,'M-9-4C-6-8 6-8 9-4Z',O,{l:1.4,d:0});forma(g,'M-5-6C-4-13 4-13 5-6Z',O,{l:1.4,d:0});bola(g,3,-1,1.4,1.4,P)}];
 /* no escuro a cabeça ganha um contorno de papel */
 const cabeca=(g,i,claro)=>{if(!claro)return CAB[i](g);const k='cab'+i;let q=figuras.get(k);if(!q){const z=6,c=tela(44*z,44*z),a=pincel(c);a.scale(z,z);a.translate(20,28);CAB[i](a);const s=tela(c.width,c.height),b=pincel(s);b.drawImage(c,0,0);b.globalCompositeOperation='source-in';b.fillStyle=P;b.fillRect(0,0,s.width,s.height);const f=tela(c.width,c.height),d=pincel(f);for(let j=0;j<12;j++)d.drawImage(s,Math.cos(j/12*TAU)*1.3*z,Math.sin(j/12*TAU)*1.3*z);d.drawImage(c,0,0);q={c:f,w:44,h:44};figuras.set(k,q)}g.drawImage(q.c,-20,-28,44,44)};
 const arcoIris=(g,x,y,r)=>{for(const[l,f]of[[13,1],[9.4,0]])[V,O,A].forEach((c,i)=>{g.strokeStyle=f?K:c;g.lineWidth=l;g.beginPath();g.arc(x,y,r-i*11,Math.PI,TAU);g.stroke()})};
 /* pau-de-arara, virado para a direita. O chão é y; o frete e a frase da tábua mudam */
 function caminhao(g,x,y,s,t,{vira=1,anda=1,frase='VOU SEM QUERER',festa=0,gente=6,lenco=0}={}){
  g.save();g.translate(x,y);g.scale(s*vira,s);const b=anda?Math.sin(t*.5)*1.1:0,R=a=>{g.save();g.translate(a,-14);bola(g,0,0,14.6);bola(g,0,0,9.4,9.4,P);bola(g,0,0,6.8,6.8,V);g.rotate(anda?t*.16:0);linha(g,'M-9 0H9M0-9V9',K,2.2);bola(g,0,0,2.6);g.restore()};
  g.save();g.translate(0,b);
  // lona e esteios
  for(const q of[-92,-52,-12,26])linha(g,`M${q}-30V-88`,K,3.2);for(let i=0;i<gente;i++){const X=-82+i*(100/Math.max(5,gente-1)),h=Math.sin(t*.13+i*1.7)*1.6*(anda||festa?1:.3);g.save();g.translate(X,-46+h);forma(g,'M-8 20C-9 8-6 2 0 2C6 2 9 8 8 20Z',[A,V,O,P][(i+1)%4],{l:1.6});if(festa||lenco&&i%2){const w=-1.1+Math.sin(t*.25+i*2)*.5;g.save();g.translate(6,6);g.rotate(w);linha(g,'M0 0H13',K,3.4);if(lenco)forma(g,[[12,-3],[21,-6+Math.sin(t*.3+i)*2],[20,3],[12,2]],P,{l:1.2,d:0});g.restore()}CAB[i%6](g);g.restore()}
  forma(g,'M-100-84C-70-98 2-98 32-84L32-78C2-91-70-91-100-78Z',P,{l:2.2});for(let i=0;i<8;i++)linha(g,`M${-88+i*16} ${-86-Math.sin((i+.7)/8*Math.PI)*6}v7`,i%2?V:K,i%2?4:1.2);
  if(festa)bandeiras(g,-100,-80,32,-80,t,12,7);else{forma(g,'M-78-93L-78-108L-52-108L-52-95Z',V);linha(g,'M-78-100H-52M-65-108V-95',K,1.6);forma(g,'M-44-96C-52-104-46-114-34-114C-22-114-18-104-26-96Z',O);linha(g,'M-40-113L-36-119L-30-119L-28-113',K,2);forma(g,'M-12-95V-110C-12-117 6-117 6-110V-93Z',P);for(let i=0;i<4;i++)linha(g,`M${-9+i*4.4}-94V-113`,K,1.1)}
  // carroceria de tábua
  forma(g,'M-102-34L34-34L34-20L-102-20Z',V);linha(g,'M-102-27H34',K,1.2);for(let i=0;i<7;i++)linha(g,`M${-96+i*20}-34v14`,K,1.6);g.save();g.translate(-3,-27);g.fillStyle=P;g.font=`800 ${frase.length>16?5.2:7}px "Work Sans",sans-serif`;g.textAlign='center';g.textBaseline='middle';if(vira<0)g.scale(-1,1);const w=g.measureText(frase).width+8;g.fillStyle=K;g.fillRect(-w/2,-6,w,12);g.fillStyle=P;g.fillText(frase,0,.6);g.restore();
  // cabine e focinho
  forma(g,'M34-20L34-70C36-76 60-76 64-70L70-48L96-44C104-42 106-34 106-20Z',A);forma(g,'M42-48L42-66C46-69 56-69 58-66L63-48Z',P,{d:0});linha(g,'M40-44V-22M66-46V-22M72-38H98M72-32H100',K,1.5);bola(g,102,-34,5.4);bola(g,102.6,-34,3.6,3.6,O);linha(g,'M100-22H110',K,4);forma(g,'M46-22C46-32 72-32 74-22Z',K,{d:0});if(gente){g.save();g.translate(50,-54);g.scale(.8,.8);CAB[5](g);g.restore()}g.restore();R(-66);R(60);
  g.restore();
 }
 const poeira_=(g,x,y,t,n=5,c=P)=>{for(let i=0;i<n;i++){const u=((t*.013+i/n)%1+1)%1,X=x-u*70-i*3,Y=y-u*16-Math.sin(i*2.1)*5,r=(5+u*15)*(1-u*.35);g.globalAlpha=1;linha(g,Array.from({length:15},(_,k)=>{const a=k/14*TAU*1.5+i,q=r*(1-k/19);return[X+Math.cos(a)*q,Y+Math.sin(a)*q*.8]}),K,3*(1-u)+1);linha(g,Array.from({length:15},(_,k)=>{const a=k/14*TAU*1.5+i,q=r*(1-k/19);return[X+Math.cos(a)*q,Y+Math.sin(a)*q*.8]}),c,1.8*(1-u)+.4)}};
 const chuva=(g,t,n=70,c=A,{y0=0,y1=400,l=15,inc=-.24,sem=9}={})=>{const r=sorte(sem);g.lineCap='round';for(let i=0;i<n;i++){const v=5+r()*4,x=r()*460-30,y=y0+((r()*500+t*v)%(y1-y0+40))-20,k=.6+r()*.8;if(y>y1)continue;g.strokeStyle=c;g.lineWidth=1.7*k;g.beginPath();g.moveTo(x+(y-y0)*inc,y);g.lineTo(x+(y-y0)*inc+l*k*inc,Math.min(y1,y+l*k));g.stroke()}};
 const notas=(g,x,y,t,n=3,c=K)=>{for(let i=0;i<n;i++){const u=((t*.007+i/n)%1+1)%1,X=x+u*34+Math.sin(u*8+i)*6,Y=y-u*52,s=.9+u*.3;g.save();g.translate(X,Y);g.scale(s,s);g.globalAlpha=1;bola(g,0,0,4,3,c,-.4);linha(g,i%2?'M3.4-1V-15L11-12V-3':'M3.4-1V-15C6-13 9-12 9-7',c,1.9);if(i%2)bola(g,7.8,-2,4,3,c,-.4);g.restore()}};
 /* o Olho d'Água é um olho mesmo: abre, olha e fecha */
 function olho(g,x,y,R,ab,t,{cor=A,k=P,olhaX=0}={}){
  const h=R*.52*ab;g.save();g.translate(x,y);if(ab>.03){const am=`M${-R} 0C${-R*.5} ${-h*1.36} ${R*.5} ${-h*1.36} ${R} 0C${R*.5} ${h*1.3} ${-R*.5} ${h*1.3} ${-R} 0Z`,q=new Path2D(am);g.save();g.clip(q);g.fillStyle=cor;g.fillRect(-R,-R,R*2,R*2);for(let i=0;i<4;i++){const u=((t*.006+i/4)%1+1)%1;g.strokeStyle=P;g.lineWidth=1.8*(1-u)+.5;g.beginPath();g.ellipse(olhaX,0,R*(.26+u*.8),R*(.26+u*.8)*.72,0,0,TAU);g.stroke()}bola(g,olhaX,0,R*.25,R*.27);bola(g,olhaX-R*.08,-R*.1,R*.06,R*.07,P);g.restore();g.strokeStyle=k;g.lineWidth=3;g.stroke(q)}
  else linha(g,`M${-R} 0C${-R*.5} ${R*.2} ${R*.5} ${R*.2} ${R} 0`,k,3.4);
  for(let i=0;i<9;i++){const u=(i+.5)/9*2-1,X=u*R,Y=ab>.03?-h*.98*(1-u*u):R*.15*(1-u*u),s=ab>.03?-1:1;linha(g,`M${X} ${Y+s*3}Q${X+u*5} ${Y+s*(9+R*.05)} ${X+u*R*.22} ${Y+s*(11+R*.13)}`,k,2.2)}
  for(const q of[1.24,1.46])linha(g,`M${-R*.92} ${-h*.9*q-6}C${-R*.4} ${-R*.62*q*Math.max(.4,ab)-6} ${R*.4} ${-R*.62*q*Math.max(.4,ab)-6} ${R*.92} ${-h*.9*q-6}`,k,1.4);g.restore();
 }
 /* caixa de fósforos com o sol no rótulo */
 function caixa(g,x,y,s,a=0,ab=0){g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);if(ab){forma(g,`M-20 ${-28-ab*16}H20V-20H-20Z`,P);for(let i=0;i<6;i++){linha(g,`M${-15+i*6} ${-24-ab*16}V-20`,O,2.6);bola(g,-15+i*6,-25-ab*16,2.4,2.8,V)}}forma(g,'M-22-28H22V28H-22Z',V);forma(g,'M22-28L30-24V30L22 28Z',K,{d:0});forma(g,'M-17-23H17V23H-17Z',O,{l:1.6});g.save();g.scale(.34,.34);sol(g,0,4,26,0,{cor:P,n:12});g.restore();g.fillStyle=K;g.font='800 6.4px "Work Sans",sans-serif';g.textAlign='center';g.fillText('FÓSFOROS',0,-15);g.restore()}
 const chamaX=(g,x,y,s,t)=>{const w=Math.sin(t*.4)*2,q=(k,c)=>forma(g,`M0 ${-26*k+w}C${9*k+w} ${-12*k} ${10*k} ${-4*k} ${7*k} ${2*k}C${4*k} ${7*k} ${-4*k} ${7*k} ${-7*k} ${2*k}C${-10*k} ${-5*k} ${-4*k} ${-9*k} 0 ${-26*k+w}Z`,c,{l:k===1?2/s:0,d:0});g.save();g.translate(x,y);g.scale(s,s);q(1,V);q(.66,O);q(.34,P);g.restore()};
 /* folga do papel: moldura riscada na mão e falhas de tinta que mudam a cada puxada */
 let FAL=null;function moldura(g,t){
  if(!FAL)FAL=[0,1,2].map(k=>{const c=tela(400,400),q=pincel(c),r=sorte(40+k);for(let i=0;i<620;i++){q.fillStyle=r()<.72?P:K;q.globalAlpha=.35+r()*.6;const s=.3+r()*r()*1.7;q.fillRect(r()*400,r()*400,s*(1+r()*2),s)}return c});
  g.drawImage(FAL[(t/9|0)%3],0,0,400,400);const m=9,q=new Path2D();q.rect(-2,-2,404,404);const b=rude([[m,m],[400-m,m+1],[400-m-1,400-m],[m+1,400-m-1],[m,m]],1.5,15,12);b.forEach(([x,y],i)=>q[i?'lineTo':'moveTo'](x,y));g.fillStyle=P;g.fill(q,'evenodd');linha(g,b,K,3.4);
 }
 return{K,P,V,O,A,goiva,forma,linha,bola,rude,chao,parado,gravado,poe,heroi,pessoa,sol,nuvem,passaro,casa,capela,bandeiras,mandacaru,arvoreSeca,caveira,agua,peixe,rachado,lua,astro,rabo,curva,filhote,CAB,cabeca,arcoIris,caminhao,poeira:poeira_,chuva,notas,olho,caixa,chama:chamaX,moldura,tamanho(q){Q=q},esquece(){camadas.clear();figuras.clear()}};
})();
