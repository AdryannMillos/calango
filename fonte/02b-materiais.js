/* ---------- materiais e luzes das regiões novas: caatinga, açude, engenho, brejo, furna funda e olho d'água ---------- */
Object.assign(LUZ,{
 branca:{dir:norma([.34,-.84,.44]),sol:[3.0,2.62,2.05],ceu:[.5,.55,.68],rebote:[.62,.5,.34]},
 vazante:{dir:norma([-.55,-.6,.56]),sol:[2.5,1.78,1.0],ceu:[.32,.45,.52],rebote:[.2,.3,.28]},
 noite:{dir:norma([-.5,-.66,.55]),sol:[1.3,1.06,1.4],ceu:[.26,.17,.38],rebote:[.17,.08,.16]},
 mata:{dir:norma([.42,-.78,.46]),sol:[1.75,1.95,1.12],ceu:[.26,.42,.31],rebote:[.1,.2,.1]},
 ocre:{dir:norma([.42,-.74,.5]),sol:[1.5,1.08,.68],ceu:[.21,.18,.19],rebote:[.2,.11,.05]},
 azul:{dir:norma([.2,-.82,.54]),sol:[.62,1.1,1.22],ceu:[.12,.27,.36],rebote:[.05,.22,.27]},
 barragem:{dir:norma([.42,-.72,.54]),sol:[1.02,1.12,1.02],ceu:[.15,.22,.27],rebote:[.07,.11,.11]},
 casarao:{dir:norma([.42,-.7,.58]),sol:[1.36,.98,.7],ceu:[.17,.13,.22],rebote:[.17,.09,.09]},
 fundoOcre:{dir:norma([.36,-.8,.5]),sol:[.62,.44,.28],ceu:[.17,.12,.1],rebote:[.08,.04,.02]},
 fundoAzul:{dir:norma([.2,-.8,.54]),sol:[.16,.5,.6],ceu:[.05,.18,.25],rebote:[.02,.1,.13]},
 fundoBarragem:{dir:norma([.36,-.8,.5]),sol:[.36,.46,.46],ceu:[.09,.14,.17],rebote:[.03,.05,.05]},
 fundoCasarao:{dir:norma([.3,-.7,.6]),sol:[.56,.38,.36],ceu:[.13,.09,.15],rebote:[.11,.05,.06]}
});
function maisMateriais(){
 const L=lin,mix3=(o,a,b,t)=>{o[0]=a[0]+(b[0]-a[0])*t;o[1]=a[1]+(b[1]-a[1])*t;o[2]=a[2]+(b[2]-a[2])*t},puxa=(o,b,t)=>{o[0]+=(b[0]-o[0])*t;o[1]+=(b[1]-o[1])*t;o[2]+=(b[2]-o[2])*t};
 /* terra de seca: clara, poeirenta, com racha larga */
 {const a=L('#c4a883'),b=L('#dcc7a2'),c=L('#8a6a4a'),po=L('#ecdcba'),pd=L('#8d7f6c');
 MAT.seca={bisel:7,brilho:.04,contorno:(u,v)=>(liso(R.largo,u*.7,v*3)-.5)*6+(liso(R.medio,u*.9,v*.9)-.5)*4,
  altura(u,v){const w=liso(R.medio,u*1.1,v*1.1),e=lisoG(R.pedras.borda,u*1.6,v*1.9);return liso(R.largo,u*.8,v*3+w*20)*3+w*2.2+liso(R.fino,u*3,v*3)*.5-(1-suave(0,.09,e))*2.2},
  cor(o,u,v,d){const w=liso(R.medio,u*1.1,v*1.1);mix3(o,a,b,suave(.3,.72,liso(R.largo,u*.8,v*3+w*20)));puxa(o,c,(1-suave(0,.09,lisoG(R.pedras.borda,u*1.6,v*1.9)))*.75);puxa(o,c,suave(.5,.16,w)*.42);puxa(o,pd,suave(.86,.98,liso(R.graos.id,u*6,v*6))*.5)},
  topo(o,u,v){mix3(o,po,b,liso(R.medio,u*1.7,v*3));puxa(o,c,(1-suave(0,.06,lisoG(R.pedras.borda,u*1.6,v*3.6)))*.5)}}}
 /* lama do açude: placas grandes que a seca enrolou na beira */
 {const a=L('#6f665a'),b=L('#938874'),c=L('#332d29'),cl=L('#b9ac92'),vd=L('#5f6f52'),um=L('#4b4a44');
 MAT.lama={bisel:7,brilho:.16,contorno:(u,v)=>(liso(R.medio,u*.8,v*.8)-.5)*5+(liso(R.largo,u*.6,v*3)-.5)*4,
  altura(u,v){const e=lisoG(R.pedras.borda,u*1.15,v*1.5),t=Math.min(e/.3,1);return (t<1?t*3.4+Math.exp(-((t-.62)**2)*16)*1.5:3.4)+liso(R.medio,u*1.6,v*1.6)*1.7+liso(R.fino,u*3,v*3)*.5},
  cor(o,u,v,d){const e=lisoG(R.pedras.borda,u*1.15,v*1.5),q=pontoG(R.pedras.id,u*1.15,v*1.5),w=liso(R.medio,u*1.2,v*1.2);mix3(o,a,b,q*.7+w*.3);puxa(o,c,(1-suave(.02,.12,e))*.85);puxa(o,cl,Math.exp(-(((e-.2)/.07)**2))*.42);puxa(o,um,suave(18,60,d)*.7);puxa(o,vd,suave(.58,.84,liso(R.grosso,u*1.7,v*1.7+40))*.4)},
  topo(o,u,v){mix3(o,b,cl,suave(.3,.75,liso(R.medio,u*1.5,v*3)));puxa(o,c,(1-suave(0,.09,lisoG(R.pedras.borda,u*1.15,v*3)))*.7)}}}
 /* tijolo velho com reboco caído */
 {const rs=['#8f4a34','#a55a3e','#7c3d2e','#b06a4a','#925240'].map(L),mo=L('#8c7a6a'),reb=L('#c4ae93'),suj=L('#3a2b2a'),po=L('#a48a70'),LT=13,AT=6;
 const cel=(u,v)=>{const j=Math.floor(v/AT),w=u+(j&1)*LT/2,i=Math.floor(w/LT),x=w-i*LT,y=v-j*AT,h=Math.abs(Math.sin(i*12.9898+j*78.233)*43758.5453)%1;return[Math.min(x,LT-x,y,AT-y),h]};
 const semReb=(u,v)=>suave(.42,.5,liso(R.grosso,u*1.3+30,v*1.3)*.7+liso(R.medio,u*1.4,v*1.4)*.3);
 MAT.tijolo={bisel:5,brilho:.05,contorno:(u,v)=>{const[e]=cel(u,v);return(suave(0,1.4,e)-.7)*2.4+(liso(R.medio,u*1.2,v*1.2)-.5)*3},
  altura(u,v){const[e,h]=cel(u,v),s=semReb(u,v);return mistura(5.2+liso(R.medio,u*1.8,v*1.8)*1.3,suave(.2,1.3,e)*2.4+h*.9,s)+liso(R.fino,u*3,v*3)*.55},
  cor(o,u,v,d){const[e,h]=cel(u,v),s=semReb(u,v),w=liso(R.medio,u*1.3,v*1.3),c=rs[h*5|0];o[0]=c[0];o[1]=c[1];o[2]=c[2];puxa(o,mo,1-suave(.35,.9,e));puxa(o,suj,suave(.55,.2,w)*.45);if(s<1){puxa(o,reb,(1-s)*.92);puxa(o,suj,(1-s)*suave(.5,.8,liso(R.medio,u*2.6,v*.24))*.5)}puxa(o,suj,suave(16,2,d)*.18)},
  topo(o,u,v){const[e,h]=cel(u,v*1.6);mix3(o,po,rs[h*5|0],.4);puxa(o,suj,(1-suave(.2,.7,e))*.4);puxa(o,reb,suave(.5,.8,liso(R.medio,u*1.7,v*2))*.4)}}}
 /* cimento da barragem: blocos grandes, risco de água e lodo */
 {const a=L('#7f8582'),b=L('#a3a59b'),c=L('#4a5250'),fer=L('#9a6238'),vd=L('#4f6a4c'),cl=L('#c9c9b8'),LB_=38,AB=19;
 const cel=(u,v)=>{const j=Math.floor(v/AB),w=u+(j&1)*LB_/2,i=Math.floor(w/LB_),x=w-i*LB_,y=v-j*AB;return[Math.min(x,LB_-x,y,AB-y),Math.abs(Math.sin(i*7.13+j*31.7)*9187.31)%1]};
 MAT.cimento={bisel:5,brilho:.18,contorno:(u,v)=>(suave(0,2,cel(u,v)[0])-.7)*3+(liso(R.medio,u*.9,v*.9)-.5)*2.4,
  altura(u,v){const[e]=cel(u,v);return suave(0,1.7,e)*2.8+liso(R.medio,u*1.5,v*1.5)*1.5+liso(R.fino,u*3,v*3)*.5-suave(.72,.84,liso(R.medio,u*2.2+90,v*2.2))*2},
  cor(o,u,v,d){const[e,h]=cel(u,v),w=liso(R.medio,u*1.2,v*1.2);mix3(o,a,b,h*.6+w*.4);puxa(o,c,(1-suave(0,1.3,e))*.7);puxa(o,cl,suave(.62,.84,liso(R.medio,u*2.7+20,v*.17))*.42);puxa(o,fer,suave(.68,.86,liso(R.medio,u*2.4+160,v*.15))*.6);puxa(o,vd,suave(.55,.8,liso(R.grosso,u*1.7,v*1.7+60))*suave(20,1,d)*.7);puxa(o,c,suave(.45,.15,w)*.5)},
  topo(o,u,v){mix3(o,b,cl,suave(.35,.8,liso(R.medio,u*1.5,v*3)));puxa(o,vd,suave(.52,.78,liso(R.grosso,u*2,v*2))*.5)}}}
 /* terra do brejo: escura, cheia de raiz, com musgo por cima */
 {const a=L('#4d3a2c'),b=L('#6b5038'),c=L('#2a1f1a'),rz=L('#8f7450'),ms=L('#5d8a3a'),ms2=L('#86b04c'),ms3=L('#3d6430'),pd=L('#7d7a6a');
 const raiz=(u,v)=>{const w=liso(R.grosso,u*1.2,v*1.2)*26;return Math.max(0,1-Math.abs(liso(R.medio,u*.9+w*.4,v*.42+w)-.5)*18)};
 MAT.humus={bisel:8,brilho:.1,contorno:(u,v)=>(liso(R.medio,u*.9,v*.9)-.5)*7+(liso(R.grosso,u*1.1,v*1.1)-.5)*5,
  altura(u,v){const k=liso(R.seixos.f1,u*1.1,v*1.2),q=ponto(R.seixos.id,u*1.1,v*1.2);let h=liso(R.medio,u*1.3,v*1.3)*3.4+liso(R.fino,u*3,v*3)*.8+raiz(u,v)*2.6;if(q>.74&&k<.46)h+=Math.sqrt(1-(k/.46)**2)*3;return h},
  cor(o,u,v,d){const w=liso(R.medio,u*1.3,v*1.3);mix3(o,a,b,w);puxa(o,c,suave(.5,.2,liso(R.grosso,u*1.4,v*1.4))*.6);puxa(o,rz,raiz(u,v)*.6);if(ponto(R.seixos.id,u*1.1,v*1.2)>.74&&liso(R.seixos.f1,u*1.1,v*1.2)<.46)puxa(o,pd,.6);const m=suave(17,1,d+(liso(R.medio,u*2.2,v*.6)-.5)*18);puxa(o,ms3,m*.85);puxa(o,ms,m*suave(.4,.7,liso(R.fino,u*2,v*2))*.6)},
  topo(o,u,v){mix3(o,ms,ms2,suave(.3,.75,liso(R.medio,u*2,v*3)));puxa(o,ms3,suave(.55,.3,liso(R.fino,u*2.4,v*3))*.6)}}}
 /* arenito da furna funda: camadas vermelhas, ocres e creme */
 {const cs=['#a5613c','#c4854f','#8a4a32','#d7a86c','#b87345','#e0c08c'].map(L),c=L('#4f2c22'),cl=L('#eed7a8');
 const cam=(u,v)=>v*.16+(liso(R.largo,u*.6,v*.9)-.5)*7+(liso(R.medio,u*.5,v*2)-.5)*1.4;
 MAT.arenito={bisel:8,brilho:.08,contorno:(u,v)=>{const q=cam(u,v),t=q-Math.floor(q);return(Math.sin(t*Math.PI)**.6-.62)*7+(liso(R.medio,u*1.1,v*1.1)-.5)*3},
  altura(u,v){const q=cam(u,v),t=q-Math.floor(q);return Math.sin(t*Math.PI)**.5*3.6+liso(R.medio,u*1.6,v*1.6)*2+liso(R.fino,u*3,v*3)*.6},
  cor(o,u,v,d){const q=cam(u,v),i=Math.floor(q),t=q-i,A=cs[((i*5)%6+6)%6],B=cs[((i*5+5)%6+6)%6];mix3(o,A,B,suave(.7,1,t));puxa(o,c,(1-suave(0,.12,Math.min(t,1-t)))*.55);puxa(o,cl,suave(.6,.85,liso(R.medio,u*2.4,v*.2))*.24);puxa(o,c,suave(.45,.15,liso(R.medio,u*1.2,v*1.2))*.4)},
  topo(o,u,v){mix3(o,cs[3],cl,liso(R.medio,u*1.6,v*3));puxa(o,cs[0],suave(.6,.3,liso(R.medio,u*2.3,v*3+50))*.4)}}}
 /* pedra do olho d'água: lavada, azul, com veio claro */
 {const a=L('#4f7f8a'),b=L('#86b4b4'),c=L('#254a58'),ve=L('#a8f0e0'),li=L('#4f8f74');
 MAT.lavada={bisel:9,brilho:.9,contorno:(u,v)=>(liso(R.medio,u*.6,v*1.6)-.5)*5+(liso(R.grosso,u,v)-.5)*4,
  altura(u,v){const w=(liso(R.grosso,u*1.3,v*1.5)-.5)*30;return liso(R.medio,u*2.2+w,v*.7)*4.6+liso(R.medio,u*1.1+50,v*1.7+w*1.4)*1.8+ponto(R.fino,u*2,v*2)*.3},
  cor(o,u,v,d){const w=(liso(R.grosso,u*1.3,v*1.5)-.5)*30;mix3(o,a,b,liso(R.medio,u*1.8+w,v*.8));puxa(o,c,suave(.52,.2,liso(R.medio,u*2.2+w,v*.7))*.65);const z=Math.max(0,1-Math.abs(liso(R.grosso,u*1.2+w*.2,v*1.2+33)-.5)*26);puxa(o,ve,z*.5*suave(40,3,d));puxa(o,li,suave(.6,.85,liso(R.grosso,u*1.6,v*1.6))*.3)},
  topo(o,u,v){mix3(o,b,ve,suave(.45,.85,liso(R.medio,u*1.6,v*3))*.5);puxa(o,li,suave(.55,.8,liso(R.grosso,u*2,v*2))*.4)}}}
}
