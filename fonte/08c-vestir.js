/* ---------- veste as salas novas: a planta diz o que vai onde, e cada clima arruma a casa do seu jeito ---------- */
const DENTRO=new Set(['gruta','forno','ocre','azul','barragem','casarao']);
for(const r of salas)if(!ROCHA[r.id])ROCHA[r.id]=r.rocha||{dourada:'barro',poente:'granito',luar:'granito',aurora:'granito',gruta:'calcario',forno:'barro',branca:'seca',vazante:'lama',mata:'humus',inverno:'barro',subida:'granito',encanto:'humus',ocre:'arenito',azul:'lavada',barragem:'cimento',casarao:'tijolo',noite:{vila:'barro',caatinga:'seca',acude:'lama',engenho:'humus'}[r.regiao]}[r.clima];
Object.assign(FIRME,{
 branca:{corte:3.4,pinga:6,fundo:[10,64],borda:{k:.26,l:2.2,cor:[1.1,.92,.66]}},vazante:{corte:3.2,pinga:6,fundo:[10,60],borda:{k:.3,l:2.2,cor:[1,.78,.42]}},
 noite:{corte:2.6,pinga:5,fundo:[8,42],borda:{k:.56,l:2.3,cor:[.62,.44,.6]}},mata:{corte:2.8,pinga:5,fundo:[8,44],borda:{k:.5,l:2.3,cor:[.52,.74,.36]}},
 ocre:{corte:2.4,pinga:4.5,fundo:[6,34],borda:{k:.66,l:2.5,cor:[.76,.44,.22]}},azul:{corte:2.4,pinga:4.5,fundo:[6,34],borda:{k:.74,l:2.5,cor:[.26,.6,.64]}},
 barragem:{corte:2.4,pinga:4.5,fundo:[6,36],borda:{k:.66,l:2.4,cor:[.44,.54,.5]}},casarao:{corte:2.6,pinga:4,fundo:[6,36],borda:{k:.64,l:2.4,cor:[.74,.46,.42]}}});
