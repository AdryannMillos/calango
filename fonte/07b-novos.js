/* ---------- objetos das áreas novas: feira, olaria, ninho, rio e toca ---------- */
/* barraca da feira: o toldo dá pé, e no balcão ficam as coisas à venda */
function barraca(l,h,luz,E,cs,pano,sem){const W=l+24,H=h+18;return pranchaDe(W,H,E,W/2,h+12,g=>{
 vara(g,-l*.42,3,-l*.41,-h+6,3.2,luz,sem);vara(g,l*.42,3,l*.41,-h+6,3.2,luz,sem+4);vara(g,-l*.45,-h+9,l*.45,-h+9,2.4,luz,sem+7);corda(g,caida(-l*.41,-h+17,l*.41,-h+17,2.4),.5,luz);
 comSombra(g,W,H,-W/2,-h-12,E,1,2.4,2.6,.55,q=>toldo(q,-l/2,l/2,-h,15,luz,1,cs));
 comSombra(g,W,H,-W/2,-h-12,E,0,1.4,2,.5,q=>{const a=l*.37;q.save();q.scale(.25,.25);q.fillStyle=q.createPattern(chita(4,pano),'repeat');q.fillRect(-a*4,-60,a*8,68);q.restore();
  const z=q.createLinearGradient(0,-15,0,2);z.addColorStop(0,'rgba(20,6,8,.42)');z.addColorStop(.25,'rgba(20,6,8,.06)');z.addColorStop(1,'rgba(20,6,8,.5)');q.fillStyle=z;q.fillRect(-a,-15,a*2,17);
  for(let i=1;i<9;i++){const x=-a+i*a/4.5;q.strokeStyle='rgba(30,6,8,.3)';q.lineWidth=.6;q.beginPath();q.moveTo(x,-14);q.quadraticCurveTo(x+(i&1?1.4:-1.2),-6,x+(i&1?.4:-.6),2);q.stroke()}
  tabua(q,-l*.41,-17.8,l*.82,3.4,luz,sem+2)});
 })}
/* jirau: armação alta cheia de pote. A tábua de cima dá pé */
function jirau(l,h,luz,E,sem){const W=l+20,H=h+14;return pranchaDe(W,H,E,W/2,h+8,g=>{const r=sorte(sem*37+5);
 for(const s of[-1,1])vara(g,s*(l/2-4),3,s*(l/2-5),-h+3,3.6,luz,sem+s*2+3);vara(g,-l/2+4,-3,l/2-5,-h*.33,1.6,luz,sem+9,'#6f5a48');
 for(let j=2;j>=0;j--){const y=-h*j/3;if(j)tabua(g,-l/2-1,y,l+2,3.2,luz,sem+j*3);for(let x=-l/2+9;x<l/2-6;){const s=11+r()*8,p=['pote','moringa','panela','pote'][r()*4|0];por(g,pote(s,s*(p==='moringa'?.8:1),1+(r()*3.9|0),luz,E,{perfil:p,sem:s*7|0,base:r()<.3?'#c98a5a':undefined}),x,y+(j?0:3));x+=s*.86+3+r()*5}}
 comSombra(g,W,H,-W/2,-h-8,E,0,1.6,1.8,.55,q=>tabua(q,-l/2-2,-h,l+4,4.4,luz,sem+3))})}
