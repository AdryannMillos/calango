/* ---------- o recheio das salas novas: placas, recados, tesouros e bichos escritos junto com a planta de cada uma ---------- */
const cofres=[],naFileira=(r,x,j)=>em(r.id,x*T,j===undefined?alturaDe(r,x):j*T);
/* rótulos de caixa de fósforo: colados na armadura, cada um muda alguma coisa. "custa" é quanto espaço ocupa na caixa */
const ROTULOS={
 varanda:{nome:'Varanda',diz:'Cura mais depressa, como quem tem rede.',custa:2},
 fumaca:{nome:'Fumaça',diz:'Riscar o palito para curar solta uma roda de fumaça que queima quem estiver perto.',custa:1},
 arrasta:{nome:'Arrasta-Pé',diz:'A carreira deixa fogo no chão.',custa:2},
 prea:{nome:'Preá',diz:'Anda e corre mais ligeiro.',custa:1},
 grilo:{nome:'Grilo',diz:'Bater para baixo joga mais alto, e o golpe quase não empurra para trás.',custa:1},
 palha:{nome:'Palha Seca',diz:'O palito acende com dois golpes certos e queima por mais tempo.',custa:2},
 sebo:{nome:'Sebo de Bode',diz:'O golpe alcança mais longe.',custa:2},
 bode:{nome:'Bode Valente',diz:'O golpe dói mais.',custa:3},
 corisco:{nome:'Corisco',diz:'Com um palito só de vida, o golpe dói quase o dobro.',custa:2},
 couro:{nome:'Couro Cru',diz:'Depois de apanhar, fica mais tempo sem se machucar.',custa:2},
 mandacaru:{nome:'Mandacaru',diz:'Quem machuca ele se espeta também.',custa:1},
 rabo:{nome:'Rabo Preso',diz:'Quando foge, fica com metade dos tostões.',custa:1},
 estopa:{nome:'Estopa',diz:'Faísca, labareda, pisada e cura gastam menos quentura.',custa:3},
 dormida:{nome:'Brasa Dormida',diz:'Cada golpe esquenta mais a caixa.',custa:2},
 fole:{nome:'Fole de Oito Baixos',diz:'Faísca, labareda e pisada doem mais.',custa:2},
 ima:{nome:'Mão de Vaca',diz:'Tostão vem sozinho para a mão.',custa:1},
 vagalume:{nome:'Vaga-Lume',diz:'Alumia mais longe no escuro.',custa:1},
 santo:{nome:'Santinho',diz:'Dois palitos de vida a mais.',custa:3}
};
const achados=new Set();let espacos=3; // rótulos que ele tem, e quanto cabe na caixa
for(const r of salas){
 for(const[x,texto,j]of r.placas||[])coisas.push({k:'placa',...naFileira(r,x,j),texto});
 for(const[x,titulo,texto,j,tipo='recado']of r.recados||[])coisas.push({k:tipo,rec:r.id+'-'+x,...naFileira(r,x,j),titulo,texto,faz:t=>{lidos.add(r.id+'-'+x);conversa(t.titulo,[].concat(t.texto),'recado')}});
 for(const[x,nome,j]of r.alavs||[])coisas.push({k:'alav',...naFileira(r,x,j),nome,faz:puxa});
 for(const[x,j]of r.ouro||[])ouroOnde.push([r.id,x*T,j*T-9]);
 (r.caudas||[]).forEach(([x,j],i)=>premios.push({id:`cauda-${r.id}-${i}`,tipo:'cauda',...em(r.id,x*T,j*T-12)}));
 (r.lascas||[]).forEach(([x,j],i)=>premios.push({id:`lasca-${r.id}-${i}`,tipo:'lasca',...em(r.id,x*T,j*T-15)}));
 for(const[id,x,j]of r.tesouros||[])premios.push({id,...(id.startsWith('rot-')?{tipo:'rotulo'}:id.startsWith('amolar')?{tipo:'amolar'}:{}),...em(r.id,x*T,j*T-15)});
 (r.cofres||[]).forEach(([x,j,n=8],i)=>cofres.push({id:`cofre-${r.id}-${i}`,...naFileira(r,x,j),n}));
 for(const b of(r.bichos||'').split('|')){if(!b.trim())continue;const[t,xy,ab]=b.trim().split(/\s+/),[x,j]=xy.split(',').map(Number),[a,c]=ab?ab.split('-').map(Number):[x-5,x+5],D=MOB[t];
  const lugar=D?.teto||t==='mor'?noTeto(r.id,x*T,j*T):naFileira(r,x,j);ondeBichos.push({t,...lugar,a:a*T,b:c*T})}
}
const lidos=new Set(),CAUDAS=premios.filter(q=>q.tipo==='cauda').length,LASCAS=premios.filter(q=>q.tipo==='lasca').length;
const quantos=t=>premios.filter(q=>q.tipo===t&&peguei.has(q.id)).length;
/* o que se apanha encostando. Cauda perdida é ligeira; tesouro para tudo e mostra o que é */
function apanhaPremio(){
 for(const q of premios)if(q.sala===cur.id&&temPremio(q.id)&&bate(p,{x:q.x-9,y:q.y-14,w:18,h:32})){
  peguei.add(q.id);
  if(q.tipo==='cauda'){const n=quantos('cauda');som('caudinha');tremor=2;faisca(q.x,q.y,22,['#7fe6f2','#d8fbff','#ffc93c'],2.4);msg(`Cauda perdida: ${n} de ${CAUDAS}.`+(n===1?' Alguém deixou ela para trás no dia da Retirada. Vó Jabota, no Terreiro, vai gostar de ver.':''),n===1?420:200);return}
  p.vx=0;p.dashT=0;p.pisa=0;estado='pega';pegaT=0;pegaO=q.tipo&&q.tipo!=='rotulo'?q.tipo:q.id;som('tesouro');pegaDiz=(PREMIO[q.tipo]||PREMIO[q.id])(q);tremor=5;faisca(q.x,q.y,30,['#bfe0a0','#ffc93c','#fff1c1'],3);return
 }
}
function dicasDoCaminho(){
 const lx=p.x-cur.x*T,s=cur.id;
 if(s==='l'){if(!p.garras&&lx<560&&lx>430)umaVez('velas','Velas acesas e fitas penduradas: tem caminho lá pra cima.');if(lx<306&&lx>126&&p.onGround)umaVez('pula','Espinho de ponta vermelha machuca. Segure o pulo para passar.')}
 if(s==='f'&&lx>560&&p.onGround)umaVez('buraco','Tem um buraco no chão: é por ele que se desce para a olaria.');
 if(s==='r'&&p.molhado)umaVez('rio','A água é rasa e só empurra. Onde ela borbulha, vem peixe pulando.');
 if(s==='a'&&p.garras&&p.plat&&lx>352&&lx<400)umaVez('desce','Para descer, ande até o buraco. Em qualquer prateleira, {baixo} com {pular} também desce.');
 if(cur.escuro&&!p.candeeiro)umaVez('escuro','Breu fechado. Com um candeeiro dava para enxergar o caminho.');
}
