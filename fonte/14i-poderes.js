/* ---------- o que se vê do corpo novo, dos fogos, das mosquinhas e da barra de cima ---------- */
const PRETO='#1b0f10';
/* mosquinha: corpo verde, olho vermelho grande, asa de vidro. Vazia é o lugar de onde uma foi embora */
function pintaMosca(g,x,y,s=1,{a=0,asa=.5,vazia=0,vira=1}={}){
 g.save();g.translate(x,y);g.rotate(a);g.scale(s*vira,s);g.lineJoin=g.lineCap='round';
 if(vazia){g.fillStyle='rgba(236,208,166,.24)';g.beginPath();g.ellipse(-.6,.3,4,2.8,0,0,TAU);g.moveTo(6.4,-.5);g.arc(3.8,-.5,2.6,0,TAU);for(const[a,b,q]of[[-3,-5.4,-.5],[1.2,-5.4,.25]]){g.moveTo(a,b);g.ellipse(a,b,2,4,q,0,TAU)}g.fill('nonzero');g.restore();return}
 for(const[q,k]of[[-.5-asa*.5,.8],[.1+asa*.3,1]]){g.save();g.translate(-.3,-1.6);g.rotate(q);g.fillStyle=PRETO;g.beginPath();g.ellipse(0,-4,2.5,4.7,0,0,TAU);g.fill();g.fillStyle=`rgba(222,244,250,${.94*k})`;g.beginPath();g.ellipse(0,-4,1.8,4,0,0,TAU);g.fill();g.strokeStyle='rgba(90,130,150,.65)';g.lineWidth=.35;g.beginPath();g.moveTo(0,-.6);g.lineTo(0,-7);g.moveTo(0,-3);g.lineTo(1.1,-5.6);g.stroke();g.restore()}
 g.strokeStyle=PRETO;g.lineWidth=.7;g.beginPath();for(const q of[-1.6,.2,2]){g.moveTo(q,2);g.lineTo(q-.5,4.4)}g.stroke();
 g.fillStyle=PRETO;g.beginPath();g.ellipse(-.6,.3,4.3,3.1,0,0,TAU);g.fill();g.beginPath();g.arc(3.8,-.5,2.8,0,TAU);g.fill();
 const q=g.createLinearGradient(0,-3,0,3);q.addColorStop(0,'#c8f7a8');q.addColorStop(.42,'#4fb86c');q.addColorStop(1,'#165a52');g.fillStyle=q;g.beginPath();g.ellipse(-.6,.3,3.6,2.4,0,0,TAU);g.fill();g.strokeStyle='rgba(10,50,44,.55)';g.lineWidth=.5;g.beginPath();for(const b of[-2.4,-.8]){g.moveTo(b,-1.6);g.quadraticCurveTo(b-.5,.4,b,2.2)}g.stroke();g.fillStyle='rgba(240,255,220,.8)';g.beginPath();g.ellipse(-.6,-1.1,1.7,.5,-.1,0,TAU);g.fill();
 g.fillStyle='#1f6a58';g.beginPath();g.arc(3.7,-.4,2.1,0,TAU);g.fill();g.fillStyle='#d8261c';g.beginPath();g.ellipse(4.2,-.9,1.65,1.9,.2,0,TAU);g.fill();g.fillStyle='#ffd8c8';g.beginPath();g.arc(4.7,-1.6,.55,0,TAU);g.fill();g.restore();
}
/* os três palitinhos dos golpes certos: o que já contou fica claro; com os três, pegam fogo */
function pintaPalito(g,x,y,conta,fogo){
 g.save();g.translate(x,y);g.lineCap='round';g.strokeStyle=PRETO;g.lineWidth=3.2;g.beginPath();g.moveTo(0,6);g.lineTo(0,-3);g.stroke();g.strokeStyle=conta?'#f7e2b4':'#8d7a62';g.lineWidth=1.7;g.beginPath();g.moveTo(0,6);g.lineTo(0,-3);g.stroke();
 g.fillStyle=PRETO;g.beginPath();g.ellipse(0,-4.6,2.5,3,0,0,TAU);g.fill();g.fillStyle=conta?'#e0402c':'#5c3a34';g.beginPath();g.ellipse(0,-4.6,1.7,2.2,0,0,TAU);g.fill();
 if(fogo){const z=MOLE?1:1+.14*Math.sin(quadro*.5+x);for(const[c,k]of[['#ff8a2c',1],['#ffe07a',.55]]){g.fillStyle=c;g.beginPath();g.moveTo(-2.7*k,-5);g.quadraticCurveTo(-3*k,-8*k-3,0,(-9.4*k-4)*z);g.quadraticCurveTo(3*k,-8*k-3,2.7*k,-5);g.quadraticCurveTo(0,-3.4,-2.7*k,-5);g.fill()}}
 g.restore();
}
/* os três fogos, cada um com a sua cor e o seu feitio: canudo amarelo que corre deitado, foguete azul de vareta, bombinha roxa de pavio */
function pintaFogo(g,k,x,y,s=1,cheio=true,a=0){
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.globalAlpha*=cheio?1:.3;g.lineCap=g.lineJoin='round';
 const cx=(X,Y,W,H,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(X,Y,W,H,r);g.fill()};
 if(k==='b'){g.strokeStyle=PRETO;g.lineWidth=2;g.beginPath();g.moveTo(-4,0);g.quadraticCurveTo(-7,1.4,-8,-1.4);g.stroke();g.strokeStyle='#e9d3a2';g.lineWidth=.9;g.stroke();cx(-5,-3.3,11.4,6.6,1.6,PRETO);cx(-4.1,-2.4,9.6,4.8,1,'#f2c037');g.fillStyle='#d3402e';for(const u of[-2.6,.6,3.8])g.fillRect(u,-2.4,1.5,4.8);g.fillStyle='rgba(255,255,255,.5)';g.fillRect(-3.6,-1.9,8.6,.9)}
 else if(k==='r'){g.strokeStyle=PRETO;g.lineWidth=2.2;g.beginPath();g.moveTo(0,2);g.lineTo(0,9);g.stroke();g.strokeStyle='#d8b98a';g.lineWidth=1;g.stroke();g.fillStyle=PRETO;g.beginPath();g.moveTo(-4.4,-3.6);g.lineTo(0,-9.6);g.lineTo(4.4,-3.6);g.fill();cx(-3.3,-5.2,6.6,9.4,1,PRETO);cx(-2.4,-4.2,4.8,7.4,.6,'#3a86c8');g.fillStyle='#fdf1d8';g.fillRect(-2.4,-1.6,4.8,1.8);g.fillStyle='#d3402e';g.beginPath();g.moveTo(-2.9,-4.3);g.lineTo(0,-8.2);g.lineTo(2.9,-4.3);g.fill()}
 else{g.strokeStyle=PRETO;g.lineWidth=2;g.beginPath();g.moveTo(.6,-3.6);g.quadraticCurveTo(1.4,-6.8,4,-6.6);g.stroke();g.strokeStyle='#e9d3a2';g.lineWidth=.9;g.stroke();g.fillStyle=PRETO;g.beginPath();g.arc(0,.8,5,0,TAU);g.fill();cx(-2,-5,4.4,3,.6,PRETO);g.fillStyle='#8a4ab0';g.beginPath();g.arc(0,.8,4.1,0,TAU);g.fill();g.fillStyle='#f0c645';g.fillRect(-1.2,-4.3,2.8,1.7);g.fillStyle='rgba(255,255,255,.55)';g.beginPath();g.ellipse(-1.5,-.8,1.2,.8,-.6,0,TAU);g.fill()}
 g.restore();
}