/* andaime da feira: dois mastros, uma tábua lá em cima e um pano de chita secando */
function andaime(l,h,luz,E,sem){const W=l+24,H=h+16;return pranchaDe(W,H,E,W/2,h+10,g=>{
 g.save();g.beginPath();const a=l/2-5,y0=-h+7,y1=-h+58;g.moveTo(-a,y0);g.lineTo(a,y0);g.bezierCurveTo(a-3,y0+20,a+2,y1-12,a-2,y1);g.quadraticCurveTo(a*.4,y1+4,0,y1-1);g.quadraticCurveTo(-a*.5,y1-5,-a+2,y1+2);g.bezierCurveTo(-a-2,y1-16,-a+3,y0+18,-a,y0);g.save();g.clip();g.scale(.25,.25);g.fillStyle=g.createPattern(chita(4,'#2f5f9a'),'repeat');g.fillRect(-l*2,-h*4,l*4,h*4);g.restore();
 g.clip();for(let i=0;i<8;i++){const x=-a+i*a/3.5;g.strokeStyle=i&1?'rgba(12,16,34,.35)':'rgba(255,240,214,.12)';g.lineWidth=2.2;g.beginPath();g.moveTo(x,y0);g.quadraticCurveTo(x+3,(y0+y1)/2,x-1,y1+3);g.stroke()}g.restore();
 for(const s of[-1,1])vara(g,s*(l/2-3),4,s*(l/2-3),-h+2,3.8,luz,sem+s+2,'#7a5f4a');vara(g,-l/2+3,-h*.34,l/2-3,-h*.62,1.7,luz,sem+8,'#6f5a48');
 comSombra(g,W,H,-W/2,-h-10,E,0,1.6,1.8,.55,q=>tabua(q,-l/2-3,-h,l+6,4.6,luz,sem+5))})}
/* boca do forno: arco de tijolo com brasa no fundo. As chamas são desenhadas ao vivo */
function forno(l,h,luz,E){const W=l+52,H=h+40;return pranchaDe(W,H,E,W/2,H-8,g=>{
 const tj=['#a4583a','#b8694a','#8f4a30','#c07a55'].map(lin),r=sorte(33),a=l/2,b=a+18;
 const arco=(w,y)=>{g.beginPath();g.moveTo(-w,5);g.lineTo(-w,-y+w);g.arc(0,-y+w,w,Math.PI,0);g.lineTo(w,5);g.closePath()};
 g.save();arco(b,h+20);g.fillStyle=luzir(tj[2],0,0,1,luz,.6);g.fill();g.clip();
 for(let j=0,y=2;y>-h-26;j++,y-=6.4)for(let x=-b-((j&1)*6.5);x<b;x+=13){const c=tj[r()*4|0],k=.72+r()*.4;g.fillStyle=luzir(c,trava(x/b,-1,1)*.7,-.35,.7,luz,k);g.beginPath();g.roundRect(x+.5,y-5.8,12,5.2,.9);g.fill();g.fillStyle='rgba(255,230,190,.12)';g.fillRect(x+1,y-5.7,11,.8)}g.restore();
 // aduelas em volta da boca
 const cy=-h+a;for(let i=0;i<15;i++){const u=Math.PI+(i+.5)/15*Math.PI;g.save();g.translate(Math.cos(u)*(a+5),cy+Math.sin(u)*(a+5));g.rotate(u+Math.PI/2);g.fillStyle=luzir(tj[i%4],Math.cos(u)*.7,Math.sin(u)*.7,.5,luz,1);g.beginPath();g.roundRect(-(a+5)*.1,-5,(a+5)*.2,10,1);g.fill();g.restore()}
 arco(a,h);g.save();g.clip();const q=g.createRadialGradient(0,2,4,0,-6,h*1.02);for(const[t,c]of[[0,'#ffd27a'],[.16,'#f08a2a'],[.4,'#a63a12'],[.7,'#4a1409'],[1,'#1a0806']])q.addColorStop(t,c);g.fillStyle=q;g.fillRect(-a,-h-2,l,h+10);
 for(let i=0;i<60;i++){const x=(r()-.5)*l*.94,y=4-r()*r()*13,s=1.2+r()*2.6;g.fillStyle=['#ffd878','#ff9a38','#d24a16','#5a1a0c'][r()*4|0];g.beginPath();g.ellipse(x,y,s,s*.6,r()*3,0,TAU);g.fill()}
 for(const s of[-1,1]){const z=g.createLinearGradient(s*a,0,s*(a-9),0);z.addColorStop(0,'rgba(14,4,3,.85)');z.addColorStop(1,'rgba(14,4,3,0)');g.fillStyle=z;g.fillRect(-a,-h-2,l,h+10)}g.restore();
 manchar(g,W,H,-W/2,8-H,{forca:.4,f:2.6,cor:[24,10,8]})})}
