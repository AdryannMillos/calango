// um jogo inteiro sem tela, para encenar situações com as regras de verdade
import {regras} from './regras.mjs';
export const novo=regras(`
 const lig=o=>{for(const k of['l','r','u','dn','j','a','dash','h','f'])teclas[k]=0;for(const k of o.split(' '))if(k)teclas[k]=1};
 const toca=k=>{toques[k]=1;teclas[k]=1};
 const J={
  comeca(id,x,y){cur=SALA[id||'s'];p=novoCalango();ouro=listaOuro();estado='jogo';if(x!==undefined)this.poe(x,y);entraSala(cur,true);if(x!==undefined)this.poe(x,y);segue(1);diario.length=0;return this},
  poe(x,y){p.x=cur.x*T+x-5;p.y=cur.y*T+(y===undefined?cur.chao[x]:y)-20;p.vx=p.vy=0;p.rest=false;p.safe={x:p.x,y:p.y}},
  vai(id,x,y){for(const k in teclas)teclas[k]=0;p.rest=false;cur=SALA[id];this.poe(x,y);estado='jogo';entraSala(cur,true);segue(1);return this},
  anda(n,k='',f){lig(k);for(let i=0;i<n;i++){passo();if(f&&f(i)===false)return i}return n},
  aperta(k,junto=''){lig(junto);toca(k);passo()},
  conversa(){let n=0;while(estado==='fala'&&n++<20){this.anda(1);this.aperta('u')}return n},
  // nasceu dentro de porta ainda fechada: no jogo, quem está aqui já passou por ela
  abreAqui(){const X=cur.x*T,Y=cur.y*T;for(const o of cur.obs)if(o.id&&p.x+p.w>X+o.x*T-1&&p.x<X+(o.x+o.w)*T+1&&p.y+p.h>Y+o.y*T&&p.y<Y+(o.y+o.h)*T)quebradas.add(o.id)},
  bicho:t=>bichos.find(e=>e.t===t&&e.vivo),X:()=>p.x+5-cur.x*T,Y:()=>p.y+20-cur.y*T,
  get p(){return p},get trapos(){return trapos},get tiros(){return tiros},get leva(){return leva},set leva(v){leva=v},get cauda(){return cauda},get estado(){return estado},set estado(v){estado=v},get bichos(){return bichos},get moedas(){return moedas},get cur(){return cur},get mapa(){return temMapa},get fera(){return fera},set fera(v){fera=v},get porta(){return portaFechada},get portaT(){return portaT},get arma(){return arma},set arma(v){arma=v},get traje(){return traje},get ARENA(){return ARENA},get tralhas(){return tralhas},get cp(){return cp},set cp(v){cp=v},get conv(){return conv},get npcI(){return npcI},
  set bichosFora(v){bichos=[]},camera:()=>[camX,camY],
  diario,T,SALA,CHEFES,CHEFE_DA,VENDAS,comprados,quebradas,tampas,vencidas,lutas,peguei,premios,coisas,redes,visitadas,vistos,ouroPego,REGIOES,salas,feitos,devolvidas,
  achados,usando,matou,chegados,descem,DONOS,FAMILIAS,TROCAS,BASTAM,trazDonos,A_PE,voltouAPe,fareja,TOCA,get pedida(){return pedida},dela,falou,FALA,emCasa,CAUDAS,temVizinho,encheQuartinha,temQuartinha,valeGole,GOLES,
  encheFogos,temFogo,FOGOS,cabeFogo,get fogos(){return fogos},get nuvens(){return nuvens},get moscas(){return moscas},folegoTodo,FOLEGO,zeraPose,mudaCorpo,fechaCaixa,abreCaixa,centro,rocha,cabe,firme,
  ROTULOS,CANTOS,abertos,colados,colaRotulo,descolaRotulo,cantoLivre,abreCanto,pequenos,COMBINAM,paresJuntos,par,tem,praEle,podePagar,
  JURAS,dons,get promessa(){return promessa},promete,falhaPromessa,pagaPromessa,venceuEmJejum,CRUZ,PEDRAS,TEMPO_VELA,ganha,
 lutando,temPremio,entraSala,podeBater,perigoFera,acertaFera,comecaLuta,machuca,foge,caiNoEspinho,interage,perto,caixaGolpe,bate,poeBichos,emPaz,rumo,naParede,
  lenda,LENDAS,MOCA_X,COVA_X,REBOCO,BOMBAS,bocaDas,levaBomba,convite:()=>perto()?.k,set decide(f){decide=f}
 };return J;`);
export const linhas=[];
export const diz=(n,ok,x='')=>linhas.push((ok?'ok   ':'FALHA')+' '+n+(x!==''?' → '+x:''));
process.on('exit',()=>console.log(linhas.join('\n')));
export const pe=j=>`${j.cur.id} ${j.X().toFixed(0)},${j.Y().toFixed(0)}`;
