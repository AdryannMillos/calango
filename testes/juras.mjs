// as seis promessas do cruzeiro: cada uma se jura, se cumpre, se quebra e dá para tentar de novo; o prêmio fica. Com as regras de verdade
import {novo,diz} from './jogador.mjs';
const T=16,G=(f,n)=>{try{f()}catch(e){diz(n,false,String(e.stack).split('\n').slice(0,3).join(' | '))}};
const jogo=(o={})=>{const j=novo();j.comeca('s',300);for(const k of['busca','gaveta','chifre','cola','penas','cabaca'])j.p[k]=true;j.peguei.add('quartinha');j.encheQuartinha();j.encheFogos();Object.assign(j.p,o);return j};
const vai=(j,c)=>{j.vai(c.sala,Math.round(c.x-j.SALA[c.sala].x*T),c.y-j.SALA[c.sala].y*T);j.bichosFora=1;j.anda(3)};
const segue=(j,n=400)=>{for(let i=0;i<n&&j.estado!=='jogo';i++)j.estado==='fala'?j.aperta('u'):j.anda(1);j.anda(8)};
/* chega na cruz, abre a lista e escolhe */
const jura=(j,nome)=>{vai(j,j.CRUZ);let viu=null;j.decide=o=>{viu=o.map(q=>q.t);const i=o.findIndex(q=>q.t.includes(nome));return i<0?o.length-1:i};j.aperta('u');for(let i=0;i<9&&j.estado==='fala';i++)j.aperta('u');segue(j);return viu};
const anda=(j,sala,x)=>{j.vai(sala,x);j.bichosFora=1;j.anda(4);segue(j)};
const pagou=(j,k)=>j.dons.has(k)&&!j.promessa,machuca=j=>{j.p.inv=0;j.machuca(j.p.x+30);j.anda(40)};
G(()=>{const j=jogo(),l=jura(j,'xx');diz('a cruz mostra as seis, e dá para não querer',l?.length===7&&!j.promessa,l?.join(' | '));
 jura(j,'Jejum');const a=j.promessa?.k,l2=jura(j,'Vela');const b=j.promessa?.k;jura(j,'Desistir');diz('uma de cada vez: dá para trocar e para desistir',a==='jejum'&&b==='vela'&&l2.some(t=>/Desistir/.test(t))&&!j.promessa)},'cruz');
// pedra na cabeça
G(()=>{const j=jogo();jura(j,'Pedra');vai(j,j.PEDRAS);const t=j.perto()?.k;j.aperta('u');j.anda(4);const l=j.promessa.leva;machuca(j);const cai=!j.promessa.leva,avisa=/caiu da cabeça/.test(j.diario.join());vai(j,j.PEDRAS);j.aperta('u');j.anda(4);const de=!!j.promessa.leva;
 anda(j,'a4',60);const antes=j.dons.has('pedra');vai(j,j.CRUZ);segue(j);diz('Pedra: pega na gruta, apanhou cai, tenta de novo e paga na cruz',t==='pedra'&&l&&cai&&avisa&&de&&!antes&&pagou(j,'pedra'),[t,l,cai,avisa,de,antes,pagou(j,'pedra')].join());
 const f=dom=>{const k=jogo();if(dom)k.dons.add('pedra');k.vai('l',520);const e=k.bicho('esc');e.hp=99;e.modo='anda';e.x=k.p.x+16;k.p.inv=1e6;k.p.face=1;k.aperta('a');k.anda(8);return 99-e.hp};diz('e o golpe fica mais pesado',Math.abs(f(1)/f(0)-1.2)<.01,f(0)+' e '+f(1))},'pedra');
G(()=>{const j=jogo();jura(j,'Pedra');vai(j,j.PEDRAS);j.aperta('u');j.anda(4);j.p.hp=1;machuca(j);j.anda(200);diz('fugir também derruba a pedra, e a promessa continua de pé',j.promessa?.k==='pedra'&&!j.promessa.leva)},'pedra-fuga');
// vela acesa
G(()=>{const j=jogo(),ps=Object.values(j.SALA.q.portas).filter(o=>o.para);jura(j,'Vela');const entra=o=>{anda(j,o.para.sala,60);anda(j,'q',200)};
 entra(ps[0]);const v=j.promessa.vela>2000;machuca(j);const ap=!j.promessa.vela;entra(ps[0]);const de=j.promessa.vela>2000;anda(j,ps[0].para.sala,60);const volta=!!j.promessa;entra(ps[0]);j.anda(j.TEMPO_VELA+60);const fim=!j.promessa.vela;entra(ps[0]);anda(j,ps[1].para.sala,60);
 diz('Vela: acende na Galeria, pancada e tempo apagam, voltar pela mesma porta não vale, sair por outra paga',v&&ap&&de&&volta&&fim&&pagou(j,'vela'),[v,ap,de,volta,fim,pagou(j,'vela')].join()+' portas '+ps.map(o=>o.nome+'→'+o.para.sala).join(' '))},'vela');