/* ===== a barra de cima ===== a caixa de fósforo é a vida: uma mosquinha para cada pancada que ele aguenta. Achou mais vida, a gaveta cresce; passou de oito, ganha outro andar */
const BARRA={w:0,h:0,chave:'',lado:0};
function medeBarra(){
 const lin=p.max>8?2:1,col=Math.ceil(p.max/lin),H=lin>1?31:21,W=col*13.2+5,q=temQuartinha(),g=q?golesTodos():0;let f=35;
 for(const[k,passo,antes]of[['b',14,0],['r',9,5],['m',12.4,6.4]]){const n=cabeFogo(k);if(n)f+=antes+n*passo+5}
 return{lin,col,H,W,g,w:Math.ceil(Math.max(33+W+(q?20+g*8.4:4),temFogo()?f:0,96)),h:H+24};
}
function desenhaBarra(){
 const c=$('barra');if(!c)return;const M=medeBarra();
 if(M.w!==BARRA.w||M.h!==BARRA.h){BARRA.w=M.w;BARRA.h=M.h;BARRA.lado=0;c.style.width=`calc(max(35cqw,176px)*${(M.w/150).toFixed(4)})`;c.style.aspectRatio=M.w+'/'+M.h;$('quadro').style.setProperty('--barra',(M.h/150).toFixed(4))}
 if(!BARRA.lado||quadro%40===0)BARRA.lado=c.clientWidth;const dpr=Math.min(3,window.devicePixelRatio||1),L=Math.round(BARRA.lado*dpr);if(!L)return;
 const bate=MOLE?0:(quadro>>3),mais=p.maisFogoT>0?p.maisFogo+(p.maisFogoT>>2):'',k=[p.hp,p.max,p.certos,p.aceso>0,p.fogos.b,p.fogos.r,p.fogos.m,mais,p.semFogoT>0?p.semFogo+(quadro>>2&1):'',p.goles,p.semGoleT>0?quadro>>2&1:2,p.novaT,p.gotaT,L,M.w,M.h,M.g,tem('palha'),p.busca,p.rojao,p.bomba,bate].join();if(k===BARRA.chave)return;BARRA.chave=k;
 if(c.width!==L||c.height!==Math.round(L*M.h/M.w)){c.width=L;c.height=Math.round(L*M.h/M.w)}
 const g=c.getContext('2d'),e=L/M.w;g.setTransform(e,0,0,e,0,0);g.globalAlpha=1;g.clearRect(0,0,M.w,M.h);
 const x=1.6,y=1.6,LL=31,H=M.H,W=M.W;
 // a gaveta aberta
 g.fillStyle=PRETO;g.beginPath();g.roundRect(x+LL-3,y+1.2,W+4.4,H-2.4,1.8);g.fill();g.fillStyle='#ecd7a8';g.beginPath();g.roundRect(x+LL-2,y+2.4,W+2.2,H-4.8,1);g.fill();const q=g.createLinearGradient(0,y+4,0,y+H-4);q.addColorStop(0,'#1e0f0e');q.addColorStop(1,'#50301f');g.fillStyle=q;g.fillRect(x+LL-1,y+4.4,W-.8,H-8.8);
 if(M.lin>1){g.fillStyle='#ecd7a8';g.fillRect(x+LL-1,y+H/2-.4,W-.8,.9)}
 for(let i=0;i<p.max;i++){const mexe=!MOLE&&(bate+i*5)%23<3,nova=p.novaT>0&&i<p.hp&&i>=p.hp-p.novas?p.novaT/26:0,X=x+LL+6.4+i%M.col*13.2,Y=M.lin>1?y+(i<M.col?9.6:22.6):y+H/2+1.4;if(nova){g.globalAlpha=nova*.8;g.fillStyle='#d8f6ff';g.beginPath();g.arc(X,Y-1.4,5+4*(1-nova),0,TAU);g.fill();g.globalAlpha=1}pintaMosca(g,X,Y+(mexe?-.6:0)-nova*1.4,(M.lin>1?.88:.96)+nova*.3,{vazia:i<p.hp?0:1,asa:.25+(i%2)*.3+(mexe?(bate&1)*.7:0)})}
 // a capa da caixa
 g.fillStyle=PRETO;g.beginPath();g.roundRect(x-1,y-1,LL+2,H+2,1.8);g.fill();g.fillStyle='#f0c645';g.beginPath();g.roundRect(x,y,LL,H,1);g.fill();g.fillStyle='#59352a';g.fillRect(x,y+H-3,LL,3);g.fillStyle='#b72d22';g.fillRect(x+2,y+2,LL-4,H-7);{const d=M.lin>1?4:0;g.fillStyle='#f0c645';for(let i=0;i<10;i++){g.save();g.translate(x+LL/2,y+7+d);g.rotate(i/10*TAU);g.beginPath();g.moveTo(-.8,-3);g.lineTo(0,-5);g.lineTo(.8,-3);g.fill();g.restore()}g.beginPath();g.arc(x+LL/2,y+7+d,2.8,0,TAU);g.fill();g.fillStyle='#fdf1d8';g.font='800 3.9px "Work Sans"';g.textAlign='center';g.textBaseline='middle';g.fillText('CALANGO',x+LL/2,y+14+d*1.5)}
 // do lado da vida, a quartinha e os goles que sobraram
 if(M.g){const X=x+LL+W+11,falta=p.semGoleT>0&&quadro>>2&1;pintaQuartinha(g,X,y+H/2+2.2,0,.84);for(let i=0;i<M.g;i++){const vai=p.gotaT>0&&i===p.goles?p.gotaT/16:0;pintaGota(g,X+12.6+i*8.4,y+H/2+1.2,.98,i<p.goles||falta);if(vai){g.globalAlpha=vai;pintaGota(g,X+12.6+i*8.4,y+H/2+1.2+(1-vai)*6,.98+(1-vai)*.3,true);g.globalAlpha=1}}}
 // golpes certos e fogos que sobraram, com a direção de cada um
 const Y=y+H+13.4,n=tem('palha')?2:3;for(let i=0;i<n;i++)pintaPalito(g,x+4+i*8,Y,p.aceso>0||i<p.certos,p.aceso>0);
 let X=x+35;for(const[k,passo,larga]of[['b',14,1],['r',9,.92],['m',12.4,1]]){
  const cabem=cabeFogo(k),falta=p.semFogoT>0&&p.semFogo===k&&quadro>>2&1;if(!cabem)continue;
  if(k!=='b'){g.lineCap=g.lineJoin='round';for(const[l,c]of[[3,PRETO],[1.3,falta?'#ff6a4a':'#fdf1d8']]){g.strokeStyle=c;g.lineWidth=l;g.beginPath();const s=k==='r'?-1:1;g.moveTo(X-4.6,Y-s*3.4);g.lineTo(X-4.6,Y+s*3.2);g.moveTo(X-6.8,Y+s*.9);g.lineTo(X-4.6,Y+s*3.4);g.lineTo(X-2.4,Y+s*.9);g.stroke()}X+=k==='m'?6.4:5}
  for(let i=0;i<cabem;i++){const u=p.maisFogoT>0&&p.maisFogo===k&&i===p.fogos[k]-1?p.maisFogoT/44:0;if(u){g.globalAlpha=u*.8;g.fillStyle='#ffe07a';g.beginPath();g.arc(X,Y,6+6*(1-u),0,TAU);g.fill();g.globalAlpha=1}pintaFogo(g,k,X,Y,larga+u*.25,i<p.fogos[k]||falta);X+=passo}X+=k==='b'?4:5.4}
}

