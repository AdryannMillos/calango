// o portão das carrancas: com uma, com as três, abre, e dá para passar
import {jogo} from './base.mjs';
const n=await jogo({w:1200,h:760,arq:'jogo.html'});const J=c=>n.js(c),L=[],diz=(a,ok,x='')=>L.push((ok?'ok   ':'FALHA')+' '+a+(x!==''?' → '+x:''));
const ate=async(c,t=15000)=>{const i=Date.now();while(Date.now()-i<t){if(await J(c).catch(()=>0))return true;await n.espera(40)}return false};
const poe=x=>J(`p.rest=false;p.vx=p.vy=0;p.x=(SALA.w1.x+${x})*T;p.y=(SALA.w1.y+19)*T-p.h;p.safe={x:p.x,y:p.y};p.inv=999;entraSala(SALA.w1,true);1`);
await J("comeca(1);feitos.add('abertura');p.garras=true;1");await poe(20);await ate("estado==='jogo'&&cur.id==='w1'");
await J("p.x=(SALA.w1.x+33)*T;1");await n.espera(700);await n.foto('pt-1.jpg');diz('sem nenhuma: avisa e fica fechado',await J("$('msg').textContent.includes('três buracos')&&!quebradas.has('carrancas')"),await J("$('msg').textContent"));
await J("teclas.r=1;1");await n.espera(900);await J("teclas.r=0;1");diz('não passa',await J("p.x<(SALA.w1.x+36)*T-p.w+1"),await J("((p.x-SALA.w1.x*T)/T).toFixed(2)"));
await poe(20);await ate("estado==='jogo'");await J("peguei.add('carranca2');p.x=(SALA.w1.x+32)*T;1");await ate("estado==='cena'");await n.espera(420);await n.foto('pt-2.jpg');await ate("estado==='jogo'");diz('com uma: encaixa e diz quantas faltam',await J("feitos.has('posta2')&&!quebradas.has('carrancas')"),await J("$('msg').textContent"));await n.espera(300);await n.foto('pt-3.jpg');
await poe(20);await ate("estado==='jogo'");await J("peguei.add('carranca1').add('carranca3');p.x=(SALA.w1.x+31.5)*T;1");await ate("estado==='cena'");await ate("portao.abrindo>34");await n.foto('pt-4.jpg');await ate("portao.abrindo>105");await n.foto('pt-5.jpg');diz('com as três: abre',await ate("quebradas.has('carrancas')&&estado==='jogo'"),await J("$('msg').textContent"));
await n.espera(200);await n.foto('pt-6.jpg');await J("teclas.r=1;1");diz('e passa para o Rio das Caudas',await ate("cur.id==='w2'",12000),await J("cur.id"));await J("teclas.r=0;1");
diz('fica guardado',await J("(guardaJogo(),JSON.parse(localStorage.getItem('calango-progresso')).quebradas.includes('carrancas'))"));
console.log(L.join('\n'));console.log(n.logs.join('\n').slice(0,1200)||'sem avisos');await n.fecha();process.exit(0);
