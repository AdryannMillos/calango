/* ===== O Caudal: centenas de caudas trançadas numa coisa só, com dois olhos d'água e, no meio, o nó que segura tudo ===== */
const CORES_DAS_CAUDAS=[['#1f9fd6','#2fc0c8','#1c5a9a'],['#a8492e','#d98a4a','#6a2416'],['#6f8a3c','#b8c46a','#3c5224'],['#8a6a4a','#d0b088','#4e3826'],['#3f7f8a','#8fd0c8','#1e4a58'],['#8a4a7a','#d08ab0','#4a2244'],['#c98a2a','#f0cc6a','#7a4a14']];
PINTA_CHEFE.caudal=()=>{
 // um rabo pintado numa curva, com anéis e ponta fina
 const rabo=(g,P,w,cs)=>{const n=26,pt=t=>{const u=1-t;return[u*u*P[0]+2*u*t*P[2]+t*t*P[4],u*u*P[1]+2*u*t*P[3]+t*t*P[5]]};g.lineCap='round';for(const[k,z]of[[0,1.7],[1,0]])for(let i=0;i<n;i++){const t=i/n,[x,y]=pt(t),[X,Y]=pt((i+1)/n),W=w*(1-t*.86);g.strokeStyle=k?(i%4===3?cs[2]:mesclaCor(cs[0],cs[1],t)):'#1b0f10';g.lineWidth=W+z;g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.stroke();if(k&&W>2){g.strokeStyle='rgba(255,255,255,.26)';g.lineWidth=W*.2;g.beginPath();g.moveTo(x-W*.12,y-W*.24);g.lineTo(X-W*.12,Y-W*.24);g.stroke()}}};
 const no=(sem,k,R,alto)=>g=>{const r=sorte(sem);g.fillStyle='#1c1420';g.beginPath();g.ellipse(0,0,R*.9,R*alto*.9,0,0,TAU);g.fill();for(let i=0;i<k;i++){const a=r()*TAU,b=a+1.6+r()*1.8,q=R*(.98-i/k*.5);rabo(g,[Math.cos(a)*q,Math.sin(a)*q*alto,Math.cos((a+b)/2)*q*1.35,Math.sin((a+b)/2)*q*1.35*alto,Math.cos(b)*q*.9,Math.sin(b)*q*.9*alto],8.4-r()*2.4,CORES_DAS_CAUDAS[r()*7|0])}};
 BI.cdNo=peca(100,96,50,48,no(5,46,33,.94),{bojo:14,brilho:.24});
 // meia-casca: abre como flor. A raiz fica em (0,0), a folha sobe
 for(const i of[0,1,2])BI['cdPet'+i]=peca(46,62,23,54,g=>{const r=sorte(20+i);for(let k=0;k<9;k++){const x=(k-4)*3.4;rabo(g,[x*.5,2,x*1.7+(r()-.5)*4,-22,x*.8+(r()-.5)*8,-46+Math.abs(k-4)*3],8-Math.abs(k-4)*.5,CORES_DAS_CAUDAS[(k*2+i*3+(r()*3|0))%7])}},{bojo:5,brilho:.24});
 BI.cdOlho=peca(22,26,11,12,g=>{enche(g,'M0-9C5-6 8 0 7 5C6 9.4 3 11 0 11C-3 11-6 9.4-7 5C-8 0-5-6 0-9Z','#0c1a26');enche(g,'M0-6.4C3.6-4 5.8 0 5.2 4.4C4.4 7.8 2 9 0 9C-2 9-4.4 7.8-5.2 4.4C-5.8 0-3.6-4 0-6.4Z',grad(g,0,-6,0,9,'#d8fbff','#4fd0e8','#1a7fb0'));g.fillStyle='#fff';g.beginPath();g.ellipse(-1.8,0,1.2,2.2,.3,0,TAU);g.fill()},{bojo:2.4,brilho:.7});
 BI.cdTubos=CORES_DAS_CAUDAS.map(([a,b,c])=>tabelaTubo([a,a,b,c,a,b],7,LB,.18));
};
const mesclaCor=(a,b,k)=>{const f=h=>[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),A=f(a),B=f(b);return`rgb(${A.map((v,i)=>v+(B[i]-v)*k|0).join()})`};
telaDe('caudal',{semSombra:()=>false,sombra:96,ate:260,raio:96,meio:22,claro:170,
 antes(g,e){if(e.modo==='investe'&&e.alvoX)alvoNoChao(g,e.alvoX,(cur.y+22)*T,30,.4+.5*(e.arma||1))},
 pinta(g,e,cx,pe){
  const n=e.modo,k=e.arma||0,t=e.ft,v=MOLE?.35:1,cy=pe-e.h/2,ab=suave(0,1,e.abre||0),re=1+Math.sin(t*.05)*.025*v,tr=k>.4?Math.sin(t*1.3)*1.2*v:0,cai=n==='cai'||n==='calma',z=e.tres?1.1:1;
  // caudas vivas em volta, como raízes na correnteza
  g.save();g.translate(cx+tr,cy);const vivas=caudasVivas(e);for(const f of[0,1])vivas.forEach((P,j)=>tuboVivo(g,f,P,BI.cdTubos[j%7]));
  // o coração aparece quando as folhas se abrem
  if(ab>.02){g.fillStyle='#120c18';g.beginPath();g.ellipse(0,0,30*z,28*z,0,0,TAU);g.fill();g.globalCompositeOperation='lighter';clareia(g,'#5fdcff',0,2,44+Math.sin(t*.12)*4,.75*ab);clareia(g,'#eafcff',0,2,18,.6*ab);g.globalCompositeOperation='source-over';LAG.no(g,0,2,t,1.12)}
  const l=[];if(ab<.98)l.push({p:BI.cdNo,x:0,y:0,sx:re*z*(1-ab*.9),sy:(2-re)*z*(1-ab*.6),a:Math.sin(t*.03)*.04*v});
  desenhaPecas(g,l);
  if(ab>.02){const q=[];for(let i=0;i<6;i++){const s=i%2?1:-1,j=i>>1,a=s*(mistura(.1,[1.9,1.35,.75][j],ab)+Math.sin(t*.05+i)*.05*v);q.push({p:BI['cdPet'+j],x:s*mistura(4,20,ab),y:mistura(20,16,ab),a,sx:s*.95*(.3+.7*ab),sy:.95,d:.4})}desenhaPecas(g,q)}
  else for(const s of[-1,1])for(const c of[1,0])bota(g,BI.cdOlho,s*12+trava((p.x-cx)*.02,-3,3),-2+trava((p.y-cy)*.015,-2,3),s*-.12,1.05*z,1.05*z*(n==='cansa'?.55:(t%240)<7?.1:1)*(1+k*.18),c);
  if(ab>.02)for(const s of[-1,1])for(const c of[1,0])bota(g,BI.cdOlho,s*(12+ab*22),-4-ab*22,s*.3*ab,.8,.8*(cai?.3:1),c);
  // choro
  if(!MOLE&&ab<.4)for(const s of[-1,1])for(let i=0;i<2;i++){const u=((t*.012+i*.5+s*.2)%1+1)%1;g.globalAlpha=1-u;g.fillStyle='#9fe8f8';g.beginPath();g.ellipse(s*13,10+u*40,1.5,2.6,0,0,TAU);g.fill()}g.globalAlpha=1;g.restore();
  return{olho:[cx+12,cy-4],boca:[cx,cy+10],topo:[cx,cy-46],sinal:[cx,cy-34]}
 },brilho(g,e){const cx=e.x+e.w/2,cy=e.y+e.h/2,a=e.abre||0;if(a>.2)clareia(g,'#6fe4ff',cx,cy,70,.6*a);else for(const s of[-1,1])clareia(g,'#5fd0f0',cx+s*12,cy-2,16,.5)}
});
SOLTO.caudona=(g,q,x,y,t)=>{const cx=x+q.w/2,b=y+q.h;if(q.t<q.n){const k=q.t/q.n;alvoNoChao(g,cx,b,8+14*k,.4+.6*k);if(!MOLE){g.globalAlpha=.2+.4*k;g.fillStyle='#0c1826';g.beginPath();g.ellipse(cx,cur.y*T+14,18+8*k,6,0,0,TAU);g.fill();g.globalAlpha=1}return}
 const d=Math.min(1,(q.t-q.n+1)/5),s=suave(q.n+24,q.n+44,q.t),Y=mistura(cur.y*T-20,b,d*(1-s));const P=[],top=cur.y*T-24,w=q.t<q.n+14&&!MOLE?Math.sin(q.t*2)*1.2:0;for(let i=0;i<=15;i++){const u=i/15;P.push({x:cx+w*u+Math.sin(u*5+q.x)*(3-u*3),y:mistura(top,Y,u),w:32*(1-u*.62)})}if(Y<top+20)return;const tb=BI.cdTubos[(q.x*7|0)%7];tuboVivo(g,0,P,tb);tuboVivo(g,1,P,tb)};
