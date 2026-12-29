/* ---------- esqueleto e poses do calango (origem: entre os pés; x para a frente, y para baixo) ---------- */
const POSE={hx:0,hy:0,tr:.03,ca:0,nx:-2.8,ny:0,na:0,fx:2.8,fy:0,fa:0,mx:1.4,my:8.2,wa:.36,wo:-2.4,kx:-1.4,ky:6.2,sx:1,sy:1,gr:0,ra:Math.PI-.5,rc:.085,ro:1,lx:-.35,ly:1,ab:0};
const pose=(o)=>({...POSE,...o});
const passada=(f,amp,alto)=>{f=((f%TAU)+TAU)%TAU;const apoio=f<Math.PI,k=apoio?f/Math.PI:(f-Math.PI)/Math.PI;return{x:Math.cos(f)*amp,y:Math.min(0,Math.sin(f))*alto,a:apoio?mistura(-.32,.5,k*k):mistura(1,-.34,suave(0,1,k))}};
/* devolve a pose de um estado; u é o tempo dentro do estado, em quadros */
function poseDe(e,u,o={}){
 const s=Math.sin;
 if(e==='parado'){const b=s(u*.055);return pose({hy:b*.28,tr:.03+b*.012,ca:-.02+s(u*.055-.7)*.03+(u%260>214&&u%260<244?s((u%260-214)*.62)*.13:0),my:8.2-b*.25,wa:.36+b*.025,ky:6.2-b*.2,ly:1})}
 if(e==='anda'||e==='corre'){const f=o.fase||0,n=passada(f,5.6,3.7),l=passada(f+Math.PI,5.6,3.7),v=s(f*2+.6);return pose({hx:.4,hy:.25+v*.62,tr:.21+s(f*2)*.02,ca:-.13-v*.035,nx:n.x-.6,ny:n.y,na:n.a,fx:l.x+1,fy:l.y,fa:l.a,mx:-2.2+Math.cos(f)*-1.5,my:5.6+s(f)*.5,wa:-2.78+s(f*2)*.06,wo:-1,kx:.6+Math.cos(f)*3.6,ky:4.8-Math.abs(Math.cos(f))*1.1,ra:Math.PI-.08,rc:.03,ro:1.7,lx:-1.6,ly:.3})}
 if(e==='sobe')return pose({hy:-.6,tr:.1,ca:-.12,nx:-3.4,ny:-1.4,na:.75,fx:2.6,fy:-4.6,fa:.35,mx:-3,my:3.2,wa:-2.55,wo:-1,kx:4.6,ky:-1.4,ra:Math.PI-.95,rc:.1,ro:.7,lx:-.5,ly:1.5,sx:.96,sy:1.05});
 if(e==='cai'){const w=s(u*.5)*.25;return pose({hy:-.9,tr:.02,ca:.12,nx:-3.2,ny:-2.2+w,na:.5,fx:3.2,fy:-1.2-w,fa:.3,mx:-2.4,my:-6+w,wa:-2.2,wo:-2,kx:4.4,ky:-3.4-w,ra:Math.PI+.75,rc:-.035,ro:1.5,lx:-.3,ly:-1.3})}
 if(e==='pousa'){const k=1-u/7;return pose({hy:2.6*k,tr:.16*k+.03,ca:.1*k,nx:-3.1,fx:3,my:7,mx:2.4,wa:.2,wo:-2,kx:3.4,ky:4.6,sx:1+.13*k,sy:1-.12*k,ra:Math.PI-.2,ly:-.4})}
 if(e==='dash')return pose({hx:1.4,hy:1.5,tr:.92,ca:-.8,nx:-7.4,ny:-2.6,na:.95,fx:-4.6,fy:-.7,fa:.7,mx:-4.4,my:4.6,wa:-3.02,wo:-1,kx:-3.2,ky:5,ra:Math.PI+.04,rc:.004,ro:.35,lx:-2,ly:.05,sx:1.1,sy:.93});
 if(e==='parede')return pose({hx:-1.4,hy:-.6,tr:-.12,ca:.05+s(u*.08)*.04,nx:2.4,ny:-2.6,na:-1.15,fx:3.4,fy:-6.8,fa:-1.25,mx:5.8,my:-1.6,wa:-1,kx:4.4,ky:-4.4,ra:Math.PI-1.05,rc:.045,ro:.8,lx:-.2,ly:-1.4,ab:1});
 if(e==='golpeA'){const k=suave(0,3.4,u),v=suave(9,14,u);return pose({hx:1.6*k*(1-v),hy:.7*k,tr:mistura(-.14,.27,k)*(1-v*.8),ca:-.1*k,nx:-4.6,na:.12,fx:4.6,mx:mistura(mistura(-3.2,7.9,k),1.4,v),my:mistura(mistura(-3.6,2.2,k),8,v),wa:mistura(-2.9,.36,k),wo:mistura(0,-2.4,v),kx:mistura(3,-2.2,k),ky:5.2,ra:Math.PI-.25,rc:.06,ro:1.4,lx:-1.2,ly:.5})}
 if(e==='golpeB'){const k=suave(0,3.4,u),v=suave(9,14,u);return pose({hx:1.9*k*(1-v),hy:.4,tr:mistura(.3,.05,k),ca:-.12*k,nx:-4.8,na:.15,fx:4.4,mx:mistura(mistura(1.4,7.6,k),1.4,v),my:mistura(mistura(7,-3.6,k),8,v),wa:mistura(mistura(1.5,-1.05,k),.3,v),wo:mistura(0,-2.4,v),kx:mistura(-1,-3.4,k),ky:4.8,ra:Math.PI-.45,rc:.08,ro:1.4,lx:-1.2,ly:.8})}
 if(e==='golpeCima'){const k=suave(0,3.6,u),v=suave(9,14,u),ar=o.ar;return pose({hy:mistura(.9,-.5,k),tr:mistura(.16,-.1,k),ca:mistura(0,-.42,k)*(1-v),nx:ar?-3.2:-2.8,ny:ar?-2:0,na:ar?.6:0,fx:ar?2.8:2.8,fy:ar?-4:0,fa:ar?.4:0,mx:mistura(mistura(-3.6,4.6,k),1.4,v),my:mistura(mistura(-3,-7,k),8,v),wa:mistura(mistura(-3.3,-1.42,k),.3,v),wo:mistura(0,-2.4,v),kx:-1,ky:5.6,ra:Math.PI-.6,lx:-.4,ly:1.5})}
 if(e==='golpeBaixo'){const k=suave(0,3,u);return pose({hy:-1.6,tr:mistura(.12,.34,k),ca:.2*k,nx:-4.2,ny:-4.8,na:.9,fx:1.6,fy:-6.2,fa:.6,mx:mistura(4.4,4.2,k),my:mistura(.6,7.6,k),wa:mistura(.4,1.62,k),wo:0,kx:-2.8,ky:-1.8,ra:Math.PI+.6,rc:-.03,ro:1.1,lx:-.5,ly:-1.4})}
 if(e==='bebe')return poseBebe(u);
 if(e==='cura'){if(u<18){const r=s(u*1.15);return pose({hy:.8,tr:.1,ca:.16,nx:-3,fx:3,mx:8.5,my:3+r*2,wa:-3.45+r*.05,wo:-14.5,kx:3.4,ky:5.4,ly:.6})}const b=s(u*.16);return pose({hy:.5+b*.15,tr:-.02,ca:.02,nx:-3,fx:3,mx:8.4,my:3.6,wa:-1.02+b*.03,wo:-10,kx:4.4,ky:2.4,ly:.8})}
 if(e==='dano')return pose({hx:-1.4,hy:-1,tr:-.36,ca:.34,nx:1.6,ny:-2.6,na:-.4,fx:4.8,fy:-3.6,fa:-.5,mx:5.4,my:-2.8,wa:-.2,wo:-3,kx:5.2,ky:-1.6,ra:Math.PI-1,rc:.02,ro:2.2,lx:1,ly:.6});
 if(e==='foge'){const f=o.fase||0,n=passada(f,6.4,4.6),l=passada(f+Math.PI,6.4,4.6);return pose({hx:.6,hy:.2+s(f*2)*.8,tr:.34,ca:-.34+s(f*2)*.05,nx:n.x-.4,ny:n.y,na:n.a,fx:l.x+1,fy:l.y,fa:l.a,mx:4.2+s(f*2)*1.4,my:-4.4+s(f*2+1)*1.3,wa:-1,kx:3.6+s(f*2+2)*1.4,ky:-5+s(f*2+3)*1.2,ra:Math.PI,lx:-2,ly:.2,ab:1})}
 if(e==='pega'){const k=suave(0,14,u),b=s(u*.1)*.3;return pose({hy:mistura(1.6,-.3,k)+b*.4,tr:mistura(.14,-.12,k),ca:mistura(.1,-.32,k),nx:-3,fx:3,mx:mistura(4,3.2,k),my:mistura(4.4,-7.6,k),wa:-1,kx:mistura(3,1.6,k),ky:mistura(5,-7.6,k),ab:1,ra:Math.PI-.7,ly:1.2})}
 if(e==='fala'){const b=s(u*.07);return pose({hy:b*.25,tr:.05,ca:-.04+s(u*.13)*.07,kx:3.6+s(u*.13)*1,ky:1.6+b*.6,my:8.1,ly:1})}
 if(e==='rede'){const b=s(u*.035);return pose({hy:1.6,tr:-.12,ca:.3+b*.02,nx:3,ny:-1,na:-.5,fx:5,fy:-2.2,fa:-.4,mx:3.4,my:3.4+b*.2,wa:-1,kx:1,ky:4+b*.2,gr:-1.12,ab:1,ra:Math.PI-1.2,rc:-.06,ro:.4,lx:-.2,ly:1})}
 if(e==='nada'){const b=s(u*.09),q=s(u*.16);return pose({hx:.4,hy:-1+b*.7,tr:.86,ca:-.62+b*.04,nx:-6.4,ny:-3+q*2.2,na:.9,fx:-5,fy:-3.4-q*2.2,fa:.9,mx:3.2+q*3.6,my:2.4+Math.abs(q)*3.4,wa:-2.6,wo:-1,kx:4.4-q*3.2,ky:2+Math.abs(q)*3,ra:Math.PI-.05,rc:.02,ro:3.4,lx:-1.6,ly:-.4,ab:.4})}
 if(e==='boia'){const b=s(u*.07);return pose({hy:-.6+b*.5,tr:.16,ca:-.1+b*.03,nx:-3+s(u*.11)*1.6,ny:-2,na:.6,fx:2.6-s(u*.11)*1.6,fy:-2.6,fa:.4,mx:-2+b,my:3+b*1.4,wa:-2.3,wo:-1,kx:4.6-b,ky:1.4-b*1.4,ra:Math.PI-.4,rc:.05,ro:2.6,lx:-.6,ly:.2})}
 if(e==='pisaSobe'){const k=suave(0,8,u);return pose({hy:-2*k,tr:-.16*k,ca:.1,nx:-2.6,ny:-6*k,na:.5,fx:3,fy:-6.6*k,fa:.4,mx:2.6,my:mistura(4,-8,k),wa:mistura(-.4,-1.57,k),wo:-3,kx:-1.4,ky:mistura(3,-7.4,k),ra:Math.PI-1.1,rc:.08,ro:.6,lx:-.2,ly:1.4,sx:1.06,sy:.95})}
 if(e==='pisaDesce')return pose({hy:-.8,tr:.1,ca:.2,nx:-1.6,ny:-.6,na:.1,fx:1.8,fy:-.6,fa:.1,mx:4.2,my:7,wa:1.57,wo:0,kx:-1.2,ky:6.4,ra:Math.PI+1.35,rc:0,ro:.3,lx:-.1,ly:-2.2,sx:.88,sy:1.14});
 if(e==='solta'){const k=suave(0,3,u),v=suave(8,16,u);return pose({hx:-1.6*k*(1-v),hy:.4,tr:mistura(.1,-.14,k)*(1-v),ca:-.06,nx:-4.2,na:.1,fx:3.8,mx:mistura(1.4,8.8,k)*(1-v)+1.4*v,my:mistura(4,-.6,k)*(1-v)+8*v,wa:mistura(-.9,-.02,k)*(1-v)+.36*v,wo:-1,kx:-2,ky:4.6,ra:Math.PI-.5,ro:1.6,lx:-1.6,ly:.6})}
 if(e==='soltaCima'){const k=suave(0,4,u);return pose({hy:-.4,tr:-.12,ca:-.4,nx:-3,fx:3,mx:3,my:-9*k,wa:-1.57,wo:-1,kx:1.4,ky:-7*k,ra:Math.PI-.7,ly:1.6})}
 if(e==='carga'){const b=s(u*.9)*.25;return pose({hy:1+b*.4,tr:-.1,ca:.04,nx:-4.4,na:.1,fx:4,mx:-3.6+b,my:1.4,wa:2.86+b*.05,wo:-1,kx:4,ky:2.4,ra:Math.PI-.5,ro:1.2,ly:.8})}
 if(e==='riscada'){const k=suave(0,3,u),v=suave(11,17,u);return pose({hx:3.4*k*(1-v),hy:1.4*k,tr:.34*k*(1-v),ca:-.2*k,nx:-6.4,na:.3,fx:6.4,mx:mistura(mistura(-4,9.4,k),1.4,v),my:mistura(mistura(0,.4,k),8,v),wa:mistura(mistura(-3.4,-.06,k),.36,v),wo:0,kx:-3,ky:4.6,ra:Math.PI-.1,rc:.03,ro:1.6,lx:-2,ly:.3})}
 if(e==='beirada'){const k=suave(0,9,u);return pose({hx:-1,hy:mistura(.6,-.8,k),tr:mistura(-.1,.3,k),ca:mistura(-.2,.05,k),nx:mistura(-1,2,k),ny:mistura(-1,-4,k),na:.3,fx:2,fy:mistura(-3,-5,k),fa:0,mx:6,my:mistura(-7,1,k),wa:-1,kx:5.4,ky:mistura(-7.6,1.4,k),ab:1,ra:Math.PI-.9,ro:1})}
 return pose({});
}
const misturaPose=(a,b,k)=>{const o={};for(const i in b)o[i]=a[i]+(b[i]-a[i])*k;return o};

