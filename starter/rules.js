function fresh(level=0,score=0){
 return {level,score,base:score,frame:0,x:500,y:390,hp:3,inv:0,ammo:1,wind:false,guide:0,enemy:stages[level].hp,bullets:[],shots:[],phase:'ready'}
}

// TODO Implement the transactions described in the brief.

function act(s,k){
 if(k==='start')s.phase='run'
 if(k==='pause')s.phase=s.phase==='pause'?'run':'pause'
}
// TODO Add focus, projectiles, damage, gates, stage changes and scoring.
function advance(s,u={}){
 if(s.phase!=='run')return
 s.frame++
 s.x=Math.max(190,Math.min(810,s.x+5*((u.right?1:0)-(u.left?1:0))))
 s.y=Math.max(132,Math.min(443,s.y+5*((u.down?1:0)-(u.up?1:0))))
}