SOLTO.varrida=(g,q,x,y,t)=>{const d=q.d,b=y+q.h;if(q.t<=20){const X=d>0?ARENA.x0:ARENA.x1;g.globalAlpha=.4+.5*q.t/20;g.fillStyle='#ff6a3a';for(let i=0;i<3;i++){g.beginPath();g.moveTo(X+d*(12+i*12),b-16);g.lineTo(X+d*(21+i*12),b-10);g.lineTo(X+d*(12+i*12),b-4);g.fill()}g.globalAlpha=1}const P=[],n=16,ponta=d>0?x+q.w:x;for(let i=0;i<=n;i++){const u=i/n;P.push({x:ponta-d*u*230,y:b-9+Math.sin(t*.3-u*7)*(MOLE?0:3)*(1-u*.4)-u*3,w:3+u*17})}const l=P.reverse();tuboVivo(g,0,l,BI.cdTubos[0]);tuboVivo(g,1,l,BI.cdTubos[0])};
SOLTO.lagrima=(g,q,x,y)=>{const cx=x+q.w/2,b=chaoEm(cx,y);if(b<1e5)alvoNoChao(g,cx,b,9,.35+.5*Math.min(1,q.t/40));const z=Math.min(1,q.t/22);for(const[c,o]of[['#10202c',1.2],['#7fdcf0',0]]){g.fillStyle=c;g.beginPath();g.moveTo(cx,y-3*z-o*1.6);g.bezierCurveTo(cx+(6+o)*z,y+5,cx+(6+o)*z,y+13*z+o,cx,y+13*z+o);g.bezierCurveTo(cx-(6+o)*z,y+13*z+o,cx-(6+o)*z,y+5,cx,y-3*z-o*1.6);g.fill()}g.fillStyle='#f4feff';g.beginPath();g.ellipse(cx-1.8,y+8*z,1.2,2.2,.3,0,TAU);g.fill()};
SOLTO.ondona=(g,q,x,y,t)=>{const d=q.d,b=y+q.h,k=Math.min(1,q.t/16),cx=x+q.w/2,h=36*k;g.save();g.translate(cx,b);g.scale(d,1);const F=(o)=>{g.beginPath();g.moveTo(-34-o,2);g.bezierCurveTo(-20,-4,-14,-h*.8-o,4,-h-o);g.bezierCurveTo(16+o,-h-o,21+o,-h*.6,14+o,-h*.36);g.bezierCurveTo(12,-h*.62,2,-h*.6,4,-h*.3);g.bezierCurveTo(6,-h*.1,14,0,22+o,2);g.closePath()};g.fillStyle='#10202c';F(1.4);g.fill();g.fillStyle=grad(g,0,-h,0,2,'#bff4fb','#4fb8d8','#1f6a98');F(0);g.fill();g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=1.6;g.lineCap='round';g.beginPath();g.moveTo(-18,-h*.42);g.quadraticCurveTo(-8,-h*.9,5,-h*.94);g.quadraticCurveTo(15,-h*.92,16,-h*.6);g.stroke();g.fillStyle='#fff';for(let i=0;i<6;i++){g.beginPath();g.arc(6+Math.sin(t*.2+i*2)*9,-h+Math.cos(t*.25+i*1.7)*4,1.4+(i%3)*.6,0,TAU);g.fill()}g.restore()};
/* ===== O Medo: a silhueta dele, feita de breu ===== */
PINTA_CHEFE.medo=()=>{};
const POSE_MEDO=e=>{const m=e.mt,k=e.arma||0,n=e.modo,L=e.k>2?.8:1;if(n==='golpe')return k>0?[(e.vez||0)%2?'golpeB':'golpeA',1+k*1.4,{}]:[(e.vez||0)%2?'golpeB':'golpeA',Math.min(13.5,3+(m-(e.dois?15:18))*.9),{}];if(n==='corre')return k>0?['pousa',3,{}]:Math.abs(e.vx)>2?['dash',5,{}]:['parado',e.ft,{}];if(n==='salto')return e.ar?(e.vy<0?['sobe',e.ft,{}]:['golpeBaixo',7,{ar:1}]):['pousa',2,{}];if(n==='faiscas')return['solta',k>0?4:9,{}];if(n==='urra'||n==='vence')return['golpeCima',6,{}];if(n==='cansa'||n==='tonta')return['pousa',3,{}];if(n==='cai'||n==='calma')return['parado',e.ft,{}];if(!e.onGround)return[e.vy<0?'sobe':'cai',e.ft,{}];return Math.abs(e.vx)>.5?['corre',e.ft,{fase:e.fase}]:['parado',e.ft,{}]};
telaDe('medo',{semSombra:e=>(e.sumida||0)>.5,sombra:30,ate:240,raio:104,meio:22,claro:92,pinta(g,e,cx,pe){
 const k=e.k*(e.modo==='cai'||e.modo==='calma'?1:1.02),n=e.modo,t=e.ft,vis=1-(e.sumida||0),d=e.dir,h=26*k;if(vis<=.02)return{olho:[cx,pe-h]};const[nome,u,o]=POSE_MEDO(e),q=poseDe(nome,u,o),R=Math.min(110,48*k);
 g.globalAlpha=vis;if(!MOLE)for(let i=0;i<7;i++){const w=(t*.012+i/7)%1,x=cx+Math.sin(i*2.4+t*.03)*10*k,y=pe-w*34*k;const G=g.createRadialGradient(x,y,0,x,y,12*k);G.addColorStop(0,`rgba(16,8,30,${.42*(1-w)*vis})`);G.addColorStop(1,'rgba(16,8,30,0)');g.fillStyle=G;g.fillRect(x-12*k,y-12*k,24*k,24*k)}
 chapado(g,cx,pe-15*k,R,'#160e24',.93,z=>{z.save();z.translate(cx,pe);z.scale(k,k);calango(z,0,0,d,{pose:q,t,traje:'cangaceiro',arma:'fosforo',cauda:true,garras:true,puxa:0});z.restore()});g.globalAlpha=1;
 const ex=cx+d*(8+(q.hx||0)+Math.sin((q.tr||0)*.45+(q.ca||0))*4)*k,ey=pe-(24.6-(q.hy||0))*k;
 if(n==='golpe'&&e.atinge)riscoVivo(g,cx+d*3*k,pe-13*k,d,'s',!!((e.vez||0)%2),.3,'espinho',false,k);
 if(n==='corre'&&Math.abs(e.vx)>3)riscos(g,cx,pe-13*k,d>0?0:Math.PI,.9);
 return{olho:[ex,ey],boca:[ex+d*6*k,ey+4*k],topo:[cx,pe-36*k]}
},depois(g,e,cx,pe,r){if((e.sumida||0)>.5||!r.olho)return;const[x,y]=r.olho,k=e.k,pisca=(e.ft%170)<6?.15:1;g.globalCompositeOperation='lighter';clareia(g,e.modo==='calma'?'#8fe0f0':'#ff5a6a',x,y,8*k,.7);g.globalCompositeOperation='source-over';g.fillStyle=e.modo==='calma'?'#dffaff':'#ffd8d8';g.beginPath();g.ellipse(x,y,1.7*k,1.9*k*pisca,0,0,TAU);g.fill()}});
SOLTO.sombra=(g,q,x,y)=>{const cx=x+q.w/2,cy=y+q.h/2,a=Math.atan2(q.vy,q.vx);g.save();g.translate(cx,cy);g.rotate(a);for(const[c,s]of[['#ff5a6a',7],['#160e24',5.8],['#3a2a5a',3]]){g.fillStyle=c;g.beginPath();g.moveTo(s,0);g.quadraticCurveTo(s*.6,s*.9,-s*.4,s*.7);g.quadraticCurveTo(-s*1.6,Math.sin(q.t*.8)*s*.5,-s*2.6,0);g.quadraticCurveTo(-s*1.5,-s*.6,-s*.4,-s*.7);g.quadraticCurveTo(s*.6,-s*.9,s,0);g.fill()}g.restore()};