/* prateleira comprida pendurada no teto, com os potes que vão despencar */
function prateleiraAlta(l,alto,luz,E){const W=l+16,H=alto+8;return pranchaDe(W,H,E,W/2,alto,g=>{const r=sorte(71);
 for(let x=-l/2+10;x<l/2;x+=(l-20)/6)corda(g,[[x,-alto],[x+(r()-.5)*2,1]],1.1,luz);
 for(let x=-l/2+12;x<l/2-8;){const s=12+r()*4,p=['pote','pote','panela'][r()*3|0];por(g,pote(s,s,1+(r()*3|0),luz,E,{perfil:p,sem:s*9|0}),x,1);x+=s+3+r()*9}
 for(let x=-l/2;x<l/2-4;x+=l/6)tabua(g,x,0,l/6-.6,3.6,luz,x+400|0)})}
/* porteira de tábua em pé, com ferro atravessado */
function porteira(luz,E){return nanquim(pranchaDe(30,98,E,15,93,g=>{g.save();g.rotate(-Math.PI/2);for(let i=0;i<3;i++)tabua(g,-1,-8.6+i*5.8,88,5.5,luz,61+i*3,{cor:['#8a6444','#7c573a','#94704e'][i],pregos:false});g.restore();
 for(const y of[-14,-44,-74]){g.fillStyle=luzir(lin('#5d5a5c'),0,-.3,.9,luz,1);g.fillRect(-9,y-2.4,18,4.8);g.fillStyle='rgba(255,255,255,.22)';g.fillRect(-9,y-2.4,18,1);for(const x of[-6,0,6]){g.fillStyle='#1f1a1a';g.beginPath();g.arc(x,y,1,0,TAU);g.fill()}}}))}
/* parede de taipa rachada: barro por cima de varas amarradas. É a que o chifre quebra */
function taipa(w,h,luz,E,sem){const W=w+10,H=h+10;return nanquim(pranchaDe(W,H,E,W/2,h+4,g=>{
 const r=sorte(sem*53+1),b=lin('#bf8250'),x0=-w/2+1,x1=w/2-1,q=g.createLinearGradient(x0,0,x1,0);q.addColorStop(0,luzir(b,-.6,-.1,.8,luz,.95));q.addColorStop(.5,luzir(b,0,-.1,1,luz,1));q.addColorStop(1,luzir(b,.6,-.1,.8,luz,.9));
 g.beginPath();for(let i=0;i<=8;i++)g.lineTo(mistura(x0,x1,i/8),-h+(r()-.5)*2);for(let i=0;i<=10;i++)g.lineTo(x1+(r()-.5)*2,mistura(-h,2,i/10));for(let i=10;i>=0;i--)g.lineTo(x0+(r()-.5)*2,mistura(-h,2,i/10));g.closePath();g.fillStyle=q;g.fill();g.save();g.clip();
 // onde o barro caiu, as varas aparecem
 const falha=(x,y,a,c)=>{g.save();g.beginPath();for(let i=0;i<11;i++){const t=i/11*TAU,z=.8+r()*.4;g.lineTo(x+Math.cos(t)*a*z,y+Math.sin(t)*c*z)}g.closePath();g.fillStyle='#2a140c';g.fill();g.clip();for(let i=-2;i<=2;i++)vara(g,x+i*a*.5,y-c-2,x+i*a*.5+1,y+c+2,2,luz,i+sem+9,'#a88a66');for(let i=-1;i<=1;i++)vara(g,x-a-2,y+i*c*.62,x+a+2,y+i*c*.62,1.5,luz,i+sem+19,'#8d7050');g.restore();g.strokeStyle='rgba(255,226,180,.4)';g.lineWidth=.8;g.stroke()};
 falha(x0+w*.3,-h*.74,w*.22,h*.12);falha(x1-w*.24,-h*.3,w*.24,h*.15);
 // a rachadura grande desce de ponta a ponta
 const fenda=(x,y,n,l,v)=>{let a=x,b0=y;const ps=[[a,b0]];for(let i=0;i<n;i++){a+=(r()-.5)*l*1.5+v;b0+=l*(.7+r()*.5);ps.push([a,b0])}for(const[c,z,d]of[['rgba(255,226,180,.55)',2.6,.8],['#1c0c08',1.7,0]]){g.strokeStyle=c;g.lineWidth=z;g.lineJoin='miter';g.beginPath();for(const[i,j]of ps)g.lineTo(i+d,j);g.stroke()}return ps};
 const pr=fenda(1,-h-1,9,h/8,0);for(const i of[2,4,5,7]){const s=i&1?1:-1;fenda(pr[i][0],pr[i][1],3,h/22,s*w*.1)}
 g.restore();manchar(g,W,H,-W/2,-h-6,{forca:.3,f:2.6,cor:[50,24,12],sem});
 }),.9)}
