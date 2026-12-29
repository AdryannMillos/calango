/* ===== Perna Cabeluda: coxa, canela e pé. O resto ninguém sabe onde foi parar ===== */
PINTA_CHEFE.perna=()=>{
 const pele=(g,x0=-20,x1=22)=>grad(g,x0,0,x1,0,'#7a5a44','#c49a74','#e0b88c','#8a6448'),pelo=['#22120e','#3a2018','#160b0a'];
 // os pelos que passam do contorno: [x, y, lado]
 const fora=(g,l)=>{const r=sorte(8);g.strokeStyle=TINTA_;g.lineCap='round';for(const[x,y,s]of l){g.lineWidth=.8+r()*.6;g.beginPath();g.moveTo(x-s*1.5,y);g.quadraticCurveTo(x+s*3.6,y+1,x+s*(4.6+r()*3),y+5+r()*3);g.stroke()}};
 const fileira=(y0,y1,n,xe,xd)=>{const l=[];for(let i=0;i<n;i++){const u=i/(n-1),y=mistura(y0,y1,u);l.push([xe(u),y,-1],[xd(u),y+2,1])}return l};
 BI.pcPe=peca(70,40,24,14,g=>{const d='M-15 17C-18 10-14 3-10-4L10-5C15 1 26 4 34 7C41 9 43 15 38 18L-11 18C-14 18-15 18-15 17Z';enche(g,d,pele(g));g.save();g.clip(new Path2D(d));risca(g,'M1-2C4 4 10 7 18 9','rgba(80,44,30,.5)',1.2);pelame(g,46,9,-8,24,-5,9,pelo,5,.7,1);g.restore();for(const[x,y,r]of[[38,13.4,4.6],[31.6,15,3.4],[26,15.8,2.8]]){vv(g,x,y,r,r*.92,'#d8ac82');vv(g,x+r*.42,y-r*.3,r*.5,r*.42,'#6a5a3a')}},{bojo:5,brilho:.24,grao:.2});
 BI.pcCan=peca(60,84,32,72,g=>{const d='M-9 4C-10-4-12-10-13-17C-24-27-23-42-21-46C-19-55-13-60-8-63L17-61C18-52 16-48 15-44C14-32 10-18 10-5L9 4Z';fora(g,fileira(-56,-8,13,u=>mistura(-19,-13,u)-Math.sin(u*2.6)*2.4,u=>mistura(15,10,u)));enche(g,d,pele(g,-22,18));g.save();g.clip(new Path2D(d));risca(g,'M-18-44C-14-32-12-22-10-10','rgba(80,44,30,.45)',2);pelame(g,170,5,-24,18,-58,2,pelo,7,.8,-1);g.restore()},{bojo:7,brilho:.22,grao:.2});
 BI.pcCox=peca(66,76,32,58,g=>{const d='M-13 6C-17-4-16-10-17-22C-22-32-24-40-24-46C-17-54 13-54 20-46C21-30 18-18 16-9C18-4 17 4 14 8C6 13-8 13-13 6Z';fora(g,fileira(-40,-6,9,u=>mistura(-23,-16,u),u=>mistura(20,16,u)));enche(g,d,pele(g,-24,20));g.save();g.clip(new Path2D(d));risca(g,'M6-3C11-6 15-3 14 3C11 7 6 6 5 2','rgba(80,44,30,.7)',1.4);pelame(g,150,7,-24,20,-44,-4,pelo,7,.8,-1);g.restore();vv(g,-2,-46.6,21,6.2,'#e8b896');vv(g,-2,-46.6,18,4.8,'#a03a34');vv(g,-1,-46.8,6.6,2.8,'#f6ecd8');vv(g,-1,-46.8,3,1.2,'#c89a80')},{bojo:7,brilho:.22,grao:.2});
};
telaDe('perna',{sombra:60,ate:300,raio:86,meio:48,claro:120,semSombra:e=>e.alto,pinta(g,e,cx,pe){
 if(e.alto)return{olho:[cx,pe]};
 const n=e.modo,m=e.mt,d=e.dir,t=e.ft,v=MOLE?.35:1,ar=!e.onGround,volta_=n==='volta'&&Math.abs(e.vx)>.2,chuta=n==='chute'&&!e.arma&&m<50;
 const q=amacia(e,dobraPerna(e,v),chuta?.62:ar?.3:.34),hop=volta_?Math.abs(Math.sin(e.fase*1.4))*12:0,l=[];
 const ax=q.ax,ay=q.ay,jx=ax+Math.sin(q.a1)*57,jy=ay-Math.cos(q.a1)*57;
 g.save();g.translate(cx,pe-hop+.6);g.scale(d*PERNA_K,PERNA_K);if(n==='tonta')g.rotate(Math.sin(t*.12)*.1*v);
 l.push({p:BI.pcPe,x:ax,y:ay,a:q.af,d:.4},{p:BI.pcCan,x:ax,y:ay,a:q.a1},{p:BI.pcCox,x:jx,y:jy,a:q.a2});desenhaPecas(g,l);g.restore();
 const tx=cx+d*.8*(jx+Math.sin(q.a2)*46),ty=pe-hop+.8*(jy-Math.cos(q.a2)*46);
 if(chuta&&m<46&&m>24){g.save();g.translate(cx-d*6,pe-58);g.scale(d,1);for(let i=0;i<3;i++)meiaLua(g,62-i*7,6,-.25,1.15-i*.14,[[1,'#e0b88c',.45],[.62,'#fff4d8',.95]],1);g.restore()}
 if(ar&&Math.abs(e.vy)>4)riscos(g,cx,pe-50,Math.atan2(e.vy,e.vx||.01),.9);
 return{olho:[tx,ty-6],boca:[cx+d*14,pe-14],topo:[tx,ty-12],sinal:n==='sapateia'?[cx+d*26,pe-20]:n==='chute'?[cx+d*20,pe-54]:[tx,ty-10]};
}});
/* ===== Quibungo: corcunda de pelo duro, cara ranzinza na frente e uma boca enorme nas costas ===== */
PINTA_CHEFE.quibungo=()=>{const pelo=['#1a0e0c','#6a4c3c','#2c1a16','#46302a'],osso='#e8dcc0';
 BI.qbCorpo=peca(164,120,82,112,g=>{const d='M-60-20C-74-42-70-78-34-100C-6-116 30-110 46-88C58-80 66-68 63-50C60-34 52-22 38-16C14-8-22-8-60-20Z',r=sorte(3);g.strokeStyle=TINTA_;g.lineCap='round';for(let i=0;i<30;i++){const u=i/29,a=Math.PI*(1.02+u*.9),x=-6+Math.cos(a)*62,y=-52+Math.sin(a)*56;g.lineWidth=1+r();g.beginPath();g.moveTo(x*.96,y*.98);g.lineTo(x+Math.cos(a)*5+(r()-.5)*5,y+Math.sin(a)*5);g.stroke()}
  enche(g,d,grad(g,-40,-100,40,0,'#5a4238','#33231f','#1a100f'));g.save();g.clip(new Path2D(d));pelame(g,760,7,-72,66,-112,-8,pelo,10,1,-1);g.restore()},{bojo:12,brilho:.16,grao:.35});
 BI.qbPata=peca(40,46,18,36,g=>{const d='M-13-32C-16-18-15-8-13 0L15 0C16-8 15-18 14-32Z';enche(g,d,grad(g,-14,0,15,0,'#46322a','#2c1c18','#1a100f'));g.save();g.clip(new Path2D(d));pelame(g,90,4,-16,16,-34,-3,pelo,8,1,1);g.restore();for(let i=0;i<3;i++)enche(g,`M${-8+i*8} -5L${-4.6+i*8} 4.6L${-1+i*8} -5Z`,osso)},{bojo:5,brilho:.16,grao:.3});
 BI.qbCab=peca(60,60,18,34,g=>{enche(g,'M-6-9L-10-27L5-15Z','#2a1a17');enche(g,'M-5-11L-8-22L2-14Z','#6a3a34');const d='M-9-11C2-20 24-14 31 0C35 9 31 15 22 17C8 18-7 12-9-11Z';enche(g,d,grad(g,4,-16,26,18,'#6a4e40','#3a2822','#241613'));g.save();g.clip(new Path2D(d));pelame(g,80,12,-9,14,-18,12,pelo,6,.9,1);g.restore();
  for(const[x,y,a,b]of[[15,-2,3.8,3.3],[26,-1,2.7,2.6]]){vv(g,x,y,a+.9,b+.9,TINTA_);vv(g,x,y,a,b,'#ffd23a');vv(g,x+1,y+.3,1.2,b*.72,TINTA_)}risca(g,'M8-9L21-3.6M32-6L24-2.6',TINTA_,2.6);vv(g,31,7,3.2,2.4,TINTA_);risca(g,'M8 14C14 11 24 13 30 14',TINTA_,1.6);enche(g,'M12 12L14 18.6L16.6 12ZM22 12.6L24.4 18.4L26.6 12.4Z','#f0e6cc')},{bojo:7,brilho:.2,grao:.3});
 BI.qbQue=peca(40,24,10,6,g=>{enche(g,'M-6-1C2 3 12 3 20 0C22 6 16 12 8 12C0 12-6 7-6-1Z',grad(g,0,-1,0,12,'#4a352c','#241613'));for(const x of[2,8,14])enche(g,`M${x-2} 1.6L${x} -4L${x+2} 1.6Z`,'#f0e6cc')},{bojo:3,brilho:.2,grao:.3});
 BI.qbBoca=peca(100,66,50,33,g=>{enche(g,'M-44 8C-40-18-14-30 12-26C32-24 46-12 44 2C40 20 14 28-12 26C-32 24-46 18-44 8Z','#8a3230');enche(g,'M-38 7C-34-13-12-23 11-20C29-18 40-9 38 2C34 15 12 21-11 20C-28 18-40 14-38 7Z','#2a0608');enche(g,'M-24 14C-14 2 14 0 26 8C22 16 6 19-9 18C-18 17-24 16-24 14Z','#c4423e');risca(g,'M-8 13C2 8 12 8 18 10','#7a1e20',1.2);for(let i=0;i<8;i++){const u=i/7,x=-33+u*66,y=mistura(-2,-6,u)-Math.sin(u*3.1)*13.6;enche(g,`M${x-4} ${y-3}L${x+.6} ${y+9}L${x+4.6} ${y-3}Z`,'#f6ecd0')}for(let i=0;i<7;i++){const u=i/6,x=-29+u*58,y=mistura(13,9,u)+Math.sin(u*3.1)*7.4;enche(g,`M${x-4} ${y+3}L${x-.4} ${y-8}L${x+4} ${y+3}Z`,'#e8d8b4')}},{bojo:4,brilho:.4});
};
telaDe('quibungo',{sombra:128,ate:220,raio:100,meio:42,claro:132,pinta(g,e,cx,pe){
 const n=e.modo,m=e.mt,d=e.dir,k=e.arma||0,t=e.ft,v=MOLE?.35:1,ar=!e.onGround&&n==='pulo',ab=e.abre||0,corre=n==='corre'&&!k&&Math.abs(e.vx)>2,anda=Math.abs(e.vx)>.25&&e.onGround,W=e.fase*(corre?5:2.6),R=Math.sin(t*(n==='cansa'?.16:.055))*v,golpeou=n==='morde'&&!k,dorme=n==='calma',de=n==='tonta',gordo=n==='engasga'?1+.13*Math.abs(Math.sin(m*.42)):1;
 const alvo={tr:n==='engole'?.17*ab+.06*k:n==='morde'?(golpeou?.16:-.13*k):n==='corre'?.07*k+(corre?.12:0):n==='cospe'?-.1*k:n==='pulo'?(ar?-.12:.06*k):de?.1:0,y:n==='cansa'?3:de?9:dorme?10:n==='pulo'&&!ar?8*k:n==='engole'?3*ab:n==='cai'?8:0,ca:n==='morde'?(golpeou?.22:-.34*k):n==='corre'?.5*Math.max(k,corre?1:0):n==='engole'?.42*ab:n==='cospe'?-.42*k:n==='urra'||n==='vence'?-.4:n==='cansa'||de?.32:dorme?.44:0,qu:n==='morde'?(golpeou?0:.62*k):n==='cospe'?.5:n==='urra'||n==='vence'||n==='cai'?.6:n==='cansa'?.22+.1*R:de?.34:0,pt:ar?1:0};
 const q=amacia(e,alvo,golpeou?.6:.24),gal=corre?Math.sin(W)*.07:0,yb=q.y+R*(n==='cansa'?1.6:.8)+(anda?-Math.abs(Math.sin(W))*2:0),l=[],G=(x,y)=>{const a=q.tr+gal+(de?Math.sin(t*.12)*.05*v:0),X=x,Y=y+14,c=Math.cos(a),s=Math.sin(a);return[X*c-Y*s,X*s+Y*c-14+yb]},A=q.tr+gal+(de?Math.sin(t*.12)*.05*v:0);
 const pata=(x,f,s)=>({p:BI.qbPata,x:x+(anda?Math.cos(W+f)*(corre?11:6):0)+q.pt*(x>0?10:-8),y:-(anda?Math.max(0,Math.sin(W+f))*(corre?9:4):0)-q.pt*4,a:(anda?Math.cos(W+f)*.24:0)+q.pt*(x>0?-.5:.5),sx:s,sy:s*(1-Math.min(.36,Math.max(0,yb)*.034))});
 g.save();g.translate(cx,pe+.8);g.scale(d*.8,.8);
 l.push(pata(-26,2.6,.92),pata(44,.4,.92));const[bx,by]=G(0,0);l.push({p:BI.qbCorpo,x:bx,y:by,a:A,sx:gordo,sy:gordo,d:.6});
 // a boca das costas: fechada é um corte com dente; aberta, engole
 const[ox,oy]=G(-24*gordo,-78*gordo),aa=ab>0?ab:dorme?.12+.1*Math.max(0,Math.sin(t*.05)):.1;l.push({p:BI.qbBoca,x:ox,y:oy,a:A-.36,sx:.74+.26*aa,sy:Math.max(.14,aa)*(n==='engole'&&ab>=1?1+.07*Math.sin(t*.7)*v:1)});
 const[hx,hy]=G(48,-62),ca=A+q.ca+(anda?Math.sin(W*2)*.04:0);l.push({p:BI.qbQue,x:hx+6*Math.cos(ca)-13*Math.sin(ca),y:hy+6*Math.sin(ca)+13*Math.cos(ca),a:ca+q.qu*.8},{p:BI.qbCab,x:hx,y:hy,a:ca,d:.6},pata(-40,5.6,1.04),pata(30,3.4,1.04));
 desenhaPecas(g,l);
 if(ab>.5&&n!=='engasga'){g.globalCompositeOperation='lighter';clareia(g,'#ff5a3a',ox,oy,44,.42*ab);g.globalCompositeOperation='source-over'}
 g.restore();const P=(x,y)=>[cx+d*.8*x,pe+.8*y];
 if(de)for(let i=0;i<3;i++){const u=(t*.012+i/3)%1,[sx,sy]=P(ox,oy);g.globalAlpha=.5*(1-u);vv(g,sx-d*u*10+Math.sin(u*7+i)*4,sy-8-u*40,3+u*8,3+u*7,'#8a7a72');g.globalAlpha=1}
 if(golpeou&&m>26&&m<44){g.save();g.translate(cx+d*32,pe-36);g.scale(d,1);for(let i=0;i<3;i++)meiaLua(g,36-i*6,4.6,-1.1,1-i*.12,[[1,'#ff9a6a',.5],[.62,'#fff4d8',1]],1);g.restore()}
 const o=P(hx+16*Math.cos(ca),hy-6),b=P(hx+28,hy+14);
 return{olho:o,boca:b,topo:P(hx,hy-40),sinal:n==='engole'?P(ox,oy-30):[o[0],o[1]-16]};
 },
 // as bombinhas da festa, esperando no lugar delas
 depois(g,e){if(e.modo==='calma'||e.modo==='volta'||e.modo==='cai')return;for(let i=0;i<BOMBAS.length;i++){const s=e.bombas[i],b=BOMBAS[i],k=s>0?Math.max(0,1-s/24):1;if(k<=0)continue;const y=b.y-8+(MOLE?0:Math.sin(e.ft*.06+i*2)*1.4);g.globalAlpha=k;g.globalCompositeOperation='lighter';clareia(g,'#ffcf6a',b.x,y,24*k,.55*k);g.globalCompositeOperation='source-over';g.globalAlpha=k;bombinhaDe(g,b.x,y,.16,1.25,0,e.ft);g.globalAlpha=1;if((e.ft+i*40)%130<9)aviso(g,b.x+3,y-5,.86)}},
 luz:e=>[[e.x+e.w/2,e.y+e.h/2,132,.62],...(e.modo==='calma'?[]:BOMBAS.map(b=>[b.x,b.y-8,34,.6]))]
});
SOLTO.bombinha=(g,q,x,y)=>{const cx=x+q.w/2,cy=y+q.h/2;g.globalCompositeOperation='lighter';clareia(g,'#ffb03a',cx,cy,20,.5);g.globalCompositeOperation='source-over';bombinhaDe(g,cx,cy,q.a,1.25,1,q.t)};
SOLTO.osso=(g,q,x,y)=>{g.save();g.translate(x+q.w/2,y+q.h/2);g.rotate(q.t*.24*Math.sign(q.vx||1));for(const[c,w]of[[TINTA_,1.3],['#efe4c8',0]]){g.fillStyle=c;g.beginPath();g.roundRect(-6-w,-1.5-w,12+w*2,3+w*2,1.4);for(const[a,b]of[[-6,-2],[-6,2],[6,-2],[6,2]]){g.moveTo(a+2.4+w,b);g.arc(a,b,2.4+w,0,TAU)}g.fill()}g.restore()};
