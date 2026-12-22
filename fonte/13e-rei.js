/* ---------- Carcará-Rei, no ninho: vem do alto e avisa antes de descer ---------- */
function golpeDoRei(e){
 let k=e.roteiro.shift();
 if(!k){const ls=['mira','mira','lado','lado','leque'].filter(q=>!(q===e.ult&&e.rep>=(q==='leque'?1:2)));k=ls[Math.random()*ls.length|0]}
 e.rep=k===e.ult?e.rep+1:1;e.ult=k;return k;
}
/* solta um leque de penas na direção do calango; entre uma e outra sobra espaço para ficar */
function jogaPenas(e,n,vao,desvio){
 const cx=e.x+e.w/2,cy=e.y+e.h/2,a0=Math.atan2(p.y+10-cy,p.x+5-cx)+desvio;
 for(let i=0;i<n;i++){const a=a0+(i-(n-1)/2)*vao;tralhas.push({k:'pena',x:cx-3+Math.cos(a)*16,y:cy-3+Math.sin(a)*12,w:6,h:6,vx:Math.cos(a)*3.4,vy:Math.sin(a)*3.4,t:0,fere:1})}
 plumas(cx,cy,8,1.6);
}
inscreve({
 id:'rei',nome:'Carcará-Rei',sala:'n',vida:22,tostoes:16,espera:'poleiro',roteiro:['mira','lado','leque','mira'],
 arena:arenaDe('n',15,37,{portas:[232,600],galho:SALA.n.y*T+134,chao:SALA.n.y*T+SALA.n.chao[416],cam:SALA.n.y*T+84}),
 fora:[em('n',176,192),em('n',604,272)],
 dicas:['Quando ele para em cima de você e grita, saia de baixo: o bico finca no chão e ele fica preso.','Quando ele voa para o canto e encolhe as asas, vem rasante: pule por cima.'],
 quieta:new Set(['poleiro','calma','cai','volta','vence']),
 mansa:new Set(['desperta','urra','cravado','sobe','lado','plana']),
 longe:new Set(['poleiro','calma','desperta','cai','volta','vence']),
 nova:v=>({w:40,h:26,x:ARENA.meio-20,y:ARENA.galho-26,dir:v?1:-1,asa:0}),
 perto:px=>px>ARENA.x0+76&&px<ARENA.x1-30&&p.y+p.h>ARENA.chao-90,
 lasca:(x,y,n,v)=>plumas(x,y,n,v),
 caixa:e=>{const c=e.x+e.w/2,m=e.y+e.h/2;return e.modo==='cravado'?{x:c-24,y:e.y+e.h-40,w:48,h:40}:{x:c-25,y:m-15,w:50,h:30}},
 perigo(e){const c=e.x+e.w/2,m=e.y+e.h/2;return[e.modo==='rasante'?{x:c-25+e.dir*3,y:m-9,w:50,h:19}:e.modo==='mergulha'?{x:c-14,y:m-12,w:28,h:30}:{x:c-14,y:m-8,w:28,h:17}]},
 apanha(e){if(e.modo==='paira')e.espera-=12;else if(e.modo==='cravado')e.mt+=forca().dano>1?16:3}, // cada golpe ajuda ele a soltar o bico
 metade(e){e.vx=0;e.modo='urra';e.mt=0},
 anda(e){
  const cx=e.x+e.w/2,px=p.x+p.w/2,dx=px-cx,lado=dx<0?-1:1,vai=m=>{e.modo=m;e.mt=0},dur=(a,b)=>e.dois?b:a,piso=x=>chaoEm(trava(x,ARENA.x0+2,ARENA.x1-2),ARENA.chao-20),alto=piso(cx);
  // voa macio até um ponto (o meio do corpo dele)
  const voa=(ax,ay,v,k)=>{ax=trava(ax,ARENA.x0+26,ARENA.x1-26);const x=ax-cx,y=ay-(e.y+e.h/2),d=Math.hypot(x,y)||1,q=Math.min(v,d*.09);e.vx=mistura(e.vx,x/d*q,k);e.vy=mistura(e.vy,y/d*q,k);e.x+=e.vx;e.y+=e.vy;return d};
  const teto=ARENA.chao-116;
  switch(e.modo){
  case'calma':break;
  case'desperta':e.dir=lado;if(e.mt===14){tremor=7;plumas(cx,e.y+10,14,2)}if(e.mt>=(e.cena?56:30))vai('urra');break;
  case'urra':voa(cx,teto,3,.1);if(Math.abs(dx)>10)e.dir=lado;if(e.mt===12){tremor=9;plumas(cx,e.y+12,16,2.4);if(e.cena)letreiro('Carcará-Rei')}
   if(e.mt>=(e.cena?88:46)){if(estado==='cena')estado='jogo';e.cena=e.entrada=false;e.espera=20;vai('paira')}break;
  case'paira':if(Math.abs(dx)>14)e.dir=lado;voa(px+Math.sin(e.ft*.023)*92,teto+Math.sin(e.ft*.06)*8,2.5,.07);if(e.mt>=e.espera&&estado==='jogo')vai(golpeDoRei(e));break;
  // mergulho: para bem em cima, grita, trava a mira e desce; o bico finca no chão
  case'mira':{const n=dur(48,42),trava1=n-20;if(e.mt<trava1){if(Math.abs(dx)>8)e.dir=lado;voa(px,teto-6,5.2,.2)}else{e.vx*=.6;e.vy=mistura(e.vy,-.9,.2);e.x+=e.vx;e.y+=e.vy}if(e.mt===trava1){e.vx=0;tremor=Math.max(tremor,3)}if(e.mt>=n){e.vx=0;e.vy=2;vai('mergulha')}break}
  case'mergulha':e.vy=Math.min(e.vy+1,9.5);e.y+=e.vy;if(e.mt%2===0)plumas(cx,e.y,1,.5);if(e.y+e.h>=alto){e.y=alto-e.h;e.vy=0;tremor=11;poeira(cx,alto,10,0);plumas(cx,alto-14,10,2);vai('cravado')}break;
  case'cravado':e.vx=e.vy=0;e.y=alto-e.h;if(e.mt%16===0)poeira(cx+e.dir*10,alto,2,0);if(e.mt>=dur(100,82)){plumas(cx,e.y+8,8,1.6);vai('sobe')}break;
  case'sobe':if(Math.abs(dx)>14)e.dir=lado;if(voa(cx-lado*40,teto,3.6,.1)<16||e.mt>70){e.espera=dur(34,22)+Math.random()*18;vai('paira')}break;
  // rasante: vai para o canto mais longe, encolhe as asas e varre o salão rente ao chão
  case'lado':if(e.mt===1){e.canto=px<ARENA.meio?1:-1;e.seguida=false}e.dir=e.canto*(e.mt<20?1:-1);if(voa(ARENA.meio+e.canto*150,ARENA.chao-78,5.4,.14)<9||e.mt>80){e.dir=-e.canto;e.vx=e.vy=0;vai('plana')}break;
  case'plana':e.x+=e.canto*Math.min(.5,e.mt*.03)*(e.mt<20?1:0);e.y-=e.mt<20?.3:0;if(e.mt>=(e.seguida?24:dur(36,30))){e.y0=e.y;e.vy=0;vai('rasante')}break;
  case'rasante':{e.vx=mistura(e.vx,e.dir*dur(5,5.6),.2);e.x+=e.vx;const baixo=piso(cx)-22-e.h/2,falta=e.dir>0?ARENA.x1-cx:cx-ARENA.x0;
   e.y=falta>76?mistura(e.y,baixo,.2):mistura(e.y,ARENA.chao-96,.1);if(e.mt%3===0&&falta>76)poeira(cx-e.dir*18,piso(cx),1,-e.dir);
   if(falta<34){e.vx=0;if(e.dois&&!e.seguida){e.seguida=true;e.canto=e.dir;e.dir=-e.dir;vai('plana')}else{e.vy=0;vai('sobe')}}break}
  // leque de penas: abre as asas, brilha e solta cinco; na segunda metade vem outro leque, nos vãos do primeiro
  case'leque':{const s=px<ARENA.meio?1:-1;if(e.mt<dur(40,34)){e.dir=lado;voa(px+s*96,teto+4,4.6,.14)}else{e.vx*=.8;e.vy*=.8;e.x+=e.vx;e.y+=e.vy}
   if(e.mt===dur(40,34))jogaPenas(e,5,.32,0);if(e.dois&&e.mt===68)jogaPenas(e,4,.32,0);if(e.mt>=dur(66,98)){e.espera=dur(26,18)+Math.random()*16;vai('paira')}break}
  // vencido: cai rodando, descansa e volta para o galho, agora manso
  case'cai':e.vy=Math.min(e.vy+.3,4);e.y=Math.min(e.y+e.vy,alto-e.h);if(e.mt%6===0)plumas(cx,e.y+8,2,1);if(e.mt===54)portaFechada=false;if(e.mt>=92){e.x0=e.x;e.y0=e.y;e.dir=ARENA.meio>cx?1:-1;vai('volta')}break;
  case'volta':{const u=suave(0,64,e.mt);e.x=mistura(e.x0,ARENA.meio-e.w/2,u);e.y=mistura(e.y0,ARENA.galho-e.h,u)-Math.sin(u*Math.PI)*22;if(e.mt>=64){e.dir=1;e.vx=e.vy=0;vai('calma')}break}
  case'vence':voa(cx,teto,2.4,.08);break;
  }
 }
});