/* o que sobra dela no chão depois da chifrada */
function entulho(l,luz,E){return pranchaDe(l+12,16,E,l/2+6,12,g=>{const r=sorte(8),cs=['#bf8250','#a4683e','#8f5632'].map(lin);for(let i=0;i<26;i++){const x=(r()+r()-1)*l*.5,y=2-r()*4.6*(1-Math.abs(x)/l*1.8),s=1.6+r()*3;g.save();g.translate(x,y);g.rotate(r()*3);g.fillStyle=luzir(cs[r()*3|0],0,-.6,.7,luz,.75+r()*.4);g.beginPath();g.moveTo(-s,-s*.4);g.lineTo(s*.4,-s*.7);g.lineTo(s,s*.3);g.lineTo(-s*.3,s*.6);g.fill();g.restore()}})}
/* limo molhado por cima da pedra: película escura e lisa que escorre pela quina, com línguas, pingos e brilho. Aqui a mão dele não segura */
function limoNaPedra(h,luz,E,sem){return pranchaDe(60,h+22,E,12,9,g=>{const r=sorte(sem*17+3),cs=['#356f4a','#4a8a58','#28573d','#6da56e'].map(lin);
 // a pedra em volta fica encharcada
 for(let i=0;i<14;i++){const x=6+r()*r()*30,l=h*(.3+r()*.7),q=g.createLinearGradient(0,0,0,l);q.addColorStop(0,'rgba(6,20,18,.62)');q.addColorStop(1,'rgba(6,20,18,0)');g.fillStyle=q;g.beginPath();g.roundRect(x,-1,2+r()*4,l,1.6);g.fill()}
 // o corpo do limo: grosso na quina, fino para dentro, sempre liso
 const borda=y=>12+5.4*Math.sin(y*.071+sem)+3*Math.sin(y*.19+sem*2),pele=(d,c,a)=>{g.globalAlpha=a;g.fillStyle=c;g.beginPath();g.moveTo(-2.4+d,-1.6+d);g.lineTo(40-d*4,-1.8+d);g.quadraticCurveTo(30,2.6,borda(6)+6-d,5);for(let y=8;y<=h;y+=4)g.lineTo(borda(y)-d,y);g.lineTo(-1+d,h);for(let y=h;y>=0;y-=6)g.lineTo(-2.2+d+.7*Math.sin(y*.23+sem),y);g.closePath();g.fill();g.globalAlpha=1};
 pele(0,luzir(cs[2],-.3,-.2,.9,luz,1.05),.95);pele(1.6,luzir(cs[0],-.3,-.3,.9,luz,1.2),.9);pele(4,luzir(cs[1],-.3,-.4,.9,luz,1.35),.55);
 // línguas que escorrem, cada uma com a gota na ponta
 for(let i=0;i<13;i++){const x=-1.4+r()*13,y=r()*h*.62,l=14+r()*h*.34,w=1.5+r()*1.9,c=cs[r()*4|0],q=g.createLinearGradient(x-w,0,x+w,0);q.addColorStop(0,luzir(c,-.4,-.3,.9,luz,1.55));q.addColorStop(1,luzir(c,.4,0,.8,luz,.9));g.fillStyle=q;
  g.beginPath();g.moveTo(x-w*.5,y);g.bezierCurveTo(x-w*.6,y+l*.6,x-w,y+l*.8,x-w,y+l);g.arc(x,y+l,w,Math.PI,0,true);g.bezierCurveTo(x+w,y+l*.8,x+w*.6,y+l*.6,x+w*.5,y);g.fill();
  g.strokeStyle=`rgba(214,255,236,${.34+r()*.3})`;g.lineWidth=.5;g.lineCap='round';g.beginPath();g.moveTo(x-w*.3,y+l*.3);g.lineTo(x-w*.5,y+l*.94);g.stroke()}
 // brilho de molhado: manchas compridas e pontinhos
 for(let i=0;i<9;i++){const x=-.8+r()*7,y=4+r()*(h-16),l=5+r()*12;g.strokeStyle=`rgba(226,255,244,${.2+r()*.28})`;g.lineWidth=.7+r()*.8;g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+.8,y+l*.5,x+(r()-.5),y+l);g.stroke()}
 for(let i=0;i<26;i++){g.fillStyle=`rgba(236,255,248,${.4+r()*.4})`;g.beginPath();g.arc(-1.2+r()*r()*16,r()*h,.35+r()*.45,0,TAU);g.fill()}})}
