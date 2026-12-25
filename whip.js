const whipPractice=typeof testScenario!=='undefined'&&testScenario.search==='?practice=whip'
const whipSound=effectSound('whip.wav?v=59',.48)
function whipHandle(){
  path(g,'M-6 -1L-5 -2H4L7 -3V3L4 2H-5L-6 1Z','#384154',ink,1)
  for(const x of [-4,-2,0])line(x,-1.5,x,1.5,'#97a3b7',.8)
  line(4,-2,4,2,'#ffce20',1.5)
  disc(2,0,1,'#fff797')
}
function drawWhipPickup(a){
  g.save();pickupBase(a);g.rotate(-.8);g.translate(-6,0)
  glow(g,10,0,21,'#ffde18aa')
  for(const [width,col] of [[7,'#ffab173c'],[4,'#ffe000'],[1.6,'#ffffda']]){
    path(g,'M6 0Q13 -1 17 0Q23 1 21 -5Q19 -9 16 -6',null,col,width)
  }
  whipHandle();g.restore()
}
class LazerWhip{
  constructor(){
    this.at=t
    this.base=p.a||0
    this.damage=p.gear.whip
    this.struck=new Set()
    this.previous=new WeakMap()
    whipSound.play()
  }
  angle(r){return this.rotation-10.5*r/this.range}
  update(){
    const age=t-this.at
    if(age>=1.36){p.whip=null;return}
    this.range=Math.hypot(Math.max(W-p.x,p.x),Math.max(H-p.y,p.y))+20
    this.radius=this.range*clamp(age/.67,0,1)
    this.rotation=this.base+age*16
    p.a=this.rotation
    if(age>1.18&&this.finished)return
    for(const z of enemies){
      if(!visibleZombie(z)||this.struck.has(z))continue
      const x=z.x-p.x,y=z.y-p.y,r=Math.hypot(x,y)
      const delta=this.angle(r)-Math.atan2(y,x)
      const phase=Math.atan2(Math.sin(delta),Math.cos(delta))
      const previous=this.previous.get(z)??phase
      this.previous.set(z,phase)
      // Test the arc swept between simulation steps, ignoring the wrap at ±π.
      const crossed=phase*previous<=0&&Math.abs(phase-previous)<Math.PI
      const width=z.boss?26:z.big?14:10
      if(age<1.18&&r>width+8&&(r>this.radius+width||(!crossed&&Math.abs(phase)*r>width)))continue
      this.struck.add(z)
      if(z.boss)z.hit(this.damage)
      else headshotKill(z,-y/(r||1),x/(r||1))
      for(let i=0;i<5&&fx.length<500;i++){
        const a=delta+i*1.257
        fx.push({x:z.x,y:z.y,u:Math.cos(a)*96,v:Math.sin(a)*96,life:.16,color:'#fff254'})
      }
    }
    // Complete the sweep for fast runners crossing behind the moving origin.
    if(age>=1.18)this.finished=true
  }
  draw(){
    g.save();g.translate(p.x,p.y)
    g.globalAlpha=clamp((1.36-(t-this.at))/.18,0,1)
    const n=180
    for(const trail of [.42,.2,0]){
      g.beginPath()
      for(let i=0;i<=n;i++){
        const r=13+i*this.radius/n,a=this.angle(r-13)-trail
        const x=r*Math.cos(a),y=r*Math.sin(a)
        if(i===0)g.moveTo(x,y);else g.lineTo(x,y)
      }
      const layers=trail?[[2,trail>.3?'#ffd31a44':'#ffed4477']]:
        [[15,'#ffa20022'],[8,'#ffb90050'],[4,'#ffe400'],[1.7,'#ffffdf']]
      for(const [w,c] of layers){g.strokeStyle=c;g.lineWidth=w;g.stroke()}
    }
    for(let i=0;i<9;i++){
      const r=this.radius*((i/9+(t-this.at)*1.6)%1),a=this.angle(r)
      glow(g,(r+13)*Math.cos(a),(r+13)*Math.sin(a),11,'#fff989bb')
    }
    g.rotate(this.rotation)
    line(3,3,9,0,ink,5);line(3,3,9,0,'#ffac64',3)
    g.translate(8,0);whipHandle();glow(g,6,0,10,'#ffdf34b0')
    g.restore()
  }
}
