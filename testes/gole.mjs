// a quartinha: onde ela está, quanto vale um gole, o que interrompe, onde enche, e o que cada rótulo muda
import {novo,diz} from './jogador.mjs';
const com=(o={})=>{const j=novo();j.comeca(o.sala||'s',o.x??300,o.y);if(!o.sem){j.peguei.add('quartinha');j.encheQuartinha()}for(const k of o.usa||[]){j.achados.add(k);j.usando.add(k)}Object.assign(j.p,o.p||{});if(!o.bichos)j.bichosFora=1;return j};
const bebe=(j,n=90)=>{const h=j.p.hp;j.aperta('h');return j.anda(n,'',()=>j.p.hp===h)};
{const j=com({sem:1,p:{hp:2}});bebe(j);diz('sem a quartinha ele não se cura, e fica sabendo onde ela está',j.p.hp===2&&/porta de casa/.test(j.diario.at(-1)),j.diario.at(-1));
 j.poe(261);const n=j.anda(60,'r',()=>j.estado!=='pega');diz('indo para a direita, ele topa com ela na porta',j.estado==='pega'&&j.p.goles===3,n+' quadros')}
{const j=com({p:{hp:2}}),n=bebe(j);diz('um gole cura dois palitos e gasta um',j.p.hp===4&&j.p.goles===2,n+' quadros');j.anda(60);bebe(j);diz('não passa do máximo',j.p.hp===5&&j.p.goles===1);j.anda(60);bebe(j,40);diz('com a vida cheia, a água fica guardada',j.p.goles===1&&/cheia/.test(j.diario.at(-1)),j.diario.at(-1));
 j.p.hp=1;bebe(j);j.anda(60);j.p.hp=1;bebe(j,60);diz('quando seca, ele avisa',j.p.hp===1&&j.p.goles===0&&/secou/.test(j.diario.at(-1)),j.diario.at(-1));
 const r=j.redes[0];j.p.x=r.x-5;j.p.y=r.y-20;j.anda(4);j.aperta('u');diz('a rede enche',j.p.goles===3&&j.p.hp===j.p.max&&j.p.rest,j.diario.at(-1))}
{const j=com({p:{hp:3}});j.aperta('h');j.anda(12);j.machuca(j.p.x+30);j.anda(60);diz('pancada no meio interrompe e não gasta',j.p.hp===2&&j.p.goles===3);
 j.aperta('h');j.anda(12);j.aperta('j');j.anda(60);diz('pular no meio também',j.p.hp===2&&j.p.goles===3);
 j.aperta('j');j.anda(6);j.aperta('h');j.anda(2);diz('no ar não se bebe',j.p.goleT===0&&!j.p.onGround);
 j.p.hp=1;j.p.inv=0;j.p.goles=0;j.machuca(j.p.x+30);j.anda(200);diz('quem foge acorda com ela cheia',j.p.goles===3&&j.p.hp===j.p.max)}
{const a=bebe(com({p:{hp:2}})),b=bebe(com({p:{hp:2},usa:['varanda']}));diz('Varanda bebe mais depressa',b<a,a+' e '+b+' quadros')}
{const j=com({p:{hp:1},usa:['xodo']});bebe(j);const k=com({p:{hp:1,hasTail:false},usa:['xodo']});bebe(k);diz('Xodó cura um a mais, com a cauda no lugar',j.p.hp===4&&k.p.hp===3,j.p.hp+' e '+k.p.hp)}
{const j=com({p:{hp:1},usa:['seteanos']});j.machuca(j.p.x+30);const um=j.p.hp;j.anda(140);j.p.inv=0;j.machuca(j.p.x+30);j.anda(3);diz('Sete Anos segura uma queda por descanso',um===1&&j.estado==='foge',um+' '+j.estado)}
{const j=com({p:{hp:2},usa:['fumaca']});bebe(j);diz('Fumaça solta a roda no gole',j.tiros.some(q=>q.k==='estouro'))}
{const lado=g=>{const j=com({sala:'v5',x:20*16,p:{hp:2,guizo:g},bichos:1});const e=j.bichos.find(e=>e.t==='sau');e.x=j.p.x+34;e.y=j.p.y+20-e.h;e.a=e.x-60;e.b=e.x+90;const x0=e.x,h=j.p.hp;j.aperta('h');j.anda(47);return[e.x-j.p.x,j.p.hp]};const a=lado(false),b=lado(true);diz('com o guizo, bicho pequeno recua enquanto ele bebe',b[0]>a[0]+8&&b[1]===4,a.map(v=>v.toFixed(0))+' e '+b.map(v=>v.toFixed(0)))}
{const j=com({p:{hp:5,q:6,pisada:true,labareda:true}});j.aperta('j');j.anda(8,'j');j.aperta('h','dn');diz('no ar, baixo com o botão de beber ainda solta a pisada',j.p.pisa>0);const k=com({p:{hp:5,q:6,faisca:true}});k.aperta('f');k.anda(1);diz('a faísca sai no botão dela',k.tiros.some(q=>q.k==='bola'));const m=com({p:{hp:5,q:6,faisca:true}});m.aperta('h');m.anda(12);diz('e o botão de beber não cospe mais fogo',!m.tiros.length)}
for(const[max,n]of[[5,2],[9,2],[10,3],[14,4]]){const j=com();j.p.max=max;if(j.valeGole()!==n)diz('gole com '+max+' palitos',false,j.valeGole())}
process.exit(0);