/* musgo de enfeite, folhudo e fosco: nele a mão segura. Não pode parecer com o limo, que é liso e brilha */
function musgoNaPedra(h,luz,E,sem){return pranchaDe(56,h+22,E,12,9,g=>{const r=sorte(sem*17+3),cs=['#3f6a35','#55803e','#2c5230','#6f9446'].map(lin);
 // escorridos escuros de água na pedra
 for(let i=0;i<16;i++){const x=r()*r()*30,l=h*(.3+r()*.7),q=g.createLinearGradient(0,0,0,l);q.addColorStop(0,'rgba(8,26,20,.6)');q.addColorStop(1,'rgba(8,26,20,0)');g.fillStyle=q;g.beginPath();g.roundRect(x,0,1.6+r()*3,l,1);g.fill()}
 // tufinhos de musgo, mais cheios na beirada e em cima
 const tufo=(x,y,s,k)=>{const c=cs[r()*4|0];for(let j=0;j<7;j++){const a=r()*TAU,d=r()*s,X=x+Math.cos(a)*d,Y=y+Math.sin(a)*d*.8;g.fillStyle=luzir(c,(X-x)/s*.6-.3,(Y-y)/s*.7-.4,.7,luz,k*(.75+r()*.5));g.beginPath();g.ellipse(X,Y,.7+r()*1.1,.6+r()*.8,r()*3,0,TAU);g.fill()}};
 for(let i=0;i<330;i++){const v=r()**1.25,b=r(),x=-1.8+b*b*(24-14*v),y=v*h*.96;tufo(x,y,2.1,.85+.5*(1-b))}
 for(let i=0;i<120;i++){const x=-2+r()*42*r()**.4;tufo(x,-.8+r()*2.2,2,1.45*(1-x/80))}
 // fiapos pendurados na quina e o brilho de molhado
 g.lineCap='round';for(let i=0;i<22;i++){const y=r()*h*.8,l=4+r()*9;g.strokeStyle=luzir(cs[r()*4|0],-.5,0,.8,luz,1.1);g.lineWidth=.6+r()*.7;g.beginPath();g.moveTo(-1.4+r()*2,y);g.quadraticCurveTo(-3+r()*2,y+l*.5,-2.2+r()*1.6,y+l);g.stroke()}
 for(let i=0;i<46;i++){const x=-1.6+r()*r()*20,y=r()*h*.94,l=1.4+r()*5;g.strokeStyle=`rgba(226,255,238,${.3+r()*.5})`;g.lineWidth=.3+r()*.4;g.beginPath();g.moveTo(x,y);g.lineTo(x+(r()-.5)*.5,y+l);g.stroke()}})}
/* estandarte de cortejo: pano vermelho com sol dourado e franja */
function estandarte(h,luz,E,c='#a32a26'){const W=54,H=h+14;return pranchaDe(W,H,E,W/2,h+6,g=>{vara(g,0,4,0,-h,2.8,luz,15);vara(g,-20,-h+5,20,-h+5,2.2,luz,16);
 const b=lin(c),q=g.createLinearGradient(-18,0,18,0);for(let i=0;i<=8;i++)q.addColorStop(i/8,luzir(b,Math.sin(i*1.9)*.6,-.2,.8,luz,1));g.beginPath();g.moveTo(-17,-h+6);g.lineTo(17,-h+6);g.lineTo(16,-h+48);g.lineTo(0,-h+38);g.lineTo(-16,-h+48);g.closePath();g.fillStyle=q;g.fill();g.strokeStyle=luzir(lin('#f0c04a'),0,-.3,.9,luz,1);g.lineWidth=1.4;g.stroke();
 g.fillStyle=g.strokeStyle;g.beginPath();g.arc(0,-h+22,4.6,0,TAU);g.fill();for(let i=0;i<12;i++){const a=i/12*TAU;g.beginPath();g.moveTo(Math.cos(a-.1)*6,-h+22+Math.sin(a-.1)*6);g.lineTo(Math.cos(a)*(i&1?11:9),-h+22+Math.sin(a)*(i&1?11:9));g.lineTo(Math.cos(a+.1)*6,-h+22+Math.sin(a+.1)*6);g.fill()}
 manchar(g,W,H,-W/2,-h-8,{forca:.3,cor:[40,10,12]})})}
