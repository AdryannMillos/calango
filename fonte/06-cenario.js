/* ---------- céus, serras e fundos ---------- */
const VW=400,VH=225; // o que a câmera enxerga, em unidades do mundo
const CEU={
 dourada:{alto:[.13,.27,.5],meio:[.5,.55,.55],baixo:[1.35,.72,.34],luzCor:[2.6,1.35,.5],lx:.74,ly:.6,nuvem:[1.5,1.0,.72],sombra:[.33,.33,.44],cob:.5,disco:7},
 poente:{alto:[.12,.12,.33],meio:[.62,.3,.38],baixo:[1.5,.52,.26],luzCor:[2.8,1.05,.42],lx:.2,ly:.66,nuvem:[1.7,.66,.46],sombra:[.26,.16,.3],cob:.46,disco:9},
 aurora:{alto:[.2,.31,.58],meio:[.76,.58,.64],baixo:[1.55,.9,.66],luzCor:[2.5,1.35,.85],lx:.2,ly:.56,nuvem:[1.75,1.16,1.04],sombra:[.44,.38,.56],cob:.52,disco:8},
 luar:{alto:[.008,.015,.05],meio:[.03,.06,.16],baixo:[.14,.16,.28],luzCor:[.35,.42,.6],lx:.72,ly:.3,nuvem:[.3,.36,.52],sombra:[.02,.03,.08],cob:.56,disco:0,estrelas:1}
};
async function pintaCeu(clima,w,h,E){
 const k=CEU[clima],c=tela(w*E,h*E),W=c.width,H=c.height,g=c.getContext('2d'),im=g.createImageData(W,H),px=im.data,sx=k.lx*w,sy=k.ly*h,ox=clima.length*61;
 // nuvem de penugem: ondas largas torcidas por ondas menores
 const den=(x,y)=>{const u=x*.5+ox,v=y*1.55,z=liso(R.largo,u*.7,v*.6)*60,q=liso(R.medio,u*.7+z*.4,v*.9)*14;return liso(R.grosso,u+z,v*.8+q)*.55+liso(R.medio,u*1.1+z*1.3,v*1.35+q)*.3+liso(R.fino,u*.9+z,v*1.15+q)*.15};
 const LU=k.lua||[240,238,224],R0=k.raio||23,est=!!k.estrelas,r0=sorte(5);
 for(let Y=0,p=0;Y<H;Y++){
  if((Y&7)===7&&cansou())await pausa();
  const y=Y/E,t=y/h,a=suave(0,.62,t),b=suave(.42,.95,t);
  for(let X=0;X<W;X++,p+=4){
   const x=X/E,dx=(x-sx)/h,dy=(y-sy)/h,ds=Math.hypot(dx,dy*(est?1:1.35)),halo=est?Math.exp(-Math.max(0,ds-R0/h)*9)*.9+Math.exp(-ds*2.6)*.5:Math.exp(-ds*4.4)*.85+Math.exp(-ds*13)*1.6+suave(k.disco*1.5/h,k.disco*.7/h,Math.hypot(dx,dy))*4;
   let r=mistura(mistura(k.alto[0],k.meio[0],a),k.baixo[0],b)+k.luzCor[0]*halo*.5,q=mistura(mistura(k.alto[1],k.meio[1],a),k.baixo[1],b)+k.luzCor[1]*halo*.5,s=mistura(mistura(k.alto[2],k.meio[2],a),k.baixo[2],b)+k.luzCor[2]*halo*.5;
   if(est){const v=Math.exp(-(((y-h*.12-x*.34)/(h*.15))**2))*(1-t)*(.35+liso(R.medio,x*.9,y*1.4)*.9);r+=.05*v;q+=.058*v;s+=.12*v}
   const faixa=.5+.5*Math.sin(t*9+1),d=den(x,y),cb=k.cob+.07*faixa+.1*suave(.75,1,t),al=suave(cb,cb+.26,d)*.9;
   if(al>.003){
    const n=trava(.42+(d-den(x-dx*9,y-dy*9-3))*6,0,1),pr=.62+Math.min(halo,1.2)*1.3;
    r+=(mistura(k.sombra[0],k.nuvem[0]*pr,n)-r)*al;q+=(mistura(k.sombra[1],k.nuvem[1]*pr,n)-q)*al;s+=(mistura(k.sombra[2],k.nuvem[2]*pr,n)-s)*al;
   }
   const gr=(r0()-.5)*2.4;px[p]=paraTela(r)+gr;px[p+1]=paraTela(q)+gr;px[p+2]=paraTela(s)+gr;px[p+3]=255;
  }
 }
 g.putImageData(im,0,0);
 if(est){
  const q=pincel(c),r=sorte(99);q.scale(E,E);q.globalCompositeOperation='lighter';
  for(let i=0;i<620;i++){const via=r()<.55,x=r()*w,y=via?h*.12+x*.34+(r()+r()+r()-1.5)*h*.2:r()*h*.85,b=r()**3;if(y>h*.8||Math.hypot(x-sx,y-sy)<R0*1.5)continue;q.fillStyle=`rgba(${190+r()*65|0},${205+r()*45|0},255,${(.18+b*.75)*(1-y/h)})`;q.beginPath();q.arc(x,y,.18+b*.55,0,TAU);q.fill()}
  q.globalCompositeOperation='source-over';
  const m=tela(R0*2*E+4,R0*2*E+4),z=m.getContext('2d'),i2=z.createImageData(m.width,m.height);
  for(let Y=0,p=0;Y<m.height;Y++)for(let X=0;X<m.width;X++,p+=4){const u=(X/E-R0)/R0,v=(Y/E-R0)/R0,d=u*u+v*v;if(d>1.02)continue;const n=liso(R.medio,u*34+140,v*34+300)*.6+liso(R.grosso,u*60+60,v*60)*.4,cr=liso(R.seixos.f1,u*34+30,v*34+90),l=(.74+.34*suave(.32,.62,n))*(1-.12*suave(.3,.05,cr))*(1-.24*d);i2.data[p]=LU[0]*l;i2.data[p+1]=LU[1]*l;i2.data[p+2]=LU[2]*l;i2.data[p+3]=trava((1-Math.sqrt(d))*R0*E,0,1)*255}
  z.putImageData(i2,0,0);q.drawImage(m,sx-R0,sy-R0,m.width/E,m.height/E);
 }
 return c;
}

