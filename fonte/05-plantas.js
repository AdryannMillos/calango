/* ---------- plantas da caatinga, pintadas uma a uma ---------- */
/* cada planta devolve {c: tela, x, y}: o ponto (x,y) da tela, em unidades, encosta no chão */
function pranchaDe(w,h,E,px,py,pinta){const c=tela(w*E,h*E),g=pincel(c);g.scale(E,E);g.translate(px,py);g.lineCap=g.lineJoin='round';pinta(g);return{c,x:px,y:py,E,w,h}}
/* textura por cima do que já está pintado: tira o ar de plástico */
function manchar(g,w,h,x0,y0,{forca=.25,f=2.2,cor:c=[30,18,10],sem=0}={}){
 const n=128,t=tela(n,n),q=t.getContext('2d'),i=q.createImageData(n,n);
 for(let y=0;y<n;y++)for(let x=0;x<n;x++){const v=liso(R.medio,(x+sem*31)*f*2,(y+sem*17)*f*2)*.65+ponto(R.fino,(x*3+sem*9),(y*3))*.35,k=(y*n+x)*4;i.data[k]=c[0];i.data[k+1]=c[1];i.data[k+2]=c[2];i.data[k+3]=suave(.42,.85,v)*255*forca}
 q.putImageData(i,0,0);g.save();g.globalCompositeOperation='source-atop';const e=.5;g.scale(e,e);g.fillStyle=g.createPattern(t,'repeat');g.fillRect(x0/e,y0/e,w/e,h/e);g.restore();
}
/* pinta uma peça à parte e só depois cola com sombra, para a sombra não acumular */
function comSombra(g,w,h,x0,y0,E,dx,dy,bl,al,pinta){
 const t=tela(w*E,h*E),q=pincel(t);q.scale(E,E);q.translate(-x0,-y0);pinta(q);
 g.save();g.shadowColor=`rgba(10,7,6,${al})`;g.shadowBlur=bl*E;g.shadowOffsetX=dx*E;g.shadowOffsetY=dy*E;g.drawImage(t,x0,y0,w,h);g.restore();
}
/* arredonda a ponta de um braço de cacto */
function domo(pts){const n=pts.length,A=pts[n-2],B=pts[n-1],d=Math.hypot(B.x-A.x,B.y-A.y)||1,ux=(B.x-A.x)/d,uy=(B.y-A.y)/d,out=pts.slice();for(let i=1;i<=7;i++){const t=i/7;out.push({x:B.x+ux*B.w*.62*t,y:B.y+uy*B.w*.62*t,w:B.w*Math.sqrt(Math.max(0,1-t*t*.995))})}return out}
const linha=(x0,y0,w0,passos,f)=>{const p=[{x:x0,y:y0,w:w0}];let x=x0,y=y0;for(let i=1;i<=passos;i++){const o=f(i/passos,i);x+=o.dx;y+=o.dy;p.push({x,y,w:o.w})}return p};
/* cacto de enfeite: só pintinhas claras nos gomos. Espinho comprido é sinal de perigo, e fica para o espinheiro */
function pintinhas(g,pts,luz,{gomos=3,passo=5,k=1}={}){
 g.fillStyle=luzir(lin('#cfc79c'),luz.dir[0]*.4,-.4,.8,luz,.72*k);g.globalAlpha=.6;
 for(let i=0;i<pts.length-1;i++){
  const A=pts[i],B=pts[i+1],d=Math.hypot(B.x-A.x,B.y-A.y),nx=-(B.y-A.y)/d,ny=(B.x-A.x)/d;
  for(let t=passo*.5;t<d;t+=passo)for(let q=1-gomos;q<gomos;q++){const s=Math.sin(q/gomos*1.35),w=mistura(A.w,B.w,t/d)/2;g.beginPath();g.ellipse(mistura(A.x,B.x,t/d)+nx*s*w,mistura(A.y,B.y,t/d)+ny*s*w+(q&1)*passo*.4,.3,.36,0,0,TAU);g.fill()}
 }
 g.globalAlpha=1;
}
function mandacaru(alt,sem,luz,E){
 const r=sorte(sem*77+5),W=alt*1.15+34,H=alt*1.1+26,verde=lin('#6a9a58'),velho=lin('#94825f');
 return pranchaDe(W,H,E,W/2,H-6,g=>{
  const w=alt*.105+3,bracos=[],troncoBase=linha(0,3,w*1.05,10,t=>({dx:(r()-.5)*w*.14,dy:-alt/10,w:w*(1-.1*t)})),tronco=domo(troncoBase);
  // o braço sai deitado, faz a curva e sobe
  const braco=(p,lado,comp,wb)=>{let a=0;const n=12;return domo(linha(p.x+lado*w*.1,p.y,wb*.7,n,(t,i)=>{a=i<3?.12*i:Math.min(Math.PI/2+.04,a+.42);const q=comp/n*(i<4?.95:1.12);return{dx:lado*Math.cos(a)*q,dy:-Math.sin(a)*q,w:wb*(i<3?.86:1)*(1-.1*t)}}))};
  const nb=2+(r()*3|0),vira=sem%2?1:-1;
  for(let i=0;i<nb;i++){const p=troncoBase[2+Math.min(6,Math.round(i*5/nb+r()*1.2))];bracos.push(braco(p,(i%2?1:-1)*vira,alt*(.5+r()*.26)*(1-i*.06),w*(.72+r()*.12)))}
  if(alt>90)bracos.push(braco(bracos[0][8],vira,alt*.3,w*.56));
  const todos=[...bracos.reverse(),tronco];
  // cada braço já sai pronto (casca, manchas, espinhos), para o da frente cobrir o de trás
  todos.forEach((b,i)=>{
   comSombra(g,W,H,-W/2,6-H,E,-luz.dir[0]*2.4,1.4,3,.5,q=>{
    tubo(q,b,{cor:verde,luz,tiras:30,gomos:3.2,fundoGomo:.34,k:1.12,variar:.1,sem:sem+i,ponta:false});
    if(b===tronco){q.save();q.globalCompositeOperation='source-atop';const z=q.createLinearGradient(0,2,0,-alt*.34);z.addColorStop(0,luzir(velho,luz.dir[0]*.4,0,.8,luz,.8));z.addColorStop(.35,luzir(velho,luz.dir[0]*.4,0,.8,luz,.6).replace('rgb(','rgba(').replace(')',',.55)'));z.addColorStop(1,'rgba(120,100,70,0)');q.fillStyle=z;q.fillRect(-w,-alt*.34,w*2,alt*.4);q.restore()}
    manchar(q,W,H,-W/2,6-H,{forca:.26,cor:[24,30,14],sem:sem+i*3});
   });
   pintinhas(g,b.slice(0,-3),luz,{gomos:3,passo:w*.62});
  });
  if(sem%3===0){const p=tronco[tronco.length-1];for(let i=0;i<11;i++){const a=-Math.PI/2+(i-5)*.3;g.fillStyle=luzir(lin('#f4ead6'),Math.cos(a)*.6,-.5,.6,luz,i%2?.8:1);g.save();g.translate(p.x,p.y+w*.05);g.rotate(a);g.beginPath();g.ellipse(w*.42,0,w*.42,w*.1,0,0,TAU);g.fill();g.restore()}g.fillStyle=luzir(lin('#f2c94a'),0,-.5,.8,luz,1);g.beginPath();g.arc(p.x,p.y,w*.15,0,TAU);g.fill()}
 });
}
/* árvore seca de galhos claros (catingueira, umbuzeiro na seca) */
function arvoreSeca(alt,sem,luz,E,{folhas=.35,cor:cc='#8c7a6b',folha='#8f9a4a',largura=1.25,inclina=0}={}){
 const r=sorte(sem*131+9),W=alt*largura+30,H=alt*1.08+14,casca=lin(cc),fl=lin(folha),fl2=lin('#b7a04c'),copa=[];
 const out=pranchaDe(W,H,E,W/2,H-5,g=>{
  // cada galho é um tubo só, que afina até a ponta; os filhos saem do meio dele
  const galho=(x,y,a,comp,w,nv)=>{
   const passos=nv<2?11:nv<3?8:5;let ang=a;const pts=linha(x,y,w,passos,t=>{ang+=(r()-.5)*(nv?.5:.3)-(nv?.06*Math.sin(ang+Math.PI/2):0);const q=comp/passos;return{dx:Math.cos(ang)*q,dy:Math.sin(ang)*q,w:w*(1-(nv?.8:.72)*t)}});
   const filhos=[];
   if(nv<4&&w>.6){const n=nv===0?5:nv===1?4:3;for(let i=0;i<n;i++){const t=(nv===0?.34:.26)+(.62*i/n)+r()*.08,k=Math.min(passos-1,Math.max(1,Math.round(passos*t))),p=pts[k],lado=(i+sem+nv)%2?1:-1,q=pts[k+1],b=Math.atan2(q.y-p.y,q.x-p.x);filhos.push([p.x,p.y,b+lado*(.55+r()*.5),comp*(.74-.42*t)*(.85+r()*.3),p.w*(.66+r()*.12),nv+1])}}
   for(const f of filhos)galho(...f);
   if(w>1.1)tubo(g,pts,{cor:casca,luz,tiras:w>5?14:8,variar:.24,sem:sem+nv*5+(x*10|0),ponta:false});
   else{g.strokeStyle=luzir(casca,luz.dir[0]*.4,-.4,.7,luz,.95);for(let i=0;i<pts.length-1;i++){g.lineWidth=Math.max(.26,pts[i].w);g.beginPath();g.moveTo(pts[i].x,pts[i].y);g.lineTo(pts[i+1].x,pts[i+1].y);g.stroke()}}
   if(nv>=2)for(const p of pts)if(r()<folhas)copa.push([p.x+(r()-.5)*5,p.y+(r()-.5)*5,r()]);
  };
  galho(0,4,-Math.PI/2+inclina,alt*.86,alt*.088+1.6,0);
  for(let i=0;i<4;i++){const l=i%2?1:-1;tubo(g,linha(l*alt*.02,-3,alt*.05,4,t=>({dx:l*(2+r()*2),dy:1.6*t+.4,w:alt*.05*(1-.75*t)})),{cor:casca,luz,tiras:7,ponta:false,sem:i+sem})}
  manchar(g,W,H,-W/2,-H,{forca:.4,f:3,sem});
  for(const[x,y,q]of copa){const n=2+(q*4|0);for(let i=0;i<n;i++){const a=r()*TAU,s=.9+r()*1.1;g.fillStyle=luzir(q>.75?fl2:fl,Math.cos(a)*.7,-.4+Math.sin(a)*.5,.6,luz,.75+r()*.45);g.save();g.translate(x+Math.cos(a)*2,y+Math.sin(a)*1.6);g.rotate(a);g.beginPath();g.ellipse(0,0,s,s*.45,0,0,TAU);g.fill();g.restore()}}
 });
 return out;
}
/* tufo de capim seco: devolve várias folhas para balançar no vento */
function capim(alt,sem,luz,E,{n=26,cores=['#c9a860','#a98a4a','#8a7440','#d8c083'],larg=.9,raio=1}={}){
 const r=sorte(sem*37+3),W=alt*1.9*raio+8,H=alt+6,cs=cores.map(lin);
 return pranchaDe(W,H,E,W/2,H-3,g=>{
  for(let i=0;i<n;i++){
   const x=(r()-.5)*alt*.5*raio,a=(x/(alt*.5*raio||1))*1.1+(r()-.5)*.75,h=alt*(.45+r()*.55),w=larg*(.55+r()*.7),tx=x+Math.sin(a)*h*.9,ty=-Math.cos(a)*h,mx=x+Math.sin(a)*h*.25,my=-h*.62;
   const c=cs[r()*cs.length|0],q=g.createLinearGradient(0,1,0,-h);q.addColorStop(0,luzir(c,0,.1,.7,luz,.38));q.addColorStop(.55,luzir(c,luz.dir[0]*.5,-.4,.6,luz,.85));q.addColorStop(1,luzir(c,luz.dir[0]*.6,-.6,.4,luz,1.1));
   g.fillStyle=q;g.beginPath();g.moveTo(x-w/2,1.5);g.quadraticCurveTo(mx-w/2,my,tx,ty);g.quadraticCurveTo(mx+w/2,my,x+w/2,1.5);g.fill();
  }
 });
}
/* palma: raquetes empilhadas */
function palma(alt,sem,luz,E){
 const r=sorte(sem*91+2),W=alt*1.5+14,H=alt*1.12+8,vd=lin('#6f9659'),vd2=lin('#86a563'),fr=lin('#c23f3a');
 return pranchaDe(W,H,E,W/2,H-4,g=>{
  const raq=(x,y,a,s,nv)=>{
   const n=nv<3?(nv===0?2:1+(r()*2|0)):0;const tx=x+Math.sin(a)*s*1.65,ty=y-Math.cos(a)*s*1.65;
   for(let i=0;i<n;i++)raq(tx+(i-(n-1)/2)*s*.55,ty+Math.abs(i-(n-1)/2)*s*.35,a+(i-(n-1)/2)*.95+(r()-.5)*.5,s*(.74+r()*.12),nv+1);
   g.save();g.translate(x,y);g.rotate(a);const c=r()<.5?vd:vd2,lx=luz.dir[0]*Math.cos(-a)-luz.dir[1]*Math.sin(-a),q=g.createRadialGradient(lx*s*.45,-s*1.15,s*.1,0,-s*.9,s*1.15);
   q.addColorStop(0,luzir(c,luz.dir[0]*.6,luz.dir[1]*.6,.55,luz,1.05));q.addColorStop(.62,luzir(c,0,-.2,.9,luz,.72));q.addColorStop(1,luzir(c,-luz.dir[0]*.7,.3,.4,luz,.45));
   g.fillStyle=q;g.beginPath();g.moveTo(-s*.18,.8);g.bezierCurveTo(-s*.95,-s*.55,-s*.8,-s*1.85,0,-s*1.85);g.bezierCurveTo(s*.8,-s*1.85,s*.95,-s*.55,s*.18,.8);g.fill();
   g.strokeStyle='rgba(16,24,10,.5)';g.lineWidth=.35;g.stroke();
   for(let j=0;j<6;j++)for(let i=-2;i<=2;i++){const px=(i+(j&1)*.5)*s*.27,py=-s*(.3+j*.27);if((px/(s*.62))**2+((py+s)/(s*.8))**2>1)continue;g.fillStyle=luzir(lin('#efe4c0'),0,-.4,.8,luz,.9);g.globalAlpha=.5;g.fillRect(px-.22,py-.22,.44,.44);g.globalAlpha=1}
   g.restore();
   if(nv>=2&&r()<.6)for(let i=0;i<2;i++){const px=tx+(r()-.5)*s,py=ty+r()*s*.3;g.fillStyle=luzir(fr,luz.dir[0]*.5,-.5,.6,luz,1);g.beginPath();g.ellipse(px,py,s*.16,s*.24,(r()-.5),0,TAU);g.fill()}
  };
  raq(0,1,(r()-.5)*.2,alt*.2,0);manchar(g,W,H,-W/2,-H,{forca:.22,cor:[20,26,10],sem});
 });
}
/* contorno de nanquim: no cenário, só o que faz parte do jogo tem */
function nanquim(p,esp=.75){
 const k=tela(p.c.width,p.c.height),g=pincel(k);for(let i=0;i<20;i++){const a=i/20*TAU;g.drawImage(p.c,Math.cos(a)*esp*p.E,Math.sin(a)*esp*p.E)}
 g.globalCompositeOperation='source-in';g.fillStyle='#1b0f10';g.fillRect(0,0,k.width,k.height);g.globalCompositeOperation='source-over';g.drawImage(p.c,0,0);return{...p,c:k};
}
/* o espinheiro, a única planta que machuca: braços escuros, espinhos graúdos cor de osso com a ponta vermelha e contorno preto, como nos bichos.
   O espinho não depende da luz do lugar: tem de aparecer de dia, de noite e na gruta */