/* a penteadeira de Dona Cascavel: espelho, flores e contas penduradas */
function penteadeira(luz,E){return pranchaDe(84,86,E,42,80,g=>{
 const ou=lin('#d9a63c');vara(g,-20,3,-20,-24,3,luz,21);vara(g,20,3,20,-24,3,luz,23);tabua(g,-28,-27,56,4.4,luz,25);tabua(g,-24,-15,48,3,luz,27,{k:.8});
 const q=g.createRadialGradient(-5,-58,2,0,-50,22);q.addColorStop(0,'#e4f2ea');q.addColorStop(.5,'#8fb0aa');q.addColorStop(1,'#2f4a4c');g.fillStyle=luzir(ou,.2,-.4,.8,luz,1.1);g.beginPath();g.ellipse(0,-50,16.5,22,0,0,TAU);g.fill();g.fillStyle=q;g.beginPath();g.ellipse(0,-50,13,18.4,0,0,TAU);g.fill();for(let i=0;i<14;i++){const a=i/14*TAU;g.fillStyle=luzir(ou,Math.cos(a)*.5,Math.sin(a)*.6,.5,luz,1.3);g.beginPath();g.arc(Math.cos(a)*15.4,-50+Math.sin(a)*20.8,1.7,0,TAU);g.fill()}
 por(g,pote(13,11,3,luz,E,{sem:4}),-19,-27);por(g,pote(10,9,2,luz,E,{sem:7,perfil:'moringa'}),20,-27);
 const r=sorte(5);for(let i=0;i<9;i++){const a=-Math.PI/2+(i-4)*.26,l=9+r()*8,x=-19+Math.cos(a)*l,y=-39+Math.sin(a)*l;g.strokeStyle=luzir(lin('#5f8a4a'),0,-.2,.9,luz,.9);g.lineWidth=.8;g.beginPath();g.moveTo(-19,-38);g.quadraticCurveTo(-19+Math.cos(a)*4,-46,x,y);g.stroke();for(let j=0;j<5;j++){const b=j/5*TAU;g.fillStyle=luzir(lin(['#d8412f','#e8a33a','#d86a90'][i%3]),Math.cos(b)*.4,Math.sin(b)*.4-.3,.7,luz,1.2);g.beginPath();g.arc(x+Math.cos(b)*1.7,y+Math.sin(b)*1.7,1.5,0,TAU);g.fill()}}
 for(const[x0,x1,b]of[[-26,2,9],[4,27,7]])caida(x0,-23,x1,-23,b,13).forEach(([x,y],i)=>{g.fillStyle=luzir(lin(['#c2352c','#f2c14e','#2f6fa8'][i%3]),-.2,-.5,.7,luz,1.2);g.beginPath();g.arc(x,y,1.5,0,TAU);g.fill()})})}