/* ===== o corpo ===== */
/* de quatro, colado na pedra: tronco deitado, mãos e pés se revezando. f é a passada */
function poseCola(u,{f=0,anda=0}={}){
 const s=Math.sin,b=anda?0:s(u*.06)*.25,n=passada(f,4.2,2.6),l=passada(f+Math.PI,4.2,2.6),hx=-5.4,hy=.9+b,tr=1.4+s(f)*.05,ct=Math.cos(tr),st=Math.sin(tr);
 const mao=(X,Y,a0,b0)=>{const dx=X-hx,dy=Y-(-7.7+hy);return[dx*ct+dy*st-a0,-dx*st+dy*ct-b0]};
 const m=mao(10.5+l.x*1.1,-3.2+l.y*.7,-5,-9.7),k=mao(8+n.x*1.1,-1+n.y*.7,5.5,-10);
 return pose({hx,hy,tr,ca:-.5+s(f*2)*.03+b*.1,nx:-8+n.x,ny:n.y,na:n.a*.5,fx:-3+l.x,fy:l.y,fa:l.a*.5,mx:m[0],my:m[1],kx:k[0],ky:k[1],ab:1,wa:-.4,ra:Math.PI-.86-s(f)*.1,rc:.012,ro:anda?2.4:1.3,lx:-1.6,ly:.7});
}
/* para onde ele olha, no jeito dele: em cima da pedra, a frente é o lado para onde anda */
const faceColada=()=>{if(p.atk>0){const[x]=golpeNaPedra();if(Math.abs(x)>.5)return Math.sign(x)}return p.gr==='e'?p.sent:-p.sent};
function golpeNaPedra(){const[x,y]=p.golpeDir==='u'?[0,-1]:p.golpeDir==='d'?[0,1]:[p.face,0],a=centro()[2],c=Math.cos(a),s=Math.sin(a);return[x*c+y*s,-x*s+y*c]}
function jeitoColado(){
 if(estado!=='jogo'||p.knock>0)return null;
 if(p.atk>0){const[,y]=golpeNaPedra();return[y<-.5?'golpeCima':p.golpeB?'golpeB':'golpeA',(1-p.atk/durGolpe())*14,{},{olho:1,noAr:1}]}
 return['cola',p.t,{f:p.faseC,anda:p.andaC},{noAr:1,boca:p.magiaT>6?.6:0,olho:p.fol<folegoTodo()*.25?4:p.magiaT>6?1:0}];
}
/* centro do corpo na tela, com a volta da quina feita aos poucos */
function centroVisto(a,x,y){const c=centro();return[c[0]+x-p.x+mistura(VP.pdx,VP.dx,a),c[1]+y-p.y+mistura(VP.pdy,VP.dy,a),c[2]+mistura(VP.pda,VP.da,a)]}
function calangoVirado(g,a,x,y,d){
 const vira=Math.abs(VP.da)+Math.abs(VP.pda)>.02||VP.dx||VP.dy;
 if(!p.gr&&!vira)return calango(g,x+p.w/2,y+p.h,p.face,d);
 const[cx,cy,an]=centroVisto(a,x,y),treme=p.gr&&p.fol<folegoTodo()*.2&&!MOLE?Math.sin(quadro*1.7)*.5:0;
 g.save();g.translate(cx+treme,cy);g.rotate(an);
 // de cabeça para baixo ele é desenhado espelhado: a virada acontece no meio da cambalhota, quando não se nota
 const f=(p.gr?faceColada():p.face)*(Math.abs(VP.da)>1.6?-1:1);
 // de quatro, o palito vai atravessado nas costas
 if(vis.nome==='cola'&&p.gr&&d.pose.ab>.5){const w=Math.PI+.24;g.save();g.translate(0,MEIO);g.scale(f,1);for(const k of[1,0])bota(g,CAL[ARMAS[arma]?arma:'fosforo'],-1.5,-11.6,w,1,1,k);
  if(d.aceso){g.translate(-1.5+Math.cos(w)*20.5,-11.6+Math.sin(w)*20.5);g.scale(f,1);g.rotate(-an);chama(g,0,-.6,5.4*d.aceso,d.t)}g.restore();d={...d,semArma:true}}
 calango(g,0,MEIO,f,d);g.restore();
}
/* sombra de contato, do lado da pedra em que ele está */
function sombraNaPedra(g){if(!SOMBRA)return;const c=centro();g.save();g.translate(c[0],c[1]);g.rotate(c[2]);g.globalAlpha=.8;g.drawImage(SOMBRA,-15,MEIO-3,30,7);g.restore();g.globalAlpha=1}
/* fôlego: um risquinho perto dele, que só aparece quando está gastando ou voltando */
function desenhaFolego(g,a){
 const F=folegoTodo();if(!p.cola||p.rest||estado!=='jogo'||p.fol>=F)return;const[x,y]=ip(p,a),k=p.fol/F,c=k>.55?'#8fe07a':k>.25?'#ffd35a':'#ff5a3c',W=22,X=x+p.w/2-W/2,Y=p.gr==='t'?y+p.h+9:p.gr?y-15:y-24;
 g.globalAlpha=k<.25&&p.gr&&quadro>>3&1?.55:.95;g.fillStyle=PRETO;g.beginPath();g.roundRect(X-1.6,Y-1.6,W+3.2,6.4,3.2);g.fill();g.fillStyle='rgba(255,241,214,.22)';g.beginPath();g.roundRect(X,Y,W,3.2,1.6);g.fill();if(k>.02){g.fillStyle=c;g.beginPath();g.roundRect(X,Y,Math.max(3.2,W*k),3.2,1.6);g.fill()}g.globalAlpha=1;
}