const BRAVO=['#5c2230','#6b2b38','#4d1c2a'];
function touceira(larg,alt,sem,luz,E,{k=1,vao=7,corpo=BRAVO}={}){
 const r=sorte(sem*61+7),W=larg+24,H=alt*2.2+12,cores=corpo.map(lin),pontas=[],esp=.6;
 const p=pranchaDe(W,H,E,W/2,H-6,g=>{
  const pua=(x,y,a,l,w)=>{
   const q=g.createLinearGradient(0,0,0,-l);[['#d9c096',0],['#fff3d8',.3],['#f6b08a',.5],['#ee3a22',.64],['#d0201a',1]].forEach(([c,t])=>q.addColorStop(t,c));
   g.save();g.translate(x,y);g.rotate(a);g.strokeStyle='#1b0f10';g.lineWidth=esp*1.1;g.fillStyle=q;g.beginPath();g.moveTo(-w/2,.5);g.quadraticCurveTo(-w*.34,-l*.5,0,-l);g.quadraticCurveTo(w*.34,-l*.5,w/2,.5);g.stroke();g.fill();
   g.fillStyle='rgba(60,12,14,.28)';g.beginPath();g.moveTo(w*.1,.5);g.quadraticCurveTo(w*.14,-l*.5,0,-l);g.quadraticCurveTo(w*.34,-l*.5,w/2,.5);g.fill();g.restore();
   pontas.push([x+Math.sin(a)*l,y-Math.cos(a)*l]);
  };
  const n=Math.max(3,Math.round(larg/vao)),bs=[];
  for(let i=0;i<n;i++){
   const t=(i+.5)/n,h=alt*(.8+r()*.28)*Math.min(1,.7+Math.min(t,1-t)*larg/24);let a=-Math.PI/2+(t-.5)*Math.min(1,22/larg)+(r()-.5)*.3;
   bs.push({z:r(),c:cores[r()*3|0],p:linha((t-.5)*(larg-5)+(r()-.5)*1.2,3,alt*.42,6,()=>{a+=(-Math.PI/2-a)*.1+(r()-.5)*.06;return{dx:Math.cos(a)*(h+3)/6,dy:Math.sin(a)*(h+3)/6,w:alt*.42}})});
  }
  bs.sort((a,b)=>a.z-b.z);
  for(const[i,b]of bs.entries()){
   // espinhos dos lados, o braço, um espinho na barriga e a coroa em cima
   const q=b.p,u=q[q.length-1],m=q[3];
   for(const s of[-1,1]){const o=q[s>0?2:3];pua(o.x+s*o.w*.32,o.y,s*(.96+r()*.2),alt*(.66+r()*.16),alt*.24)}
   tubo(g,domo(q),{cor:b.c,luz,tiras:14,gomos:2,fundoGomo:.34,k:(.78+.34*i/bs.length)*k,variar:.1,sem:sem+i,ponta:false});
   pua(m.x+(r()-.5)*m.w*.4,m.y+1,(r()-.5)*1.1,alt*.5,alt*.22);
   for(const a of[-.62,.62,0])pua(u.x+a*u.w*.42,u.y-u.w*.3,a+(r()-.5)*.16,alt*(a?.69:.85),alt*.25);
  }
 });
 return{...nanquim(p,esp),pontas};
}
/* samambaia da gruta: folhas caídas e macias */
function samambaia(alt,sem,luz,E,cores=['#5f7a5a','#6f8560','#54705a']){
 const r=sorte(sem*47+9),W=alt*3.2,H=alt*1.5+6,cs=cores.map(lin);
 return pranchaDe(W,H,E,W/2,H-4,g=>{
  const fs=Array.from({length:9},(_,i)=>i/4-1).sort((a,b)=>Math.abs(b)-Math.abs(a)+(r()-.5)*.5);
  for(const f of fs){
   const c=cs[r()*cs.length|0],n=13,l=alt*(1.3-.2*Math.abs(f)+r()*.2)/n;let x=0,y=1.4,a=-Math.PI/2+f*.62+(r()-.5)*.2;const lado=f||(r()<.5?-.4:.4),ps=[[x,y]];
   for(let i=0;i<n;i++){a+=lado*(.05+.17*i/n);x+=Math.cos(a)*l;y+=Math.sin(a)*l;ps.push([x,y,a,i/n])}
   g.strokeStyle=luzir(c,0,-.2,.8,luz,.55);g.lineWidth=alt*.03;g.beginPath();ps.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
   for(const[px,py,an,t]of ps.slice(1))for(const s of[-1,1]){const q=alt*.17*(1-t*.78);g.fillStyle=luzir(c,Math.cos(an+s)*.4,-.55+s*.12,.7,luz,.75+r()*.35);g.save();g.translate(px,py);g.rotate(an+s*1.05);g.beginPath();g.ellipse(q*.8,0,q,q*.36,0,0,TAU);g.fill();g.restore()}
  }
 });
}
/* moita baixa e fechada, para o fundo e para os cantos */
function moita(larg,alt,sem,luz,E,{cores=['#7d7f45','#93803f','#6c6a3c'],k=1,seca=.4}={}){
 const r=sorte(sem*29+11),W=larg+12,H=alt+8,cs=cores.map(lin);
 return pranchaDe(W,H,E,W/2,H-3,g=>{
  g.strokeStyle=luzir(lin('#7a675a'),0,-.2,.8,luz,.7*k);
  for(let i=0;i<larg*.55;i++){let x=(r()-.5)*larg*.5,y=2,a=-Math.PI/2+(x/larg)*2.2+(r()-.5)*.8;g.lineWidth=.3+r()*.5;g.beginPath();g.moveTo(x,y);for(let j=0;j<5;j++){a+=(r()-.5)*.7;x+=Math.cos(a)*alt*.2;y+=Math.sin(a)*alt*.2;g.lineTo(x,y)}g.stroke()}
  const n=larg*alt*(.55-seca*.35);
  for(let i=0;i<n;i++){const t=i/n,a=r()*TAU,q=Math.sqrt(r()),x=Math.cos(a)*q*larg*.48,cy=-alt*.5,y=cy+Math.sin(a)*q*alt*.48*(1-.25*Math.abs(x/larg)),nx=x/larg*1.6,ny=(y-cy)/alt*1.6,s=.7+r()*.9;
   g.fillStyle=luzir(cs[r()*cs.length|0],nx,ny-.1,.55,luz,(.35+.75*t)*k*(.8+r()*.4));g.save();g.translate(x,y);g.rotate(r()*TAU);g.beginPath();g.ellipse(0,0,s,s*.5,0,0,TAU);g.fill();g.restore()}
 });
}