/* o miolo da pedra, onde a luz não chega */
const BREU={gruta:[.004,.008,.012],azul:[.002,.011,.018],barragem:[.006,.01,.012],ocre:[.014,.007,.004],casarao:[.012,.006,.01],mata:[.005,.011,.006],noite:[.01,.006,.014]},SOMBRA_DE={gruta:'#02060a',azul:'#010a12',barragem:'#03080a',ocre:'#0a0402',casarao:'#0a0408',forno:'#0a0302'};
/* a cor do clarão que vem de cada lugar, quando se olha para ele por uma abertura */
const CLARAO={dourada:[255,214,150],poente:[255,170,128],luar:[168,192,255],aurora:[255,206,190],branca:[255,240,208],vazante:[255,224,150],noite:[190,140,210],mata:[190,236,150],gruta:[130,180,172],ocre:[226,150,90],azul:[110,216,232],barragem:[150,190,188],forno:[255,150,76],casarao:[184,150,220]};
/* a prateleira que não é pedra: tábua no meio de gente, galho na mata */
const PISO_DE={dourada:'tabua',forno:'tabua',casarao:'tabua',mata:'galho',encanto:'galho',vazante:'tabua'};
for(const r of salas)if(!MONTA[r.id]){r.nova=1;r.pisa=r.pisa||PISO_DE[r.clima]||(r.clima==='noite'&&r.regiao!=='caatinga'?'tabua':'');if(r.pisa)SEM_LAJE.add(r.id);if(r.clima==='forno')COM_PAREDE.add(r.id)}
/* quanto de ar fica entre a gente e o enfeite, em cada clima */
const AR_LONGE={dourada:.26,poente:.4,luar:.42,aurora:.36,branca:.3,vazante:.3,noite:.34,mata:.32,gruta:.3,ocre:.26,azul:.34,barragem:.28,forno:.24,casarao:.24};
const MATO_DE={dourada:{passo:11,frente:.4},branca:{passo:12,cores:['#d8c9a0','#c4b288','#e6dab4','#a89870'],alt:[4,11]},vazante:{passo:9,cores:['#8d8c4a','#a89a50','#6f7f3e','#c0a860'],alt:[6,15]},noite:{passo:12,cores:['#6f5f70','#80705e','#574a62','#8f7c74'],alt:[4,11]},mata:{passo:7,cores:['#5f9a4a','#79b452','#3f7a3a','#90c462'],alt:[5,14]},poente:{passo:13,cores:['#b99a68','#9a7c54','#cdb07a','#7d6a48']},luar:{passo:14,cores:['#8f8a78','#77705e','#a59c84']},aurora:{passo:14,alt:[4,9],cores:['#b9a07c','#94805f','#d2bb90','#7f6d54']}};
/* ===== objetos que só as salas novas usam ===== */
function chamine(h,luz,E,sem){return pe(40,h+20,E,g=>{g.fillStyle=rolico(g,luz,'#a4603e',-11,11);g.beginPath();g.moveTo(-12,4);g.lineTo(-9,-h);g.lineTo(9,-h);g.lineTo(12,4);g.fill();const r=sorte(sem);for(let y=0;y>-h;y-=5)traco(g,`M${-11+r()*2} ${y}L${11-r()*2} ${y+r()}`,'rgba(60,24,14,.35)',.7);g.fillStyle=deitado(g,luz,'#c08058',-h-6,-h);g.fillRect(-13,-h-5,26,6);g.fillStyle='rgba(10,4,4,.8)';g.beginPath();g.ellipse(0,-h-5,9,1.8,0,0,TAU);g.fill();manchar(g,40,h+20,-20,-h-15,{forca:.4,f:3,sem})})}
/* mala de quem foi embora e largou no caminho */
function mala(luz,E){return pe(48,34,E,g=>{g.save();g.rotate(-.05);forma(g,'M-17 1L-17-17L17-17L17 1Z',deitado(g,luz,'#7a4a34',-17,1));forma(g,'M-17-17L17-17L15-20L-15-20Z',lz(luz,'#9a6446',0,-.8,1));for(const x of[-9,9])forma(g,`M${x-2}-19L${x+2}-19L${x+2} 1L${x-2} 1Z`,lz(luz,'#c9a064',0,-.2,1));traco(g,'M-5-20C-5-26 5-26 5-20',lz(luz,'#4a2c20',0,-.3,1),2);traco(g,'M-17-8L17-8','rgba(30,12,8,.5)',.8);forma(g,'M10-17L20-13L18-5L12-9Z',lz(luz,'#e8dcc0',.3,-.3,1));g.restore()})}
function canoPreso(luz,E,sem){return pe(120,56,E,g=>{g.fillStyle=deitado(g,luz,'#6f7f7a',-42,-30);g.fillRect(-56,-42,112,12);for(const x of[-44,0,44]){g.fillStyle=deitado(g,luz,'#8d9a92',-45,-27);g.fillRect(x-3,-45,6,18);vara(g,x,-28,x,3,2.4,luz,sem+x,'#5c625e')}traco(g,'M18-30Q19-14 18-2','rgba(170,220,220,.5)',1)})}
/* retrato torto na parede: moldura dourada e um bigode */
function retrato_(luz,E,sem){return pranchaDe(38,46,E,19,23,g=>{g.rotate(((sem*7)%5-2)*.035);g.fillStyle=lz(luz,'#9a7436',0,-.3,1.1);g.fillRect(-13,-17,26,34);g.fillStyle='#2c1c22';g.fillRect(-10,-14,20,28);g.fillStyle=lz(luz,'#a88a7a',.2,-.2,.9);g.beginPath();g.ellipse(0,-2,5.4,6.6,0,0,TAU);g.fill();forma(g,'M-9 14C-8 5 8 5 9 14Z',lz(luz,['#4a3a5a','#5a2c34','#2f4a4a'][sem%3],0,-.3,1));traco(g,'M-4 1.6C-2 0 2 0 4 1.6','#1b0f10',1.8);forma(g,'M-6-6C-6-13 6-13 6-6L8-5L-8-5Z','#1f1418');g.strokeStyle=lz(luz,'#d9b060',0,-.6,1.1);g.lineWidth=.8;g.strokeRect(-13,-17,26,34)})}
function carroca(luz,E){return pe(120,60,E,g=>{vara(g,20,-17,54,2,3,luz,5);tabua(g,-40,-23,62,6,luz,3);for(const x of[-34,-18,-2,14])vara(g,x,-22,x-2,-36,2.4,luz,x+50);tabua(g,-40,-37,60,4,luz,8);for(let i=0;i<12;i++)traco(g,`M${-38+i*4} -38L${-30+i*5} ${-46-i%3*3}`,lz(luz,i%2?'#8d9a4a':'#a8a04e',0,-.4,1),1.8);g.strokeStyle=lz(luz,'#5c4030',0,-.2,1);g.lineWidth=3;g.beginPath();g.arc(-10,-12,12,0,TAU);g.stroke();g.lineWidth=1.6;for(let i=0;i<4;i++){const a=i/4*Math.PI+.3;g.beginPath();g.moveTo(-10-Math.cos(a)*12,-12-Math.sin(a)*12);g.lineTo(-10+Math.cos(a)*12,-12+Math.sin(a)*12);g.stroke()}})}
/* rolo de fumo na pedra: presente para a dona da mata */
function fumoNaPedra(luz,E){return pe(56,34,E,g=>{g.fillStyle=deitado(g,luz,'#77786a',-14,2);g.beginPath();g.ellipse(0,-4,22,9,0,0,TAU);g.fill();for(let i=0;i<4;i++){g.strokeStyle=lz(luz,'#5a3a22',0,-.5+i*.2,1);g.lineWidth=3.4;g.beginPath();g.ellipse(0,-14-i*2.6,9-i*.8,2.6,0,0,TAU);g.stroke()}forma(g,'M9-15L20-12L13-10Z',lz(luz,'#c8322c',0,-.4,1))})}
function canavialDe(l,h,luz,E,sem){return pe(l+20,h+20,E,g=>{canas(g,0,3,h,Math.round(l/4.4),sem,['#5f7a3a','#86944a','#4a6230','#a09a52'].map(c=>lz(luz,c,0,-.3,1)),1.1)})}
/* árvore velha e enorme, com sapopema: o tronco some no alto */
function troncoVelho(l,h,luz,E,sem,casca='#6b5644'){return pranchaDe(l*3.2,h+12,E,l*1.6,h+4,g=>{const r=sorte(sem),b=lin(casca),lado=(t,s)=>{const q=l*(.5+.75*Math.pow(1-t,5)*(1+.3*Math.sin(s*3+sem)));return q};
 const n=36;for(let k=0;k<n;k++){const u0=-1+2*k/n,u1=-1+2*(k+1)/n,m=(u0+u1)/2,w=Math.sin(m*9+sem)*.35+Math.sin(m*23)*.18;g.fillStyle=g.strokeStyle=luzir(b,trava(m*.9+w,-1,1),-.12,Math.sqrt(Math.max(.05,1-m*m*.9)),luz,.72+.3*Math.sin(m*17+sem*2)**2);g.lineWidth=.6;g.beginPath();for(let i=0;i<=16;i++){const t=i/16;g.lineTo(u0*lado(t,u0<0?-1:1)+Math.sin(t*4+sem)*4,-t*h+4)}for(let i=16;i>=0;i--){const t=i/16;g.lineTo(u1*lado(t,u1<0?-1:1)+Math.sin(t*4+sem)*4,-t*h+4)}g.fill();g.stroke()}
 for(let i=0;i<26;i++){const y=-r()*h,x=(r()-.5)*l*.8;g.strokeStyle='rgba(24,14,10,.3)';g.lineWidth=.8+r();g.beginPath();g.moveTo(x,y);g.quadraticCurveTo(x+(r()-.5)*6,y-10,x+(r()-.5)*5,y-18-r()*16);g.stroke()}manchar(g,l*3.2,h+12,-l*1.6,-h-4,{forca:.36,f:3.4,sem})})}
/* raiz descendo do teto */
function raizes(l,h,luz,E,sem){return pranchaDe(l+30,h+10,E,l/2+15,4,g=>{const r=sorte(sem);for(let i=0;i<l/9;i++){let a=Math.PI/2+(r()-.5)*.4;const d=h*(.3+r()*.7);tubo(g,linha((r()-.5)*l,-4,3+r()*5,9,t=>{a+=(r()-.5)*.5+(Math.PI/2-a)*.2;return{dx:Math.cos(a)*d/9,dy:Math.sin(a)*d/9,w:(5-t*4.4)*(.6+r()*.2)}}),{cor:lin('#6b5240'),luz,tiras:8,ponta:false,variar:.2,sem:sem+i})}})}
/* ===== peças que o jogo mexe: porta de candeia, porteira, assoalho podre, laje solta, zabumba, balsa, pilão e cofrinho ===== */
function portaDeCandeia(w,h,luz,E){return nanquim(pranchaDe(w+16,h+12,E,w/2+8,h+6,g=>{for(const s of[-1,1])vara(g,s*(w/2+1),3,s*(w/2+1),-h-1,3.4,luz,7+s,'#5c4030');tabua(g,-w/2,-h,w,h+1,luz,9,{cor:'#6f4a30'});for(const y of[-h+6,-10])tabua(g,-w/2-1,y,w+2,4.4,luz,12,{cor:'#53372a'});
 // a candeia apagada, de pavio preto: é nela que a faísca pega
 const y=-h/2-3;g.fillStyle=lz(luz,'#c98a4a',0,-.4,1.15);g.beginPath();g.moveTo(-7,y);g.bezierCurveTo(-6,y+8,6,y+8,7,y);g.fill();g.fillStyle='#2a1410';g.beginPath();g.ellipse(0,y,6.6,1.8,0,0,TAU);g.fill();traco(g,`M0 ${y}Q1 ${y-4} 0 ${y-7}`,'#1b0f10',1.8);traco(g,`M0 ${y-5}L0 ${y-8}`,'#d8402f',1.6)}))}
