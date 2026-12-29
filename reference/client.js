const $=x=>document.getElementById(x),canvas=$('sea'),g=canvas.getContext('2d')
let s=fresh(),keys={},lock={},last=0,acc=0,manual=false
function clear(){keys={};lock={};acc=0}
function input(k){
 if(k==='reset'||k==='retry'||k==='skip'){s=k==='retry'?fresh(s.level,s.base):fresh(k==='skip'?1:0);clear()}
 else if(k==='focus'||k==='shoot')lock[k]=!lock[k]
 else {act(s,k);if(k==='pause'||k==='start')clear()}
 paint()
}
for(let el of document.querySelectorAll('button'))el.onclick=()=>input(el.id)
const map={ArrowLeft:'left',ArrowRight:'right',ArrowUp:'up',ArrowDown:'down',ShiftLeft:'focus',ShiftRight:'focus',KeyJ:'shoot',KeyW:'wind',KeyP:'pause'}
function key(e){let k=map[e.code];if(!k)return;e.preventDefault();if(e.type==='keydown'&&!e.repeat&&['wind','pause'].includes(k))input(k);else keys[k]=e.type==='keydown'}
onkeydown=onkeyup=key;onblur=()=>{clear();if(s.phase==='run'&&!manual)input('pause')}
function point(e){let r=canvas.getBoundingClientRect();keys.point={x:(e.clientX-r.left)*1000/r.width,y:(e.clientY-r.top)*470/r.height}}
canvas.onpointerdown=e=>{canvas.setPointerCapture(e.pointerId);point(e)}
canvas.onpointermove=e=>{if(canvas.hasPointerCapture(e.pointerId))point(e)}
canvas.onlostpointercapture=canvas.onpointerup=canvas.onpointercancel=()=>delete keys.point
function dot(x,y,r,c){g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()}
function line(x,y,X,Y,c,w=2){g.beginPath();g.moveTo(x,y);g.lineTo(X,Y);g.lineWidth=w;g.strokeStyle=c;g.stroke()}
function poly(arr,c){g.beginPath();for(let p of arr)g.lineTo(...p);g.closePath();g.fillStyle=c;g.fill()}
function paint(){
 const d=stages[s.level],t=s.frame,sea=g.createLinearGradient(0,0,0,470)
 sea.addColorStop(0,'#135165');sea.addColorStop(1,'#157e83');g.fillStyle=sea;g.fillRect(0,0,1000,470)
 for(let i=0;i<130;i++){let x=(i*137)%1000,y=(i*71+t*.6)%470;line(x,y,x+14,y,'#7ce2de40')}
 for(let j=0;j<2;j++){
  g.save();if(j){g.translate(1000,0);g.scale(-1,1)}
  for(let [r,c] of [[152,'#60beb0'],[142,'#ebce8c'],[124,'#69a56e'],[95,'#3d7666']])for(let i=0;i<6;i++)dot(-12+Math.sin(i*77+j)*30,i*100,r,c)
  for(let i=0;i<25;i++){let x=55+40*Math.sin(i*44),y=i*21;dot(x,y,11,'#1c6960');dot(x-4,y-5,8,'#87bd6a')}
  g.restore()
 }
 for(let x of [180,820])for(let y=0;y<470;y+=28)line(x,y,x,y+10,'#c4f2cc80')
 if(!s.wind)for(let i=0;i<14;i++){let x=420+21*i;line(x,241,x+8,249,'#ffcf80');line(x+8,249,x,257,'#ffcf80')}
 dot(d.x,86,41,'#1c384d');dot(d.x,86,34,s.level&&!s.wind?'#9f8cf9':'#ffb957');dot(d.x,86,25,'#233449')
 for(let i=0;i<6;i++){let a=t*.02+i*Math.PI/3;dot(d.x+33*Math.cos(a),86+33*Math.sin(a),5,'#fff9d4')}
 dot(d.x,86,12,'#ff7750')
 line(d.x-59,24,d.x+59,24,'#103446',7);line(d.x-59,24,d.x-59+118*s.enemy/d.hp,24,'#ffca77',7)
 for(let p of s.bullets){dot(p.x,p.y,9,'#502438');dot(p.x,p.y,7,p.type?'#ff8568':'#fdb8e2');dot(p.x-1,p.y-2,3,'white')}
 for(let p of s.shots)line(p.x,p.y,p.x,p.y+12,'#fff59c',4)
 let {x,y}=s;g.save();g.translate(x,y)
 if(s.inv&&t%8<4)g.globalAlpha=.55
 poly([[-7,12],[0,32],[7,12]],'#ffad46');poly([[0,-26],[22,18],[0,10],[-22,18]],'#bdfaff');poly([[0,-21],[8,13],[0,8],[-8,13]],'#12516c');dot(0,0,5,'#fff');g.restore()
 if(!s.level&&s.phase==='run'){g.setLineDash([5,8]);line(x,y-30,d.x,130,'#fff4bf80');g.setLineDash([])}
 if(s.phase!=='run'){
  g.fillStyle='#072532cc';g.fillRect(190,167,620,124);g.textAlign='center';g.fillStyle='#ffedbd';g.font='bold 30px sans-serif'
  g.fillText(({ready:s.level?'02　转风破盾':'01　精移训练',pause:'航行暂停',clear:'首关通过 · 点击下一关',win:'抵港成功　/　'+s.score+' 分',loss:s.hp?'航时耗尽':'船体损毁'})[s.phase],500,222)
  g.font='17px sans-serif';g.fillStyle='white';g.fillText(s.level?'W 转风解除紫盾，向右对准节点':'按住 Shift 精移，瞄准后按住 J 连射',500,260)
 }
 $('start').textContent=s.phase==='clear'?'下一关':'出航';$('pause').textContent=s.phase==='pause'?'继续 P':'暂停 P'
 $('hp').textContent='船体 '+s.hp+'/3　　节点 '+s.enemy+'　　补给 '+s.ammo
 $('score').textContent='0'+(s.level+1)+' / 02　'+Math.ceil((d.limit-t)/60)+' s　·　'+s.score+' pts'
 $('tip').textContent=s.level?(s.wind?'新航道已开 · 护盾解除':'紫盾开启 · 需要转风'):(s.guide?'精移完成 · 击破节点':'按 Shift 点亮精移教学')
 for(let k of ['focus','shoot'])$(k).setAttribute('aria-pressed',!!(keys[k]||lock[k]))
}
function frame(now){
 acc+=Math.min(100,now-last);last=now
 while(acc>=stepMS){acc-=stepMS;if(!manual)advance(s,{...keys,focus:keys.focus||lock.focus,shoot:keys.shoot||lock.shoot})}
 paint();requestAnimationFrame(frame)
}
window.lab={input,advance,fresh,act,get state(){return structuredClone(s)},get keys(){return {...keys,...lock}},manual(v){manual=v},step(n,u){for(let i=0;i<n;i++)advance(s,u);paint()}}
requestAnimationFrame(frame)