/* serra ou chapada ao longe: um perfil preenchido com rocha de verdade e coberto de ar */
async function serra({w,h,E,perfil,mat='barro',luz,esc=2.4,ar,arCor,relevo=.8,aspero=1.6}){
 const c=tela(w*E,h*E),P=Float32Array.from({length:Math.ceil(w)+1},(_,i)=>perfil(i));
 const campo=campoDe((x,y)=>y>=P[x|0],Math.ceil(w),Math.ceil(h),1);
 await pintaMassa(c,campo,{mat,luz,E,esc,bisel:9,relevo,aspero,topoAsp:.8,faixa:.6,fundo:[900,1000],nevoa:{cor:arCor,t:(x,y)=>trava(ar[0]+(ar[1]-ar[0])*suave(P[trava(x|0,0,P.length-1)],h,y),0,1)}});
 return c;
}
const mesas=(sem,w,n,altMin,altMax,base)=>{const r=sorte(sem),ms=Array.from({length:n},(_,i)=>{const cx=(i+.2+r()*.6)*w/n,l=w/n*(.22+r()*.34);return{a:cx-l,b:cx+l,h:mistura(altMin,altMax,r()),q:3+r()*8}});
 return x=>{let y=0;for(const m of ms){const e=suave(m.a-m.q-26,m.a-m.q,x)*suave(m.b+m.q+26,m.b+m.q,x)*.52+suave(m.a-m.q*.4,m.a+m.q*.4,x)*suave(m.b+m.q*.4,m.b-m.q*.4,x)*.48;y=Math.max(y,e*m.h)}return base-y-(liso(R.medio,x*1.6+sem*7,sem*13)-.5)*7-(liso(R.fino,x*2.2,sem*5)-.5)*2.4}};
const morros=(sem,base,amp,f=1)=>x=>base-liso(R.grosso,x*f+sem*37,sem*71)*amp-(liso(R.medio,x*f*1.7+sem*11,sem*3)-.5)*amp*.3;