/* curva da cauda, do quadril para trás */
function pontosCauda(x,y,ang,curva,t,onda,puxa,comp=27,larg=5,chao=1e9){
 const n=17,s=comp/n,p=[{x,y,w:larg}];let a=ang;
 for(let i=1;i<=n;i++){const k=i/n;a+=curva*.76+Math.sin(t*.085-i*.4)*.058*onda*(k+.25)+puxa*k*.4;x+=Math.cos(a)*s;y+=Math.sin(a)*s;if(y>chao){y=chao;a=mistura(a,Math.PI,.6)}p.push({x,y,w:larg*(1-k)**.78+.42})}
 return p;
}
/* ponta do lenço voando */
function fitaVoa(g,fase,x,y,ax,ay,comp,w,cores,t,sem){
 const n=7,p=[[x,y]];let a=Math.atan2(ay,ax);const f=Math.min(1,Math.hypot(ax,ay)*.7);
 for(let i=1;i<=n;i++){const b=a+Math.sin(t*.16-i*.8+sem)*(.24+.3*f)*(.3+i/n);x+=Math.cos(b)*comp/n;y+=Math.sin(b)*comp/n;p.push([x,y])}
 g.lineCap='round';g.lineJoin='round';
 if(!fase){g.strokeStyle='#1b0f10';for(let i=0;i<n;i++){g.lineWidth=w*(.7+.5*i/n)+1.2;g.beginPath();g.moveTo(...p[i]);g.lineTo(...p[i+1]);g.stroke()}return}
 for(let i=0;i<n;i++){const b=Math.atan2(p[i+1][1]-p[i][1],p[i+1][0]-p[i][0]);g.strokeStyle=luzir(cores.lin||(cores.lin=lin(cores[0])),Math.sin(b)*.5,-.45,.8+Math.cos(b*3)*.2,LB,.95);g.lineWidth=w*(.7+.5*i/n);g.beginPath();g.moveTo(...p[i]);g.lineTo(...p[i+1]);g.stroke()}
 for(let i=1;i<=n;i+=1.5){const q=p[i|0];g.fillStyle=(i|0)%2?cores[1]:cores[2];g.beginPath();g.arc(q[0],q[1],w*.2,0,TAU);g.fill()}
}
/* o calango inteiro. d: {pose, t, olho, boca, cauda, arma, aceso, garras, traje, puxa, leva: desenha o que está nas mãos} */
function calango(g,x,y,face,d){
 const q=d.pose,t=d.t||0,tr=TRAJES[d.traje]?d.traje:'cangaceiro',R0=CAL.roupa[tr],T0=TRAJES[tr],l=[];
 g.save();g.translate(x,y);g.scale(face*q.sx,q.sy);if(q.gr){g.translate(0,-8);g.rotate(q.gr);g.translate(0,8)}
 const hx=q.hx,hy=-7.7+q.hy,c=Math.cos(q.tr),s=Math.sin(q.tr),em=(a,b)=>[hx+a*c-b*s,hy+a*s+b*c];
 const [nx,ny]=em(-.2,-12.2),[sx,sy]=em(-5,-9.7),[fx,fy]=em(5.5,-10),[qx,qy]=em(-2.3,-.2),[vx,vy]=em(2.6,-.4),[bx,by]=em(-4.9,-1.6);
 const m=em(-5+q.mx,-9.7+q.my),k=em(5.5+q.kx,-10+q.ky);
 const pN=dobra(qx,qy,q.nx,q.ny-1.75,4.3,4.1,-1),pF=dobra(vx,vy,q.fx,q.fy-1.75,4.3,4.1,-1);
 const bN=dobra(sx,sy,m[0],m[1],4.6,4.45,q.my<-1?-1:1),bF=dobra(fx,fy,k[0],k[1],4.5,4.4,q.ky<-1?-1:1);
 const cab=q.tr*.45+q.ca,cc=Math.cos(cab),cs=Math.sin(cab),na=(a,b)=>[nx+a*cc-b*cs,ny+a*cs+b*cc],mao=d.aberta||q.ab>.5?CAL.maoAberta:CAL.antebraco;
 const puxa=d.puxa||0;
 l.push({p:CAL.braco,x:fx,y:fy,a:bF.a1},{p:q.ab>.5?CAL.maoAberta:CAL.antebraco,x:bF.ex,y:bF.ey,a:bF.a2});
 if(d.garras)l.push({p:CAL.garra,x:bF.px,y:bF.py,a:bF.a2+Math.PI/2-.2,sx:.9,sy:.9});
 if(d.cauda!==false){const pts=pontosCauda(bx,by,q.ra+q.tr*.6,q.rc,t,q.ro,puxa,28,5.2,d.noAr||q.gr?1e9:-1);l.push({f:(g,f)=>tuboVivo(g,f,pts,GRANDE?CAL.cauda:CAL.caudaT||CAL.cauda)})}
 else{const pts=[{x:bx,y:by,w:5},{x:bx-2.2,y:by+.5,w:4.2},{x:bx-3.6,y:by+.7,w:2.6}];l.push({f:(g,f)=>tuboVivo(g,f,pts,GRANDE?CAL.toco:CAL.tocoT||CAL.toco)})}
 {const[ax,ay]=na(-4,1.2);for(const i of[0,1])l.push({f:(g,f)=>fitaVoa(g,f,ax,ay+i*.7,q.lx-Math.abs(puxa)*.4+(i?.2:-.16),q.ly,i?10:13,i?1.6:1.9,T0.lenco,t,i*1.7)})}
 l.push({p:CAL.coxa,x:vx,y:vy,a:pF.a1},{p:CAL.canela,x:pF.ex,y:pF.ey,a:pF.a2},{p:CAL.pe,x:pF.px,y:pF.py,a:q.fa});
 l.push({p:CAL.coxa,x:qx,y:qy,a:pN.a1,d:.6},{p:CAL.canela,x:pN.ex,y:pN.ey,a:pN.a2},{p:CAL.pe,x:pN.px,y:pN.py,a:q.na});
 l.push({p:R0.tronco,x:hx,y:hy,a:q.tr,d:.6});
 {const[ax,ay]=em(-5.4,-.6);l.push({p:CAL.bornal,x:ax,y:ay,a:q.tr*.3+Math.sin(t*.1)*.05-puxa*.35,sx:.8,sy:.8,d:.5})}
 l.push({p:CAL.cabeca,x:nx,y:ny,a:cab,d:.6});
 if(d.boca){const[ax,ay]=na(4.4,-1);l.push({p:CAL.boca,x:ax,y:ay,a:cab,sy:d.boca})}
 {const[ax,ay]=na(3.2,-4.7);let o=d.olho||0;if((o===0||o===4)&&t%196<6)o=2;l.push({p:CAL.olho[o],x:ax,y:ay,a:cab,sx:o===4?1.08:1,sy:o===4?1.08:1})}
 l.push({p:R0.lenco,x:nx+.3,y:ny+1.15,a:q.tr*.8+cab*.3,sx:.98,sy:.72,d:.45});
 {const[ax,ay]=na(-1.5,-8.1),ch=CAL[T0.chapeu];
  if(T0.chapeu==='reisado')l.push({f:(g,f)=>{for(let i=0;i<6;i++){const[u,v]=na(-8+i*.6,-6.6-i*.1);fitaVoa(g,f,u,v,q.lx-.15*i,q.ly+.2,8.5+i%3*1.6,.9,FITAS[i%4],t,i*.9)}}});
  if(!d.semChapeu)l.push({p:ch,x:ax,y:ay,a:cab-.2+(d.chapeu||0),sx:.92,sy:.92,d:.5})}
 const arma=ARMAS[d.arma]?d.arma:'fosforo',pa=CAL[arma],naMao=q.ab<=.5;
 if(naMao){const a=q.wa,ox=Math.cos(a)*q.wo,oy=Math.sin(a)*q.wo;l.push({p:pa,x:bN.px+ox,y:bN.py+oy,a,d:.6});if(d.aceso)l.push({f:(g,f)=>{if(f)chama(g,bN.px+Math.cos(a)*(20.5+q.wo),bN.py+Math.sin(a)*(20.5+q.wo)-.6,5.4*d.aceso,t)}})}
 else if(!d.semArma){const[ax,ay]=em(-1,-3);l.unshift({p:pa,x:ax-6.5,y:ay+5,a:q.tr-.95})}
 if(d.leva)l.push({f:(g,f)=>d.leva(g,f,bF.px,bF.py)});
 l.push({p:CAL.braco,x:sx,y:sy,a:bN.a1,d:.6},{p:mao,x:bN.ex,y:bN.ey,a:bN.a2,d:.5},{p:CAL.ombreira,x:sx-.1,y:sy-.5,a:q.tr+(bN.a1-.2)*.25});
 if(d.garras)l.push({p:CAL.garra,x:bN.px,y:bN.py,a:bN.a2+Math.PI/2-.2});
 desenhaPecas(g,l);g.restore();
 const ponta=naMao?[x+face*(bN.px+Math.cos(q.wa)*(20+q.wo)),y+bN.py+Math.sin(q.wa)*(20+q.wo)]:null;
 return{ponta,mao:[x+face*bN.px,y+bN.py]};
}
const FITAS=[['#d3402e','#f7ead0','#f0b83c'],['#f0b83c','#b72d22','#f7ead0'],['#3f8f5a','#f7ead0','#f0b83c'],['#3a6fb0','#f7ead0','#f0b83c']];
