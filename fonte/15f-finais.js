/* ---------- os dois finais. Quem corta O Caudal ganha chuva de uma noite. Quem traz a cantiga entra nele e abraça o que largou ---------- */
VIZINHAS.w7.push('w6'); // não tem porta, mas é logo ali
const noColo=()=>feitos.has('cantiga')&&!feitos.has('final2')&&cur.id==='w6'&&fera?.id==='caudal'&&fera.abre>.62&&!fera.entrada;
/* acorda deitado na rede de uma sala */
function acordaNa(id,diz,n=420){zeraPose();derrotados.clear();cp=Math.max(0,redes.findIndex(r=>r.sala===id));const r=redes[cp];Object.assign(p,{x:r.x-p.w/2,y:r.y-p.h,vx:0,vy:0,hp:p.max,inv:0,knock:0,atk:0,rest:true,face:1,onGround:true,safe:{x:r.x+18,y:r.y-20}});encheQuartinha();encheFogos();estado='jogo';entraSala(SALA[id],true);escuro=1;riscaMapa();trazDonos();descem.length=0;guardaJogo();if(diz)msg(diz,n)}
/* entrar no meio das caudas: ele fica em paz, e a luta de verdade é lá dentro */
const PORTA_CAUDAL={k:'caudal',sala:'w6',faz(){
 vencidas.add('caudal');som('visagem');portaFechada=false;fera.vx=fera.vy=0;for(const q of tralhas)q.fim=1;
 escurece(70,()=>{const r=SALA.w7;p.x=p.px=(r.x+5)*T;p.y=p.py=(r.y+19)*T-p.h;p.face=1;p.safe={x:p.x,y:p.y};entraSala(r);escuro=1;if(feitos.has('entrou'))letreiro('Dentro do Caudal');feitos.add('entrou')},[fera.x+fera.w/2,fera.y+fera.h/2]);
}};
coisas.push({k:'saida',...em('w7',50),so:()=>!emPaz('medo'),faz(){som('visagem');escurece(40,()=>{const r=SALA.w6;p.x=p.px=(r.x+20)*T;p.y=p.py=(r.y+22)*T-p.h;p.safe={x:p.x,y:p.y};entraSala(r,true);escuro=1})}},
 {k:'abraco',...em('w7',(22)*T),so:()=>emPaz('medo'),faz(){som('caudinha');escurece(90,comecaFinal2,[(SALA.w7.x+22)*T,(SALA.w7.y+19)*T-15])}});
/* vencido no palito: chove uma noite só, e a cauda cresce de novo */
function olhaFinal(e){if(estado==='jogo'&&vencidas.has('caudal')&&!feitos.has('cantiga')&&!feitos.has('final2')&&e.mt>70&&p.onGround)escurece(80,comecaFinal1)}
function comecaFinal1(){feitos.add('final1');vencidas.delete('caudal');cp=Math.max(0,redes.findIndex(r=>r.sala==='w8'));guardaJogo();abreFolheto('final1',()=>acordaNa('w8','A chuva passou. Lá embaixo, a cauda cresceu de novo.'))}
function comecaFinal2(){feitos.add('final2');fixas.delete('w7');vencidas.add('caudal');vencidas.add('medo');p.hasTail=true;cp=0;guardaJogo();abreFolheto('final2',()=>acordaNa('s','Está chovendo no Terreiro. O sertão inteiro está aberto para você.'))}
/* rever um folheto pelo caderno: volta para onde estava */
const JA_LIDO=()=>[['abertura',true],['final1',feitos.has('final1')],['final2',feitos.has('final2')]].filter(q=>q[1]).map(q=>q[0]);
function reveFolheto(id){fechaCaderno();const a={rest:p.rest,x:p.x,y:p.y};abreFolheto(id,()=>{Object.assign(p,a)});if(filme)filme.revendo=1}
/* depois do inverno bom, chove de mansinho em todo lugar que tem céu */
const TEM_CEU=new Set(['dourada','poente','luar','aurora','branca','vazante','barragem','mata','inverno','subida','encanto']);
function chuvaViva(g,lx,ly,t,f=1){
 g.lineCap='round';for(const[m,v,l,w,a,z]of[[46,7.5,10,.6,.42,.5],[34,10,16,.95,.6,1]]){const n=Math.ceil(m*f);g.strokeStyle=`rgba(226,244,250,${a*(.55+.45*f)})`;g.lineWidth=w;g.beginPath();for(let i=0;i<n;i++){const r=(i*.6180339+z*.37)%1,y=((i*53.7+(MOLE?0:t*v))%(VH+40))-20,x=(((r*(VW+60)-lx*z-y*.16)%(VW+60))+VW+60)%(VW+60)-30;g.moveTo(x,y);g.lineTo(x-l*.16,y+l)}g.stroke()}
}
/* lá dentro: a luz da saída, e o nó das caudas de todo mundo esperando um abraço */
function desenhaDentro(g,t){
 const y=(SALA.w7.y+19)*T,x0=SALA.w7.x*T;
 if(!emPaz('medo')){g.globalCompositeOperation='lighter';clareia(g,'#6fe0f0',x0+50,y-18,34+Math.sin(t*.06)*3,.4);g.globalCompositeOperation='source-over';g.strokeStyle='rgba(190,246,255,.5)';g.lineWidth=1.2;for(let i=0;i<3;i++){const u=((t*.008+i/3)%1);g.globalAlpha=(1-u)*.8;g.beginPath();g.ellipse(x0+50,y-18,4+u*16,8+u*20,0,0,TAU);g.stroke()}g.globalAlpha=1}
 else{const x=x0+22*T,b=y-15+Math.sin(t*.05)*2;g.globalCompositeOperation='lighter';clareia(g,'#5fdcff',x,b,52+Math.sin(t*.1)*5,.8);clareia(g,'#f0fdff',x,b,20,.6);g.globalCompositeOperation='source-over';sombraDe(g,x,y,30);LAG.no(g,x,b-3,t,1.05)}
}
/* depois de tudo, a nascente corre no lugar dele */
function desenhaNascente(g,t){const x=(SALA.w6.x+27.5)*T,y=(SALA.w6.y+22)*T;g.globalCompositeOperation='lighter';clareia(g,'#6fe4ff',x,y-40,110,.5);g.globalCompositeOperation='source-over';for(let i=0;i<26;i++){const u=((t*.011+i*.618)%1),s=(i%2?1:-1)*(3+i%7*3.2),h=Math.sin(u*Math.PI)*(70-Math.abs(s)*1.4);g.globalAlpha=.75*(1-u*.5);g.fillStyle=i%3?'#8fe0f0':'#e8fbff';g.beginPath();g.ellipse(x+s*u*1.7,y-h,1.5,2.7,0,0,TAU);g.fill()}g.globalAlpha=1}