/* ===== a caixa fechada ===== */
function desenhaCaixaViva(g,a,cx,cy,d){
 const f=p.face,k=Math.min(1,(p.cT+a)/5),anda=Math.abs(p.vx),sx=mistura(.62,1,k)*(1+Math.min(.12,anda*.018)),sy=mistura(1.75,1,k)*(1-Math.min(.1,anda*.014)),inclina=p.onGround?(MOLE?0:Math.sin(quadro*1.3)*Math.min(.05,anda*.01)):trava(p.vy*.035,-.2,.3);
 sombraDe(g,cx,cy,32);
 if(!MOLE&&p.cV>4&&anda>3){g.save();g.lineCap='round';for(let i=0;i<4;i++){g.globalAlpha=.55-.1*i;g.strokeStyle='#fff1c8';g.lineWidth=1.2-.15*i;const Y=cy-2.4-i*3,l=9+(quadro*7+i*13)%12;g.beginPath();g.moveTo(cx-f*(19+i%2*3),Y);g.lineTo(cx-f*(19+l),Y);g.stroke()}g.restore()}
 if(p.chifre)for(const c of[1,0])bota(g,BI.boChifre,cx+f*15,cy-6.4,f*1.25,.5,.46,c);
 g.save();g.translate(cx,cy);g.scale(f*sx,sy);g.rotate(inclina);
 {const n=12,on=quadro*.2,pts=[];if(p.hasTail)for(let i=0;i<=n;i++){const u=i/n;pts.push({x:-11-u*19,y:-6.4+Math.sin(u*3+on)*-2.6*u+Math.min(4,anda)*-.5*u,w:4.2*(1-u*.86)})}else pts.push({x:-11,y:-6.4,w:4},{x:-13.6,y:-6.2,w:2.6});for(const q of[0,1])tuboVivo(g,q,pts,p.hasTail?CAL.cauda:CAL.toco)}
 const r=(X,Y,W,H,c)=>{g.fillStyle=c;g.fillRect(X,Y,W,H)};
 r(-13,-12.9,27.6,13.4,PRETO);r(-12,-12,25.6,11.6,'#7a4428');r(-12,-12,25.6,3,'#9a5a34');r(10.2,-10.8,3.4,9.2,'#ead2a0');r(10.7,-9.7,2.9,7,'#1c0d0c');
 // o olho dele na fresta da gaveta
 if(quadro%150>5){r(11.1,-7.9,2.4,3,'#f6d34a');r(11.9,-7.9,1,3,'#120808')}else r(11.1,-6.6,2.4,.7,'#6a4a2c');
 r(-12,-12,21.8,11.6,'#f0c645');r(-12,-2.6,21.8,2.2,'#59352a');r(-10.8,-10.9,19.4,7.2,'#b72d22');r(-10,-10.2,17.8,5.8,'#f0c645');g.fillStyle='#b72d22';g.font='800 4.4px "Work Sans"';g.textAlign='center';g.textBaseline='middle';if(f<0){g.save();g.translate(-1.1,-7.1);g.scale(-1,1);g.fillText('CALANGO',0,0);g.restore()}else g.fillText('CALANGO',-1.1,-7.1);
 g.fillStyle='rgba(255,255,255,.28)';g.fillRect(-12,-12,21.8,1.1);
 if(p.cTin>10){g.globalAlpha=(p.cTin-10)/6*.7;r(-13,-12.9,27.6,13.4,'#fff8dc');g.globalAlpha=1}
 g.restore();
}

