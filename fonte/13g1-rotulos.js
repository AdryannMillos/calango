/* ---------- rótulos de caixa de fósforo: colados na armadura, cada um muda alguma coisa ----------
   A caixa tem quatro lados. Rótulo grande só cabe na frente ou nas costas; pequeno vai nos lados, dois em cada.
   Cola e troca na hora, deitado na rede. O da frente aparece no peito dele */
const ROTULOS={
 bode:{nome:'Bode Valente',diz:'O golpe dói mais.',grande:1},
 sebo:{nome:'Sebo de Bode',diz:'O golpe alcança mais longe.',grande:1},
 corisco:{nome:'Corisco',diz:'Com uma mosquinha só, o golpe dói quase o dobro.',grande:1},
 palha:{nome:'Palha Seca',diz:'O palito acende com dois golpes certos e queima por mais tempo.',grande:1},
 santo:{nome:'Santinho',diz:'Duas mosquinhas de vida a mais.',grande:1},
 seteanos:{nome:'Sete Anos',diz:'Uma vez por descanso, a pancada que derrubaria deixa ele com uma mosquinha.',grande:1},
 bocalivre:{nome:'Boca-Livre',diz:'A primeira mosquinha perdida em cada luta volta sozinha.',grande:1},
 mandacaru:{nome:'Mandacaru',diz:'Quem machuca ele se espeta também.',grande:1},
 arrasta:{nome:'Arrasta-Pé',diz:'A caixa que desliza deixa fogo no chão.',grande:1},
 saojoao:{nome:'São João Fora de Época',diz:'Um fogo a mais de cada tipo.',grande:1},
 estopa:{nome:'Estopa',diz:'Fogo que não acerta ninguém volta para a mão.',grande:1},
 dormida:{nome:'Brasa Dormida',diz:'A cada três golpes com o palito aceso, volta um fogo.',grande:1},
 fole:{nome:'Fole de Oito Baixos',diz:'Os fogos estouram maior e doem mais.',grande:1},
 prea:{nome:'Preá',diz:'Anda mais ligeiro.'},
 grilo:{nome:'Grilo',diz:'Bater para baixo joga mais alto, e o golpe quase não empurra para trás.'},
 couro:{nome:'Couro Cru',diz:'Depois de apanhar, fica mais tempo sem se machucar.'},
 varanda:{nome:'Varanda',diz:'Bebe água mais depressa, como quem tem rede.'},
 xodo:{nome:'Xodó',diz:'Com a cauda no lugar, cada gole cura uma mosquinha a mais.'},
 cochilo:{nome:'Cochilo',diz:'Levanta da rede com o palito aceso.'},
 fumaca:{nome:'Fumaça',diz:'A bombinha deixa uma nuvem, e bicho não enxerga ele lá dentro.'},
 rabo:{nome:'Rabo Preso',diz:'Quando foge, fica com metade dos tostões.'},
 ima:{nome:'Mão de Vaca',diz:'Tostão vem sozinho para a mão.'},
 fiado:{nome:'Fiado',diz:'Compra devendo, até cinquenta tostões.'},
 cabracega:{nome:'Cabra-Cega',diz:'O mapa some, e bicho deixa o dobro de tostão.'},
 vagalume:{nome:'Vaga-Lume',diz:'Alumia mais longe no escuro.'}
};
/* os lugares da caixa. No começo só abrem a frente e um dos lados; a renda abre as costas, e quem forra a caixa abre os outros */
const CANTOS={frente:{nome:'Frente',grande:1},a:{nome:'Lado'},b:{nome:'Lado'},costas:{nome:'Costas',grande:1},c:{nome:'Outro lado'},d:{nome:'Outro lado'}};
const achados=new Set(),abertos=new Set(['frente','a']),colados={frente:'',a:'',b:'',costas:'',c:'',d:''};
const cabeEm=(k,c)=>!!CANTOS[c].grande===!!ROTULOS[k].grande,ondeColou=k=>Object.keys(CANTOS).find(c=>colados[c]===k),cantoLivre=k=>Object.keys(CANTOS).find(c=>abertos.has(c)&&!colados[c]&&cabeEm(k,c));
const pequenos=()=>Object.keys(CANTOS).filter(c=>!CANTOS[c].grande&&abertos.has(c)).length;
function abreCanto(c=Object.keys(CANTOS).find(c=>!abertos.has(c)&&!CANTOS[c].grande)){if(c)abertos.add(c)}
/* cola num lugar; se já tinha outro ali, ele sai. Colando o que já está na caixa, os dois trocam de lugar */
function colaRotulo(k,c=cantoLivre(k)){
 if(!c||!abertos.has(c)||!cabeEm(k,c))return false;const antes=ondeColou(k),outro=colados[c];if(antes===c)return true;
 if(antes)colados[antes]=outro;else if(outro)descolaRotulo(outro);
 colados[c]=k;if(!antes){usando.add(k);mudaRotulo(k,true)}return true;
}
function descolaRotulo(k){const c=ondeColou(k);if(c)colados[c]='';if(usando.delete(k))mudaRotulo(k,false)}
function mudaRotulo(k,on){if(k==='santo'){p.max+=on?2:-2;p.hp=p.max}if(k==='saojoao')encheFogos()}
/* ===== rótulo que combina ===== dois colados ao mesmo tempo fazem uma terceira coisa. Cada par é um segredo: o caderno só mostra os que ele já achou */
const COMBINAM={
 espinho:{de:['mandacaru','arrasta'],nome:'Rastro de Espinho',diz:'A caixa que desliza deixa espinho no chão, em vez de fogo. Dura mais e dói mais.'},
 festa:{de:['saojoao','fole'],nome:'Fogo de Dois Tempos',diz:'Cada fogo estoura duas vezes no mesmo lugar.'},
 fumaceiro:{de:['fumaca','estopa'],nome:'Fumaceiro',diz:'Todos os fogos deixam nuvem, e não só a bombinha.'},
 sesta:{de:['varanda','cochilo'],nome:'Sesta',diz:'Cada gole de água acende o palito.'},
 relampago:{de:['corisco','seteanos'],nome:'Relâmpago',diz:'Quando o Sete Anos segura a queda, o palito acende na hora.'},
 calote:{de:['fiado','rabo'],nome:'Calote',diz:'Quem foge devendo deixa a dívida para trás.'}
};
const paresAchados=new Set(),par=k=>COMBINAM[k].de.every(tem),paresJuntos=()=>Object.keys(COMBINAM).filter(par);
/* ===== comprar ===== quem pagou a promessa Mão Aberta tem desconto; quem usa o Fiado pode ficar devendo */
const FIADO=50,praEle=n=>dons.has('mao')?Math.ceil(n*.8):n,podePagar=n=>p.money-n>=(tem('fiado')?-FIADO:0),quantoFalta=n=>n-p.money-(tem('fiado')?FIADO:0);
