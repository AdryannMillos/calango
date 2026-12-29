/* ---------- promessas: no cruzeiro do Mirante ele jura uma de cada vez. Pagou, o dom fica para sempre, e a Beata pendura uma pecinha
   de madeira na parede da Capelinha. Não deu certo? A promessa continua de pé: é só tentar de novo ---------- */
const dons=new Set(); // promessas pagas
let promessa=null; // a que está valendo: {k, e o que cada uma precisa lembrar}
const JURAS={
 pedra:{nome:'Pedra na cabeça',jura:'Levar uma pedra da Boca da gruta até esta cruz, sem apanhar nenhuma vez.',dom:'O golpe fica mais pesado.',vai:q=>q.leva?'A pedra está na cabeça. Leve até a cruz do Mirante, sem apanhar.':'Pegue uma pedra na Boca da gruta.'},
 vela:{nome:'Vela acesa',jura:'Atravessar a Galeria das Mãos, de uma porta a outra, sem deixar a vela apagar.',dom:'Ele enxerga no escuro.',vai:()=>'Entre na Galeria das Mãos por uma porta e saia por outra. Pancada apaga a vela, e o tempo também.'},
 jejum:{nome:'Jejum',jura:'Vencer um chefe sem beber gole nenhum no meio da luta.',dom:'Um gole a mais na quartinha.',vai:()=>'Vença um chefe sem beber água durante a luta.'+(TODOS_OS_CHEFES()?' Não sobrou nenhum? A Folia da La Ursa também vale.':'')},
 mao:{nome:'Mão aberta',jura:'Chegar no Engenho a pé, sem um tostão no bolso.',dom:'Desconto em toda venda.',vai:()=>'Entre no Engenho a pé, sem tostão nenhum. Quem tem dinheiro sobrando pode deixar no pé da cruz.'},
 boca:{nome:'Boca fechada',jura:'Andar por sete lugares de uma mesma região, sem abrir o mapa.',dom:'O mapa marca onde ainda tem coisa escondida.',vai:q=>q.salas?.size?`Sem abrir o mapa: ${q.salas.size} de 7 lugares (${REGIOES[q.reg].nome}).`:'Ande por sete lugares de uma mesma região sem abrir o mapa.'},
 descanso:{nome:'Sem descanso',jura:'Subir a Serra, do Terreiro até esta cruz, sem deitar na rede, sem caminhão e sem fugir.',dom:'O fôlego na parede e no teto dura mais.',vai:q=>q.vale?'Já saiu do Terreiro. Suba até a cruz sem deitar em rede nenhuma.':'Passe pelo Terreiro e suba até a cruz sem deitar em rede nenhuma.'}
};
const TODOS_OS_CHEFES=()=>Object.keys(CHEFES).every(k=>vencidas.has(k)),TEMPO_VELA=2700; // quarenta e cinco segundos
/* a cruz e o monte de pedras */
const CRUZ={...naFileira(SALA.a4,27)},PEDRAS=naFileira(SALA.g,20.5);
coisas.push({k:'cruz',...CRUZ,faz:falaComCruz},{k:'pedra',...PEDRAS,so:()=>promessa?.k==='pedra'&&!promessa.leva,faz(){promessa.leva=1;som('madeira');poeira(p.x+5,p.y,6,0);msg('A pedra está na cabeça. Agora é a pé até a cruz do Mirante, sem levar pancada.',320)}});
for(const k in JURAS)PREMIO['dom-'+k]=()=>`Promessa paga: ${JURAS[k].nome}! ${JURAS[k].dom}`;
let juraDiz='',deCarona=false; // recado que espera a vez; chegou nesta sala de caminhão?
const avisaJura=t=>{juraDiz=t};
function promete(k){promessa={k};som('sineta');faisca(CRUZ.x,CRUZ.y-50,16,['#ffd27a','#fff1c1','#c33a2e'],2);if(k==='boca')contaLugar(cur);msg('Está prometido. '+JURAS[k].vai(promessa),420)}
function falaComCruz(){
 perdeSonho();
 const falta=Object.keys(JURAS).filter(k=>!dons.has(k)&&k!==promessa?.k),o=falta.map(k=>({t:JURAS[k].nome,d:JURAS[k].jura+' Ganha: '+JURAS[k].dom[0].toLowerCase()+JURAS[k].dom.slice(1),faz(){promete(k)}}));
 if(!promessa&&!o.length)return conversa('Cruzeiro',['Seis fitas novas na madeira. Não falta pagar nada. A cruz range com o vento, sossegada.'],'recado');
 if(promessa){
  if(promessa.k==='mao'&&p.money>0)o.unshift({t:'Deixar os tostões no pé da cruz',d:`Todos os ${p.money}. Eles não voltam.`,faz(){som('moeda');for(let i=0;i<Math.min(24,p.money);i++)faisca(CRUZ.x+acaso(-12,12),CRUZ.y-6,1,['#ffc93c','#fff2b0'],1.4);p.money=0;msg('Mão aberta, bolso vazio. Agora é a pé até o Engenho.',320)}});
  o.push({t:'Desistir de “'+JURAS[promessa.k].nome+'”',d:'Dá para prometer de novo quando quiser.',faz(){promessa=null;msg('A fita foi embora no vento.',220)}});
 }
 pergunta('Cruzeiro',promessa?`Uma promessa de cada vez. A sua: ${JURAS[promessa.k].nome}. ${JURAS[promessa.k].vai(promessa)} Quer trocar?`:vezDe('cruz','Um cruzeiro cheio de fita. Cada fita, uma promessa. Quem promete e paga ganha para sempre. O que ele promete?','O que ele promete agora?'),[...o,{t:'Agora não'}],'recado');
}
/* pagou: o dom fica */
function pagaPromessa(){
 const k=promessa.k;promessa=null;juraDiz='';dons.add(k);if(k==='jejum'&&temQuartinha())p.goles++;if(k==='descanso')p.fol=folegoTodo();
 ganha('dom-'+k);
}
/* o que desfaz a conta. A promessa não cai: ela volta para o começo */
function falhaPromessa(m){
 if(m==='gole'){p.jejum=0;if(promessa?.k==='jejum'&&lutando())avisaJura('Bebeu no meio da luta: este chefe não conta para o jejum.');return}
 const q=promessa;if(!q)return;
 if(q.k==='pedra'&&q.leva&&(m==='pancada'||m==='fuga'||m==='carona')){q.leva=0;som('caco');cacos(p.x+5,p.y-6,12,2,PEDRINHAS);avisaJura(m==='carona'?'Com pedra na cabeça, caminhão não vale. Tem outra na Boca da gruta.':'A pedra caiu da cabeça. Tem outra na Boca da gruta.')}
 else if(q.k==='vela'&&q.vela>0&&(m==='pancada'||m==='fuga'||m==='tempo')){q.vela=0;som('sopro',.6);avisaJura(m==='tempo'?'A vela se acabou. Saia da Galeria e entre de novo.':'A vela apagou. Saia da Galeria e entre de novo.')}
 else if(q.k==='descanso'&&q.vale&&(m==='rede'||m==='fuga'||m==='carona')){q.vale=0;avisaJura('Descansou no meio do caminho. Para valer, comece de novo no Terreiro.')}
 else if(q.k==='boca'&&m==='mapa'&&q.salas?.size){q.salas=null;contaLugar(cur);avisaJura('Abriu o mapa: a conta dos lugares começou de novo.')}
}
function contaLugar(r){const q=promessa;if(!r||r.fora)return;if(!q.salas||q.reg!==r.regiao){q.reg=r.regiao;q.salas=new Set()}q.salas.add(r.id)}
/* entrou numa sala */
function andaPromessaDeSala(r){
 const q=promessa,veio=q&&q.sala;if(!q)return;q.sala=r.id;
 if(q.k==='vela'){
  // a porta por onde entrou não vale para sair
  if(r.id==='q'){q.vela=TEMPO_VELA;q.de=veio||'';avisaJura('A vela acendeu. Saia por outra porta antes que ela se acabe.')}
  else if(veio==='q'){const paga=q.vela>0&&q.de&&r.id!==q.de&&!p.rest;q.vela=0;if(paga)pagaPromessa()}
 }
 else if(q.k==='mao'&&r.regiao==='engenho'&&SALA[veio]&&SALA[veio].regiao!=='engenho'&&!deCarona&&!p.rest){if(p.money<=0&&!(cauda&&cauda.money>0))pagaPromessa();else avisaJura(p.money>0?'Ainda tem tostão no bolso: assim a promessa não conta.':'Os tostões que ficaram na cauda também contam. Assim a promessa não vale.')}
 else if(q.k==='boca'){contaLugar(r);if(q.salas.size>=7)pagaPromessa()}
 else if(q.k==='descanso'&&r.id==='s'&&!q.vale&&!p.rest){q.vale=1;avisaJura('Do Terreiro até a cruz do Mirante, sem deitar em rede nenhuma: começou.')}
}
/* a cada passo do jogo */
function andaPromessa(){
 if(estado!=='jogo')return;const q=promessa;
 if(juraDiz&&msgT<=30){msg(juraDiz,320);juraDiz='';return}
 if(!q)return;
 if(q.k==='vela'&&q.vela>0&&--q.vela===0){q.vela=1;falhaPromessa('tempo')}
 // o jejum só é pago depois que o chefe se levanta e a poeira baixa
 if(q.k==='jejum'&&q.pagou){if(!lutando()&&!folia&&p.onGround&&!(fera&&['cai','volta'].includes(fera.modo)))pagaPromessa();return}
 if(cur.id==='a4'&&Math.abs(p.x+5-CRUZ.x)<20&&Math.abs(p.y+20-CRUZ.y)<30&&(q.k==='pedra'&&q.leva||q.k==='descanso'&&q.vale))pagaPromessa();
}
/* venceu alguém sem beber */
function venceuEmJejum(){if(promessa?.k==='jejum'&&p.jejum)promessa.pagou=1}