// jejum
G(()=>{const luta=bebe=>{const j=jogo();jura(j,'Jejum');const d=j.CHEFES.boi,f=d.fora[0]||d.fora[1];j.vai(f.sala,Math.round(f.x-j.SALA[f.sala].x*T),f.y-j.SALA[f.sala].y*T);j.p.x=j.ARENA.meio-40;j.p.y=(j.ARENA.chao??j.cur.y*16+j.cur.chao[j.ARENA.meio-40-j.cur.x*16|0])-20;j.p.inv=1e6;for(let i=0;i<400&&!(j.lutando()&&j.podeBater());i++)j.anda(1);
  if(bebe){j.p.hp=2;j.p.inv=1e6;for(let i=0;i<300&&j.p.hp===2;i++){j.p.inv=1e6;i%60===0?j.aperta('h'):j.anda(1)}}const g=j.p.goles;j.fera.hp=.1;j.acertaFera();for(let i=0;i<900&&!(j.fera.modo==='calma');i++){j.p.inv=1e6;j.estado==='jogo'?j.anda(1):segue(j,1)}j.anda(200);segue(j);return[j,g]};
 const[a,ga]=luta(false),[b]=luta(true);diz('Jejum: vencer sem beber paga; bebendo, não',pagou(a,'jejum')&&b.promessa?.k==='jejum'&&!b.dons.has('jejum'),[pagou(a,'jejum'),b.promessa?.k,/não conta/.test(b.diario.join())].join());a.encheQuartinha();const n=novo();n.comeca('s');n.peguei.add('quartinha');n.encheQuartinha();diz('e a quartinha ganha um gole',a.p.goles===n.p.goles+1,n.p.goles+' e '+a.p.goles)},'jejum');
// mão aberta
G(()=>{const j=jogo();j.p.money=40;jura(j,'Mão');anda(j,'k3',60);anda(j,'e1',60);const rico=!!j.promessa&&/Ainda tem tostão/.test(j.diario.join());const l=jura(j,'Deixar os tostões');const zero=j.p.money===0;anda(j,'k3',60);anda(j,'e1',60);diz('Mão aberta: com dinheiro não vale; na cruz dá para deixar tudo; de bolso vazio, a pé, paga',rico&&l.some(t=>/Deixar/.test(t))&&zero&&pagou(j,'mao'),[rico,zero,pagou(j,'mao')].join());
 j.p.money=30;j.vai('f',340);j.anda(2);j.aperta('u');segue(j);diz('e a venda dá desconto',j.traje==='reisado'&&j.p.money===6,'pagou '+(30-j.p.money)+' em vez de 30')},'mao');
// boca fechada
G(()=>{const j=jogo();jura(j,'Boca');const l=j.salas.filter(r=>r.regiao==='gruta').map(r=>r.id).filter(id=>!j.CHEFE_DA[id]).slice(0,8);for(const id of l.slice(0,3))anda(j,id,60);const tres=j.promessa.salas.size;anda(j,'s',300);const troca=j.promessa.salas.size;for(const id of l.slice(0,5))anda(j,id,60);j.falhaPromessa('mapa');const zera=j.promessa.salas.size;for(const id of l.slice(0,6))anda(j,id,60);const seis=!!j.promessa,n=j.promessa.salas.size;anda(j,l[6],60);
 diz('Boca fechada: sete lugares da mesma região; mudar de região ou abrir o mapa começa de novo',tres===3&&troca===1&&zera===1&&seis&&pagou(j,'boca'),[tres,troca,zera,n,pagou(j,'boca')].join())},'boca');
// sem descanso
G(()=>{const j=jogo();jura(j,'descanso');anda(j,'l',60);vai(j,j.CRUZ);segue(j);const cedo=!!j.promessa;anda(j,'s',300);const vale=j.promessa.vale;const r=j.redes.find(r=>r.sala==='l')||j.redes[1];vai(j,r);j.aperta('u');j.anda(4);const cai=!j.promessa.vale;j.anda(20,'r');anda(j,'s',300);anda(j,'l',60);vai(j,j.CRUZ);segue(j);
 const f=j.folegoTodo();diz('Sem descanso: conta a partir do Terreiro, a rede desfaz, e o fôlego cresce',cedo&&vale===1&&cai&&pagou(j,'descanso')&&f===j.FOLEGO*1.5,[cedo,vale,cai,pagou(j,'descanso'),f].join())},'descanso');
// todas pagas
G(()=>{const j=jogo();for(const k in j.JURAS)j.dons.add(k);vai(j,j.CRUZ);j.aperta('u');diz('com as seis pagas, a cruz fica sossegada',/Não falta pagar nada/.test(j.diario.at(-1)),j.diario.at(-1));j.conversa();
 diz('todo prêmio diz o que mudou',Object.values(j.JURAS).every(q=>q.dom&&q.jura&&q.vai({})))},'todas');
process.exit(0);