/* matacão: pedra gigante arredondada equilibrada no lajedo */
async function matacao(w,h,sem,luz,E,{ar=0,arCor=[1,1,1],mat='granito',escuro=.62}={}){
 const r=sorte(sem*41+13),m=8,W=Math.ceil(w+m*2),H=Math.ceil(h+m*2),f1=r()*TAU,f2=r()*TAU,ex=2.3+r()*.7,c=tela(W*E,H*E);
 const campo=campoDe((x,y)=>{const u=(x-W/2)/(w/2),v=(y-H/2)/(h/2),a=Math.atan2(v,u),k=1+.055*Math.sin(a*2+f1)+.04*Math.sin(a*3+f2)+(liso(R.medio,Math.cos(a)*60+sem*50,Math.sin(a)*60+90)-.5)*.12;return Math.abs(u/k)**ex+Math.abs(v/k)**ex<1},W,H,2);
 await pintaMassa(c,campo,{mat,luz,ux:sem*173,uy:sem*91,E,esc:.62,bisel:Math.min(w,h)*.56,relevo:.95,aspero:.8,topoAsp:.6,faixa:0,fundo:[900,1000],nevoa:ar?{cor:arCor,t:()=>ar}:null});
 const g=pincel(c);g.scale(E,E);g.globalCompositeOperation='source-atop';
 const q=g.createLinearGradient(0,H*.45,0,H-m*.6);q.addColorStop(0,'rgba(14,8,14,0)');q.addColorStop(1,`rgba(14,8,14,${escuro*(1-ar)})`);g.fillStyle=q;g.fillRect(0,0,W,H);
 return{c,x:W/2,y:H-m-1,E,w:W,h:H};
}
/* põe uma peça pintada num quadro; "ar" mistura a cor da distância */
function por(g,p,x,y,{esc=1,vira=false,ar=0,arCor,alfa=1,gira=0}={}){
 let c=p.c;
 if(ar){c=tela(p.c.width,p.c.height);const q=c.getContext('2d');q.drawImage(p.c,0,0);q.globalCompositeOperation='source-atop';q.fillStyle=`rgba(${paraTela(arCor[0])},${paraTela(arCor[1])},${paraTela(arCor[2])},${ar})`;q.fillRect(0,0,c.width,c.height)}
 g.save();g.globalAlpha=alfa;g.translate(x,y);if(gira)g.rotate(gira);g.scale(vira?-esc:esc,esc);g.drawImage(c,-p.x,-p.y,p.w,p.h);g.restore();
}
/* encaixa a peça atrás do que já foi pintado (o pé some no chão) */
function atras(g,...a){g.save();g.globalCompositeOperation='destination-over';por(g,...a);g.restore()}
/* sombra macia de contato no chão */
function contato(g,x,y,larg,alt=3,a=.5){const q=g.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,`rgba(12,6,8,${a})`);q.addColorStop(.6,`rgba(12,6,8,${a*.45})`);q.addColorStop(1,'rgba(12,6,8,0)');g.save();g.translate(x,y);g.scale(larg/2,alt);g.fillStyle=q;g.fillRect(-1,-1,2,2);g.restore()}
/* desfoca encolhendo e esticando (funciona em qualquer navegador) */
function desfocar(c,k){let a=c;for(let i=0;i<k;i++){const b=tela(a.width/2,a.height/2),g=pincel(b);g.drawImage(a,0,0,b.width,b.height);a=b}
 for(let i=0;i<k;i++){const b=tela(i===k-1?c.width:a.width*2,i===k-1?c.height:a.height*2),g=pincel(b);g.drawImage(a,0,0,b.width,b.height);a=b}return a}

