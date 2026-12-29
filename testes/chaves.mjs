// cada obstáculo do mundo abre com a chave certa, usando as regras de verdade (não a imitação do explorador)?
import {novo} from './jogador.mjs';
const base=novo();base.comeca('s');const T=16;let ok=0,ruim=[];
const tenta=(r,o,prep,faz)=>{for(const lado of[-1,1])for(const dy of[0,-1,-2,-3,1]){const j=novo();j.comeca('s');for(const k of['garras','chifre','penas','faisca','guizo','ticao','pisada','cabaca','labareda','riscada'])j.p[k]=true;for(const k in j.CHEFES)if(!['caudal','medo'].includes(k))j.vencidas.add(k);prep&&prep(j);
  const x=lado<0?o.x*T-26:(o.x+o.w)*T+26,y=(o.y+o.h+dy)*T;j.vai(r.id,Math.max(8,Math.min(r.w*T-8,x)),y);j.bichosFora=1;j.anda(24);j.bichosFora=1;j.p.inv=9999;j.p.q=9;if(faz(j,lado,x))return true}return false};
for(const r of base.salas){
 for(const o of r.obs){let foi=false;const tem=j=>j.quebradas.has(o.id);
  if(o.k==='B')foi=tenta(r,o,0,(j,l)=>{for(let n=0;n<3&&!tem(j);n++){const d=l<0?'r':'l';j.anda(6,d);j.p.face=l<0?1:-1;j.p.dashOk=true;j.aperta('dash',d);j.anda(26,d)}return tem(j)});
  else if(o.k==='D')foi=tenta(r,o,0,(j,l)=>{j.p.face=l<0?1:-1;j.p.q=9;j.aperta('f');j.anda(50);return tem(j)});
  else if(o.k==='a'){for(const dx of[.5,1.5,2.5]){const j=novo();j.comeca('s');j.p.pisada=true;j.vai(r.id,(o.x+Math.min(dx,o.w-.5))*T,o.y*T-2);j.bichosFora=1;j.anda(20);j.p.q=9;j.aperta('j','j');j.anda(12,'j');j.p.q=9;j.aperta('f','dn');j.anda(80,'dn');if(tem(j)){foi=true;break}}}
  else if(o.k==='K'&&o.id==='carrancas')foi=tenta(r,o,j=>{for(const k of['carranca1','carranca2','carranca3'])j.peguei.add(k)},j=>{j.anda(700);return tem(j)});
  else if(o.k==='K'){const c=base.coisas.find(c=>c.k==='alav'&&c.nome===o.id.replace('alav:',''))||base.coisas.find(c=>c.k==='alav'&&c.nome===o.id);if(c){const j=novo();j.comeca('s');j.vai(c.sala,c.x-j.SALA[c.sala].x*T,c.y-j.SALA[c.sala].y*T);j.bichosFora=1;j.anda(4);j.p.x=c.x-5;j.p.y=c.y-20;j.aperta('u');foi=tem(j)}}
  if(foi)ok++;else ruim.push(`${r.id} ${o.k} ${o.id} em ${o.x},${o.y} ${o.w}x${o.h}`)}
 for(const v of r.veus||[]){const nome=`${r.id} parede falsa em ${v.x},${v.y}`;let foi=false;for(const l of[-1,1]){const j=novo();j.comeca('s');j.p.garras=true;const y=(v.y+v.h)*T;const x=l<0?v.x*T-16:(v.x+v.w)*T+16;if(x<4||x>r.w*T-4)continue;j.vai(r.id,x,y);j.bichosFora=1;j.anda(12);const d=l<0?'r':'l',x0=j.p.x;for(let n=0;n<70;n++){j.anda(1,d);if(j.cur.id!==r.id)break}const X=j.cur.id===r.id?j.X():l<0?1e4:-1e4;if(l<0?X>(v.x+v.w)*T:X<v.x*T){foi=true;break}}
  if(foi)ok++;else ruim.push(nome)}
}
console.log('abrem',ok,'· com problema',ruim.length+'\n '+ruim.join('\n '));process.exit(0);