function tramela(w,h,luz,E){return nanquim(pranchaDe(w+16,h+12,E,w/2+8,h+6,g=>{for(const s of[-1,1])vara(g,s*(w/2),3,s*(w/2),-h-1,3.6,luz,17+s,'#5c4030');for(let y=-h+3;y<-3;y+=8.6)tabua(g,-w/2-1,y,w+2,5.4,luz,(y|0)+90,{cor:'#7d5a3e'});vara(g,-w/2+1,-3,w/2-1,-h+4,2.6,luz,24);g.fillStyle=lz(luz,'#8d9a92',0,-.4,1.1);g.beginPath();g.roundRect(-5,-h/2-5,10,9,2);g.fill();g.fillStyle='#1b0f10';g.beginPath();g.arc(0,-h/2-1.4,1.5,0,TAU);g.fill()}))}
function grade(w,h,luz,E){return nanquim(pranchaDe(w+16,h+12,E,w/2+8,h+6,g=>{for(let x=-w/2+1;x<=w/2-1;x+=4.7){g.fillStyle=rolico(g,luz,'#6f7a80',x-1.3,x+1.3);g.fillRect(x-1.2,-h,2.4,h+2)}for(const y of[-h+5,-h/2,-6]){g.fillStyle=deitado(g,luz,'#8a959a',y-1.6,y+1.6);g.fillRect(-w/2-1,y-1.4,w+2,2.8)}}))}
function assoalho(w,luz,E,sem){return nanquim(pranchaDe(w+8,22,E,w/2+4,4,g=>{const r=sorte(sem);let x=-w/2;while(x<w/2){const l=Math.min(w/2-x,9+r()*7);g.save();g.translate(x+l/2,5+r()*1.6);g.rotate((r()-.5)*.12);tabua(g,-l/2,-4.6,l-.8,9.4,luz,sem+x|0,{cor:['#6b4e3a','#5c4234','#7a5a44'][r()*3|0]});g.restore();x+=l}for(let i=0;i<w/9;i++){const x=(r()-.5)*(w-6);traco(g,`M${x} 1L${x+(r()-.5)*7} 5L${x+(r()-.5)*8} 11`,'#170a08',1.1)}
 // brasa velha riscada: aqui a pisada resolve
 traco(g,'M-6 3L0 8L6 3M-4 6.4L0 10L4 6.4','rgba(238,92,40,.85)',1.5)}))}
function zabumba(w,luz,E){return nanquim(pranchaDe(w+10,30,E,w/2+5,5,g=>{g.fillStyle=rolico(g,luz,'#b8402f',-w/2,w/2);g.fillRect(-w/2,2,w,17);for(let i=0,n=Math.round(w/8);i<n;i++){const x=-w/2+(i+.5)*w/n;traco(g,`M${x-w/n/2} 3L${x} 18L${x+w/n/2} 3`,lz(luz,'#f1e2c0',0,-.3,1),1.1)}for(const y of[2.6,18]){g.fillStyle=deitado(g,luz,'#8a5e3c',y-2,y+2.4);g.beginPath();g.roundRect(-w/2-1.4,y-2,w+2.8,4.4,1.6);g.fill()}g.fillStyle=deitado(g,luz,'#f0dfbc',-2.6,2);g.beginPath();g.ellipse(0,.4,w/2,2.5,0,0,TAU);g.fill();g.fillStyle='rgba(150,96,60,.5)';g.beginPath();g.ellipse(0,.4,w/5,1.1,0,0,TAU);g.fill()}))}
function balsa(w,luz,E,cl){return nanquim(pranchaDe(w+12,26,E,w/2+6,5,g=>{if(cl==='casarao'||cl==='barragem'){for(const s of[-1,1])g.fillStyle=lz(luz,'#5c625e'),g.fillRect(s*(w/2-6)-2,4,4,12);tabua(g,-w/2,0,w,7,luz,3,{cor:'#7a5640'});g.fillStyle=deitado(g,luz,'#8d9a92',6,11);g.fillRect(-w/2+2,7,w-4,3)}else{for(let i=0,n=Math.round(w/9);i<n;i++){const x=-w/2+(i+.5)*w/n;g.fillStyle=rolico(g,luz,i&1?'#8a6a48':'#765a3e',x-w/n/2,x+w/n/2);g.beginPath();g.roundRect(x-w/n/2,1,w/n-.4,12,3);g.fill()}for(const x of[-w*.3,w*.3])corda(g,[[x,0],[x+2,7],[x,13]],1.8,luz);tabua(g,-w/2-1,-.6,w+2,3.6,luz,5)}}))}
/* a mão de pilão que cai do teto */
function pilaoDeCair(w,luz,E,cl){const ferro=cl==='barragem';return nanquim(pranchaDe(w+12,96,E,w/2+6,90,g=>{vara(g,0,-20,0,-88,7,luz,3,ferro?'#6f7f7a':'#6b4e36');g.fillStyle=rolico(g,luz,ferro?'#7d8a86':'#7a5640',-w/2,w/2);g.beginPath();g.roundRect(-w/2,-24,w,22,3);g.fill();for(const y of[-22,-8]){g.fillStyle=deitado(g,luz,'#a8a49a',y,y+4);g.fillRect(-w/2-1,y,w+2,4)}
 // a boca do pilão é vermelha: machuca
 for(let x=-w/2+3,i=0;x<w/2-2;x+=6,i++)forma(g,`M${x-2.8}-3L${x+2.8}-3L${x} 3.6Z`,i&1?'#e8412a':'#d0301f')}))}