/* ===== a nuvem da bombinha ===== metade dela atrás dele, metade na frente, rala: dá para ver o calango lá dentro */
function desenhaNuvens(g,t,frente){
 for(const q of nuvens){const u=q.t/q.vida,k=suave(0,.08,u)*(1-suave(.8,1,u)),r=sorte(q.s*7+1);
  for(let i=0;i<11;i++){const a=r()*TAU,d=Math.sqrt(r())*q.R*.72,z=q.R*(.3+r()*.24)*(.7+.3*k),s=r(),X=q.x+Math.cos(a+t*.003*(s-.5)*4)*d*1.15,Y=q.y+Math.sin(a)*d*.62-u*10+Math.sin(t*.03+i*1.7)*2;if(i%2!==(frente?1:0))continue;g.globalAlpha=k*(frente?.3:.62);g.fillStyle=['#cfc4b6','#b8ab9e','#ded4c6'][i%3];g.beginPath();g.arc(X,Y,z,0,TAU);g.fill()}}
 g.globalAlpha=1;
}
/* ===== fogos correndo e papocando ===== */
function chuvaDeFogo(g,x,y,R,n,cs,sem,w,al){
 const r=sorte(sem);g.save();g.lineCap='round';
 for(let i=0;i<n;i++){const a=i/n*TAU+r()*.2,L=R*(.6+r()*.45),l0=L*.42;g.globalAlpha=al*.9;g.strokeStyle=cs[i%cs.length];g.lineWidth=w;g.beginPath();g.moveTo(x+Math.cos(a)*l0,y+Math.sin(a)*l0);g.quadraticCurveTo(x+Math.cos(a)*L*.72,y+Math.sin(a)*L*.72,x+Math.cos(a)*L,y+Math.sin(a)*L+R*.12);g.stroke();g.globalAlpha=al;g.fillStyle=cs[(i+1)%cs.length];g.beginPath();g.arc(x+Math.cos(a)*L*1.08,y+Math.sin(a)*L*1.08+R*.13,w*1.1,0,TAU);g.fill()}
 g.restore();
}
function desenhaFogos(g,a,t){
 for(const q of fogos){const[x,y]=ip(q,a),cx=x+q.w/2,cy=y+q.h/2,b=q.k==='m'?q.t/q.vida:0,pisca=q.k==='m'&&q.t%(b>.6?6:14)<(b>.6?3:5);
  g.globalCompositeOperation='lighter';clareia(g,'#ff9a3c',cx-(q.k==='b'?q.f*7:0),cy+(q.k==='r'?8:q.k==='m'?-6:0),q.k==='m'?16+b*10:22,.55+.2*Math.sin(t*.9));g.globalCompositeOperation='source-over';
  if(q.k==='b'){g.save();g.translate(cx,cy+.6);g.scale(q.f,1);pintaFogo(g,'b',0,0,1.12,true,Math.sin(t*.9)*.07);g.restore();estrelinha(g,cx-q.f*8,cy-.6,3.2+Math.sin(t*1.7)*1.1)}
  else if(q.k==='r'){pintaFogo(g,'r',cx,cy-1,1.12,true,Math.sin(t*.5)*.08);estrelinha(g,cx,cy+10,3+Math.sin(t*1.7))}
  else{pintaFogo(g,'m',cx,cy-1.4,1.05+(pisca?.12:0),true,q.x*.09);estrelinha(g,cx+4*Math.cos(q.x*.09)+1,cy-8,2.4+Math.sin(t*1.9)*.9);if(pisca){g.globalAlpha=.55;g.fillStyle='#fff6d8';g.beginPath();g.arc(cx,cy-.6,4.4,0,TAU);g.fill();g.globalAlpha=1}}
 }
 for(const q of flores){const u=q.t/34,R=q.R*(1-(1-u)**3),al=u<.45?1:1-(u-.45)/.55;
  g.globalCompositeOperation='lighter';clareia(g,q.cs[2],q.x,q.y,q.R*(1.1-u*.4),.34*al);g.globalCompositeOperation='source-over';if(q.t<4){g.globalAlpha=.85;estrelinha(g,q.x,q.y,q.R*.36);g.globalAlpha=1}
  chuvaDeFogo(g,q.x,q.y,R,q.R>40?20:14,q.cs,q.s,1.5*al+.3,al)}
}
/* fogo que não acertou ninguém voltando para a mão */
function desenhaRecuos(g,a,t){for(const q of recuos){const[x,y]=ip(q,a);g.globalCompositeOperation='lighter';clareia(g,'#ffc93c',x,y,14,.5);g.globalCompositeOperation='source-over';pintaFogo(g,q.k,x,y,.9,true,q.t*.2);if(q.t%3===0)brasa(x,y,0,.2)}}
const estrelinha=(g,x,y,r)=>{g.fillStyle='#fff6d8';g.beginPath();for(let i=0;i<8;i++){const a=i/8*TAU,R=i%2?r*.36:r;g[i?'lineTo':'moveTo'](x+Math.cos(a)*R,y+Math.sin(a)*R)}g.fill()};
/* rastro do Arrasta-Pé: fogo baixinho no chão, ou espinho quando combina com Mandacaru */
function desenhaRastro(g,q,t){
 const u=q.t/q.vida,k=Math.min(1,q.t/6)*(1-suave(.78,1,u)),x=q.x+q.w/2,y=q.y+q.h;
 if(q.k==='fogueira'){chama(g,x,y+.5,3.4*k,t+q.s*9,1);return}
 g.globalAlpha=Math.min(1,k*1.6);for(const[c,l]of[[PRETO,3],['#4f9a58',1.7]]){g.strokeStyle=c;g.lineWidth=l;g.lineCap='round';g.beginPath();for(const[d,h]of[[-4,8],[0,12],[4,7]]){g.moveTo(x+d*.5,y);g.lineTo(x+d*1.2,y-h*k)}g.stroke()}g.fillStyle='#e2402c';for(const[d,h]of[[-4,8],[0,12],[4,7]]){g.beginPath();g.arc(x+d*1.2,y-h*k,1.1,0,TAU);g.fill()}g.globalAlpha=1;
}
function luzDosFogos(m,ox,oy){for(const q of tiros)if(q.k==='estouro')clareia(m,'#ffb870',q.x+q.w/2-ox,q.y+q.h/2-oy,110,1);else if(q.k==='fogueira')clareia(m,'#ffb870',q.x+q.w/2-ox,q.y+4-oy,26,.6*(1-q.t/q.vida));for(const q of recuos)clareia(m,'#ffd98a',q.x-ox,q.y-oy,30,.7);for(const q of fogos)clareia(m,'#ffb870',q.x+q.w/2-ox,q.y+q.h/2-oy,74,.95);for(const q of flores)clareia(m,'#ffd09a',q.x-ox,q.y-oy,q.R*2.4,.62*(1-q.t/34));if(p.caixa)clareia(m,'#ffe0b8',p.x+12-ox,p.y+6-oy,40,.5)}
function desenhaMoscas(g,a,t){for(const q of moscas){g.globalAlpha=!q.volta&&q.t>95?Math.max(0,1-(q.t-95)/25):1;pintaMosca(g,q.x,q.y,.86,{asa:t%4<2?.1:1.1,vira:q.vx<0?-1:1,a:Math.sin(q.t*.2)*.15});g.globalAlpha=1}}
