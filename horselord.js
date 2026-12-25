// Lock each charge separately. Stepping sideways beats the locked direction.
const horsePractice=typeof testScenario!=='undefined'&&testScenario.hash==='#horselord'
class Horselord extends Zomboss{
  constructor(x,y){
    super(x,y)
    this.horselord=true
    this.number=1
    this.maxHp=this.hp=720
    this.speed=18
    this.chargeSpeed=690
    this.dash=0
  }
  aim(){
    super.aim()
    this.dash++
    this.until=t+(this.dash===1?1.05:.78)
    // Run through the target to the edge of the pier, leaving room to turn.
    const edge=(v,a,b)=>Math.abs(v)<1e-6?Infinity:(v>0?b:a)/Math.abs(v)
    this.remaining=Math.max(0,Math.min(edge(this.dx,this.x-42,W-42-this.x),
      edge(this.dy,this.y-57,H-40-this.y)))
  }
  move(d,bound=false){
    if(this.hp<=0)return
    const previous=this.mode
    super.move(d,bound)
    this.x=clamp(this.x,42,W-42)
    this.y=clamp(this.y,57,H-40)
    if(this.mode==='walk')this.dash=0
    if(previous==='charge'&&this.mode==='recover'){
      if(this.dash<3)this.aim()
      else this.until=t+1.65
    }
  }
}

// Side-on three-quarter silhouette. Far hooves swing opposite the near pair.
function drawHorselord(z){
  const run=z.mode==='charge',aim=z.mode==='aim',rest=z.mode==='recover'
  const stride=run?Math.sin(t*24):z.mode==='walk'?Math.sin(t*6)*.32:0
  const bone='#eee0b6',hide='#829176',dark='#414d49',mane='#27232d'
  const shape=(s,c,w=.55)=>path(g,s,c,ink,w)
  g.save()
  g.translate(z.x,z.y)
  g.scale(4*z.face,4)
  g.lineCap='round';g.lineJoin='round'
  if(!z.airborne)oval(g,0,6,10,2.6,'#15121d64')
  if(t-z.hurt<.09)glow(g,0,0,16,'#ff5224ce')
  g.translate(0,rest?.9:aim?.45*Math.sin(t*18):-Math.abs(stride)*.85)
  function leg(x,s,far){
    const knee=x+s*1.8+(x<0?-1:1),foot=x+s*3.6
    const y=6+(far?-1:0)-(run?Math.max(0,s)*2:0)
    const coat=far?dark:hide
    for(const [colour,width] of [[ink,2.2],[coat,1.25]]){
      line(x,0,knee,3,colour,width)
      line(knee,3,foot,y,colour,width*.8)
    }
    line(foot-.35,y,foot+.65,y,ink,1.15)
  }
  leg(-4,stride,true);leg(4,-stride,true)
  g.save();g.translate(-5,-2);g.rotate((run?.65:0)+.16*Math.sin(t*9))
  shape('M0 -1Q-5 -3 -5 2L-6 5L-4 4L-4 6Q-2 5 -2 2L0 1Z',mane)
  g.restore()
  leg(-5,-stride,false);leg(4,stride,false)
  shape('M-7 1Q-9 -5 -4 -5L2 -5L5 -9L8 -7L7 -1Q6 4 2 2L-3 2Q-6 4 -7 1Z',hide)
  path(g,'M-7 0Q-5 2 -3 0L2 0L6 -3Q6 3 2 1.7L-3 1.6Q-6 3 -7 0',dark)
  shape('M-4 -3L-2 -4L1 -3L2 0L-1 1L-4 0Z','#743535',.32)
  for(let i=-3;i<=0;i++)path(g,'M'+i+' -3Q'+(i+1)+' -2 '+(i+.5)+' 0',null,bone,.44)
  g.save();g.translate(4,-3)
  g.rotate(run?.49:rest?.53:aim?-.14:stride*.12)
  shape('M-2 0Q-2 -5 1 -7L4 -6L2 1L0 3',hide)
  shape('M2 -7Q-1 -8 -4 -5L-2 -5L-6 -2L-3 -2L-5 0L-1 -1L1 -5Z',mane)
  shape('M1 -6L0 -9L2 -7L4 -9L4 -6Q6 -6 6 -4L8 -1Q8 1 5 1L2 -2Q0 -2 1 -6Z','#a6af8b')
  shape('M1 -6L-1 -7L1 -7L5 -6L3 -5L2 -4Z',mane,.3)
  oval(g,6.5,-.5,1.7,1.4,dark,ink,.4)
  disc(7,-.9,.45,ink)
  line(4,-1,5.7,.5,ink,.85)
  for(let i=0;i<3;i++)line(4.3+i*.5,-.85+i*.4,4.2+i*.5,-.4+i*.4,bone,.29)
  for(const [x,y,r] of [[5.6,-4,.49],[3.1,-3.9,.85]]){
    oval(g,x,y,r+.45,r+.42,ink)
    glow(g,x,y,aim?4:2.7,'#ff0015ff')
    disc(x,y,r,'#ff1024');disc(x+.15,y-.1,r*.42,'#ffdbab')
  }
  if(run||aim)line(3,-3.9,run?-2:1,-3.9,'#ff142b9c',.38)
  g.restore();g.restore()
}