function bocaDeFogo(luz,E){return pe(34,20,E,g=>{forma(g,'M-13 3L-10-7L10-7L13 3Z',rolico(g,luz,'#6b4438',-13,13));g.fillStyle='#160805';g.beginPath();g.ellipse(0,-7,9,2.4,0,0,TAU);g.fill();g.fillStyle='rgba(255,110,40,.8)';g.beginPath();g.ellipse(0,-6.6,6,1.4,0,0,TAU);g.fill()})}
/* cofrinho de barro em forma de porco */
function cofrinho(luz,E){return nanquim(pranchaDe(30,24,E,15,20,g=>{const c='#d07a5a';for(const x of[-6,-2.4,3,6.4])forma(g,`M${x-1.6}-5L${x+1.6}-5L${x+1.3} 0L${x-1.3} 0Z`,lz(luz,c,-.2,.2,.8));g.fillStyle=rolico(g,luz,c,-9,9,1.05);g.beginPath();g.ellipse(0,-8.4,9.4,7,0,0,TAU);g.fill();forma(g,'M6-14L9-17L10-12Z',lz(luz,c,.3,-.4,1));g.fillStyle=lz(luz,'#e8a080',.4,-.2,1.1);g.beginPath();g.ellipse(9.6,-8,2.6,2.8,0,0,TAU);g.fill();g.fillStyle='#3a1410';for(const y of[-8.8,-7.2])g.fillRect(9.4,y,1.3,.8);g.beginPath();g.arc(5.6,-10.6,.9,0,TAU);g.fill();g.fillRect(-3.4,-15,5.6,1.2);traco(g,'M-9-9Q-13-11-11.6-6.6','#8a3f2c',1.3);for(let i=0;i<3;i++)traco(g,`M${-5+i*3.4} -4.4Q${-4+i*3.4} -6 ${-2.6+i*3.4} -4.4`,'#f0dcc0',.8)}))}
/* papel pregado num pau: recado de quem passou */
function recadoNoPau(luz,E,sem){return pe(30,34,E,g=>{vara(g,0,3,.4,-24,3,luz,sem);g.save();g.rotate(((sem*3)%5-2)*.05);forma(g,'M-8-27L7-28L8-13L4-11L-7-12Z',lz(luz,'#eadfc2',.1,-.3,1.08));for(let i=0;i<4;i++)traco(g,`M-5 ${-24.4+i*3}L${4-i%2*3} ${-24.6+i*3}`,'rgba(60,30,20,.6)',.8);g.fillStyle='#c4392b';g.beginPath();g.arc(0,-26.4,1.4,0,TAU);g.fill();g.restore()})}
function limpaNo(x){return x*T}
/* pedaço de pedra igualzinho à sala, pintado à parte: parede de mentira e laje solta */
async function pedacoDePedra(r,E,op,a,b,w,h,dentro){
 const m=2,W=(w+m*2)*T,H=(h+m*2)*T,campo=campoDe((x,y)=>dentro(x+(a-m)*T,y+(b-m)*T),W,H,2),c=tela(W*E,H*E);await pintaMassa(c,campo,{...op,ux:op.ux+(a-m)*T,uy:op.uy+(b-m)*T,quina:7});return{c,W,H,m};
}
/* some aos poucos nas beiradas de cima e de baixo */
function esfuma(q,m){const g=pincel(q.c),H=q.c.height,l=g.createLinearGradient(0,0,0,H);l.addColorStop(0,'rgba(0,0,0,0)');l.addColorStop(m/H,'#000');l.addColorStop(1-m/H,'#000');l.addColorStop(1,'rgba(0,0,0,0)');g.globalCompositeOperation='destination-in';g.fillStyle=l;g.fillRect(0,0,q.c.width,H);g.globalCompositeOperation='source-over'}
async function recorte(p,E,x,y,w,h){const c=tela(w*E,h*E);pincel(c).drawImage(p.c,-x*E,-y*E);return{c,x:0,y:0,w,h}}

