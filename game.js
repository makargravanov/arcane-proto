const svg=(body,size=48)=>'<svg viewBox="0 0 '+size+' '+size+'" fill="none" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'+body+'</svg>';
const symbols={
 history:'M9 5H36Q40 5 40 9V41H12Q7 41 7 36V10Q7 5 12 5M8 35Q8 31 12 31H39M15 5V31M22 14H33M22 20H30',
 view:'M3 24Q24 -7 45 24Q24 55 3 24ZM32 24A8 8 0 1 1 16 24A8 8 0 1 1 32 24',
 menu:'M5 12H13M21 12H43M5 24H29M37 24H43M5 36H13M21 36H43M21 12A4 4 0 1 1 13 12A4 4 0 1 1 21 12M37 24A4 4 0 1 1 29 24A4 4 0 1 1 37 24M21 36A4 4 0 1 1 13 36A4 4 0 1 1 21 36',
 rotate:'M7 17A18 18 0 1 1 8 33M7 6V18H19',
 flip:'M24 4V44M4 35L17 11V35ZM44 35L31 11V35Z',
 undo:'M6 17H28Q41 17 41 30V38M16 7L6 17L16 27',
 erase:'M5 28L27 5L43 20L23 41H17ZM15 18L31 34M21 41H43',
 clear:'M7 11H41M17 11V5H31V11M11 12L14 42H34L37 12M20 19V35M28 19V35',
 heart:'M24 42L6 24C-6 7 16 0 24 14C32 0 54 7 42 24Z',
 mana:'M24 2L38 19L24 45L10 19ZM10 19H38M24 2L18 19L24 45L30 19Z',
 attack:'M8 40L16 32M9 25L23 39M14 29L34 6L43 5L42 14L19 34M24 24L39 9',
 shield:'M24 4Q33 10 41 10Q41 35 24 44Q7 35 7 10Q15 10 24 4ZM24 11V36',
 fire:'M24 3Q41 19 39 30A15 15 0 1 1 9 28L14 17L17 25Q26 16 24 3ZM24 25Q12 40 24 42Q36 40 24 25Z',
 ice:'M24 4V44M7 14L41 34M7 34L41 14M18 8L24 14L30 8M18 40L24 34L30 40M8 21L15 19L14 12M34 36L33 29L40 27M8 27L15 29L14 36M34 12L33 19L40 21',
 wind:'M3 16H28C43 16 33 0 26 9M6 24H36C48 24 43 10 38 14M10 32H27C40 32 30 47 23 39',
 source:'M24 3L41 33H7ZM24 45L7 15H41ZM32 24A8 8 0 1 1 16 24A8 8 0 1 1 32 24',
 boost:'M10 16L24 6L38 16M10 26L24 16L38 26M10 36L24 26L38 36',
 battery:'M16 5H32V11H36V42H12V11H16ZM25 15L19 26H28L23 36',
};
function glyph(k,c='currentColor'){return svg('<path d="'+symbols[k]+'" stroke="'+c+'" stroke-width="3" '+(k==='heart'?'fill="'+c+'"':'')+'/>')}
function wheel(n){return svg('<g stroke="#dabb7c" stroke-width=".34">'+[71,84,86,96,98].map(r=>'<circle cx="100" cy="100" r="'+r+'"/>').join('')+Array.from({length:n},(_,i)=>'<path transform="rotate('+360*i/n+' 100 100)" d="M100 4V'+(i%6?7:13)+'"/>').join('')+Array.from({length:6},(_,i)=>'<path transform="rotate('+30*i+' 100 100)" d="M100 14L174.5 143H25.5Z"/>').join('')+'</g>',200)}
function portrait(i){
 let id='p'+i,colors=i?['#ffb78d','#f36236','#872f24','#301422']:['#aefff7','#35d9db','#155579','#101b35'],[a,b,c,d]=colors;
 return svg(`<defs><radialGradient id="${id}sky"><stop stop-color="${a}"/><stop offset=".62" stop-color="${c}"/><stop offset="1" stop-color="#08111c"/></radialGradient><linearGradient id="${id}fabric" x2=".95" y2=".35"><stop stop-color="${b}"/><stop offset=".27" stop-color="${c}"/><stop offset=".55" stop-color="${d}"/><stop offset="1" stop-color="${c}"/></linearGradient><clipPath id="${id}cut"><circle cx="100" cy="100" r="81"/></clipPath></defs>
 <circle cx="100" cy="100" r="84" fill="#121522" stroke="#e1ba76" stroke-width="1.5"/><g clip-path="url(#${id}cut)"><circle cx="100" cy="100" r="81" fill="url(#${id}sky)"/>
 ${Array.from({length:40},(_,k)=>'<path d="M100 25L103 62H97Z" transform="rotate('+k*9+' 100 100)" fill="'+a+'" opacity=".22"/>').join('')}
 <g transform="${i?'translate(200 0) scale(-1 1)':''}"><path d="M6 188L22 148L59 126L54 100L50 87Q73 22 107 25Q142 37 151 94L145 126L181 146L198 194Z" fill="url(#${id}fabric)" stroke="${a}" stroke-width="2"/>
 <path d="M35 154L65 118L53 92L73 56L102 33L73 79L64 106L85 146Z" fill="${b}" opacity=".37"/>
 <path d="M58 106L80 57L116 34L105 53L139 79L150 113L112 90L91 143Z" fill="${d}" opacity=".8"/>
 <path d="M62 105Q73 67 110 52Q134 70 145 106L128 136L108 155L81 132Z" fill="#030916" stroke="#d8b073" stroke-width="2.6"/>
 <path d="M65 100L91 67L111 54L139 92L113 73L93 80Z" fill="${c}"/>
 <path d="M83 94L104 100L98 103L88 100ZM117 100L132 92L128 99L120 103Z" fill="${a}" style="filter:drop-shadow(0 0 4px ${b})"/>
 <path d="M81 114L109 125L137 108L122 133L108 142Z" fill="${d}"/>
 <path d="M20 136L49 116L106 154L159 111L177 144L129 190H60Z" fill="url(#${id}fabric)" stroke="#d4ae73" stroke-width="2"/>
 <path d="M17 149L53 130L104 156L42 142L84 173ZM130 152L165 127L178 140L124 170Z" fill="${b}" opacity=".35"/>
 <path d="M34 123L101 157L141 187M161 117L110 161L75 186M42 133L97 162M159 128L123 157" stroke="#dfb97b" stroke-width="1.3"/>
 <path d="M108 143L119 157L108 172L97 157Z" fill="${c}" stroke="#fed798" stroke-width="2"/><path d="M108 149L113 157L108 165L103 157Z" fill="${a}"/>
 ${i?'<path d="M48 96L35 35L74 75L102 17L133 70L171 36L150 100L135 75L107 50L72 78Z" fill="#4a2625" stroke="#ffcc84" stroke-width="2"/><path d="M101 26L115 54L101 46L90 55Z" fill="#ff8758"/>':'<path d="M82 54L109 28L131 58L109 43Z" fill="#244465" stroke="#efcb86"/><path d="M109 31L115 43L109 55L103 43Z" fill="#7bfff5" stroke="#ffd99b"/>'}</g></g>
 <g stroke="#d6b57d"><circle cx="100" cy="100" r="88"/><circle cx="100" cy="100" r="94" stroke-dasharray="1 5"/>${[0,90,180,270].map(r=>'<path transform="rotate('+r+' 100 100)" d="M100 1L110 14L100 19L90 14Z" fill="'+d+'"/><path transform="rotate('+r+' 100 100)" d="M100 5L104 13L100 17L96 13Z" fill="'+b+'"/>').join('')}</g>`,200)
}
function starter(){
 let b=empty(),put=(x,y,k,r=0,f=false)=>b[idx(x,y)]=tile(k,r,undefined,f);
 put(1,5,'source');put(2,5,'line');put(3,5,'boost');put(4,5,'split',0,true);put(4,4,'line',3);put(4,3,'turn',3);put(5,3,'line');put(6,3,'line');put(7,3,'attack');put(5,5,'line');put(6,5,'turn');put(6,6,'turn',1,true);put(7,6,'shield');return b
}
function color(k){return ({source:'#ffd177',boost:'#e5b3ff',attack:'#ff9067',shield:'#7bbcff',merge:'#84ebcb',split:'#91f2d6',line:'#84e6dd',turn:'#84e6dd'})[k]||types[k].c}
function rune(t,live=false){
 let k=t.t,p=ports(t),c=color(k),ends=[[24,0],[48,24],[24,48],[0,24]],s='';
 function arm(d,out,j){let muted=false;let path='M24 24V0';s+='<g transform="rotate('+90*d+' 24 24)" opacity="'+(muted?.2:1)+'"><path d="'+path+'" stroke="#061118" stroke-width="8"/><path d="'+path+'" stroke="'+(live?'#86ffeb':c)+'" stroke-width="3.3"/><path d="'+(out?'M20 8L24 3L28 8':'M20 3L24 8L28 3')+'" stroke="'+(live?'white':c)+'" stroke-width="1.7"/></g>'}
 p.ins.forEach((v,i)=>arm(v,false,i));p.outs.forEach((v,i)=>arm(v,true,i));
 if(symbols[k])s+='<circle cx="24" cy="24" r="15" fill="#0c1a24" stroke="'+c+'"/><path transform="translate(9 9) scale(.625)" d="'+symbols[k]+'" stroke="'+c+'" stroke-width="3.5"/>';
 else if(k==='split'||k==='merge')s+='<path d="M24 16L32 24L24 32L16 24Z" fill="#143138" stroke="'+c+'" stroke-width="2"/>';
 return svg(s)
}
function pic(k){return '<span class="tilePic token" style="--c:'+color(k)+'">'+rune(tile(k))+'</span>'}
function button(label,act,cl='',disabled=false,title=''){return '<button class="'+cl+'" '+(disabled?'disabled':'')+' '+(title?'title="'+title+'" aria-label="'+title+'"':'')+' onclick="'+act+'">'+label+'</button>'}
function boardHTML(b,a,can){
 return b.map((t,i)=>{let v=a.flow[i],k=t?.t;return '<button data-pos="'+i+'" '+(can?'onclick="clickCell('+i+')" oncontextmenu="removeAt(event,'+i+')"':'disabled')+' class="cell '+(v?'live ':'')+(can&&i===focus?'picked':'')+'" title="'+(t?types[k].name+' · '+vectorText(v||zero()):'')+'" aria-label="'+(t?types[k].name:'Клетка')+' '+(i%10+1)+', '+(1+Math.floor(i/10))+'" style="--c:'+(t?color(k):'')+'">'+(t?rune(t,!!v)+(v&&(!['line','turn'].includes(k))?'<small>'+total(v)+'</small>':''):'')+'</button>'}).join('')
}
function removeAt(e,i){e.preventDefault();if(!editable()||!pcur().board[i])return;focus=i;erase()}
function popup(title,html){$('popup').innerHTML='<div class="row"><h2>'+title+'</h2>'+button('×','dismiss()','close',false,'Закрыть')+'</div>'+html;if(!$('modal').open)$('modal').showModal()}
function dismiss(){$('modal').close()}
function settings(){popup('Новая игра','<div class="list"><label for="m">Режим</label><select id="m">'+$('mode').innerHTML+'</select><label for="s">Жетоны</label><select id="s">'+$('supply').innerHTML+'</select></div><p>'+button('Начать заново','restart()','primary')+'</p>');$('m').value=game.mode;$('s').value=game.supply}
function restart(){lesson=-1;$('mode').value=$('m').value;$('supply').value=$('s').value;dismiss();tab(false);start();if(game.mode==='manual')passScreen(0)}
function journal(){popup('Журнал партии',game.log.map(l=>'<h3>'+l.title+'</h3>'+l.lines.map(x=>'<p>'+x+'</p>').join('')).join('')+button('Скачать журнал','downloadLog()','secondary'))}
function downloadLog(){let a=document.createElement('a');a.href=URL.createObjectURL(new Blob([game.log.slice().reverse().map(l=>[l.title,...l.lines].join('\n')).join('\n\n')],{type:'text/plain'}));a.download='Дуэль.txt';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),2000)}
function templates(){let p=pcur();popup('Готовые печати','<div class="list">'+button('Стартовая печать','dismiss();save();pcur().board=starter();resetSelection();render()')+templateList.map(([k,n])=>button(n,"dismiss();applyTemplate('"+k+"')",'',!templateFor(p,k))).join('')+'</div>')}
function reveal(){let i=1-edit,a=game.last.a[i];popup('Печать · '+who(i),'<div class="mini">'+boardHTML(game.last.boards[i],a,false)+'</div><p>Атака · '+vectorText(a.attack)+'</p><p>Щит · '+vectorText(a.shield)+'</p>')}
function stat(k,n,max){return '<div class="stat '+k+'" title="'+(k==='heart'?'Здоровье':'Мана')+'">'+glyph(k,k==='heart'?'#ff857e':'#64dcff')+'<div class="meter">'+Array.from({length:max},(_,j)=>'<i class="'+(j<n?'lit':'')+'"></i>').join('')+'</div>'+n+' / '+max+'</div>'}
function player(i,a){
 let p=game.p[i],live=game.phase==='build',own=i===edit;
 if(i===1&&game.mode==='sandbox')return '<h2>Песочница</h2>'+button('Новая игра','settings()','secondary');
 return '<div class="portrait" style="--a:'+(i?'#dd59353d':'#26f5f841')+'">'+portrait(i)+'</div><h2>'+who(i)+'</h2>'+stat('heart',p.hp,10)+stat('mana',own&&live&&!p.offer.length?Math.max(0,p.mana-a.cost):p.mana,5)+(total(p.stored)?'<small>Запас · '+vectorText(p.stored)+'</small>':'')+(p.frozen?'<small> Заморозка</small>':'')+(a?'<div class="pair"><span title="Атака · '+vectorText(a.attack)+'">'+glyph('attack','#ffab89')+total(a.attack)+'</span><span title="Щит · '+vectorText(a.shield)+'">'+glyph('shield','#84beff')+total(a.shield)+'</span></div>':'<div class="pair muted">Печать скрыта</div>')+(!live?'<p class="result">−'+game.last.r[i].damage+' HP</p>'+(own?'':button('Смотреть печать','reveal()','secondary')):'')
}
function render(){
 let p=pcur(),live=game.phase==='build',a=live?calc(p.board,p):game.last.a[edit],can=editable(),t=current(),draft=live&&p.offer.length>0;
 $('round').innerHTML=game.mode==='sandbox'?'Песочница · '+game.round:'Раунд '+game.round+' <span>/ 6</span>'+(game.mode==='manual'&&live?' · '+who(edit):'');
 $('board').innerHTML=boardHTML(p.board,a,can);
 for(let i=0;i<2;i++)$(i?'right':'left').innerHTML=player(i,i===edit?a:live?null:game.last.a[i]);
 $('stage').classList.toggle('teaching',lesson>=0);if(lesson>=0){lessonView();return}
 let bar='',rack='',bottom='';
 if(draft){
  bar='Выберите один жетон';rack=p.offer.map((k,i)=>button(pic(k)+types[k].name,'draftPick('+i+')','choice',false,types[k].desc)).join('')
 }else if(can){
  const tool=(k,n,act,off=false)=>button(glyph(k),act,k==='erase'&&eraseMode?'active':'',off,n);
  bar=tool('undo','Отменить','undo()',!p.history.length)+tool('rotate','Повернуть','rotate()')+tool('flip','Отразить','flip()',!types[t?.t||selected].flip)+tool('erase','Удалить','erase()')+tool('clear','Очистить','window.clear()')+button('Печати','templates()','wide');
  if(t&&['battery','source'].includes(t.t))bar+=button(t.t==='source'?'Мощность '+t.m:t.m?'Разряд':'Заряд','modeTile()','wide');
  if(t?.t==='split'&&a.branches[focus]){
   let [l,r]=a.branches[focus],dir=ports(t).outs.map(d=>['верх','право','низ','лево'][d]);
   bar+='<span class="muted">'+dir.join(' / ')+'</span>'+l.map((n,j)=>n+r[j]?'<span class="splitter" style="color:'+E[j].c+'">'+button('−','setSplit('+j+','+(n-1)+')','',!n)+E[j].s+' '+n+' / '+r[j]+button('+','setSplit('+j+','+(n+1)+')','',!r[j])+'</span>':'').join('')+button('Пополам','resetSplit()','wide')
  }
  let count=stockCount(p.board);
  rack=keys.filter(k=>p.stock[k]).map(k=>{let left=p.stock[k]-(count[k]||0);return '<button class="token '+(selected===k&&!eraseMode?'picked':'')+'" style="--c:'+color(k)+'" title="'+types[k].name+'" aria-label="'+types[k].name+'" onclick="choose(\''+k+'\')" '+(left?'':'disabled')+'>'+rune(tile(k,selected===k?rotation:0,undefined,selected===k&&mirrored))+'<b>'+left+'</b></button>'}).join('');
  if(a.errors.length)bottom='<span class="danger">'+a.errors[0]+'</span>';
  else if(total(a.lost))bottom='<span class="danger">Потери · '+total(a.lost)+'</span>';
  if(game.mode==='sandbox')bottom+=button('Записать','activate();journal()','secondary',!!a.errors.length)+button('Следующий раунд','sandboxNext()','primary',!!a.errors.length);
  else bottom+=button(game.mode==='manual'?(edit?'Завершить ход':'Передать ход'):'Активировать печать','cast()','primary',!!a.errors.length);
 }else{
  bar='<b class="result">'+(game.phase==='end'?winner():'Итог раунда')+'</b>';
  rack=button('Повтор','showClash()','secondary')+button('Журнал','journal()','secondary')+button(game.phase==='end'?'Новая игра':'Следующий раунд',game.phase==='end'?'settings()':'advanceRound()','primary')
 }
 $('bar').innerHTML=bar;$('rack').innerHTML=rack;$('bottom').innerHTML=bottom
}
function tab(g){$('arena').hidden=g;$('book').hidden=!g;$('play').classList.toggle('on',!g);$('guide').classList.toggle('on',g);window.scrollTo(0,0)}
$('guide').onclick=()=>tab(true);$('play').onclick=()=>tab(false);
$('logo').innerHTML=glyph('source','#edd09b');$('orbit').innerHTML=wheel(144);
for(let k of ['history','menu','view']){$(k).innerHTML=glyph(k);$(k).ariaLabel=$(k).title}
$('history').onclick=journal;$('menu').onclick=settings;$('view').onclick=()=>{let f=document.body.classList.toggle('flat');$('view').title=f?'Объёмный вид':'Вид сверху';$('view').classList.toggle('active',f)};
for(let i=0;i<4;i++){let c=document.createElement('div');c.className='corner';c.style.cssText=(i===0||i===3?'left':'right')+':0;'+(i<2?'top':'bottom')+':0;transform:rotate('+90*i+'deg) translateZ(8px)';c.innerHTML=svg('<path d="M1 43V7L7 1H43L30 8L15 10L10 15L8 30Z" fill="#907044" stroke="#ecc78d"/><path d="M3 34L6 6L34 3L13 9L9 13Z" fill="#513b26" stroke="#ffdb99"/><path d="M4 4L13 7L15 15L7 13Z" fill="#55bfbe" stroke="#ffdc90"/>');$('slab').append(c)}
document.addEventListener('keydown',e=>{if($('curtain').open||$('modal').open||$('arena').hidden||!editable())return;if(['r','к'].includes(e.key.toLowerCase()))rotate();if(e.key==='Delete')erase();if(e.ctrlKey&&['z','я'].includes(e.key.toLowerCase())){e.preventDefault();undo()}});
$('book').innerHTML=`<h1>Гайд</h1><h2>Первый раунд</h2><p>Выберите один из трёх жетонов. Два других вернутся в мешочек, а выбранный останется до конца игры. Поле в новой игре пустое. Соберите свою схему или откройте «Печати» и выберите «Стартовая печать». Соперник раскроет свою печать одновременно с вами.</p>
<p>У каждого мага 10 здоровья. Чтобы победить, обнулите здоровье соперника или сохраните больше здоровья к концу шестого раунда. При равном счёте будет ничья.</p>
<h2>Сборка печати</h2><p>Выберите жетон внизу и нажмите на свободную клетку. Число в запасе показывает, сколько копий осталось. Стрелки на соседних сторонах должны вести в одном направлении. Светящиеся каналы проводят энергию. Разрывы теряют поток, циклы запрещены.</p>
<p>Нажмите на установленный жетон для настройки. У развилки кнопки «−» и «+» меняют количество энергии на первом выходе, остаток идёт во второй. Кнопка «Печати» открывает доступные схемы. Загрузку схемы можно отменить.</p>
${[['undo','Отменить изменение · Ctrl + Z'],['rotate','Повернуть на 90° · R'],['flip','Отразить поворот или развилку'],['erase','Убрать выбранный жетон или включить ластик · Delete или правая кнопка мыши'],['clear','Очистить поле'],['view','Переключить наклон поля'],['history','Открыть журнал и скачать запись партии'],['menu','Начать новую игру, выбрать режим и набор жетонов']].map(([k,n])=>'<div class="entry"><div style="width:28px;flex:none">'+glyph(k,'#ebc585')+'</div>'+n+'</div>').join('')}
<h2>Энергия и столкновение</h2><p>В начале раунда доступно 5 маны. Под портретом во время сборки показан остаток после предполагаемой активации. Мана обновляется каждый раунд. Жетоны и схема сохраняются.</p><p>Атака и щит срабатывают одновременно. Очко щита поглощает одно очко атаки. Для стихий складываются пробившаяся атака и потраченная защита одного мага. При частичном блоке обе стороны расходуют энергию в порядке Н (нейтральная), О (огонь), Л (лёд), В (ветер). Тот же порядок используется при заполнении накопителя и рассеивании. Огонь наносит дополнительный прямой урон, ветер рассеивает запас после активации печатей.</p>
<h2>Жетоны</h2>${keys.map(k=>'<div class="entry">'+pic(k)+'<div><b>'+types[k].name+'</b><br>'+types[k].desc+'</div></div>').join('')}
<h2>Пример огненного щита</h2><div class="row" style="justify-content:start">${['source','boost','fire','shield'].map(pic).join('')}</div><p>Источник на 3 и усилитель дают 4 энергии. Преобразование в огонь стоит последнюю ману. Когда щит поглощает 4 урона, соперник получает 2 ответного урона. Если он не атакует, щит не наносит урона.</p>
<h2>Режимы</h2><p>Варлок выбирает печать по предыдущему раунду. Для игры вдвоём нажмите «Хотсит» и начните партию. Каждый игрок собирает печать втайне и фиксирует ход. На экране передачи отдайте устройство следующему игроку. После второго хода откройте результат вместе. Кнопка «Повтор» ещё раз покажет столкновение без изменения здоровья. Песочница позволяет проверять схемы без соперника. Для свободной сборки выберите «Все элементы» в новой игре.</p>${button('К игре','tab(false)','primary')}`;
const lessonKey='seal-building-intro-v1';
const steps=[
 [[51],'Источник','Начнём с источника. Он тратит 3 маны из 5 и выпускает 3 единицы энергии вправо. Число на жетоне показывает мощность.'],
 [[52,53],'Канал и усилитель','Стрелки показывают направление потока. Прямой канал передаёт все 3 единицы. Усилитель тратит ещё 1 ману, и теперь в канале 4 энергии.'],
 [[54],'Развилка','Разделим поток поровну. Две единицы пойдут вверх, ещё две вправо. Позже можно нажать на развилку и изменить пропорцию.'],
 [[44,34,35,36,37],'Атака','Верхнюю ветвь повернём вправо и доведём до меча. Это 2 атаки. Если соперник поставит щит, он сможет поглотить удар.'],
 [[55,56,66,67],'Защита','Вторую ветвь проведём через два поворота к щиту. Он поглотит до 2 урона в этом раунде. Оба эффекта сработают одновременно.'],
 [[], 'Печать готова!', 'За 4 маны вы получили 2 атаки и 2 защиты. Печать остаётся на поле. Выберите один из трёх новых жетонов, затем измените схему или нажмите «Активировать печать». Удачи в дуэли!']
];
let lesson=-1;
function rememberIntro(){try{localStorage.setItem(lessonKey,'done')}catch{}}
function offerIntro(){
 try{if(localStorage.getItem(lessonKey))return}catch{}
 popup('Знаете, как строить печати?', '<p>Могу пошагово собрать первую печать вместе с вами. Она останется на поле для дуэли.</p><div class="list">'+button('Покажите, как собрать','answerIntro(true)')+button('Уже знаю, начну сам','answerIntro(false)')+'</div>');
 $('modal').oncancel=()=>answerIntro(false);
 $('modal').querySelector('.close').onclick=()=>answerIntro(false)
}
function answerIntro(yes){
 rememberIntro();$('modal').oncancel=null;dismiss();
 if(yes)teach(0)
}
function teach(n){
 lesson=n;
 let b=empty(),full=starter();
 if(n>=0&&n<steps.length)for(let j=0;j<=n;j++)for(let i of steps[j][0])b[i]=full[i];
 if(n===steps.length-1||n===steps.length)b=full;
 if(n===steps.length){lesson=-1;pcur().history.push(empty())}
 pcur().board=b;render();
 if(lesson>=0){
  steps[n][0].forEach((i,j)=>{let el=$('board').children[i];el.style.animationDelay=(j*135)+'ms';el.classList.add('placed')});
  $('coach').focus({preventScroll:true});
  if($('coach').getBoundingClientRect().bottom>window.innerHeight)$('coach').scrollIntoView({block:'end'})
 }
}
function lessonView(){
 const [,title,body]=steps[lesson],end=lesson===steps.length-1;
 $('bar').innerHTML='';$('bottom').innerHTML='';
 let content='<section id="coach" tabindex="-1" aria-live="polite"><small>Шаг '+(lesson+1)+' из '+steps.length+'</small><h2>'+title+'</h2><p>'+body+'</p><div class="row">'+(lesson?button('Назад','teach('+(lesson-1)+')'):'')+button(end?'К дуэли':'Далее','teach('+(lesson+1)+')','primary')+'</div>'+(end?'':button('Пропустить обучение','teach(-1)','skip'))+'</section>';
 $('right').innerHTML=content;$('rack').innerHTML=''
}
start();
offerIntro();

$('scene').onpointermove=e=>{
 if(e.pointerType!=='mouse'||document.body.classList.contains('flat')||matchMedia('(prefers-reduced-motion: reduce)').matches)return;
 const rect=$('scene').getBoundingClientRect();
 $('slab').style.setProperty('--yaw',2*((e.clientX-rect.left)/rect.width-.5)+'deg')
}
$('scene').onpointerleave=()=>$('slab').style.setProperty('--yaw','0deg')