/* pele velha de cobra largada na parede: a dona da casa já cresceu */
function peleVelha(l,luz,E,sem){return pranchaDe(l+30,50,E,l/2+15,25,g=>{const n=40,p=Array.from({length:n+1},(_,i)=>{const t=i/n;return{x:mistura(-l/2,l/2,t),y:Math.sin(t*8.2+sem)*9*(1-t*.3),w:t<.62?mistura(2.4,11.5,suave(0,.62,t)):mistura(11.5,8,suave(.62,1,t))}}),b=lin('#cdbd92');
 tubo(g,p,{cor:b,luz,tiras:11,ponta:false,variar:.16,sem,k:.95});
 for(let i=5;i<n-2;i+=3){const q=p[i],a=Math.atan2(p[i+1].y-p[i-1].y,p[i+1].x-p[i-1].x),s=q.w*.28;g.save();g.translate(q.x,q.y);g.rotate(a+Math.PI/4);g.strokeStyle='rgba(96,62,38,.6)';g.lineWidth=.8;g.strokeRect(-s,-s,s*2,s*2);g.fillStyle='rgba(96,62,38,.28)';g.fillRect(-s,-s,s*2,s*2);g.restore()}
 const u=p[n],a=Math.atan2(u.y-p[n-3].y,u.x-p[n-3].x);g.save();g.translate(u.x,u.y);g.rotate(a);g.fillStyle=luzir(b,0,-.5,.8,luz,1);g.beginPath();g.moveTo(-1,-4);g.bezierCurveTo(4,-8,12,-5,14,-.6);g.bezierCurveTo(12,4,4,7,-1,4);g.fill();g.fillStyle='rgba(30,18,14,.75)';g.beginPath();g.ellipse(6.4,-2.6,1.7,1.3,.2,0,TAU);g.fill();g.restore();
 for(let i=0;i<4;i++){const v=p[0];g.fillStyle=luzir(lin('#a88f5e'),0,-.4,.8,luz,1);g.beginPath();g.ellipse(v.x-2-i*2.4,v.y,1.7,2.3-i*.3,0,0,TAU);g.fill()}
 // rasgos: por onde ela saiu
 g.globalCompositeOperation='destination-out';const r=sorte(sem*7+1);for(let i=0;i<5;i++){const q=p[8+r()*26|0];g.beginPath();g.ellipse(q.x,q.y+(r()-.5)*q.w*.7,1+r()*2.6,.6+r(),r()*3,0,TAU);g.fill()}g.globalCompositeOperation='source-over';
 g.fillStyle='#3a3230';for(const i of[10,28]){g.beginPath();g.arc(p[i].x,p[i].y-p[i].w*.38,1.1,0,TAU);g.fill()}})}
/* balde da cacimba pendurado na corda */
function balde(l,luz,E){return pranchaDe(24,l+22,E,12,l+18,g=>{corda(g,[[0,-l-18],[0,-13]],1,luz);corda(g,[[-6,-8],[0,-14],[6,-8]],.8,luz);const b=lin('#8a6444');for(let i=0;i<6;i++){const s=-1+(i+.5)/3;g.fillStyle=luzir(b,s,-.1,Math.sqrt(1-s*s),luz,1);g.beginPath();g.moveTo(-6.6+i*2.2,-9);g.lineTo(-4.4+i*2.2,-9);g.lineTo(-3.6+i*1.8,3);g.lineTo(-5.4+i*1.8,3);g.fill()}g.strokeStyle='#3a3638';g.lineWidth=1.2;for(const y of[-6,0]){g.beginPath();g.moveTo(-6.4-y*.1,y);g.lineTo(6.4+y*.1,y);g.stroke()}})}
/* canoa virada na margem */
function canoa(l,luz,E){return pranchaDe(l+16,30,E,l/2+8,24,g=>{const cs=['#7c5a3e','#8a6444','#6e4f38'].map(lin);for(let i=0;i<6;i++){const u=i/6,v=(i+1)/6,b=cs[i%3];g.fillStyle=luzir(b,0,.5-1.4*(1-u),.6,luz,.7+.4*(1-u));g.beginPath();g.moveTo(-l/2,2);g.bezierCurveTo(-l*.32,-24*(1-u),l*.32,-24*(1-u),l/2,2);g.bezierCurveTo(l*.32,-24*(1-v),-l*.32,-24*(1-v),-l/2,2);g.fill();g.strokeStyle='rgba(26,12,8,.5)';g.lineWidth=.5;g.beginPath();g.moveTo(-l/2,2);g.bezierCurveTo(-l*.32,-24*(1-u),l*.32,-24*(1-u),l/2,2);g.stroke()}
 g.fillStyle='rgba(10,6,6,.7)';g.beginPath();g.ellipse(0,2.6,l*.47,2.2,0,0,TAU);g.fill();manchar(g,l+16,30,-l/2-8,-24,{forca:.4,f:3})})}
