/* ---------- o mapa: folhas de cordel em xilogravura, uma para cada região ---------- */
const TINTA='#2a1611',CLARO='#efdfba',SM=5;
const papeis=new Map(); // o papel fica pronto por tamanho de tela
function papelMapa(W,H,k){
 const id=W+'x'+H;if(papeis.has(id))return papeis.get(id);papeis.clear();const w=W>>1,h=H>>1,q=tela(w,h),im=pincel(q).createImageData(w,h),a=rgb('#ead9b4'),b=rgb('#d3b885');
 for(let y=0,i=0;y<h;y++)for(let x=0;x<w;x++,i+=4){const n=liso(R.grosso,x,y)*.6+liso(R.fino,x*1.8,y*3.4)*.4,l=Math.min(1,Math.min(x,y,w-x,h-y)/35),t=trava(n*.75+(1-l)*.5,0,1);im.data[i]=mistura(a[0],b[0],t);im.data[i+1]=mistura(a[1],b[1],t);im.data[i+2]=mistura(a[2],b[2],t);im.data[i+3]=255}
 pincel(q).putImageData(im,0,0);const c=tela(W,H),g=pincel(c);g.imageSmoothingQuality='high';g.drawImage(q,0,0,W,H);
 // moldura talhada: faixa preta com dentes
 g.fillStyle=TINTA;const m=7*k,l=13*k;g.beginPath();g.rect(m,m,W-m*2,H-m*2);g.rect(m+l,m+l,W-(m+l)*2,H-(m+l)*2);g.fill('evenodd');
 g.fillStyle='#ead9b4';const r=sorte(7),dente=(x,y,a)=>{g.save();g.translate(x,y);g.rotate(a);g.scale(k*.72,k*.72);g.beginPath();g.moveTo(-6+r(),4.5+r());g.lineTo(r()-.5,-4.6-r());g.lineTo(6-r(),4.5+r());g.fill();g.restore()};
 for(let x=m+l+7*k;x<W-m-l;x+=13*k){dente(x,m+l/2,0);dente(x,H-m-l/2,Math.PI)}for(let y=m+l+7*k;y<H-m-l;y+=13*k){dente(m+l/2,y,-Math.PI/2);dente(W-m-l/2,y,Math.PI/2)}
 papeis.set(id,c);return c;
}
/* desenhinhos talhados */
const TALHO={
 sol(g,k=1){g.beginPath();g.arc(0,0,8.4*k,0,TAU);g.fill();for(let i=0;i<12;i++){const a=i/12*TAU,l=(i&1?18:15)*k;g.beginPath();g.moveTo(Math.cos(a-.13)*10.6*k,Math.sin(a-.13)*10.6*k);g.lineTo(Math.cos(a)*l,Math.sin(a)*l);g.lineTo(Math.cos(a+.13)*10.6*k,Math.sin(a+.13)*10.6*k);g.fill()}},
 lua(g){g.beginPath();g.arc(0,0,9.5,0,TAU);g.fill();for(const[x,y]of[[-34,10],[-22,-10],[26,-8],[40,8],[18,16]]){estrela(g,x,y,3,5,.42);g.fill()}},
 pote(g,k=1){g.beginPath();g.moveTo(-4*k,-13*k);g.lineTo(4*k,-13*k);g.lineTo(3*k,-9*k);g.bezierCurveTo(12*k,-7*k,10*k,5*k,4*k,6*k);g.lineTo(-4*k,6*k);g.bezierCurveTo(-10*k,5*k,-12*k,-7*k,-3*k,-9*k);g.closePath();g.fill();g.save();g.strokeStyle=CLARO;g.lineWidth=1.3;g.beginPath();for(let i=0;i<=6;i++)g[i?'lineTo':'moveTo']((-7.5+i*2.5)*k,(i&1?-4:-1)*k);g.stroke();g.restore()},
 maos(g){g.save();g.fillStyle=g.strokeStyle='#9c241a';for(const[x,y,a,k]of[[-22,2,-.2,1.5],[0,-5,.1,1.75],[23,3,.25,1.4]]){g.save();g.translate(x,y);g.rotate(a);g.scale(k,k);formaDeMao(g);g.restore()}g.restore()}
};
/* uma sala talhada: rocha em tinta preta com goivadas, vão colorido */
function salaTalhada(r){
 const w=r.w*SM,h=r.h*SM,c=tela(w,h),g=pincel(c),im=g.createImageData(w,h),px=im.data,m=new Uint8Array(w*h),cr=rgb(REGIOES[r.regiao].cor),cl=rgb(CLARO),ti=rgb(TINTA),az=rgb('#2f8fa8');
 for(let y=0,k=0;y<h;y++)for(let x=0;x<w;x++,k++){
  const u=x+(liso(R.medio,(x+r.x*9)*3.4,y*3.4)-.5)*3,v=y+(liso(R.medio,x*3.4+90,(y+r.y*9)*3.4)-.5)*3,i=trava(u/SM|0,0,r.w-1),j=trava(v/SM|0,0,r.h-1),q=r.g[j][i];
  m[k]=q==='#'||q==='T'||'BaDKv'.includes(q)||(q==='g'&&v*T/SM>r.chao[trava(u*T/SM|0,0,r.w*T)])?1:0;
 }
 const agua=[...(r.agua||[]).map(([x,y,l,a])=>[x,y,x+l,y+a]),...(r.raso||[]).map(([a,b,y])=>[a,y,b,r.h]),...(AGUAS[r.id]?[[AGUAS[r.id].x0/T,AGUAS[r.id].y/T,AGUAS[r.id].x1/T,r.h]]:[])].map(q=>q.map(v=>v*SM)),d=distancia(m,w,h);
 for(let y=0,k=0,p=0;y<h;y++)for(let x=0;x<w;x++,k++,p+=4){
  const n=liso(R.fino,x*2.2,y*2.2),z=liso(R.medio,x*1.5+r.x*20,y*1.5);let q;
  if(m[k]){const talho=d[k]>1.8&&Math.sin(d[k]*1.7+z*5)>mistura(.35,1.25,suave(2.4,12,d[k]))+(n-.5)*.9;q=talho?cl:ti}
  else{q=entre(cl,cr,trava(.66+(n-.5)*.7+(z-.5)*.5,0,.94));for(const[a,b,e,f]of agua)if(x>=a&&x<=e&&y>=b&&y<=f)q=entre(q,az,.55+.3*Math.sin((y-b)*1.4+x*.12))}
  px[p]=q[0];px[p+1]=q[1];px[p+2]=q[2];px[p+3]=255;
 }
 g.putImageData(im,0,0);const q=sorte(r.x*5+r.y);
 g.strokeStyle=g.fillStyle=TINTA;g.lineCap='round';
 for(const l of prateleiras(r)){g.lineWidth=2.1;g.beginPath();const y=l.j*SM+1.2;g.moveTo(l.i*SM,y);for(let i=1;i<=l.n*2;i++)g.lineTo((l.i+i/2)*SM,y+(q()-.5)*.9);g.stroke()}
 for(let j=0;j<r.h;j++)for(let i=0;i<r.w;i++)if(r.g[j][i]==='^'){g.beginPath();g.moveTo(i*SM,(j+1)*SM);g.lineTo((i+.3+q()*.4)*SM,j*SM+q()*2);g.lineTo((i+1)*SM,(j+1)*SM);g.fill()}
 return c;
}
/* a marca de cada chefe: vermelha enquanto está solto, clara depois de vencido. "z" engorda o traço para fazer o contorno */
const gota=(g,x,y,rx,ry,a=0)=>{g.beginPath();g.ellipse(x,y,rx,ry,a,0,TAU);g.fill()},fio_=(g,d,l)=>{g.lineCap=g.lineJoin='round';g.lineWidth=l;g.stroke(new Path2D(d))};
const PEGADA={
 onca(g,z){gota(g,0,4,9+z,7.2+z);for(const[a,b]of[[-10.4,-4.6],[-3.8,-10],[3.8,-10],[10.4,-4.6]])gota(g,a,b,3.4+z,4.4+z,a*.03)},
 boi(g,z){for(const s of[-1,1]){g.beginPath();g.moveTo(s*(1.6-z*.5),-11-z);g.bezierCurveTo(s*(13+z*1.4),-10-z,s*(12.4+z*1.2),10+z,s*(1.8-z*.5),10.6+z);g.closePath();g.fill()}},
 rei(g,z){fio_(g,'M0 2L-10-10M0 2L0-14M0 2L10-10M0 2L0 11',4.2+z*2)},
 cobra(g,z){fio_(g,'M-15 7C-11-11-4-9-1 0C2 10 8 9 11-6',5+z*2);for(let i=0;i<3;i++)gota(g,11.6+i*.9,-9-i*3.6,3.4-i*.6+z,2+z,.2)},
 ursa(g,z){gota(g,0,3,10+z,8+z);gota(g,-8,-7,4+z,4+z);gota(g,8,-7,4+z,4+z);if(!z){g.save();g.fillStyle=TINTA;gota(g,-4,1,1.7,2.2);gota(g,4,1,1.7,2.2);gota(g,0,6,2.6,1.6);g.restore()}},
 tatu(g,z){g.beginPath();g.arc(0,0,12+z,0,TAU);g.fill();if(!z){g.save();g.strokeStyle=TINTA;fio_(g,'M-8-9C-3-3-3 4-8 9M-2-12C4-5 4 5-2 12M5-11C10-4 10 4 5 11',2);g.restore()}},
 aranha(g,z){gota(g,0,3,6+z,7+z);gota(g,0,-6,4+z,4+z);fio_(g,'M-5-3L-12-10L-14-4M5-3L12-10L14-4M-6 2L-13 0L-15 7M6 2L13 0L15 7M-5 7L-10 9L-10 14M5 7L10 9L10 14',2.2+z*1.8)},
 cabra(g,z){fio_(g,'M-3-2C-12-4-14-14-7-14M3-2C12-4 14-14 7-14',4+z*2);g.beginPath();g.moveTo(-6-z,-4-z);g.lineTo(6+z,-4-z);g.lineTo(2+z,12+z);g.lineTo(-2-z,12+z);g.fill()},
 bibi(g,z){fio_(g,'M0 13L0 1L-8-9M0 1L8-9',4.4+z*2);fio_(g,'M-8-9C-4-15 4-15 8-9',1.8+z*1.8)},
 coronel(g,z){fio_(g,'M-14-6L14-6M-7-7C-7-15 7-15 7-7',4+z*2);fio_(g,'M0 4C-4 0-9 2-13 8M0 4C4 0 9 2 13 8',4+z*2)},
 boitata(g,z){g.beginPath();g.moveTo(0,-15-z*1.6);g.bezierCurveTo(12+z,-4,12+z,11+z,0,12+z);g.bezierCurveTo(-12-z,11+z,-12-z,-2,0,-15-z*1.6);g.fill();if(!z){g.save();g.fillStyle=TINTA;gota(g,0,3,5.4,4);g.fillStyle=CLARO;gota(g,0,3,1.6,3.4);g.restore()}},
 rasga(g,z){fio_(g,'M0 13C-12 6-13-8-8-13C-5-9 5-9 8-13C13-8 12 6 0 13Z',2+z*2);if(!z)g.fill(new Path2D('M0 13C-12 6-13-8-8-13C-5-9 5-9 8-13C13-8 12 6 0 13Z'));if(!z){g.save();g.fillStyle=TINTA;gota(g,-4,-3,2.8,3);gota(g,4,-3,2.8,3);g.restore()}},
 mamu(g,z){g.beginPath();g.rect(-7-z,-1-z,14+z*2,13+z*2);g.fill();fio_(g,'M-5 0L-7-11M-1 0L-1-14M4 0L6-12M7 5L13 0',4+z*2)},
 fulo(g,z){for(let i=0;i<5;i++){const a=i/5*TAU-Math.PI/2;gota(g,Math.cos(a)*7,Math.sin(a)*7,5+z,4+z,a)}if(!z){g.save();g.fillStyle=TINTA;gota(g,0,0,3,3);g.restore()}},
 perna(g,z){g.beginPath();g.moveTo(-6-z,-15-z);g.lineTo(3+z,-15-z);g.bezierCurveTo(4+z,-6,2+z,0,4+z,4-z);g.bezierCurveTo(9,5-z,15+z,7-z,15+z,11);g.bezierCurveTo(15+z,14+z,12,14+z,8,14+z);g.lineTo(-5-z,14+z);g.bezierCurveTo(-8-z,10,-4-z,4,-5-z,0);g.bezierCurveTo(-7-z,-5,-7-z,-10,-6-z,-15-z);g.fill();if(!z){g.save();g.strokeStyle=TINTA;fio_(g,'M-3-10L-1-6M0-8L1-4M-3-3L-1 1',1.3);g.restore()}},
 quibungo(g,z){g.beginPath();g.arc(0,0,13+z,0,TAU);g.fill();if(!z){g.save();g.fillStyle=TINTA;g.beginPath();g.moveTo(-9.6,-1);g.bezierCurveTo(-5,-8,5,-8,9.6,-1);g.bezierCurveTo(6,8,-6,8,-9.6,-1);g.fill();g.fillStyle=CLARO;for(const x of[-5.4,-1.8,1.8,5.4]){g.beginPath();g.moveTo(x-1.8,-5.4+Math.abs(x)*.3);g.lineTo(x+1.8,-5.4+Math.abs(x)*.3);g.lineTo(x,-.4);g.fill()}g.restore()}},
 caudal(g,z){fio_(g,'M13 9C2 16-13 9-11-3C-9-14 8-13 8-2C8 6-3 6-3 0',4.6+z*2)},
 medo(g,z){for(const s of[-1,1])gota(g,s*6,0,4.4+z,7+z,s*.3)}
};
/* ===== o que aparece na folha ===== 0: nada; 1: só o contorno a lápis, como o sapo vendeu; 2: riscada por ele */
const mostra=(r,tudo)=>r.fora?0:tudo?2:!folhas.has(r.regiao)?0:riscadas.has(r.id)?2:visitadas.has(r.id)||!r.segredo?1:0;
const naFolha=(r,o)=>o.lado==='d'?[r.w,pisoFolha(o)]:o.lado==='e'?[0,pisoFolha(o)]:[o.a+o.n/2,o.lado==='c'?0:r.h],pisoFolha=o=>o.piso>1e8?o.a+o.n/2:Math.min(o.piso/T-2,o.a+o.n/2);
const talhadas={};
const caixaDe=rs=>{const x0=Math.min(...rs.map(r=>r.mx)),y0=Math.min(...rs.map(r=>r.my)),x1=Math.max(...rs.map(r=>r.mx+r.w)),y1=Math.max(...rs.map(r=>r.my+r.h));return{x:(x0+x1)/2,y:(y0+y1)/2,w:x1-x0,h:y1-y0}};
/* ainda tem alguma coisa para achar nesta sala? */
const guardaCoisa=r=>premios.some(q=>q.sala===r.id&&!peguei.has(q.id))||r.veus.length>0&&!abriu(r)||cofres.some(c=>c.sala===r.id&&!ouroPego.has(c.id));
/* v: {x,y} o meio, em blocos; z: pontos por bloco; dpr: pontos por pixel da página */
function pintaMapa(c,v,o={}){
 const g=pincel(c),W=c.width,H=c.height,dpr=o.dpr||1,k=trava(Math.min(W,H*1.6)/1100,.55*dpr,1.5*dpr),z=v.z,X=x=>W/2+(x-v.x)*z,Y=y=>H/2+(y-v.y)*z,tudo=o.tudo,longe=z<2.1*dpr,b=20*k;
 g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;g.drawImage(papelMapa(W,H,k),0,0);g.save();g.beginPath();g.rect(b,b,W-b*2,H-b*2);g.clip();
 const ve=salas.map(r=>[r,mostra(r,tudo)]).filter(q=>q[1]),st=new Map(ve.map(([r,m])=>[r.id,m])),dentro=r=>X(r.mx+r.w)>-20&&X(r.mx)<W+20&&Y(r.my+r.h)>-20&&Y(r.my)<H+20,letra=(t,x,y,q,cor=TINTA)=>{g.font=`400 ${q}px Rye,Georgia,serif`;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';g.strokeStyle='#f3e6c4';g.lineWidth=q*.3;g.strokeText(t,x,y);g.fillStyle=cor;g.fillText(t,x,y)};
 // a mancha de cor de cada região, por baixo de tudo
 for(const[id,m]of Object.entries(REGIOES)){const d=new Path2D();let n=0;for(const[r]of ve)if(r.regiao===id){d.roundRect(X(r.mx-5),Y(r.my-5),(r.w+10)*z,(r.h+10)*z,7*z);n++}if(n){g.globalAlpha=.3;g.fillStyle=m.cor;g.fill(d);g.globalAlpha=1}}
 // os corredores entre uma porta e outra
 const passa=[];
 for(const f of FIOS){
  const A=SALA[f.a[0]],B=SALA[f.b[0]],a=st.get(A.id)||0,q=st.get(B.id)||0;if(!a&&!q)continue;const pa=A.portas[f.a[1]],pb=B.portas[f.b[1]],V={d:[1,0],e:[-1,0],c:[0,-1],b:[0,1]};
  const ponto=(r,p)=>{const[x,y]=naFolha(r,p);return[X(r.mx+x),Y(r.my+y)]};
  if(a&&q){const m=ponto(A,pa),n=ponto(B,pb),l=Math.min(14*z,Math.hypot(n[0]-m[0],n[1]-m[1])*.45),i=V[pa.lado],j=V[pb.lado],d=new Path2D();d.moveTo(...m);d.bezierCurveTo(m[0]+i[0]*l,m[1]+i[1]*l,n[0]+j[0]*l,n[1]+j[1]*l,...n);passa.push([d,a===2&&q===2])}
  // porta riscada que dá no desconhecido: um toco de corredor pontilhado
  else{const r=a?A:B,p=a?pa:pb,fora_=a?B:A;if((a||q)===2&&!fora_.segredo&&!fora_.fora){const m=ponto(r,p),i=V[p.lado],d=new Path2D();d.moveTo(...m);d.lineTo(m[0]+i[0]*6*z,m[1]+i[1]*6*z);passa.push([d,2])}}
 }
 g.lineCap='butt';for(const[d,ok]of passa){g.setLineDash(ok===true?[]:[1.6*z,1.3*z]);g.strokeStyle=ok?TINTA:'#8a5f3c';g.lineWidth=Math.max(1.4*dpr,2.6*z);if(ok===true){g.stroke(d);g.strokeStyle='#d9c08e';g.lineWidth=Math.max(.6*dpr,1.3*z);g.stroke(d)}else{g.lineWidth=Math.max(1.2*dpr,.8*z);g.stroke(d)}}g.setLineDash([]);
 for(const[r,m]of ve){
  if(!dentro(r))continue;const x=X(r.mx),y=Y(r.my),w=r.w*z,h=r.h*z;
  if(m===2){
   if(longe){g.fillStyle=TINTA;g.fillRect(x,y,w,h);g.fillStyle=REGIOES[r.regiao].cor;const e=Math.max(1.2*dpr,z*1.4);g.fillRect(x+e,y+e,w-e*2,h-e*2)}
   else{g.imageSmoothingQuality='high';g.drawImage(talhadas[r.id]||(talhadas[r.id]=salaTalhada(r)),x,y,w,h);g.strokeStyle=TINTA;g.lineWidth=Math.max(1.5*dpr,.7*z);g.strokeRect(x,y,w,h)}
  }else{g.fillStyle='rgba(243,230,196,.6)';g.fillRect(x,y,w,h);g.setLineDash([5*k,4*k]);g.strokeStyle='#8a5f3c';g.lineWidth=1.5*dpr;g.strokeRect(x,y,w,h);g.setLineDash([])}
 }
 const tem_=id=>tudo||carimbos.has(id),marca=(x,y,s,f)=>{g.save();g.translate(X(x),Y(y));g.scale(s,s);f();g.restore()},s=k*(longe?.62:1);
 const noPapel=q=>{const r=salaEm(Math.floor(q.x/T),Math.floor(q.y/T))||cur;return[r,r.mx+q.x/T-r.x,r.my+q.y/T-r.y]};
 // redes: as que ele já riscou aparecem sempre; o carimbo mostra também as que faltam
 for(const d of redes){const r=SALA[d.sala],m=st.get(r.id);if(!m||m<2&&!tem_('rede')||longe&&!tudo&&z<1.2*dpr)continue;const[,x,y]=noPapel(d);marca(x,y,s*.86,()=>{g.lineCap='round';for(const[cr,l]of[[TINTA,9.5],['#c4392b',6],['#ecb93f',2.4]]){g.strokeStyle=cr;g.lineWidth=l;g.beginPath();g.moveTo(-11,-15);g.quadraticCurveTo(0,-2,11,-15);g.stroke()}})}
 if(tem_('ponto'))for(const q of coisas)if(q.k==='sineta'&&st.get(q.sala)){const[,x,y]=noPapel(q);marca(x,y-1.4,s*.8,()=>{for(const[cr,z_]of[[TINTA,2.4],[pontos.has(q.id)||tudo?'#ecb93f':'#b8643a',0]]){g.fillStyle=cr;g.beginPath();g.moveTo(-3-z_,-13-z_);g.lineTo(3+z_,-13-z_);g.bezierCurveTo(6+z_,-4,7+z_,-2,9+z_,3+z_);g.lineTo(-9-z_,3+z_);g.bezierCurveTo(-7-z_,-2,-6-z_,-4,-3-z_,-13-z_);g.fill();gota(g,0,5,2.6+z_*.8,2.6+z_*.8)}})}
 if(!longe&&tem_('gente'))for(const q of coisas)if(q.k==='npc'&&st.get(q.sala)===2&&(tudo||feitos.has('viu-'+q.quem)&&(!q.so||q.so()))){const[,x,y]=noPapel(q);marca(x,y-1.6,s*.9,()=>{for(const[cr,z_]of[[TINTA,2.4],['#3f8f86',0]]){g.fillStyle=cr;gota(g,0,-9,5+z_,5+z_);g.beginPath();g.moveTo(-8-z_,5+z_);g.bezierCurveTo(-8-z_,-6-z_,8+z_,-6-z_,8+z_,5+z_);g.fill()}})}
 for(const d of Object.values(CHEFES)){const r=SALA[d.sala],m=st.get(r.id);if(!m||!(tudo||m===2||tem_('chefe')&&visitadas.has(r.id))||!PEGADA[d.id])continue;marca(r.mx+r.w/2,r.my+r.h*(longe?.5:.62),s*(longe?.8:1.15),()=>{for(const[cr,z_]of[[TINTA,2.6],[vencidas.has(d.id)&&!tudo?CLARO:'#c4392b',0]]){g.fillStyle=g.strokeStyle=cr;PEGADA[d.id](g,z_)}})}
 if(carimbos.has('cauda')&&!tudo)for(const q of premios)if(q.tipo==='cauda'&&!peguei.has(q.id)&&st.get(q.sala)===2){const r=SALA[q.sala];marca(r.mx+r.w-4,r.my+4,s*.7,()=>{for(const[cr,l]of[[TINTA,11],['#7fe6f2',6]]){g.strokeStyle=cr;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(10,-5);g.bezierCurveTo(2,-12,-2,6,-10,-3);g.stroke()}})}
 if(carimbos.has('toca')&&!tudo)for(const r of salas)if(r.segredo&&!r.fora&&folhas.has(r.regiao)&&!visitadas.has(r.id))marca(r.mx+r.w/2,r.my+r.h/2,s,()=>{for(const[cr,l]of[[TINTA,8],['#c4392b',4]]){g.strokeStyle=cr;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(-8,-8);g.lineTo(8,8);g.moveTo(8,-8);g.lineTo(-8,8);g.stroke()}});
 // promessa Boca Fechada: uma estrela onde ainda ficou alguma coisa para achar
 if(dons.has('boca')&&!tudo)for(const[r,m]of ve)if(m&&visitadas.has(r.id)&&dentro(r)&&guardaCoisa(r))marca(r.mx+4,r.my+4,s*.62,()=>{for(const[cr,z_]of[[TINTA,2.6],['#ffcf3f',0]]){g.fillStyle=cr;estrela(g,0,0,9+z_,5,.46);g.fill()}});
 // nomes: de perto, o de cada sala que couber; de longe, o de cada região
 if(!longe){
  const q=trava(z*3.3,12.5*dpr,19*dpr),ocupa=[];g.font=`400 ${q}px Rye,Georgia,serif`;
  for(const[r,m]of[...ve].sort((a,b)=>(b[0]===cur)-(a[0]===cur)||b[1]-a[1])){
   if(!dentro(r)||m===1&&!visitadas.has(r.id))continue;const pal=r.nome.split(' '),largo=t=>g.measureText(t).width;let ls=[r.nome];
   if(largo(r.nome)>r.w*z*1.05&&pal.length>1){let i=1,melhor=1e9;for(let j=1;j<pal.length;j++){const d=Math.max(largo(pal.slice(0,j).join(' ')),largo(pal.slice(j).join(' ')));if(d<melhor){melhor=d;i=j}}ls=[pal.slice(0,i).join(' '),pal.slice(i).join(' ')]}
   const w=Math.max(...ls.map(largo)),h=q*1.12*ls.length,x=X(r.mx+r.w/2),y=Y(r.my)+Math.max(h*.75,r.h*z*.3),cx={x:x-w/2,y:y-h/2,w,h};if(ocupa.some(b_=>bate(cx,b_)))continue;ocupa.push(cx);ls.forEach((t,i)=>letra(t,x,y+(i-(ls.length-1)/2)*q*1.1,q,r===cur&&!tudo?'#9c241a':TINTA));
  }
 }else{
  // folha estreita (celular em pé): nove nomes tapariam o mapa. Vão números em cima dele e os nomes numa lista embaixo
  const conta=Object.entries(REGIOES).filter(([id])=>ve.some(o=>o[0].regiao===id)),fundo=Math.max(...ve.map(([r])=>Y(r.my+r.h))),lin=22*dpr,lista=conta.length>2&&PAPEL_W*z<640*dpr&&fundo+(conta.length+.9)*lin<H-b;
  const nomes=[],q=lista?13*dpr:trava(26*k,13*dpr,34*dpr),alto=lista?24*dpr:q*1.27;g.font=`400 ${q}px Rye,Georgia,serif`;
  for(const[id,m]of conta){const rs=ve.filter(o=>o[0].regiao===id).map(o=>o[0]);const mx=rs.reduce((s_,r)=>s_+r.mx+r.w/2,0)/rs.length,my=rs.reduce((s_,r)=>s_+r.my+r.h/2,0)/rs.length,largo=g.measureText(m.nome).width,w=lista?22*dpr:largo;nomes.push({t:m.nome,cor:m.cor,largo,w,x:trava(X(mx),b+w*.55,Math.max(b+w*.55,W-b-w*.55)),y:Y(my)})}
  // nome de região não pisa em outro nome nem no retrato dele (que não sai do lugar): quem encosta sobe ou desce um pouco
  if(p&&!tudo&&folhas.has(cur.regiao)&&!cur.fora){const[,x,y]=noPapel({x:p.x+p.w/2,y:p.y+p.h/2});nomes.push({w:30*k,x:X(x),y:Y(y)-6*k,fixo:true})}
  for(let v=0;v<12;v++)for(const a of nomes)for(const c of nomes)if(a!==c&&a.y<=c.y&&Math.abs(a.x-c.x)<(a.w+c.w)/2+(a.fixo||c.fixo||lista?0:q*.5)&&c.y-a.y<alto*.985){const d=(alto-(c.y-a.y))/2;if(!a.fixo)a.y-=c.fixo?d*2:d;if(!c.fixo)c.y+=a.fixo?d*2:d}
  if(!lista)for(const o of nomes){if(o.t)letra(o.t,o.x,o.y,q)}
  else{
   const l=nomes.filter(o=>o.t),x0=(W-Math.max(...l.map(o=>o.largo))-30*dpr)/2,num=(o,i,x,y)=>{for(const[cr,z_]of[[TINTA,10.5],[o.cor,9.2],['#f3e6c4',6.9]]){g.fillStyle=cr;g.beginPath();g.arc(x,y,z_*dpr,0,TAU);g.fill()}letra(String(i+1),x,y+.5*dpr,q)};
   l.forEach((o,i)=>{const y=fundo+(i+1.4)*lin;num(o,i,o.x,o.y);num(o,i,x0+10*dpr,y);letra(o.t,x0+30*dpr+o.largo/2,y,q)});
  }
 }
 // a cauda perdida e ele
 if(cauda&&!tudo){const[r,x,y]=noPapel(cauda);if(folhas.has(r.regiao))marca(x,y,s*1.1,()=>{for(const[cr,l]of[[TINTA,12],['#2fc0d8',7]]){g.strokeStyle=cr;g.lineWidth=l;g.lineCap='round';g.beginPath();g.moveTo(14,-6);g.bezierCurveTo(4,-14,-2,4,-14,-6);g.stroke()}})}
 if(p&&!tudo&&folhas.has(cur.regiao)&&!cur.fora){const[,x,y]=noPapel({x:p.x+p.w/2,y:p.y+p.h/2});GRANDE=true;marca(x,y,k*(longe?1.8:2.5),()=>{g.globalAlpha=.9;g.fillStyle='#f0c645';g.beginPath();g.arc(-.6,-3.4,9.4,0,TAU);g.fill();g.globalAlpha=1;desenhaPecas(g,[{p:CAL.cabeca,x:0,y:0},{p:CAL.olho[0],x:3.2,y:-4.7},{p:CAL[TRAJES[traje].chapeu],x:-1.5,y:-8.1,a:-.2,sx:.92,sy:.92}])});GRANDE=false}
 g.restore();
}
/* para a página da oficina: o sertão inteiro de uma vez */
function pintaMapaInteiro(c){const W=c.width,H=c.height;pintaMapa(c,{x:PAPEL_W/2,y:PAPEL_H/2,z:Math.min((W-60)/PAPEL_W,(H-60)/PAPEL_H)},{tudo:true,dpr:Math.max(1,W/1240)*.62})}