/* ===== o que cada nome da planta pinta ===== x,y em unidades; v = o número que vem depois do lugar */
const DECO={
 casa:(c,x,y,v=1)=>{const l=72+v*37%4*8,h=74+v*23%5*7,e=(v-1)%3+1;c.atras(casaPote(h,l,e,c.luz,c.E,{porta:v%2,janela:1,sem:x|0}),x,y+4);c.atras(chapeuPalha(l+8,c.luz,c.E),x,y+5-h)},
 varal:(c,x,y,v=3)=>c.atras(varalDeRoupa(66,42,c.luz,c.E,v),x,y+3),mural:(c,x,y)=>c.frente(mural(c.luz,c.E),x,y+3,58),
 caminhao:(c,x,y,v=0)=>c.atras(caminhao(c.luz,c.E,{lona:1,gente:0}),x,y+3,{esc:v||.9}),
 chamine:(c,x,y)=>c.atras(chamine(46,c.luz,c.E,x|0),x,y+3),balao:(c,x,y,v=0)=>c.longe(balaoJunino(.9+v%3*.16,c.E,v),x,y,.06),
 fogos:(c,x,y)=>c.atras(bancadaDeFogos(c.luz,c.E),x,y+2),
 prateleira:(c,x,y)=>{c.atras(prancha(52,c.luz,c.E,x|0),x,y);[-17,-4,11].forEach((d,i)=>c.atras(pote(11+i*3,11+i%2*4,i+1,c.luz,c.E,{sem:i+x|0,perfil:['pote','moringa','panela'][i]}),x+d,y+.6))},
 barril:(c,x,y,v=0)=>c.atras(barril(27+v,c.luz,c.E,x|0),x,y+2),saco:(c,x,y)=>c.atras(sacoDeFarinha(c.luz,c.E,x|0),x,y+2),armario:(c,x,y)=>c.atras(armarioVelho(c.luz,c.E,x|0),x,y+2),
 farinha:(c,x,y)=>{c.atras(fornoDeFarinha(c.luz,c.E),x,y+2);c.k.chamas.push([x,y-1,7,3]);c.k.luzes.push([x,y-14,80,.6,'#ff9a4a'])},
 rodete:(c,x,y)=>c.atras(rodete(c.luz,c.E),x,y+2),jirau:(c,x,y)=>c.atras(jirau(46,38,c.luz,c.E,x|0),x,y+2),
 pilha:(c,x,y)=>c.atras(pilhaDePotes(34,46,c.luz,c.E,x|0),x,y+2),pote:(c,x,y,v=1)=>c.atras(pote(24,22,v,c.luz,c.E,{sem:x|0}),x,y+2),
 barracao:(c,x,y)=>{for(const[d,s,cs,p]of[[-92,1,['#c33a2e','#f0e2c4'],'#2f7d57'],[92,6,['#2f5f9a','#f0e2c4'],'#b8322c']])c.atras(barraca(74,72,c.luz,c.E,cs,p,s),x+d,y+3)},
 andaime:(c,x,y)=>c.atras(andaime(56,62,c.luz,c.E,x|0),x,y+3),balde:(c,x,y)=>c.atras(balde(30,c.luz,c.E),x,y-26),entulho:(c,x,y)=>c.frente(entulho(34,c.luz,c.E),x,y+2,34),
 mandacaru:(c,x,y,v=1)=>c.atras(mandacaru(96*v,x|0,c.luz,c.E),x,y+4),seca:(c,x,y,v=1)=>c.atras(arvoreSeca(98*v,x|0,c.luz,c.E,{folhas:.06}),x,y+4),galho:(c,x,y,v=1)=>c.atras(arvoreSeca(84*v,x+3|0,c.luz,c.E,{folhas:0,cor:'#a89a8c'}),x,y+4),
 pilhinha:(c,x,y)=>c.frente(pilhaDePedras(17,c.luz,c.E,x|0),x,y+2,18),cruz:(c,x,y)=>c.atras(cruzeiro(34,c.luz,c.E),x,y+3),moita:(c,x,y)=>c.atras(moita(34,17,(x|0)%6,c.luz,c.E,{seca:.5}),x,y+3),
 matacao:async(c,x,y,v=1)=>c.atras(desfocada(await matacao(118*v,84*v,x|0,c.luz,c.E)),x,y+6,{},.58),
 coroa:(c,x,y)=>c.frente(coroaDeFrade(.8,c.luz,c.E,x|0),x,y+2,16),cerca:(c,x,y)=>c.atras(cerca(96,26,x|0,c.luz,c.E),x,y+4),cruzeiro:(c,x,y)=>c.atras(cruzeiro(82,c.luz,c.E),x,y+3),
 cogumelo:(c,x,y)=>c.brilhoso(x,y),teia:(c,x,y)=>c.atras(teia(30,c.E,x|0),x,y,{},0),casulo:(c,x,y)=>c.atras(casulo(24,c.luz,c.E,x|0),x,y),
 valvula:(c,x,y)=>c.atras(valvula(c.luz,c.E),x,y+2,{},.1),chocalho:(c,x,y,v=1)=>{c.atras(chocalho(v,c.luz,c.E),x,y+22*v,{},.08);c.A.push(g=>corda(g,[[x,y],[x,y+20*v]],1.2,c.luz))},
 cuias:(c,x,y)=>c.frente(cuiasDeTinta(c.luz,c.E),x,y+1.5,40),fogueira:(c,x,y)=>{c.frente(fogueiraDePedra(c.luz,c.E),x,y+2,40);c.k.chamas.push([x,y-1,11,2]);c.k.luzes.push([x,y-14,110,.7,'#ffa04a'])},
 vela:(c,x,y)=>acendeVelas(c.D,c.k,c.luz,c.E,[[x,y,[[-5,7],[-1,10],[3,6],[7,8.6]]]]),caveira:(c,x,y)=>c.atras(caveira(19,c.luz,c.E),x,y+3,{},.14),mala:(c,x,y)=>c.frente(mala(c.luz,c.E),x,y+2,36),
 cupim:(c,x,y,v=1)=>c.atras(cupinzeiro(50*v,x|0,c.luz,c.E),x,y+3,{},.2),umbuzeiro:(c,x,y)=>c.atras(arvoreSeca(226,5,c.luz,c.E,{folhas:.85,folha:'#8fa04c',largura:1.9}),x,y+6),
 espantalho:(c,x,y)=>c.atras(espantalho(c.luz,c.E,x|0),x,y+3,{},.12),regua:(c,x,y)=>c.atras(reguaDagua(70,c.luz,c.E),x,y+4,{},.1),barco:(c,x,y,v=1)=>c.atras(barcoEncalhado(92*v,c.luz,c.E,x|0),x,y+4,{},.16),
 taboa:(c,x,y)=>c.atras(taboa(36,c.luz,c.E,x|0),x,y+3,{},.12),canoa:(c,x,y)=>c.atras(canoa(76,c.luz,c.E),x,y+2,{},.12),vara:(c,x,y)=>c.A.push(g=>{vara(g,x,y+3,x+10,y-58,2.4,c.luz,4);corda(g,caida(x+10,y-57,x+34,y-20,6),.5,c.luz)}),
 igreja:(c,x,y)=>c.atras(torreAfogada(196,c.luz,c.E),x,y+4),casinha:(c,x,y)=>c.atras(casinha(c.luz,c.E,['#7fb0a8','#c9a06a','#a87a8a'][(x|0)%3]),x,y+3),cano:(c,x,y)=>c.atras(canoPreso(c.luz,c.E,x|0),x,y+2),bomba:(c,x,y)=>c.atras(bombaVelha(c.luz,c.E),x,y+2,{},.14),
 lustre:(c,x,y)=>{c.atras(lustre(c.luz,c.E),x,y,{},.04);for(const[a,b]of LUSTRE_VELAS)c.k.chamas.push([x+a,y+b+.5,3,a&3]);c.k.luzes.push([x,y+22,120,.62,'#ffb878'])},
 retrato:(c,x,y)=>c.atras(retrato_(c.luz,c.E,x|0),x,y-20,{},.1),cortina:(c,x,y,v=1)=>c.atras(cortinaDeTeatro(58,c.h-y-16,c.luz,c.E,v),x,y,{},.12),
 canavial:(c,x,y)=>c.atras(canavialDe(86,74,c.luz,c.E,x|0),x,y+3),carroca:(c,x,y)=>c.atras(carroca(c.luz,c.E),x,y+3,{},.14),moenda:(c,x,y)=>c.atras(moendaVelha(c.luz,c.E),x,y+3,{},.16),
 roda:(c,x,y,v=26)=>{(c.k.rodas=c.k.rodas||[]).push({x,y,p:engrenagem(v,c.E),v:(c.k.rodas.length&1?-1:1)*.36/v})},
 tacho:(c,x,y)=>{c.atras(tachoDeMel(62,c.luz,c.E),x,y+2,{},.1);c.k.chamas.push([x-3,y-1,6,1],[x+4,y-1,5,3]);c.k.luzes.push([x,y-16,84,.6,'#ff9a4a'])},
 forma:(c,x,y)=>c.atras(formasDeAcucar(c.luz,c.E,x|0),x,y+2),mamulengo:(c,x,y)=>c.atras(mamulengoPendurado(c.luz,c.E,x|0),x,y,{},.14),
 alambique:(c,x,y)=>{c.atras(alambique(c.luz,c.E),x,y+2,{},.08);c.k.luzes.push([x-20,y-10,70,.6,'#ff9a4a'])},
 xaxim:(c,x,y,v=1)=>c.atras(xaxim(34*v,c.luz,c.E,x|0),x,y+3,{},.12),bromelia:(c,x,y)=>c.frente(bromelia(.86,c.luz,c.E,x|0),x,y+2,20),pedra:(c,x,y)=>c.atras(pedraMusgosa(58,34,c.luz,c.E,x|0),x,y+4),orquidea:(c,x,y)=>c.atras(orquidea(c.luz,c.E,x|0),x,y+3,{},.05),
 gameleira:(c,x,y)=>c.atras(arvoreMae(37*T,y+10,c.luz,c.E,7,104,'#74624e'),x,y+5,{},.26),urucu:(c,x,y,v=1)=>c.atras(casaDeUrucu(38*v,c.luz,c.E,x|0),x,y,{},.05),fumo:(c,x,y)=>c.frente(fumoNaPedra(c.luz,c.E),x,y+3,44),carranca:(c,x,y,v=0)=>c.atras(carranca(.8,c.luz,c.E,v),x,y+3,{},.06)
};
/* ===== onde a gente pisa e onde cabe uma luz ===== */
const livre=(r,i,j)=>{const l=r.g[j];return!!l&&(l[i]==='.'||l[i]==='~')};
/* até onde vai o vão embaixo de uma prateleira, e em cima dela */
function vaoAbaixo(r,i,j){for(let y=j+1;y<r.h;y++){const c=r.g[y][i];if(c==='#')return y*T;if(c==='g')return Math.min(r.chao[i*T+8],(y+1)*T)}return 1e6}
function vaoAcima(r,i,j){for(let y=j-1;y>=0;y--)if(r.g[y][i]==='#')return(y+1)*T;return-1e6}
function lugaresDePe(r){
 const out=[];for(let i=1;i<r.w-1;i++)for(let j=2;j<r.h;j++){const c=r.g[j][i];if((c==='#'||c==='='||c==='g')&&livre(r,i,j-1)&&livre(r,i,j-2)){const y=c==='g'?r.chao[i*T+8]:j*T;if(y<1e5&&Math.abs(y-j*T)<T)out.push([i*T+8,y,c,i,j])}}
 return out;
}
async function vesteSala(r,A,D,luz,E,k,op){
 const cl=r.clima,w=r.w*T,h=r.h*T,dentro=DENTRO.has(cl),q=sorte(r.x*13+r.y*7+r.w),nome=r.clima,longeN=AR_LONGE[cl];
 Object.assign(k,{chamas:[],luzes:[],feixes:[],espinhos:[],perigo:[],taipas:[],vivas:{}});
 // cada vão de cima ou de baixo mostra a claridade do lugar para onde ele vai
 for(const o of Object.values(r.portas)){if(!o.para)continue;const c=CLARAO[SALA[o.para.sala].clima],x0=o.a*T,x1=(o.a+o.n)*T,cx=(x0+x1)/2,rg=a=>`rgba(${c},${a})`;
  if(o.lado==='c'){if(dentro){k.feixes.push({x:cx,y:-16,a:Math.PI/2+(q()-.5)*.08,l:Math.min(h,250),w:o.n*9+8,f:.8,cor:c});k.luzes.push([cx,20,90,.5,`#${c.map(v=>v.toString(16).padStart(2,'0')).join('')}`])}}
  else if(o.lado==='b'){A.push(g=>{const z=g.createLinearGradient(0,h-62,0,h);z.addColorStop(0,rg(0));z.addColorStop(.6,rg(.34));z.addColorStop(1,rg(.8));g.fillStyle=z;g.fillRect(x0-8,h-62,x1-x0+16,62)});if(dentro)k.luzes.push([cx,h-6,86,.6,`#${c.map(v=>v.toString(16).padStart(2,'0')).join('')}`])}
  else if(dentro){const y=(o.a+o.n/2)*T;k.luzes.push([o.lado==='e'?0:w,y,76,.55,`#${c.map(v=>v.toString(16).padStart(2,'0')).join('')}`])}}
 if(cl==='forno'){const c=await paredeLisa(r,E,{mat:r.regiao==='engenho'?'tijolo':'barro',luz:LUZ.galpao,esc:.8,claro:.94,relevo:.55});
  A.push(g=>{g.drawImage(c,0,0,w,h);const n=longe('forno',.44);for(let x=60+q()*40;x<w-30;x+=84+q()*30)por(g,pranchaDe(20,h,E,10,h-4,z=>vara(z,0,0,0,-h+8,7,luz,x|0,'#6f543c')),x,h,n);
   for(let y=h*.36;y<h-60;y+=150)por(g,pranchaDe(w+20,20,E,10,10,z=>{for(let x=-6;x<w;x+=118)vara(z,x,0,x+122,1,6,luz,x+7|0,'#6f543c')}),0,y,n);
   const z=g.createLinearGradient(0,20,0,h*.7);z.addColorStop(0,'rgba(8,3,3,.84)');z.addColorStop(1,'rgba(8,3,3,0)');g.fillStyle=z;g.fillRect(0,0,w,h*.7);const s=[];for(let i=0;i<w*h/30000;i++)s.push([q()*w,q()*h,60+q()*70,.2+q()*.3]);sombras(g,s,'8,3,3')})}
 // desenho velho na parede
 for(const s of(r.pinturas||'').split('|')){if(!s.trim())continue;const[t,xy,e=1]=s.trim().split(/\s+/),[x,y]=xy.split(',').map(v=>v*T);A.push(g=>{paineis(g,[[x,y,64*e,.36]]);naPedra(g,pinturaRupestre(+t,+e,E),x,y)});k.luzes.push([x,y,70*e,.5,'#ffd2a0'])}
 const comLongo=longe(cl,longeN),c={r,A,D,luz,E,k,w,h,
  atras(p,x,y,o={},ar){A.push(g=>por(g,p,x,y,{...comLongo,...(ar!==undefined?{ar}:{}),...o}))},
  longe(p,x,y,ar){A.push(g=>por(g,p,x,y,{...comLongo,ar}))},
  frente(p,x,y,l=0){D.push(g=>{if(l)contato(g,x,y-1,l,3,.45);por(g,p,x,y)})},
  brilhoso(x,y){const cor=cl==='azul'?'#8fdcf0':cl==='mata'||cl==='inverno'?'#c8f080':cl==='encanto'?'#8ff0c8':cl==='ocre'?'#f0c080':'#7fd8c4';D.push(g=>por(g,cogumelo(14+q()*8,luz,E,x|0,cor),x,y+2));k.luzes.push([x,y-9,58,.75,cor]);(k.fulgor=k.fulgor||[]).push([x,y-10,20,cor])}};
 for(const s of(r.deco||'').split('|')){if(!s.trim())continue;const[n,xy,v]=s.trim().split(/\s+/),[x,j]=xy.split(',').map(Number);await DECO[n](c,x*T,j===undefined?alturaDe(r,x):j*T,v===undefined?undefined:+v);if(cansou())await pausa()}
 if(r.raizes)for(let x=70;x<w;x+=90+q()*60)c.atras(raizes(70,90+q()*70,luz,E,x|0),x,vaoAcima(r,x/T|0,4)>-1e5?vaoAcima(r,x/T|0,4):0,{},.12);
 // casario: cada prateleira é o telhado de uma casa. As mais altas ficam mais longe
 const casas=r.telhas?prateleiras(r).filter(p=>p.n>2).map(p=>({p,x:(p.i+p.n/2)*T,y:p.j*T,l:p.n*T,ab:Math.max(vaoAbaixo(r,p.i,p.j),vaoAbaixo(r,p.i+p.n-1,p.j)),s:p.i*5+p.j*3})).filter(q=>q.ab<1e5).sort((a,b)=>a.y-b.y):[],telhas=new Set(casas.map(q=>q.p.i+','+q.p.j));
 casas.forEach((q,i)=>{c.atras(fachada(q.l,q.ab-q.y,luz,E,i),q.x,q.ab+3,{},.42-.16*i/casas.length);D.push(g=>por(g,telhado(q.l,luz,E,q.s),q.x,q.y))});
 // prateleiras de tábua ou de galho
 if(r.pisa)for(const p of prateleiras(r)){if(telhas.has(p.i+','+p.j))continue;const l=p.n*T,x=p.i*T+l/2,y=p.j*T,ab=Math.min(vaoAbaixo(r,p.i,p.j),vaoAbaixo(r,p.i+p.n-1,p.j)),ac=vaoAcima(r,p.i+(p.n>>1),p.j),s=p.i*7+p.j*3;
  if(r.pisa==='galho'){D.push(g=>por(g,galhoDePe(l,luz,E,s),x,y));continue}
  if(p.esq||p.dir)D.push(g=>por(g,prancha(l,luz,E,s),x,y));
  else if(ab-y<=84&&ab<1e5){A.push(g=>por(g,mesaAlta(l,ab-y,luz,E,s),x,y));}
  else if(dentro&&y-ac<150&&ac>-1e5){A.push(g=>por(g,tabuaNaCorda(l,y-ac,luz,E,s),x,y));}
  else D.push(g=>{ // tábua em cima de um pau só, com duas mãos-francesas
   if(ab<1e5&&!dentro)por(g,pranchaDe(16,ab-y+10,E,8,3,z=>vara(z,0,2,0,ab-y+4,4.4,luz,s,'#6b5442')),x,y,{...comLongo,ar:.16});por(g,prancha(l,luz,E,s),x,y)})}
 // placas, recados e velas
 for(const[x,t,j]of r.placas||[]){const X=x*T,Y=j===undefined?alturaDe(r,x):j*T,s=/\b(acima|cima|suba|sobe|telhados)\b/i.test(t)&&!/direita|esquerda/i.test(t)?'c':/\b(abaixo|embaixo|desce|desça|descida|porão)\b/i.test(t)&&!/direita|esquerda/i.test(t)?'b':/direita/i.test(t)&&!/esquerda/i.test(t)?1:/esquerda/i.test(t)&&!/direita/i.test(t)?-1:0;D.push(g=>{contato(g,X,Y+1,24,3,.4);por(g,placa(luz,E,s),X,Y+2)});if(dentro)k.luzes.push([X,Y-18,46,.5,'#ffd9b0'])}
 for(const[x,,,j,tipo]of r.recados||[]){const X=x*T,Y=j===undefined?alturaDe(r,x):j*T;if(!tipo||tipo==='recado')D.push(g=>{contato(g,X,Y+1,18,2.6,.4);por(g,recadoNoPau(luz,E,x*3|0),X,Y+2)});if(dentro)k.luzes.push([X,Y-18,46,.55,'#ffe2b8'])}
 if(r.velas)acendeVelas(D,k,luz,E,r.velas.map(([x,j])=>[x*T,j*T,[[-4.6,5+q()*4],[0,7+q()*4],[4.8,4.6+q()*4]]]));
 for(const n of coisas_(r))if(n)k.luzes.push(n);
 // espinheiro: touceira baixa, ponta vermelha, e um clarão que não deixa sumir no escuro
 const evita=[];for(const p of corridas(r.g,'^')){const l=p.n*T-10,x=(p.i+p.n/2)*T,b=r.g[p.j+1]?.[p.i]==='g'?r.chao[x|0]:(p.j+1)*T,s=p.i*3+p.j;D.push(g=>{contato(g,x,b+2,l+12,4,.6);por(g,touceira(l+4,7.6,s,luz,E,{k:.8}),x,b+2.2)});k.espinhos.push({p:touceira(l+6,6.4,s+17,luz,E),x,y:b+4.6});k.perigo.push([p.i*T+3,(p.i+p.n)*T-3,b-3]);evita.push([p.i-.6,p.i+p.n+.6])}
 for(const a of r.agua||[])evita.push([a[0]-.4,a[0]+a[2]+.4]);for(const o of Object.values(r.portas))if(o.lado==='b')evita.push([o.a-.8,o.a+o.n+.8]);
 acendeLuzes(r,D,k,luz,E,q);
 if(MATO_DE[cl])k.mato=MATO_DE[cl].jeito?MATO_DE[cl].jeito(r,luz,E,evita):sorteiaMato(r,luz,E,r.w+r.h,{evita,...MATO_DE[cl]});
 // samambaia na beirada das pedras, onde tem umidade
 if(cl==='gruta'||cl==='mata'||cl==='encanto'||cl==='azul'){const cs=cl==='mata'?['#5f9a4a','#76b050','#4a8a42']:cl==='encanto'?['#3f8a5a','#5aa870','#2f6a4a']:cl==='azul'?['#4a8a8a','#5a9a90','#3f7a80']:undefined;for(const[x,y,t]of lugaresDePe(r))if(t==='#'&&q()<(VERDES.has(cl)?.2:.1))D.push(g=>por(g,samambaia(8+q()*6,(x|0)%9,luz,E,cs),x,y+1))}
 if(cl==='mata'||cl==='encanto'||cl==='azul')for(const t of topos(r).filter(t=>t.n>5&&t.j<r.h-4))if(q()<.5&&r.g[t.j+3]?.[t.i]==='#')D.push(g=>por(g,musgoNaPedra(56,luz,E,t.i),t.i*T+2,t.j*T));
 await pecasVivas(r,D,k,luz,E,op);
 k.fecho=r.g.some(l=>l.includes('P'))?dentro&&cl!=='forno'&&cl!=='casarao'?{dentes:await dentesDePedra(luz,E,ROCHA[r.id])}:{porteira:cl==='casarao'?grade(14,96,luz,E):porteira(luz,E)}:null;
}
/* gente e bicho manso também ganham um clarão */
const coisas_=r=>(r.npc||[]).map(([,x,j])=>[x*T,(j===undefined?alturaDe(r,x):j*T)-16,70,.6,'#ffdcb0']).concat(r.rede?[[r.rede*T,alturaDe(r,r.rede)-20,96,.7,'#ffc890']]:[]);
/* espalha lamparina, vela ou cogumelo de luz: uma por pedaço de sala, sempre em cima de alguma coisa firme */
function acendeLuzes(r,D,k,luz,E,q){
 const cl=r.clima;if(r.escuro)return;const dentro=DENTRO.has(cl),L=dentro?13:cl==='luar'||cl==='noite'?22:0,H=dentro?8:12;if(!L)return;
 const ps=lugaresDePe(r).filter(([x,y,c,i,j])=>!(r.agua||[]).some(a=>i>=a[0]-1&&i<=a[0]+a[2]&&j>=a[1]&&j<=a[1]+a[3])&&r.g[j-1][i]==='.'),longeDe=[...(r.npc||[]).map(n=>n[1]),...(r.placas||[]).map(n=>n[0]),...(r.recados||[]).map(n=>n[0]),...(r.rede?[r.rede-1,r.rede+1]:[])];
 for(let a=0;a<Math.round(r.w/L);a++)for(let b=0;b<Math.max(1,Math.round(r.h/H));b++){const cx=(a+.3+q()*.4)*r.w/Math.round(r.w/L)*T,cy=(b+.6)*r.h/Math.max(1,Math.round(r.h/H))*T;let m=null,md=1e9;
  for(const p of ps){if(Math.abs(p[0]-cx)>L*T*.6||Math.abs(p[1]-cy)>H*T*.55||longeDe.some(x=>Math.abs(x*T-p[0])<26&&Math.abs(alturaDe(r,x)-p[1])<40))continue;const d=Math.hypot(p[0]-cx,(p[1]-cy)*1.4);if(d<md){md=d;m=p}}
  if(!m||k.chamas.some(z=>Math.hypot(z[0]-m[0],z[1]-m[1])<80))continue;const[x,y,t]=m;
  if((cl==='gruta'||cl==='azul')&&t!=='='&&q()<.56){const cor=cl==='azul'?'#8fdcf0':'#7fd8c4';D.push(g=>por(g,cogumelo(12+q()*8,luz,E,x|0,cor),x,y+2));k.luzes.push([x,y-9,72,.8,cor]);(k.fulgor=k.fulgor||[]).push([x,y-10,20,cor])}
  else if(cl==='casarao')acendeVelas(D,k,luz,E,[[x,y,[[-3.6,8],[1,5],[4.6,9.6]]]]);
  else{D.push(g=>por(g,lamparina(13,luz,E),x,y+1.6));k.chamas.push([x,y-10.8,3.2,x&3])}}
}
/* tudo que o jogo move, esconde ou quebra vai pintado em folhas separadas */
/* tudo que segura o calango e um dia sai do caminho tem de aparecer: parede rachada, assoalho podre, porta de candeia, porteira.
   Vale para qualquer sala; o que a pintura dela já fez à mão fica como está */
