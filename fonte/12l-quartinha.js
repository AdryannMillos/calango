/* ---------- a quartinha de barro, os goles, e ele bebendo ---------- */
let PQ=null,PG=null;
/* fase 0 é só o contorno, fase 1 é só a tinta, sem fase são os dois */
function pintaQuartinha(g,x,y,a=0,s=1,fase){
 PQ=PQ||new Path2D('M-2.8-9L2.8-9L2.2-6.4C7-5 7.4 1.6 3.6 4.8L-3.6 4.8C-7.4 1.6-7-5-2.2-6.4Z');
 g.save();g.translate(x,y);g.rotate(a);g.scale(s,s);g.lineJoin='round';if(fase!==1){g.strokeStyle=TINTA_;g.lineWidth=2.4;g.stroke(PQ)}
 if(fase!==0){const q=g.createLinearGradient(-6,0,6,0);q.addColorStop(0,'#8e3f22');q.addColorStop(.4,'#dd8152');q.addColorStop(1,'#8a3b20');g.fillStyle=q;g.fill(PQ);g.strokeStyle='#f7e8c6';g.lineWidth=.8;g.beginPath();g.moveTo(-5.4,-1.6);g.quadraticCurveTo(0,.4,5.4,-1.6);g.stroke();g.fillStyle='#f7e8c6';for(const d of[-3,0,3]){g.beginPath();g.arc(d,1.6-Math.abs(d)*.1,.7,0,TAU);g.fill()}g.fillStyle='#4a1d10';g.fillRect(-2.2,-9,4.4,1)}
 g.restore();
}
/* um gole: cheio é azul; gasto fica o lugar dele */
function pintaGota(g,x,y,s=1,cheia=true){
 PG=PG||new Path2D('M0-4.6C2.4-1.4 3.2 0 3.2 1.4A3.2 3.2 0 0 1-3.2 1.4C-3.2 0-2.4-1.4 0-4.6Z');
 g.save();g.translate(x,y);g.scale(s,s);g.lineJoin='round';g.strokeStyle=TINTA_;g.lineWidth=1.8;g.stroke(PG);
 if(cheia){g.fillStyle='#54c4e4';g.fill(PG);g.fillStyle='#d8f6ff';g.beginPath();g.ellipse(-1.1,1.2,.7,1.2,.3,0,TAU);g.fill()}else{g.fillStyle='rgba(20,12,14,.7)';g.fill(PG);g.strokeStyle='rgba(216,232,236,.55)';g.lineWidth=.6;g.stroke(PG)}g.restore();
}
/* levanta a quartinha com as duas mãos, encosta na boca, joga a cabeça para trás e engole */
const viraGole=u=>suave(9,18,u)*(1-suave(37,46,u));
function poseBebe(u){
 const k=suave(0,10,u),v=viraGole(u),b=Math.sin((u-14)*.62)*.32*v;
 return pose({hx:-.7*v,hy:.25-.55*v+b*.5,tr:.03-.13*v,ca:.03-.34*v-b*.12,nx:-3.3,fx:3.3,mx:mistura(4,10,k),my:mistura(5.4,-2.6,k)-1.4*v+b*.4,kx:mistura(1.4,7.4,k),ky:mistura(5,-2.4,k)-2.6*v+b*.4,ab:1,ra:Math.PI-.5+Math.sin(u*.24)*.14,rc:.08,ro:1.6,lx:-.5,ly:1});
}
/* quanto mais ele bebe, mais o fundo dela sobe */
const levaQuartinha=u=>(g,f,x,y)=>{const v=viraGole(u),z=suave(16,33,u);pintaQuartinha(g,x+mistura(1.4,3.1-z*.5,v),y+mistura(-1.6,-2.6-z*1.5,v),mistura(.1,-1.6-z*.42,v),.82,f)};
/* uns pingos escapam do queixo; quando a água desce, um frescor sobe em volta dele */
function desenhaGole(g,a){
 const[x,y]=ip(p,a),cx=x+p.w/2,cy=y+p.h;
 if(p.goleT>15&&vis.nome==='bebe'){const piso=Math.min(apoio(cx+p.face*9,cy-2),cy+60),u=p.goleT+a;for(let i=0;i<4;i++){const t=u-17-i*6;if(t<0)continue;const Y=cy-22+.3*t+.15*t*t;if(Y<piso-1)pintaGota(g,cx+p.face*(8.6+(i%2)*1.4+t*.05),Y,.46+.08*(i%2),true)}}
 if(p.guizo&&p.goleT>0){const u=(p.goleT+a)%16/16;g.globalAlpha=(1-u)*.5;g.strokeStyle='#ffe0a0';g.lineWidth=1.2;for(const s of[-1,1]){g.beginPath();g.arc(cx,cy-8,10+u*(RECUA-14),s>0?-.55:Math.PI-.55,s>0?.35:Math.PI+.35);g.stroke()}g.globalAlpha=1}
 if(p.novaT>0){const u=1-(p.novaT-a)/26,al=u<.25?u*4:1-(u-.25)/.75;g.globalAlpha=Math.max(0,al)*.85;g.strokeStyle='#bfeefc';g.lineWidth=1.6*(1-u)+.4;g.beginPath();g.ellipse(cx,cy-12,8+u*17,10+u*15,0,0,TAU);g.stroke();
  if(!MOLE)for(let i=0;i<6;i++){const w=i/6*TAU+.4;pintaGota(g,cx+Math.cos(w)*(9+u*5),cy-6-Math.abs(Math.sin(w))*8-u*(20+i%3*6),.5*(1-u*.5),true)}g.globalAlpha=1}
}
