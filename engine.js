
'use strict';
const N=10, MAXHP=10, ROUNDS=6, D=[[0,-1],[1,0],[0,1],[-1,0]], $=id=>document.getElementById(id);
const E=[{name:'Нейтральная',s:'Н',c:'#c6b8eb'},{name:'Огонь',s:'О',c:'#ff9a75'},{name:'Лёд',s:'Л',c:'#7bd6f7'},{name:'Ветер',s:'В',c:'#86e1ba'}];
const zero=()=>[0,0,0,0], neutral=n=>[n,0,0,0], total=v=>v.reduce((a,b)=>a+b,0), add=(a,b)=>a.map((v,i)=>v+b[i]), sub=(a,b)=>a.map((v,i)=>v-b[i]), copy=x=>JSON.parse(JSON.stringify(x));
function typed(i,n){let a=zero();a[i]=n;return a}
// Exact, explicitly fixed order for limited capacity and combat: neutral, fire, ice, air.
function take(v,n){return v.map(x=>{let k=Math.min(x,Math.max(0,n));n-=k;return k})}
const types={
 source:{name:'Источник',c:'#efc36d',symbol:'✦',ins:[],outs:[1],desc:'Создаёт 1–3 нейтральной энергии; каждая единица стоит 1 ману. Выбери мощность кнопкой режима.'},
 line:{name:'Канал',c:'#a6b8db',symbol:'',ins:[3],outs:[1],desc:'Передаёт поток без потерь, сохраняя состав.'},
 turn:{name:'Поворот',c:'#a6b8db',symbol:'',ins:[3],outs:[2],flip:true,desc:'Поворачивает поток. Можно отразить, чтобы направить в другую сторону.'},
 split:{name:'Развилка',c:'#c9a3f3',symbol:'',ins:[3],outs:[1,2],flip:true,desc:'Распределяет каждый тип энергии между выходами ① и ②. По умолчанию примерно пополам; после выбора настрой количество для ①.'},
 merge:{name:'Объединитель',c:'#c9a3f3',symbol:'',ins:[3,2],outs:[1],flip:true,desc:'Складывает потоки с двух входов, сохраняя количество каждого типа. Работает и с одним подключённым входом.'},
 boost:{name:'Усилитель',c:'#c9a3f3',symbol:'+1',ins:[3],outs:[1],desc:'При ненулевом входе добавляет 1 нейтральную энергию за 1 ману.'},
 fire:{name:'Огненный',c:E[1].c,symbol:'О',ins:[3],outs:[1],conv:1,desc:'Преобразует весь входящий поток в огненный за 1 ману. Каждые 2 эффективные огненные энергии дают +1 урон противнику.'},
 ice:{name:'Ледяной',c:E[2].c,symbol:'Л',ins:[3],outs:[1],conv:2,desc:'Преобразует весь поток в ледяной за 1 ману. Если эффективно использованы 2+ единицы льда, противник получит −1 ману в следующем раунде.'},
 wind:{name:'Воздушный',c:E[3].c,symbol:'В',ins:[3],outs:[1],conv:3,desc:'Преобразует весь поток в воздушный за 1 ману. Каждые 2 эффективные единицы рассеивают 1 энергию в накопителе противника.'},
 battery:{name:'Накопитель',c:'#e3cf78',symbol:'Н',ins:[3],outs:[],desc:'Заряд: сохраняет до 2 энергии с её типом. Разряд: выпускает весь запас без затрат маны.'},
 attack:{name:'Атака',c:'#f0b091',symbol:'⚔',ins:[3],outs:[],desc:'Каждая единица входящей энергии наносит 1 базовый урон. У непроблокированной энергии срабатывают свойства стихий.'},
 shield:{name:'Щит',c:'#7ba9ff',symbol:'Щ',ins:[3],outs:[],desc:'Каждая входящая единица блокирует 1 базовый урон. Свойства стихий срабатывают только у энергии, которая действительно заблокировала урон.'}
};
const keys=Object.keys(types), base={source:1,line:10,turn:10,split:1,merge:1,boost:1,attack:1,shield:1},
 bagBase={split:2,merge:2,boost:3,fire:3,ice:3,wind:3,battery:1,attack:2,shield:2},
 allStock={source:1,line:16,turn:16,split:4,merge:4,boost:4,fire:4,ice:4,wind:4,battery:1,attack:4,shield:4};