function fechos(r,k,luz,E){
 const cl=r.clima;k.taipas=k.taipas||[];
 for(const o of r.obs){const x=(o.x+o.w/2)*T,y=(o.y+o.h)*T;if(k.taipas.some(t=>t.id===o.id))continue;
  if(o.k==='B')k.taipas.push({id:o.id,x,y,p:taipa(o.w*T,o.h*T,luz,E,o.x),q:entulho(o.w*T-2,luz,E)});
  else if(o.k==='a')k.taipas.push({id:o.id,x,y:o.y*T,p:assoalho(o.w*T,luz,E,o.x),q:null});
  else if(o.k==='D')k.taipas.push({id:o.id,x,y,p:portaDeCandeia(o.w*T,o.h*T,luz,E),q:null});
  else if(o.id!=='carrancas')k.taipas.push({id:o.id,x,y,p:cl==='barragem'||cl==='casarao'?grade(o.w*T-2,o.h*T,luz,E):tramela(o.w*T-2,o.h*T,luz,E),q:null})}
}
async function pecasVivas(r,D,k,luz,E,op){
 const v=k.vivas,cl=r.clima;fechos(r,k,luz,E);
 for(const o of r.tambores)(v.zabumba=v.zabumba||{})[o.n]=zabumba(o.n*T,luz,E);
 for(const b of r.balsa||[])(v.balsa=v.balsa||{})[b[4]]=balsa(b[4]*T,luz,E,cl);
 for(const b of r.pilao||[])(v.pilao=v.pilao||{})[b[3]]=pilaoDeCair(b[3]*T-2,luz,E,cl);
 for(const f of r.fogo||[])D.push(g=>por(g,bocaDeFogo(luz,E),f[0]*T,f[1]*T+3));
 if(r.cofres||r.bau)v.cofre=cofrinho(luz,E);
 // laje solta: a mesma pedra da sala, fina e rachada
 for(const n of new Set(r.soltas.map(o=>o.n))){const l=n*T,p=await pedacoDePedra(r,E,{...op,fundo:[900,1000],borda:{k:.5,l:1.6,cor:[1,.8,.6]}},4,4,n,1,(x,y)=>{const X=x-4*T,Y=y-4*T,u=X/l;return X>0&&X<l&&Y>0&&Y<8+3*Math.sin(Math.PI*u)+(liso(R.medio,X*2.4,n*9)-.5)*4}),q=await recorte(p,E,p.m*T-6,p.m*T-6,l+12,T+14),g=pincel(q.c),r0=sorte(n);g.scale(E,E);g.translate(6,6);for(let i=0;i<n*2;i++){const x=6+r0()*(l-12);traco(g,`M${x} 0L${x+(r0()-.5)*6} 4L${x+(r0()-.5)*8} 9`,'rgba(16,8,8,.85)',1)}(v.laje=v.laje||{})[n]={...q,x:6,y:6}}
 // parede de mentira: igual à pedra em volta, até alguém encostar
 for(const f of r.veus){const ehPedra=(x,y)=>{const i=x/T|0,j=y/T|0,c=r.g[trava(j,0,r.h-1)][trava(i,0,r.w-1)];return x<0||x>=r.w*T||c==='#'||c==='f'||c==='g'||y>=r.chao[trava(x|0,0,r.w*T)]},p=await pedacoDePedra(r,E,op,f.x,f.y,f.w,f.h,ehPedra),x0=f.x===0?0:-7,x1=f.x+f.w===r.w?0:7;q=await recorte(p,E,p.m*T+x0,p.m*T-18,f.w*T+x1-x0,f.h*T+36);esfuma(q,18*E);(v.falsa=v.falsa||[]).push({...q,x:-f.x*T-x0,y:-f.y*T+18})}
}
