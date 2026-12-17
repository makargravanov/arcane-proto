let replayFrame=0;
function cover(content) {
 const d=$('curtain');
 d.innerHTML=content;
 d.oncancel=e=>e.preventDefault();
 if(!d.open)d.showModal();
}
function uncover(){
 cancelAnimationFrame(replayFrame);
 $('curtain').close();$('curtain').innerHTML='';
}
function passScreen(i){
 const shared=i===2;
 cover('<section class="passing"><div class="crest">'+glyph(shared?'source':'mana',shared?'#f0ce84':i?'#ff9970':'#74eceb')+'</div><small>Раунд '+game.round+' / 6</small><h1>'+(shared?'Обе печати готовы':'Передайте устройство')+'</h1><p>'+(shared?'Смотрите результат вместе':who(i))+'</p>'+button(shared?'Раскрыть печати':'Открыть моё поле',shared?'resolveTogether()':'uncover()','primary')+'</section>');
}
function cast(){
 if(!editable()||calc(pcur().board,pcur()).errors.length)return;
 if(game.mode==='manual'){
  if(edit===1){passScreen(2);return}
  passScreen(1);activate();return
 }
 resolveTogether()
}
function resolveTogether(){
 activate();
 if(game.phase==='build'){uncover();return}
 showClash()
}
function advanceRound(){
 if(game.phase!=='resolved')return;
 next();if(game.mode==='manual')passScreen(0)
}
function showClash(){
 if(game.phase==='build'||!game.last)return;
 cancelAnimationFrame(replayFrame);
 const {a,r,boards}=game.last, reduced=matchMedia('(prefers-reduced-motion: reduce)').matches;
 const card=i=>'<section class="duelist"><div class="combatHead"><div id="mage'+i+'">'+portrait(i).replaceAll('p'+i+'sky','fight'+i+'sky').replaceAll('p'+i+'fabric','fight'+i+'fabric').replaceAll('p'+i+'cut','fight'+i+'cut')+'</div><div><h2>'+who(i)+'</h2><div class="impact" id="hit'+i+'"></div></div></div><div class="mini" id="grid'+i+'">'+boardHTML(boards[i],a[i],false)+'</div><div class="readout"><span>'+glyph('attack','#ffb18a')+total(a[i].attack)+'</span><span>'+glyph('shield','#94c6ff')+total(a[i].shield)+'</span></div></section>';
 cover('<section class="fight"><div class="roundTitle" id="phaseText">Активация печатей</div><div class="combatants">'+card(0)+card(1)+'</div><canvas id="sparks"></canvas>'+button('Пропустить','uncover()','secondary',false,'Пропустить анимацию')+'</section>');
 const canvas=$('sparks'),ctx=canvas.getContext('2d'),startTime=performance.now(),depth=Math.max(1,...a.flatMap(v=>Object.values(v.depth))),duration=Math.min(2100,depth*145+200);
 let width,height,centers,mages;
 function measure(){
  width=canvas.clientWidth;height=canvas.clientHeight;
  const scale=Math.min(2,window.devicePixelRatio||1);canvas.width=width*scale;canvas.height=height*scale;ctx.setTransform(scale,0,0,scale,0,0);
  const base=canvas.getBoundingClientRect();
  const point=el=>{let b=el.getBoundingClientRect();return [b.left+b.width/2-base.left,b.top+b.height/2-base.top]};
  centers=[0,1].map(i=>Array.from($('grid'+i).children,point));mages=[0,1].map(i=>point($('mage'+i)));
 }
 measure();
 let nodes=[];
 for(let i of [0,1])for(let pos of Object.keys(a[i].flow)){
  let el=$('grid'+i).children[pos];el.style.opacity='.32';
  nodes.push({el,at:(a[i].depth[pos]||0)*duration/depth})
 }
 const mix=(p,q,t)=>p.map((x,j)=>x+(q[j]-x)*t);
 function light([x,y],size,c,opacity=1){
  ctx.globalAlpha=Math.max(0,Math.min(opacity,1));
  let g=ctx.createRadialGradient(x,y,0,x,y,size);g.addColorStop(0,'#ffffff');g.addColorStop(.21,c);g.addColorStop(1,c+'00');ctx.fillStyle=g;ctx.fillRect(x-size,y-size,size*2,size*2);ctx.globalAlpha=1
 }
 function ring([x,y],radius,c,alpha){
  ctx.globalAlpha=alpha;ctx.strokeStyle=c;ctx.lineWidth=2;ctx.beginPath();ctx.arc(x,y,radius,0,Math.PI*2);ctx.stroke();ctx.globalAlpha=1
 }
 function bolt(p,q,t,v,arc,size){
  const colors=v.map((n,k)=>n?E[k].c:null).filter(Boolean);
  for(let j=0;j<colors.length;j++)for(let k=10;k>=0;k--){
   let u=t-k*.025;if(u<0||u>1)continue;
   let pt=mix(p,q,u);pt[1]+=Math.sin(Math.PI*u)*(arc+(j-(colors.length-1)/2)*9);
   light(pt,size*(1-k*.06),colors[j],1-k*.088)
  }
 }
 let shown=false;
 function frame(now){
  if(!$('curtain').open)return;
  if(width!==canvas.clientWidth||height!==canvas.clientHeight)measure();
  let time=reduced?duration+800:now-startTime;
  ctx.clearRect(0,0,width,height);ctx.globalCompositeOperation='lighter';
  for(let n of nodes)if(n.at<=time){n.el.style.opacity='1';n.el.style.filter=time-n.at<190?'brightness(1.95)':''}
  for(let i of [0,1]){
   for(let path of a[i].paths){
    const t=time*depth/duration-path.depth;
    if(t>=0&&t<1.26)bolt(centers[i][path.i],centers[i][path.j],t,path.v,0,10)
   }
   const t=(time-duration-120)/630;
   if(t>=0&&t<=1.26&&total(a[i].attack))bolt(mages[i],mages[1-i],t,a[i].attack,i?34:-34,19);
   if(t>=0&&t<1.6&&total(a[i].shield))ring(mages[i],$('mage'+i).offsetWidth*.51,'#67dffa',Math.min(1,t*3));
   if(t>=1&&t<1.9&&!reduced&&(r[i].damage||r[i].blocked)){
    const c=r[i].damage?'#ff8454':'#7feeff',u=(t-1)/.9;
    for(let k=0;k<32;k++){
     let angle=k*2.4,dist=(28+u*(32+k%7*9));
     light([mages[i][0]+Math.cos(angle)*dist,mages[i][1]+Math.sin(angle)*dist+u*u*22],5,c,1-u)
    }
    ring(mages[i],25+u*52,c,1-u)
   }
  }
  if(time>duration&&!shown)$('phaseText').textContent='Столкновение';
  if(time>=duration+750&&!shown){
   shown=true;$('phaseText').textContent=game.phase==='end'?winner():'Итог раунда';
   for(let i of [0,1]){
    $('hit'+i).textContent='−'+r[i].damage+' HP'+(r[i].blocked?' · Блок '+r[i].blocked:'')+(r[i].frozen?' · Лёд':'')+(r[i].dispersed?' · Запас −'+r[i].dispersed:'');
    if(r[i].damage)$('mage'+i).classList.add('struck')
   }
   $('curtain').querySelector('button').textContent='К полю';
   $('curtain').querySelector('button').ariaLabel='К полю'
  }
  if(reduced)return;
  if(time<duration+2350)replayFrame=requestAnimationFrame(frame);else uncover()
 }
 $('curtain').oncancel=e=>{e.preventDefault();uncover()};
 replayFrame=requestAnimationFrame(frame)
}
