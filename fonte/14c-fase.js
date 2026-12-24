/* ---------- o que se mexe na fase, desenhado ao vivo: água, vento, fogo, pilão, tambor, jangada, laje, parede falsa ---------- */
const cola=(g,p,x,y)=>g.drawImage(p.c,x-p.x,y-p.y,p.w,p.h);
/* os retângulos de água que se encostam viram um lençol só: um contorno, uma cor que escurece com a fundura
   e a linha da flor d'água só onde ela encontra o ar */
function lencois(r){
 if(r.lencol)return r.lencol;const G=[],toca=(a,b)=>a[0]<=b[0]+b[2]+.05&&b[0]<=a[0]+a[2]+.05&&a[1]<=b[1]+b[3]+.05&&b[1]<=a[1]+a[3]+.05,seco=(i,j)=>{const c=r.g[j]?.[i];return c===undefined||c==='#'||c==='f'};
 for(const a of r.agua||[]){const q=G.filter(g=>g.some(b=>toca(a,b)));for(const g of q)G.splice(G.indexOf(g),1);G.push([a,...q.flat()])}
 return r.lencol=G.map(rs=>{
  const q=new Path2D(),linhas=[],dentro=(x,y)=>rs.some(b=>x>b[0]&&x<b[0]+b[2]&&y>b[1]&&y<b[1]+b[3]);
  for(const a of rs){const[i0,j0,w,h]=a,y0=j0*T,fim=(j0+h)*T;
   for(let j=Math.floor(j0);j<Math.ceil(j0+h);j++){let i=Math.floor(i0);const lim=Math.ceil(i0+w);while(i<lim){if(seco(i,j)){i++;continue}let k=i;while(k<lim&&!seco(k,j))k++;
    const x0=Math.max(i,i0)*T-(seco(i-1,j)?4:.4),x1=Math.min(k,i0+w)*T+(seco(k,j)?4:.4),t=Math.max(j*T,y0),b=Math.min((j+1)*T,fim);q.rect(x0,t,x1-x0,b-t+.5+(j+1>=j0+h&&seco(i,Math.ceil(j0+h))?4:0));i=k}}
   const ac=Math.ceil(j0)-1;let ini=null;for(let i=Math.floor(i0);i<=Math.ceil(i0+w);i++){const ar=i<i0+w&&!seco(i,Math.floor(j0))&&(j0%1?true:!seco(i,ac))&&!dentro(i+.5,j0-.05);if(ar&&ini===null)ini=i;if(!ar&&ini!==null){linhas.push([Math.max(ini,i0)*T-(seco(ini-1,Math.floor(j0))?3:0),Math.min(i,i0+w)*T+(seco(i,Math.floor(j0))?3:0),y0]);ini=null}}}
  const x0=Math.min(...rs.map(a=>a[0]))*T,x1=Math.max(...rs.map(a=>a[0]+a[2]))*T,y0=Math.min(...rs.map(a=>a[1]))*T,y1=Math.max(...rs.map(a=>a[1]+a[3]))*T;
  return{x0,x1,y0,y1,molde:q,linhas,luz:linhas.length?linhas:[[x0,x1,y0]],corre:rs.filter(a=>a[4])}});
}
const CORES_AGUA={azul:['60,190,206','8,46,74','190,250,255'],mata:['70,140,110','14,44,40','216,248,214'],vazante:['96,140,120','26,50,46','240,250,214'],barragem:['70,128,132','12,34,42','208,240,238'],gruta:['60,150,150','8,32,42','196,244,236'],noite:['86,90,150','18,16,46','220,214,255']};
/* um facho de luz dentro d'água, já borrado */
const RESTIAS={};
function restia(cc){if(RESTIAS[cc])return RESTIAS[cc];const w=132,h=160,a=tela(w,h),b=pincel(a),q=b.createLinearGradient(0,0,0,h);q.addColorStop(0,`rgba(${cc},.42)`);q.addColorStop(.5,`rgba(${cc},.16)`);q.addColorStop(1,`rgba(${cc},0)`);b.filter='blur(5px)';b.fillStyle=q;b.beginPath();b.moveTo(54,0);b.lineTo(76,0);b.lineTo(112,h);b.lineTo(24,h);b.fill();return RESTIAS[cc]=a}
function aguaFunda(g,r,k,lx,ly,t){
 const[ca,cb,cc]=CORES_AGUA[r.clima]||CORES_AGUA.gruta,sala=()=>g.setTransform(E,0,0,E,-lx*E,-ly*E),v=MOLE?0:t;
 for(const a of lencois(r)){
  const{x0,x1,y0,y1}=a;if(x1<lx||x0>lx+VW||y1<ly||y0>ly+VH)continue;
  g.save();sala();g.clip(a.molde);
  // reflexo tremido logo abaixo da flor d'água
  if(!MOLE)for(const[A,B,yl]of a.linhas){const X=Math.max(0,Math.round((A-lx)*E)),W=Math.min(VW*E,Math.round((B-lx)*E))-X,Y=Math.round((yl-ly)*E);if(Y<12*E||Y>=VH*E||W<=0)continue;const foto=tiraEspelho(g);g.setTransform(1,0,0,1,0,0);for(let i=0;i<12;i++){g.globalAlpha=.42*(1-i/12);g.drawImage(foto,X,Y-(i+1)*E,W,E,X+Math.sin(t*.05+i*.8)*(.2+i*.1)*E,Y+i*E,W,E)}g.globalAlpha=1;sala()}
  const q=g.createLinearGradient(0,y0,0,y0+Math.max(90,Math.min(340,y1-y0)));q.addColorStop(0,`rgba(${ca},.26)`);q.addColorStop(.3,`rgba(${ca},.3)`);q.addColorStop(1,`rgba(${cb},.6)`);g.fillStyle=q;g.fillRect(x0-6,y0,x1-x0+12,y1-y0+8);
  // réstias de luz que balançam lá dentro
  g.globalCompositeOperation='lighter';const rs=restia(cc);for(const[A,B,yl]of a.luz)for(let i=0,n=Math.min(14,Math.ceil((B-A)/62));i<n;i++){const u=A+(i+.5)*(B-A)/n+Math.sin(v*.008+i*2.1)*14,l=Math.min(y1-yl,90+i%3*56);if(u<lx-60||u>lx+VW+60)continue;g.globalAlpha=.5+.26*Math.sin(v*.02+i*1.7);g.drawImage(rs,u-44,yl-2,88,l)}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';g.restore();g.save();sala();g.lineCap='round';
  for(const[A,B,yl]of a.linhas)for(const[c,w,d]of[[`rgba(${cb},.5)`,1.5,1.2],[`rgba(${cc},.85)`,.9,0]]){g.strokeStyle=c;g.lineWidth=w;g.beginPath();for(let x=Math.max(A,lx-8);x<=Math.min(B,lx+VW+8)+3;x+=5)g.lineTo(Math.min(x,B),yl+d+Math.sin(v*.06+x*.09)*.7+Math.sin(v*.037+x*.031)*.5);g.stroke()}
  // corrente: riscos que correm para o lado que ela puxa
  if(!MOLE)for(const c of a.corre){const X0=c[0]*T,X1=X0+c[2]*T,Y0=c[1]*T,Y1=Y0+c[3]*T;g.strokeStyle=`rgba(${cc},.34)`;g.lineWidth=.6;for(let i=0;i<16;i++){const u=(((i*.37+t*c[4]*.004)%1)+1)%1,x=mistura(X0,X1-16,u),y=Y0+6+((i*.618)%1)*(Y1-Y0-12);g.beginPath();g.moveTo(x,y);g.lineTo(x+10+i%4*3,y);g.stroke()}}
  if(!MOLE&&t%22===0&&estado==='jogo'){const x=acaso(Math.max(x0,lx),Math.min(x1,lx+VW)),yb=Math.min(y1-4,ly+VH);if(g.isPointInPath(a.molde,(x-lx)*E,(yb-ly)*E))faiscas.push({k:'o',x:r.x*T+x,y:r.y*T+yb,vx:0,vy:-.45,g:-.004,t:0,max:Math.min(170,(yb-Math.max(y0,ly))/.7),s:acaso(.5,1.3)})}
  g.restore();
 }
}
/* queda d'água: fios que escorrem sem parar e espuma no pé */
let FIOS_=null;
const fiosDagua=()=>FIOS_||(FIOS_=(()=>{const n=96,m=256,c=tela(n,m),g=pincel(c),r=sorte(5);for(let i=0;i<150;i++){const x=r()*n,y=r()*m,l=30+r()*110,w=.6+r()*2.4;for(const d of[0,-m,m]){const q=g.createLinearGradient(0,y+d,0,y+d+l);q.addColorStop(0,'rgba(255,255,255,0)');q.addColorStop(.5,`rgba(255,255,255,${.12+r()*.4})`);q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(x,y+d,w,l)}}return c})());
function quedaDagua(g,[i,j,w,h],r,t){
 const x=i*T,y=j*T,W=w*T,H=h*T,[ca,cb,cc]=CORES_AGUA[r.clima]||CORES_AGUA.gruta,v=MOLE?0:t;g.save();g.beginPath();g.rect(x-3,y,W+6,H);g.clip();
 const q=g.createLinearGradient(x-3,0,x+W+3,0);q.addColorStop(0,`rgba(${ca},0)`);q.addColorStop(.12,`rgba(${ca},.5)`);q.addColorStop(.5,`rgba(${ca},.34)`);q.addColorStop(.88,`rgba(${ca},.5)`);q.addColorStop(1,`rgba(${ca},0)`);g.fillStyle=q;g.fillRect(x-3,y,W+6,H);
 const f=fiosDagua(),L=64;for(const[s,a,d]of[[3.1,.5,0],[4.7,.7,23]]){g.globalAlpha=a;for(let yy=y-L+((v*s+d)%L);yy<y+H;yy+=L)g.drawImage(f,d,0,60,256,x,yy,W,L)}
 g.restore();for(let i=0;i<5;i++){const u=(i*.37+v*.03)%1;g.globalAlpha=.5*(1-u);g.fillStyle=`rgb(${cc})`;g.beginPath();g.ellipse(x+W*(.1+.2*i)+Math.sin(i*7+v*.1)*3,y+H-2-u*7,5+u*8,2.4+u*3,0,0,TAU);g.fill()}g.globalAlpha=1;
}
/* coluna de fogo: primeiro só lambe a boca, depois sobe inteira */
function colunaDeFogo(g,a,t){
 const u=fogoEm(a);if(u<=0)return;const x=a[0]*T,y=a[1]*T-3,h=u<.5?7+Math.sin(t*.7)*2:(a[4]||4)*T*u,s=u<.5?4:7.6;g.save();g.translate(x,y);
 g.globalCompositeOperation='lighter';clareia(g,'#ff7a2a',0,-h*.5,h*.62+10,.6);g.globalCompositeOperation='source-over';
 for(const[k,c]of[[1.16,'#3a0d08'],[1,'#f0501e'],[.7,'#ffa63a'],[.38,'#fff0b0']]){g.fillStyle=c;g.beginPath();g.moveTo(-s*k*.7,2);const n=9;for(let i=1;i<=n;i++){const v=i/n,w=s*k*(1-v**2.4)*(.86+.22*Math.sin(t*.55-i*1.1));g.lineTo(-w+Math.sin(t*.4-i*.8)*1.6*v,-h*k**.3*v)}for(let i=n;i>=1;i--){const v=i/n,w=s*k*(1-v**2.4)*(.86+.22*Math.sin(t*.5-i*1.3+2));g.lineTo(w+Math.sin(t*.4-i*.8)*1.6*v,-h*k**.3*v)}g.lineTo(s*k*.7,2);g.fill()}
 g.restore();
}
/* alavanca de porteira: aponta para um lado; puxada, aponta para o outro */
function alavanca(g,x,y,on){for(const f of[1,0]){bota(g,BI.alavCabo,x,y-7,on?.62:-.62,1,1,f);bota(g,BI.alavPe,x,y,0,1,1,f)}}
function pintaFase(){
 // coisas jogadas que mais de um bicho ou chefe usa
 BI.pedra=peca(12,11,6,5.5,g=>{enche(g,'M-4 1.4C-4.6-1.6-2.4-3.8 .4-3.8C3-3.8 4.6-1.6 4.2 .6C3.8 3 1.6 4-.6 3.8C-2.6 3.6-3.6 2.8-4 1.4Z',grad(g,-3,-4,3,4,'#cdbfae','#94857a','#5f544e'));pinta_(g,-3,3,-3,3,8,3,['rgba(60,50,46,.6)','rgba(255,244,226,.4)'],.2,.5)},{bojo:2.6,brilho:.2,grao:.4});
 BI.fruta=[['#e8a03a','#c9642a'],['#c43a3a','#7a1c24'],['#8a5ab0','#4a2a6a']].map(([p,q])=>peca(11,12,5.5,6.4,g=>{enche(g,'M-3.6 .6C-3.8-2.4-1.6-3.6 0-3.4C1.8-3.6 3.8-2.4 3.6 .6C3.4 3 1.6 4.2 0 4.2C-1.6 4.2-3.4 3-3.6 .6Z',grad(g,-2,-3,3,4,p,q));risca(g,'M0-3.2L.6-5','#5a3a1c',.6);enche(g,'M.6-4.6C2-6 3.6-5.4 3.6-4.6C2.6-3.8 1.4-3.8 .6-4.6Z','#6fa03e')},{bojo:2.6,brilho:.8}));
 BI.pedrona=peca(24,22,12,11,g=>{enche(g,'M-9 3C-10-4-5-8.4 1-8.4C7-8.4 10.4-3 9.4 2C8.6 7 3 9-1.4 8.6C-6 8.2-8.4 6.4-9 3Z',grad(g,-6,-8,6,8,'#cdb596','#94785a','#5a4634'));risca(g,'M-4-5L-1-1L-3 4M-1-1L5 1','rgba(40,24,16,.6)',.8)},{bojo:4,brilho:.2,grao:.6});
 BI.alavPe=peca(20,12,10,10,g=>{enche(g,'M-7.4 1L-5.4-6.4L5.4-6.4L7.4 1Z',grad(g,-7,0,7,0,'#a88a62','#7a5a3c','#4c3524'));g.fillStyle='#8d9a92';g.beginPath();g.arc(0,-5.4,2.6,0,TAU);g.fill();for(const s of[-4.6,4.6]){g.fillStyle='#e9b945';g.beginPath();g.arc(s,-1.2,.7,0,TAU);g.fill()}},{bojo:2,brilho:.4});
 BI.alavCabo=peca(12,24,6,21,g=>{enche(g,'M-1.3 1L-.9-14L.9-14L1.3 1Z',grad(g,-1.3,0,1.3,0,'#d8a878','#7a5638'));g.fillStyle='#d3402e';g.beginPath();g.arc(0,-15.6,3.1,0,TAU);g.fill()},{bojo:1.6,brilho:.7});
}
/* atrás de quem anda. Tudo em unidades da sala */
function faseAtras(g,k,r,lx,ly,t){
 const v=k.vivas||{},ve=(x,y,m)=>x>lx-m&&x<lx+VW+m&&y>ly-m&&y<ly+VH+m;
 for(const q of k.rodas||[])if(ve(q.x,q.y,50)){g.save();g.translate(q.x,q.y);g.rotate(MOLE?0:t*q.v);g.globalAlpha=.8;cola(g,q.p,0,0);g.restore()}
 for(const q of r.cachoeira||[])quedaDagua(g,q,r,t);
 for(const[i,j,w,h]of r.vento||[])ventoDoPoco(g,i*T,(i+w)*T,j*T,(j+h)*T,t);
 for(const f of r.fogo||[])if(ve(f[0]*T,f[1]*T-40,90))colunaDeFogo(g,f,t);
 for(const o of r.tambores){const p=v.zabumba?.[o.n];if(!p)continue;const x=(o.i+o.n/2)*T,y=o.j*T,z=o.t>0?Math.sin(o.t/18*Math.PI*3)*o.t/18:0;g.save();g.translate(x,y+16);g.scale(1+z*.05,1-z*.16);cola(g,p,0,-16);g.restore();if(o.t>10){g.globalAlpha=(o.t-10)/8*.8;g.strokeStyle='#fff1c8';g.lineWidth=1.2;g.beginPath();g.ellipse(x,y-2-(18-o.t)*1.6,o.n*8+(18-o.t)*2,3+(18-o.t)*.4,0,0,TAU);g.stroke();g.globalAlpha=1}}
 for(const b of r.jangadas||[]){const p=v.balsa?.[b.a[4]];if(!p||!b.pronta)continue;const x=b.x-r.x*T+b.w/2,y=b.y-r.y*T;
  // corda da jangada pendurada; na água ela boia
  if(r.clima==='casarao'||r.clima==='barragem'){g.strokeStyle='#1b0f10';g.lineWidth=2.4;g.beginPath();for(const s of[-1,1]){g.moveTo(x+s*(b.w/2-6),y+2);g.lineTo(x+s*(b.w/2-6),y-VH)}g.stroke();g.strokeStyle='#a08a68';g.lineWidth=1;g.stroke()}
  g.save();g.translate(x,y);g.rotate(MOLE?0:Math.sin(t*.03+x*.01)*.012);cola(g,p,0,0);g.restore()}
 for(const o of r.soltas){const p=v.laje?.[o.n];if(!p||o.fora>0&&o.fora<=170&&o.fora>16)continue;const z=o.t>0?Math.sin(o.t*1.9)*Math.min(1.6,o.t*.07):0,y=o.t>0?o.t*.03:0;if(o.fora>0)g.globalAlpha=1-o.fora/16;cola(g,p,o.i*T+z,o.j*T+y);g.globalAlpha=1}
 for(const a of r.pilao||[]){const p=v.pilao?.[a[3]],x=(a[0]+a[3]/2)*T;if(!p||!ve(x,(a[1]+a[2])*T/2,(a[2]-a[1])*T))continue;const u=Math.max(0,pilaoEm(a)),y0=a[1]*T,y=mistura(y0+7,a[2]*T-3,u),tr=pilaoEm(a)<0?Math.sin(relogio*1.7)*.8:0;
  g.save();g.beginPath();g.rect(a[0]*T-12,y0,a[3]*T+24,(a[2]-a[1])*T+10);g.clip();for(let yy=y-86;yy>y0-80;yy-=66){g.fillStyle='#1b0f10';g.fillRect(x-4.4+tr,yy-66,8.8,70);g.fillStyle=r.clima==='barragem'?'#6f7f7a':'#6b4e36';g.fillRect(x-3.4+tr,yy-66,6.8,70)}cola(g,p,x+tr,y);g.restore()}
 for(const c of coisas)if(c.k==='alav'&&c.sala===r.id)alavanca(g,c.x-r.x*T,c.y-r.y*T+1,quebradas.has(c.nome));
 if(v.cofre)for(const c of cofres)if(c.sala===r.id&&!ouroPego.has(c.id)){const x=c.x-r.x*T,y=c.y-r.y*T;if(ve(x,y,30)){const q=MOLE?0:Math.max(0,Math.sin(t*.02+x)-.96)*18;g.save();g.translate(x,y+1);g.rotate(Math.sin(t*.9)*.02*q);cola(g,v.cofre,0,0);g.restore();if((t+x|0)%90<14)brilhoPonta(g,x-3,y-13,Math.sin((t+x|0)%90/14*Math.PI)*1.2)}}
}
/* na frente de quem anda: a parede de mentira e o véu das visagens */
function faseFrente(g,k,r,t){
 let n=0;for(const f of r.veus){
  if(f.k==='f'){const p=k.vivas?.falsa?.[n++];if(!p||f.some>=1)continue;g.globalAlpha=1-f.some;cola(g,p,0,0);g.globalAlpha=1;continue}
  veuDeVisagem(g,f,t);
 }
}
/* o véu: pano de luz fria com rostos que vão e vêm. Só a carreira de visagem atravessa */
function veuDeVisagem(g,f,t){
 const x=f.x*T,y=f.y*T,w=f.w*T,h=f.h*T,v=MOLE?0:t;g.save();g.beginPath();g.rect(x-6,y,w+12,h);g.clip();g.globalCompositeOperation='lighter';clareia(g,'#8fa0ff',x+w/2,y+h/2,h*.8,.4);
 for(let i=0,n=Math.ceil(w/4)+1;i<n;i++){const u=x+i*w/(n-1),q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'rgba(190,200,255,.5)');q.addColorStop(.5,'rgba(140,150,240,.28)');q.addColorStop(1,'rgba(200,210,255,.5)');g.strokeStyle=q;g.lineWidth=3.2+Math.sin(v*.04+i)*1.2;g.beginPath();for(let k=0;k<=10;k++)g.lineTo(u+Math.sin(v*.035+k*.7+i*1.4)*3,y+h*k/10);g.stroke()}
 g.globalCompositeOperation='source-over';for(let i=0;i<3;i++){const u=(i*.37+v*.0021)%1,a=Math.sin(u*Math.PI)*.75,X=x+w/2+Math.sin(i*5+v*.02)*w*.22,Y=y+h*(1-u);g.globalAlpha=a;g.fillStyle='#eef0ff';g.beginPath();g.ellipse(X,Y,5,6.6,0,0,TAU);g.fill();g.fillStyle='#2a2450';for(const s of[-1.9,1.9]){g.beginPath();g.ellipse(X+s,Y-1,1.1,1.6,0,0,TAU);g.fill()}g.beginPath();g.ellipse(X,Y+3,1.1,1.6,0,0,TAU);g.fill()}
 g.restore();g.globalAlpha=1;
}
/* o que ele solta: bola de fogo, labareda para cima, onda da pisada e roda de fogo */
function desenhaTiros(g,a,t){
 for(const q of tiros){const x=q.x,y=q.y,cx=x+q.w/2,cy=y+q.h/2,u=q.t/q.vida;
  if(q.k==='bola'){g.globalCompositeOperation='lighter';clareia(g,'#ff8a3c',cx,cy,34,.7);clareia(g,'#ffd98a',cx,cy,16,.8);g.globalCompositeOperation='source-over';g.save();g.translate(cx,cy);g.scale(Math.sign(q.vx)||1,1);for(const[c,s]of[['#3a0d08',9.4],['#f0501e',8.2],['#ffa63a',5.8],['#fff6c8',3.2]]){g.fillStyle=c;g.beginPath();g.moveTo(s,0);g.quadraticCurveTo(s*.8,s*.9,-s*.2,s*.8);g.quadraticCurveTo(-s*1.3,s*.7+Math.sin(t*.9)*s*.25,-s*2.2,s*.2+Math.sin(t*.8)*s*.3);g.quadraticCurveTo(-s*1.2,0,-s*1.9,-s*.5+Math.cos(t*.7)*s*.3);g.quadraticCurveTo(-s,-s*.6,-s*.2,-s*.8);g.quadraticCurveTo(s*.8,-s*.9,s,0);g.fill()}g.restore()}
  else if(q.k==='labareda'){const k=Math.sin(Math.min(1,u*1.15)*Math.PI),h=q.h*(.4+.7*Math.min(1,u*3));g.save();g.translate(cx,y+q.h);g.globalCompositeOperation='lighter';clareia(g,'#ff7a2a',0,-h*.55,h*.75,.7*k);g.globalCompositeOperation='source-over';for(const[z,c]of[[1.12,'#3a0d08'],[1,'#f0501e'],[.7,'#ffa63a'],[.36,'#fff6c8']]){g.globalAlpha=Math.min(1,k*1.6);g.fillStyle=c;g.beginPath();g.moveTo(-6*z*k,2);for(let i=1;i<=12;i++){const v=i/12,w=19*z*k*Math.sin(Math.PI*(v*.82+.18))**.8;g.lineTo(-w+Math.sin(t*.8-i)*3*v,-h*v*z**.4)}for(let i=12;i>=1;i--){const v=i/12,w=19*z*k*Math.sin(Math.PI*(v*.82+.18))**.8;g.lineTo(w+Math.sin(t*.8-i+1.4)*3*v,-h*v*z**.4)}g.lineTo(6*z*k,2);g.fill()}g.restore()}
  else if(q.k==='onda'){const k=1-u,w=q.w*.5*(.5+.6*Math.sqrt(u));g.globalCompositeOperation='lighter';clareia(g,'#ff8a3c',cx,y+q.h-6,w*1.1,.7*k);g.globalCompositeOperation='source-over';for(const s of[-1,1])for(const[z,c]of[[1.1,'#3a0d08'],[1,'#ff7a2a'],[.62,'#ffd27a']]){g.globalAlpha=Math.min(1,k*1.5);g.fillStyle=c;g.beginPath();g.moveTo(cx+s*w*.3,y+q.h);g.quadraticCurveTo(cx+s*w*.7,y+q.h-8*z,cx+s*w*.86,y+q.h-26*z*k);g.quadraticCurveTo(cx+s*w*(1+.06*z),y+q.h-10*z,cx+s*w*(1+.05*z),y+q.h);g.fill()}g.globalAlpha=1}
  else estrondo(g,{...q,cor:q.c||'#ffb060'},x,y);
 }
 g.globalAlpha=1;
}
