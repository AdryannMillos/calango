/* ---------- acabamento das salas: redes, feixes de sol e o que passa perto da câmera ---------- */
/* feixe de sol entrando por um buraco */
function pintaFeixe(l,w,c=[255,226,170]){
 const t=tela(w*2,l),g=t.getContext('2d'),i=g.createImageData(t.width,t.height);
 for(let y=0,p=0;y<t.height;y++)for(let x=0;x<t.width;x++,p+=4){const v=y/l,u=(x/t.width-.5)*2,q=.5+v*.5,d=Math.max(0,1-(u/q)**2),r=.62+.5*liso(R.medio,x*2.4/(q+.2),y*.12+60);i.data[p]=c[0];i.data[p+1]=c[1];i.data[p+2]=c[2];i.data[p+3]=255*d*d*(1-v)**1.15*suave(0,.05,v)*r*.8}
 g.putImageData(i,0,0);return t;
}
/* acabamento de uma sala recém-pintada: postes da rede, feixes e o que passa na frente da câmera */
const BANDEIRAS={s:[[338,176,386,140,9],[388,140,470,108,13],[522,110,590,140,10],[660,128,592,140,9]],a:[[345,336,450,326,9]]};
/* cordas com fitas de promessa penduradas na beira do buraco: [x, y, comprimento, semente] */
const PROMESSAS={l:[[538,40,126,1],[530,30,84,2.4],[546,60,72,4.1]],a:[[344,337,34,3.3],[454,318,40,5.2],[447,316,26,1.7]]};
function acaba(r,k,E){
 const luz=LUZ[r.clima],g=pincel(k.palco);g.scale(E,E);k.mato=k.mato||{atras:[],frente:[]};
 for(const d of redes)if(d.sala===r.id){const x=d.x-r.x*T,y=d.y-r.y*T;for(const l of[-1,1]){contato(g,x+l*28,y+1,12,2,.5);vara(g,x+l*29,y+3,x+l*27.4,y-39,3.5,luz,41+l);corda(g,[[x+l*29.2,y-35],[x+l*25.8,y-33.6]],1.3,luz);corda(g,[[x+l*29.2,y-33.4],[x+l*25.8,y-35]],1.3,luz)}}
 for(const f of k.feixes||[])f.c=pintaFeixe(f.l,f.w,f.cor||(r.id==='p'?[226,240,232]:[255,226,170]));
 // silhuetas desfocadas bem perto da câmera
 const esc=v=>v.map(x=>x*.2),som={dir:luz.dir,sol:esc(luz.sol),ceu:esc(luz.ceu),rebote:esc(luz.rebote)},E2=Math.min(E,2),q=sorte(r.x+5),w=r.w*T,h=r.h*T,borrado=p=>({...p,c:desfocar(p.c,2)}),ls=[];
 if(r.clima==='gruta'){
  // pedras redondas: nada pontudo passa na frente da câmera, para ninguém achar que é espinho
  const pedra=(l,a)=>borrado(pranchaDe(l+16,a+16,E2,l/2+8,a+8,g=>{g.fillStyle='#04080a';g.beginPath();g.moveTo(-l/2,4);g.bezierCurveTo(-l*.52,-a*.62,-l*.3,-a,-l*.04,-a*.96);g.bezierCurveTo(l*.26,-a*.92,l*.5,-a*.6,l/2,4);g.fill()}));
  const ds=[pedra(64,26),pedra(96,34),pedra(44,20)];
  for(let x=30;x<w;x+=90+q()*130){if(r.id==='p'&&x>150&&x<650)continue;ls.push({p:ds[q()*3|0],x,y:h+14})}
 }else{
  const ps=[capim(38,3,som,E2,{n:30}),moita(44,24,5,som,E2),moita(60,30,3,som,E2)],bs=ps.map(borrado);
  for(let x=20;x<w;x+=110+q()*150)ls.push({p:bs[q()*3|0],x,y:h+8+q()*6});
 }
 k.perto=ls;
}