/* camadas de fundo por clima: cada uma anda numa velocidade (fx, fy) */
/* cor do ar de cada clima, ao longe e perto: é o que empurra o enfeite para trás */
const ARES={dourada:[[.86,.62,.5],[.95,.6,.38]],poente:[[.52,.26,.36],[.86,.34,.24]],luar:[[.045,.07,.16],[.03,.05,.11]],gruta:[[.02,.045,.06],[.02,.045,.06]],forno:[[.05,.025,.018],[.05,.025,.018]],aurora:[[.78,.56,.62],[.8,.52,.52]]};
const longe=(clima,ar,esc=1)=>({ar,arCor:entre(ARES[clima][0],ARES[clima][1],.4),esc});
/* mar de nuvem visto de cima: a mesma penugem do céu, mais cheia, com o sol batendo de lado */
async function marDeNuvem(w,h,y0,E,sem,claro,meio,escuro){
 const e=Math.min(E,2),c=tela(w*e,h*e),W=c.width,H=c.height,g=c.getContext('2d'),im=g.createImageData(W,H),px=im.data;
 const den=(x,y)=>{const u=x*.62+sem*37,v=y*1.3+sem*11,q=liso(R.medio,u*.5,v*.7)*16;return liso(R.grosso,u*1.1+q,v*1.2)*.5+liso(R.medio,u*.8+q,v*1.1)*.34+liso(R.fino,u*.7+q,v)*.16};
 for(let Y=0,p=0;Y<H;Y++){if((Y&7)===7&&cansou())await pausa();const y=Y/e;
  for(let X=0;X<W;X++,p+=4){const x=X/e,topo=y0+(liso(R.largo,x*.5+sem*53,sem*9)-.5)*46+(liso(R.grosso,x*.9+sem*17,sem*31)-.5)*30,f=y-topo;if(f<-30)continue;
   const d=den(x,y),al=suave(-6,12,f+(d-.5)*52);if(al<=.004)continue;
   const n=trava(.46+(d-den(x-7,y-6))*4.6,0,1),b=suave(8,-14,f+(d-.5)*34),z=suave(0,h-y0,f),k=trava(n*.86+b*.5-z*.24,0,1);
   for(let i=0;i<3;i++)px[p+i]=paraTela(k<.5?mistura(escuro[i],meio[i],k*2):mistura(meio[i],claro[i],k*2-1));px[p+3]=al*255}}
 g.putImageData(im,0,0);return c;
}
/* um plano sem beirada nenhuma: serve para pintar parede inteira */
const PLANO={w:2,h:2,d:new Float32Array(4),oc:new Float32Array(4),gx:new Float32Array(4),gy:new Float32Array(4)};
async function pintaFundo(sala,E){
 const cl=sala.clima,luz=LUZ[cl],rw=sala.w*T,rh=sala.h*T,cam=[],med=(fx,fy)=>[Math.ceil(VW+fx*(rw-VW)),Math.ceil(VH+fy*(rh-VH))];
 const junta=(c,fx,fy,mais)=>{const[w,h]=med(fx,fy);cam.push({c,fx,fy,w,h,...mais})};
 if(FUNDO[cl]){await FUNDO[cl]({sala,E,luz,cl,junta,med});return cam}
 const CV=CAVERNA[cl];if(CV){
  // parede do fundo, no escuro, e colunas no meio do caminho
  {const[w,h]=med(.62,.62),c=tela(w*E,h*E),campo={w:2,h:2,d:new Float32Array(4),oc:new Float32Array(4),gx:new Float32Array(4),gy:new Float32Array(4)};
   await pintaMassa(c,campo,{mat:CV.mat,luz:LUZ[CV.luz],ux:sala.x*T+900,uy:sala.y*T+300,E,esc:.66,inteiro:true,claro:1,relevo:.95,fundo:[900,1000]});
   {const m=desfocar(c,2),q=pincel(c);q.drawImage(m,0,0)}const g=pincel(c);g.scale(E,E);const r=sorte(sala.x+7);
   for(let i=0;i<w*h/5200;i++){const x=r()*w,y=r()*h,s=26+r()*62,q=g.createRadialGradient(x,y,0,x,y,s);q.addColorStop(0,`rgba(${CV.sombra},.6)`);q.addColorStop(1,`rgba(${CV.sombra},0)`);g.fillStyle=q;g.fillRect(x-s,y-s,s*2,s*2)}
   g.fillStyle=CV.veu;g.fillRect(0,0,w,h);CV.enfeita?.(g,w,h,sala,E);junta(c,.62,.62)}
  if(CV.meio)await CV.meio({sala,E,junta,med});else
  {const[w,h]=med(.8,.8),r=sorte(sala.y+31),sh=[];
   for(let i=0;i<w/62;i++){const x=(i+.2+r()*.6)*62,col=r()<.34;if(col)sh.push([x,0,h,9+r()*9,1]);else{if(r()<.8)sh.push([x,0,h*(.16+r()*.3),7+r()*10,0]);if(r()<.6)sh.push([x+(r()-.5)*24,h,-h*(.08+r()*.16),8+r()*11,0])}}
   const campo=campoDe((x,y)=>{for(const[cx,b,l,wd,col]of sh){const t=Math.abs((y-b)/l);if(t>1||(y-b)*l<0)continue;const ww=(col?wd*(.62+.75*(2*t-1)**2):wd*(1-t)**.72)+(liso(R.medio,cx*3,y*1.6)-.5)*5;if(Math.abs(x-cx-(liso(R.grosso,cx,y*.8)-.5)*12)<ww/1.4)return true}return false},Math.ceil(w),Math.ceil(h),2);
   const c=tela(w*E,h*E);await pintaMassa(c,campo,{mat:CV.col,luz:LUZ[cl],ux:sala.x*T,uy:sala.y*T,E,esc:.8,bisel:12,claro:.5,aspero:1.6,faixa:0,fundo:[900,1000],nevoa:{cor:ARES[cl][0],t:()=>.62}});junta(desfocar(c,2),.8,.8)}
  return cam;
 }
 const ce=await pintaCeu(cl,...med(.04,.08),Math.min(E,2));cam.push({c:ce,fx:.04,fy:.08,w:med(.04,.08)[0],h:med(.04,.08)[1]});
 const AR=ARES[cl];
 const r=sorte(sala.x*3+sala.y);
 if(cl==='aurora'){ // do alto da serra só se vê topo de pedra furando o mar de nuvem
  {const[w,h]=med(.09,.12);junta(await serra({w,h,E,perfil:mesas(sala.x+3,w,4,34,86,h*.8),luz,esc:3.2,ar:[.6,.94],arCor:AR[0],relevo:.7,mat:'granito'}),.09,.12)}
  {const[w,h]=med(.15,.2);junta(await marDeNuvem(w,h,h*.6,E,3,[1.9,1.36,1.2],[1.02,.66,.68],[.62,.42,.54]),.15,.2)}
  {const[w,h]=med(.24,.28),pf=mesas(sala.x+17,w,3,52,120,h*.98);junta(await serra({w,h,E,perfil:pf,luz,esc:2.1,ar:[.32,.86],arCor:AR[0],mat:'granito'}),.24,.28)}
  {const[w,h]=med(.36,.38);junta(await marDeNuvem(w,h,h*.76,E,8,[1.75,1.16,1.02],[.86,.52,.56],[.44,.29,.42]),.36,.38)}
  return cam;
 }
 {const[w,h]=med(.1,.16),b=h*.76;junta(await serra({w,h,E,perfil:mesas(sala.x+3,w,cl==='dourada'?3:4,26,cl==='luar'?34:58,b),luz,esc:3.2,ar:[.62,.9],arCor:AR[0],relevo:.7,mat:cl==='luar'?'granito':'barro'}),.1,.16)}
 {const[w,h]=med(.2,.26),b=h*.85,c=await serra({w,h,E,perfil:morros(sala.x+1,b,26,.8),luz,esc:2.6,ar:[.4,.78],arCor:AR[0],mat:cl==='dourada'?'barro':'granito'}),g=pincel(c);g.scale(E,E);
  const pf=morros(sala.x+1,b,26,.8);
  if(cl==='dourada'){for(let i=0;i<46;i++){const x=r()*w;por(g,moita(16+r()*16,8+r()*6,i%5,luz,3),x,pf(x)+2+r()*r()*26,{esc:.55,ar:.5,arCor:AR[0]})}por(g,catavento(74,luz,E),w*.36,pf(w*.36)+3,{ar:.42,arCor:AR[0]})}
  else for(let i=0;i<(cl==='poente'?7:5);i++){const s=26+r()*44,x=(i+.15+r()*.7)*w/(cl==='poente'?7:5),p=await matacao(s*1.3,s,i+3,luz,E,{ar:.5,arCor:AR[0]});atras(g,p,x,pf(x)+s*.3)}
  junta(c,.2,.26)}
 {const[w,h]=med(.42,.46),b=h*(cl==='luar'?1.02:.95),pf=morros(sala.x+9,b,cl==='dourada'?14:22,.9),c=await serra({w,h,E,perfil:pf,luz,esc:1.6,ar:[.16,.46],arCor:AR[1],mat:cl==='dourada'?'barro':'granito'}),g=pincel(c);g.scale(E,E);
  const op={ar:cl==='dourada'?.34:.55,arCor:cl==='dourada'?AR[1]:entre(AR[0],AR[1],.35)};
  if(cl==='dourada'){
   por(g,arvoreSeca(92,4,luz,E,{folhas:.6}),w*.16,pf(w*.16)+4,op);por(g,mandacaru(84,2,luz,E),w*.4,pf(w*.4)+4,op);por(g,arvoreSeca(76,8,luz,E,{folhas:.25}),w*.66,pf(w*.66)+4,op);por(g,mandacaru(60,7,luz,E),w*.86,pf(w*.86)+4,op);
   for(let i=0;i<34;i++){const x=(i+r())*w/34,s=16+r()*24;por(g,r()<.7?moita(s,s*.52,i%6,luz,E,{seca:.2+r()*.6}):moita(s*.7,s*.5,i%4+7,luz,E,{seca:.1}),x,pf(x)+3+r()*5,op)}
  }else{
   const n=cl==='poente'?5:4;for(let i=0;i<n;i++){const s=(cl==='poente'?58:46)+r()*56,x=(i+.1+r()*.75)*w/n,p=await matacao(s*(1.15+r()*.5),s,i+11,luz,E,op);if(r()<.7){const q=await matacao(s*.5,s*.4,i+31,luz,E,op);atras(g,q,x+s*.66,pf(x+s*.66)+s*.1)}atras(g,p,x,pf(x)+s*.22)}
   for(let i=0;i<4;i++){const x=(i+.3+r()*.5)*w/4;por(g,i%2?mandacaru(56+r()*24,i+2,luz,E):arvoreSeca(66,i+5,luz,E,{folhas:cl==='luar'?.05:.2}),x,pf(x)+4,op)}
   for(let i=0;i<20;i++){const x=r()*w,s=10+r()*16;por(g,r()<.6?moita(s,s*.5,i%6,luz,E,{seca:.7}):moita(s*.8,s*.42,i%4+7,luz,E,{seca:.3}),x,pf(x)+3,op)}
  }
  junta(c,.42,.46)}
 return cam;
}
/* o catavento que puxa água do poço */
function catavento(alt,luz,E){
 return pranchaDe(alt*.6,alt*1.25,E,alt*.3,alt*1.2,g=>{
  const c=luzir(lin('#8f8a86'),luz.dir[0]*.5,-.2,.8,luz,.9),e=luzir(lin('#6a5f5a'),0,0,1,luz,.7);g.strokeStyle=e;g.lineWidth=.9;
  for(const s of[-1,1]){g.beginPath();g.moveTo(s*alt*.14,0);g.lineTo(s*alt*.03,-alt*.95);g.stroke()}g.lineWidth=.45;
  for(let i=0;i<7;i++){const y=-i*alt*.135,w=alt*(.14-.0158*i),y2=y-alt*.135,w2=w-alt*.0158;g.beginPath();g.moveTo(-w,y);g.lineTo(w2,y2);g.moveTo(w,y);g.lineTo(-w2,y2);g.moveTo(-w2,y2);g.lineTo(w2,y2);g.stroke()}
  const y=-alt*.98;g.fillStyle=c;for(let i=0;i<14;i++){const a=i/14*TAU+.1;g.save();g.translate(0,y);g.rotate(a);g.globalAlpha=.75+.25*Math.cos(a-1);g.beginPath();g.moveTo(alt*.03,-alt*.008);g.lineTo(alt*.19,-alt*.036);g.lineTo(alt*.19,alt*.03);g.lineTo(alt*.03,alt*.01);g.fill();g.restore()}
  g.beginPath();g.moveTo(-alt*.02,y);g.lineTo(-alt*.24,y-alt*.06);g.lineTo(-alt*.26,y+alt*.05);g.fill();g.fillStyle=e;g.beginPath();g.arc(0,y,alt*.025,0,TAU);g.fill();
 });
}
