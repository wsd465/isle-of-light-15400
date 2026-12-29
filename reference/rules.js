function fresh(level=0,score=0){
 return {level,score,base:score,frame:0,x:500,y:390,hp:3,inv:0,ammo:1,wind:false,guide:0,enemy:stages[level].hp,bullets:[],shots:[],phase:'ready'}
}
function act(s,k){
 if(k==='pause'){if(s.phase==='run')s.phase='pause';else if(s.phase==='pause')s.phase='run';return}
 if(k==='start'){
  if(s.phase==='ready')s.phase='run'
  else if(s.phase==='clear'){Object.assign(s,fresh(1,s.score));s.phase='run'}
 }
 if(k==='wind'&&s.phase==='run'&&s.ammo){s.wind=true;s.ammo--;s.bullets=s.bullets.filter(p=>Math.abs(p.x-s.x)>86)}
}
function advance(s,u={}){
 if(s.phase!=='run')return
 const d=stages[s.level],speed=u.focus?2:5
 s.frame++;s.inv=Math.max(0,s.inv-1)
 if(u.focus&&!s.level&&!s.guide)s.guide=1
 let dx=(u.right?1:0)-(u.left?1:0),dy=(u.down?1:0)-(u.up?1:0)
 if(u.point){dx=u.point.x-s.x;dy=u.point.y-s.y}
 const step=u.point?Math.min(1,speed/(Math.hypot(dx,dy)||1)):speed/Math.max(1,Math.hypot(dx,dy))
 s.x=Math.max(190,Math.min(810,s.x+dx*step));s.y=Math.max(132,Math.min(443,s.y+dy*step))
 if(!s.wind&&s.y<260&&s.x>410&&s.x<710)s.y=260
 if(u.shoot&&s.frame%7===1)s.shots.push({x:s.x,y:s.y-15})
 if(s.frame%d.period===1){
  const wave=Math.floor(s.frame/d.period),theta=Math.atan2(s.y-86,s.x-d.x)
  for(let i=0;i<18;i++){
   const a=i*Math.PI/9+wave*.21;s.bullets.push({x:d.x,y:86,vx:2.6*Math.cos(a),vy:2.6*Math.sin(a),type:0})
  }
  for(let i=-3;i<=3;i++){
   const a=theta+i*.16;s.bullets.push({x:d.x,y:86,vx:3.2*Math.cos(a),vy:3.2*Math.sin(a),type:1})
  }
 }
 for(let p of s.bullets){
  p.x+=p.vx+(s.wind?.42:0);p.y+=p.vy
  if(!s.inv&&Math.hypot(p.x-s.x,p.y-s.y)<=10){s.hp--;s.inv=60}
 }
 s.bullets=s.bullets.filter(p=>p.x>165&&p.x<835&&p.y>0&&p.y<470)
 s.shots=s.shots.filter(p=>{
  p.y-=9
  if(Math.hypot(p.x-d.x,p.y-86)<34){
   if(!s.level||s.wind){s.enemy--;s.score+=10}
   return false
  }
  return p.y>0
 })
 if(s.hp<=0||s.frame>=d.limit)s.phase='loss'
 else if(s.enemy<=0){s.phase=s.level?'win':'clear';s.score+=s.hp*50}
}
