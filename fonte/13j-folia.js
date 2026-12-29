/* ---------- a Folia da Ursa: depois de vencida ela dá festa no beco. Cada folia são levas de bicho, uma atrás da outra ---------- */
let folia=null; // {k: qual, leva: em que leva está, t, vez: já tinha ganhado}
const FOLIAS=[
 {nome:'Folia miúda',diz:'Três levas de bicho pequeno. Quem ganha leva um rótulo: o Arrasta-Pé.',custa:10,forca:1,paga:()=>ganha('rot-arrasta'),levas:['rat rat','tan sau tan','bol rat rat tan']},
 {nome:'Folia grossa',diz:'Faca, chifre e ferrão. Quem ganha leva uma lasca de rapadura.',custa:20,forca:1.3,paga:()=>ganha('lasca-folia'),levas:['lou tan','bod mar mar','pal emb mar','lou bod tan']},
 {nome:'Folia da madrugada',diz:'Só visagem e gente ruim. Quem ganha leva 150 tostões.',custa:30,forca:1.8,paga:()=>dinheiro(150),levas:['mam mam','lou vag vis','som ema mar','bod vis vag','mam lou som']}
];
coisas.push({k:'manso',quem:'ursa',...naFileira(SALA.v7,29),so:()=>emPaz('ursa')&&!folia,perto:()=>fera&&fera.id==='ursa'?fera.x+fera.w/2:null,faz:convidaFolia});
function convidaFolia(){
 const l=FOLIAS.filter((f,i)=>!i||feitos.has('folia'+(i-1)));
 pergunta('La Ursa',vezDe('ursa','A La Ursa quer dinheiro! Quem não der é pirangueiro! Mas quem der, eu boto para brincar. Sobe na roda?','Voltou para a roda! Escolha a folia e segure o chapéu.'),[...l.map((f,i)=>({t:f.nome,d:feitos.has('folia'+i)?`De novo, valendo ${f.custa*2} tostões.`:f.diz,p:praEle(f.custa),off:!podePagar(praEle(f.custa)),faz(){if(!podePagar(praEle(f.custa)))return conversa('La Ursa',['Sem dinheiro? Pirangueiro! Pirangueiro!'],'chefe-ursa');p.money-=praEle(f.custa);som('moeda');abreFolia(i)}})),{t:'Hoje não'}],'chefe-ursa');
}
function abreFolia(k){folia={k,leva:-1,t:0,vez:feitos.has('folia'+k)};p.jejum=1;portaFechada=true;som('portao');tremor=6;for(const x of ARENA.portas)poeira(cur.x*T+x,cur.y*T+cur.chao[x],8,0);letreiro(FOLIAS[k].nome,'La Ursa')}
function andaFolia(){
 if(!folia)return;if(cur.id!=='v7'){folia=null;return}
 const f=folia,F=FOLIAS[f.k];f.t++;if(f.fim){if(f.t>70){folia=null;f.vez?dinheiro(F.custa*2):F.paga()}return}
 // entre uma leva e outra dá tempo de respirar
 if(f.vem){if(--f.vem===0){f.leva++;const l=F.levas[f.leva].split(' '),chao=(cur.y+15)*T,m=p.x+5<ARENA.meio?1:-1;l.forEach((t,i)=>{const D=MOB[t],d=i%2?-m:m,x=trava(p.x+5+d*(120+i*22),ARENA.x0+26,ARENA.x1-26),e=chamaBicho(t,Math.abs(x-p.x)<70?p.x+5-d*(120+i*22):x,D.chao?chao:chao-60-i*9);e.x=trava(e.x,ARENA.x0+18,ARENA.x1-18-e.w);e.px=e.x;e.hp=e.hp*F.forca;e.dir=e.x<p.x?1:-1});som('berro')}return}
 if(f.t<70)return;
 if(!bichos.some(b=>b.vivo&&b.chamado)){if(f.leva>=F.levas.length-1){f.fim=1;f.t=0;portaFechada=false;feitos.add('folia'+f.k);if(TODOS_OS_CHEFES())venceuEmJejum();som('vence');tremor=4;faisca(p.x+5,p.y,30,['#f0b83c','#d3402e','#3f8f5a','#f7ead0'],3.4);letreiro('Ganhou a roda!',F.nome)}else{f.vem=f.leva<0?20:70;if(f.leva>=0)msg(`Leva ${f.leva+1} de ${F.levas.length} no chão.`,110)}}
}
/* na festa ninguém larga a cauda: quem cai só perde a entrada */
function perdeFolia(){for(const b of bichos)if(b.chamado&&b.vivo)morre(b,0);folia=null;portaFechada=false;p.hp=1;p.inv=120;conversa('La Ursa',['Eita, caiu! Chega, chega! Aqui na roda ninguém perde a cauda, só a entrada.','Descanse na rede e volte. A La Ursa espera. E cobra.'],'chefe-ursa',()=>{p.hp=Math.max(p.hp,2)})}