let game, selected='source', rotation=0, mirrored=false, focus=-1, eraseMode=false, edit=0;
const empty=()=>Array(N*N).fill(null), tile=(t,r=0,m=undefined,f=false,alloc=null)=>({t,r,m:m??(t==='source'?3:0),f,alloc}), idx=(x,y)=>y*N+x;
function ports(t){let q=types[t.t],ins=q.ins,outs=q.outs;if(t.t==='battery'&&t.m===1){ins=[];outs=[1]}const dir=d=>((t.f?((6-d)%4):d)+t.r)%4;return {ins:ins.map(dir),outs:outs.map(dir)}}
function neighbor(i,d){let x=i%N+D[d][0],y=Math.floor(i/N)+D[d][1];return x>=0&&x<N&&y>=0&&y<N?idx(x,y):-1}
function stockCount(b){const a={};for(const t of b)if(t)a[t.t]=(a[t.t]||0)+1;return a}
function fits(b,p){let a=stockCount(b);return Object.keys(a).every(t=>a[t]<=(p.stock[t]||0))}
// Topological evaluation: each node evaluates exactly once, only after all potential upstream nodes.
function calc(b,p){
 let out={cost:0,attack:zero(),shield:zero(),charge:zero(),release:zero(),lost:zero(),flow:{},inputs:{},branches:{},errors:[],warnings:[],active:0};
 if(!fits(b,p))out.errors.push('Недостаточно жетонов.');
 const inputs=Array.from({length:b.length},zero), edges=Array(b.length).fill(null), indegree=Array(b.length).fill(0),queue=[];
 const used=b.reduce((s,t)=>s+!!t,0);
 for(let i=0;i<b.length;i++){if(!b[i])continue;let po=ports(b[i]);edges[i]=po.outs.map(d=>{let j=neighbor(i,d);if(j>=0&&b[j]&&ports(b[j]).ins.includes((d+2)%4)){indegree[j]++;return j}return -1})}
 for(let i=0;i<b.length;i++)if(b[i]&&indegree[i]===0)queue.push(i);
 // Generate a complete topological order, independently of flow. Inactive loops are invalid too.
 const order=[];for(let k=0;k<queue.length;k++){let i=queue[k];order.push(i);for(let j of edges[i])if(j>=0&&--indegree[j]===0)queue.push(j)}
 if(order.length!==used)out.errors.push('Обнаружен замкнутый цикл. Циклы пока запрещены.');
 if(out.errors.length)return out;
 out.paths=[];out.depth={};function send(i,port,v){if(!total(v))return;let j=edges[i][port]??-1;if(j<0)out.lost=add(out.lost,v);else {inputs[j]=add(inputs[j],v);let depth=out.depth[i]||0;out.paths.push({i,j,v,depth});out.depth[j]=Math.max(out.depth[j]||0,depth+1)}}
 let stored=copy(p.stored);
 for(let i of order){
  const t=b[i], incoming=inputs[i], n=total(incoming);let v=incoming;out.inputs[i]=copy(incoming);
  if(t.t==='source'){v=neutral(t.m);out.cost+=t.m}
  else if(t.t==='battery'&&t.m===1){v=copy(stored);stored=zero();out.release=add(out.release,v)}
  else if(n===0){continue}
  if(!total(v))continue;
  out.active++;
  switch(t.t){
   case 'line':case 'turn':case 'merge':case 'source':send(i,0,v);break;
   case 'split':{let left=v.map((k,j)=>t.alloc?.[j]==null?Math.ceil(k/2):Math.min(k,Math.max(0,t.alloc[j]))),right=sub(v,left);out.branches[i]=[left,right];send(i,0,left);send(i,1,right);break}
   case 'boost':out.cost++;v=add(v,neutral(1));send(i,0,v);break;
   case 'fire':case 'ice':case 'wind':out.cost++;v=typed(types[t.t].conv,n);send(i,0,v);break;
   case 'attack':out.attack=add(out.attack,v);break;
   case 'shield':out.shield=add(out.shield,v);break;
   case 'battery':if(t.m===1)send(i,0,v);else{let c=take(v,Math.max(0,2-total(stored)));stored=add(stored,c);out.charge=add(out.charge,c);out.lost=add(out.lost,sub(v,c))}break;
  }
  out.flow[i]=copy(v);
 }
 out.storedAfter=stored;
 if(out.cost>p.mana)out.errors.push('Не хватает маны: нужно '+out.cost+', доступно '+p.mana+'.');
 if(total(out.lost))out.warnings.push('Потеряно энергии: '+total(out.lost)+' (незамкнутая ветвь или заполненный накопитель).');
 if(used-out.active>0)out.warnings.push('Неактивных жетонов: '+(used-out.active)+'.');
 if(!out.active)out.warnings.push('Нет активного источника. Можно пропустить раунд.');
 return out;
}
function mkplayer(){return {hp:MAXHP,mana:5,stored:zero(),frozen:false,stock:{...base},bag:Object.entries(bagBase).flatMap(([t,n])=>Array(n).fill(t)),board:empty(),history:[],offer:[],chosen:null}}
function drawOffer(p){p.offer=[];p.chosen=null;if(game.supply==='all'){p.stock={...allStock};return}for(let i=0;i<3&&p.bag.length;i++){let j=Math.floor(Math.random()*p.bag.length);p.offer.push(p.bag.splice(j,1)[0])}}
function pick(p,i){if(i<0||i>=p.offer.length)return false;let t=p.offer[i];p.bag.push(...p.offer.filter((_,j)=>j!==i));p.offer=[];p.chosen=t;p.stock[t]=(p.stock[t]||0)+1;return true}
function botPick(p){if(!p.offer.length)return;let value=t=>({fire:3.5,ice:3,wind:total(game.p[0].stored)>0?3.5:1.4,battery:2.5,boost:3,attack:1.2,shield:1.5,merge:1.3,split:1.3}[t]||1)/(1+.65*(p.stock[t]||0))+Math.random()*.7;let ranked=p.offer.map((t,i)=>[i,value(t)]).sort((a,b)=>b[1]-a[1]);pick(p,ranked[0][0])}
function log(title,lines=[]){game.log.unshift({title,lines})}
function who(i){return i===0?(game.mode==='manual'?'Игрок 1':'Вы'):game.mode==='bot'?'Варлок':'Игрок 2'}
function pcur(){return game.p[edit]}
function editable(){return game.phase==='build'&&!game.locked[edit]&&!pcur().offer.length&&(edit===0||game.mode==='manual')}
function resetSelection(){focus=-1;selected='source';rotation=0;mirrored=false;eraseMode=false}
function start(){game={mode:$('mode').value,supply:$('supply').value,round:1,phase:'build',p:[mkplayer(),mkplayer()],log:[],last:null,locked:[false,false]};edit=0;resetSelection();for(let i=0;i<(game.mode==='sandbox'?1:2);i++)drawOffer(game.p[i]);if(game.mode==='bot')botPick(game.p[1]);log('Раунд 1 · подготовка',[game.supply==='all'?'Все элементы доступны.':'Каждый выбирает один жетон из трёх.']);render()}
function draftPick(i){if(game.phase!=='build'||game.locked[edit])return;let p=pcur();if(!pick(p,i))return;render()}
function save(){let p=pcur();p.history.push(copy(p.board));if(p.history.length>100)p.history.shift()}
function current(){return focus>=0?pcur().board[focus]:null}
function choose(t){selected=t;rotation=0;mirrored=false;focus=-1;eraseMode=false;render()}
function clickCell(i){if(!editable())return;let p=pcur(),old=p.board[i];if(eraseMode){if(old){save();p.board[i]=null}focus=-1;render();return}if(old){focus=i;selected=old.t;rotation=old.r;mirrored=old.f;render();return}let used=stockCount(p.board)[selected]||0;if(used>=(p.stock[selected]||0)){focus=-1;render();return}save();p.board[i]=tile(selected,rotation,undefined,mirrored);focus=i;render()}
function rotate(){if(!editable())return;let t=current();if(t){save();t.r=(t.r+1)%4;rotation=t.r}else rotation=(rotation+1)%4;render()}
function flip(){if(!editable()||!types[current()?.t||selected].flip)return;let t=current();if(t){save();t.f=!t.f;mirrored=t.f}else mirrored=!mirrored;render()}
function modeTile(){if(!editable())return;let t=current();if(!t||!['source','battery'].includes(t.t))return;save();t.m=t.t==='source'?t.m%3+1:1-t.m;render()}
function setSplit(j,n){let t=current();if(!editable()||t?.t!=='split')return;save();if(!t.alloc)t.alloc=[null,null,null,null];t.alloc[j]=n;render()}
function resetSplit(){let t=current();if(!editable()||t?.t!=='split')return;save();t.alloc=null;render()}
function erase(){if(!editable())return;let t=current();if(t){save();pcur().board[focus]=null;focus=-1}else eraseMode=!eraseMode;render()}
function undo(){if(!editable()||!pcur().history.length)return;pcur().board=pcur().history.pop();focus=-1;render()}
function clear(){if(!editable())return;save();pcur().board=empty();focus=-1;render()}
// Template builders use the same physical constraints and evaluator as arbitrary player seals.
function makeTemplate(p,o){
 let b=empty(), x=1,y=3;const put=(x,y,t,r=0,m,f=false,alloc=null)=>{if(x<0||x>=N||y<0||y>=N||b[idx(x,y)])throw Error('template overlap');b[idx(x,y)]=tile(t,r,m,f,alloc)};
 const path=(x,y,c,terminal,r=0)=>{if(c){put(x,y,c,r);x+=D[(1+r)%4][0];y+=D[(1+r)%4][1]}put(x,y,terminal,r)};
 put(x++,y,'source',0,o.power??3);
 for(let i=0;i<(o.boosts||0);i++)put(x++,y,'boost');
 switch(o.kind){
 case 'single':path(x,y,o.conv,o.end);break;
 case 'mix':put(x,y,'split',0,0,false,[o.alloc??null,null,null,null]);path(x+1,y,o.conv,'attack');path(x,y+1,o.conv2,'shield',1);break;
 case 'charge':path(x,y,o.conv,'battery');break;
 case 'chargeMix':put(x,y,'split',0,0,false,[o.alloc??null,null,null,null]);path(x+1,y,o.conv,'attack');path(x,y+1,o.conv2,'battery',1);break;
 case 'release':path(x,y,o.conv,o.end);put(1,6,'battery',0,1);put(2,6,o.end2||'attack');break;
 case 'releaseMerge':put(x,y,'merge');put(x,y+1,'battery',3,1);path(x+1,y,o.conv,o.end);break;
 case 'mixed':{
  put(x,y,'split',0,0,false,[o.alloc??null,null,null,null]);
  put(x+1,y,o.conv||'line');put(x+2,y,'line');put(x+3,y,'merge');
  put(x,y+1,'turn',1,0,true);put(x+1,y+1,o.conv2||'line');put(x+2,y+1,'line');put(x+3,y+1,'turn',0,0,true);
  put(x+4,y,o.end||'attack');break}
 case 'bend':put(x,y,'line');put(x+1,y,'turn');put(x+1,y+1,o.end||'attack',1);break;
 }
 return b;
}
function candidates(p){let k=JSON.stringify([p.stock,p.stored,p.mana,game.round,game.mode]); if(!p.list||p.key!==k){p.list=enumerate(p);p.key=k}return p.list}
function enumerate(p){
 let arr=[], convs=[null,...['fire','ice','wind'].filter(t=>p.stock[t]>0)];
 function put(o){try{let b=makeTemplate(p,o);if(!fits(b,p))return;let a=calc(b,p);if(!a.errors.length)arr.push({b,a,...o})}catch(e){}}
 for(let power=1;power<=3;power++)for(let boosts=0;boosts<=Math.min(3,p.stock.boost||0);boosts++){
  let n=power+boosts;
  for(let conv of convs){
   for(let end of ['attack','shield']){
    put({kind:'single',power,boosts,conv,end});
    if(total(p.stored)){put({kind:'releaseMerge',power,boosts,conv,end});if(p.stock[end]>1||end==='shield')put({kind:'release',power,boosts,conv,end,end2:'attack'});if(p.stock.shield>1||end==='attack')put({kind:'release',power,boosts,conv,end,end2:'shield'})}
   }
   if((game.mode==='sandbox'||game.round<ROUNDS)&&p.stock.battery&&total(p.stored)<2)put({kind:'charge',power,boosts,conv});
   for(let alloc=1;alloc<n;alloc++)for(let conv2 of convs){
    put({kind:'mix',power,boosts,conv,conv2,alloc});
    if(p.stock.battery&&total(p.stored)<2&&(game.mode==='sandbox'||game.round<ROUNDS))put({kind:'chargeMix',power,boosts,conv,conv2,alloc});
    if(conv!==conv2&&(conv||conv2)&&boosts<=1)put({kind:'mixed',power,boosts,conv,conv2,alloc,end:'attack'});
   }
  }
 }
 return arr;
}
const templateList=[['attack','Атака'],['mix','Атака + щит'],['defense','Щит'],['fire','Огненная атака'],['ice','Ледяная атака'],['wind','Воздушная атака'],['mixed','Смешать стихии'],['charge','Накопить'],['release','Разрядить'],['bend','С каналами']];
function templateFor(p,k,list=candidates(p)){
 const a=list.filter(c=>{let v=c.a;switch(k){case 'attack':return c.kind==='single'&&c.end==='attack'&&!c.conv;case 'defense':return c.kind==='single'&&c.end==='shield'&&!c.conv;case 'mix':return c.kind==='mix'&&total(v.attack)>0&&total(v.shield)>0;case 'fire':case 'ice':case 'wind':return c.kind==='single'&&c.end==='attack'&&c.conv===k;case 'mixed':return c.kind==='mixed'&&v.attack.filter(Boolean).length>1;case 'charge':return (c.kind==='charge'||c.kind==='chargeMix')&&total(v.charge)>0;case 'release':return c.kind.startsWith('release')&&total(v.release)>0;default:return false}});
 if(k==='bend'){let b=makeTemplate(p,{kind:'bend',power:Math.min(3,p.mana)});return fits(b,p)&&!calc(b,p).errors.length?b:null}
 let score=c=>{let a=c.a;return total(a.attack)+total(a.shield)+2*total(a.charge)+.1*total(a.release)+(a.attack[1]+a.shield[1])*.35+(a.attack[2]+a.shield[2])*.1-total(a.lost)*.25-a.cost*.01+(k==='mixed'&&a.attack.slice(1).filter(Boolean).length>1?10:0)};
 return a.sort((a,b)=>score(b)-score(a))[0]?.b||null;
}
function applyTemplate(k){if(!editable())return;let b=templateFor(pcur(),k);if(!b)return;save();pcur().board=copy(b);focus=-1;eraseMode=false;render()}
// Match attack/shield mass in fixed element order. Only unblocked attack and actually spent shield count as effective.
function combat(a,b){
 function one(own,opp){
  let blocked=Math.min(total(own.attack),total(opp.shield)), hit=sub(own.attack,take(own.attack,blocked)),
      ownBlocked=Math.min(total(opp.attack),total(own.shield)), usedShield=take(own.shield,ownBlocked), effective=add(hit,usedShield);
  return {hit,usedShield,effective,baseDamage:total(hit),blocked:ownBlocked,extra:Math.floor(effective[1]/2),freeze:effective[2]>=2,dispel:Math.floor(effective[3]/2)}
 }
 const r=[one(a,b),one(b,a)];
 for(let i=0;i<2;i++){let o=r[1-i];r[i].damage=o.baseDamage+o.extra;r[i].frozen=o.freeze;r[i].dispersed=0}
 return r;
}
function botBoard(){
 let p=game.p[1],list=candidates(p);if(!list.length)return empty();
 // Bot evaluates hypothetical patterns from PUBLIC previous round, never the current hidden board.
 let prev=game.last?.a[0],hypotheses=prev?[prev,{attack:neutral(4),shield:zero()},{attack:neutral(2),shield:neutral(2)}]:[{attack:neutral(4),shield:zero()},{attack:neutral(2),shield:neutral(2)},{attack:zero(),shield:neutral(4)}];
 function score(c){let a=c.a,s=0;for(let j=0;j<hypotheses.length;j++){let [r,o]=combat(a,hypotheses[j]),w=j===0&&prev?2:1;s+=w*(o.damage*1.35-r.damage*(p.hp<=4?1.5:1)+(.35*r.freeze)+Math.min(r.dispel,total(game.p[0].stored))*.65+(o.damage>=game.p[0].hp?4:0)-(r.damage>=p.hp?4:0))}
  return s/(prev?4:3)+total(a.charge)*(game.round<ROUNDS?.7:0)-total(a.lost)*.2+Math.random()*.8;
 }
 return list.map(c=>({c,s:score(c)})).sort((a,b)=>b.s-a.s)[0].c.b;
}
function activate(){
 if(game.phase!=='build'||pcur().offer.length)return;
 if(game.mode==='sandbox'){let a=calc(pcur().board,pcur());if(a.errors.length)return;log('Песочница · проверка',describe(a));render();return}
 let a0=calc(game.p[0].board,game.p[0]);
 if(game.mode==='manual'&&!game.locked[0]){if(a0.errors.length)return;game.locked[0]=true;edit=1;resetSelection();render();return}
 if(a0.errors.length)return;
 if(game.mode==='bot')game.p[1].board=botBoard();if(game.p[1].offer.length)return;
 let a1=calc(game.p[1].board,game.p[1]);if(a1.errors.length)return;let a=[a0,a1],r=combat(a0,a1);
 for(let i=0;i<2;i++){let p=game.p[i];p.hp=Math.max(0,p.hp-r[i].damage);let lost=take(a[i].storedAfter,r[1-i].dispel);p.stored=sub(a[i].storedAfter,lost);r[i].dispersed=total(lost);p.frozen=r[i].frozen;p.mana-=a[i].cost}
 game.last={a,r,boards:game.p.map(p=>copy(p.board))};game.phase=(game.p.some(p=>p.hp===0)||game.round===ROUNDS)?'end':'resolved';
 log('Раунд '+game.round+' · столкновение',[...a.map((v,i)=>who(i)+': '+describe(v).join(' · ')+(game.p[i].chosen?' · новый жетон: '+types[game.p[i].chosen].name:'')),...r.map((v,i)=>who(i)+': получил '+v.damage+' урона ('+r[1-i].baseDamage+' баз. + '+r[1-i].extra+' огонь), блок '+v.blocked+', осталось '+game.p[i].hp+' HP'+(v.frozen?', заморозка':'')+(v.dispersed?', рассеяно '+v.dispersed+' энергии':''))]);
 if(game.phase==='end')log('Партия завершена',[winner()]);edit=0;resetSelection();render()
}
function next(){
 if(game.phase!=='resolved')return;game.round++;game.phase='build';game.locked=[false,false];for(let p of game.p){p.mana=5-(p.frozen?1:0);p.frozen=false;p.history=[];drawOffer(p)}
 if(game.mode==='bot')botPick(game.p[1]);edit=0;resetSelection();log('Раунд '+game.round+' · подготовка',game.p.map((p,i)=>who(i)+': '+p.mana+' маны; '+(game.supply==='all'?'все элементы доступны':p.chosen||p.offer.length?'выбор нового элемента':'мешочек пуст')));render()
}
function sandboxNext(){let p=pcur(),a=calc(p.board,p);if(game.mode!=='sandbox'||p.offer.length||a.errors.length)return;p.stored=copy(a.storedAfter);p.mana=5;p.history=[];game.round++;drawOffer(p);log('Песочница · новый раунд',['Запас: '+vectorText(p.stored),...describe(a)]);render()}
function winner(){let [a,b]=game.p;return a.hp===b.hp?'Ничья':(a.hp>b.hp?who(0):who(1))+(a.hp>b.hp&&game.mode==='bot'?' победили!':' побеждает!')}
function vectorText(v){return v.map((n,i)=>n?E[i].s+' '+n:'').filter(Boolean).join(' + ')||'0'}
function describe(a){return ['мана '+a.cost,'атака '+vectorText(a.attack),'щит '+vectorText(a.shield),'заряд '+vectorText(a.charge),'разряд '+vectorText(a.release),'потери '+vectorText(a.lost)]}
function chips(v){return '<span class="flowchips">'+(total(v)?v.map((n,i)=>n?'<span class="chip" style="--ec:'+E[i].c+'" title="'+E[i].name+'">'+E[i].s+' '+n+'</span>':'').join(''):'<span class="muted">0</span>')+'</span>'}
