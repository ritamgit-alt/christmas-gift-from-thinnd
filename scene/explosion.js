import * as T from 'three';

export const duration=5.6;
const gravity=9.6;
const smooth=T.MathUtils.smoothstep;

// The resting scene uses an orthographic camera to align with the touch targets.
// Project just the flying pieces in perspective, relative to their launch depth.
function launch(x,y,z,floor){
  const rand=Math.random;
  const heading=Math.atan2(x,z)+(rand()-.5)*3.9;
  const range=5.6+rand()*16;
  const speed=(y-2.6)*.82+rand()*9.7-1.3;
  const impact=Math.sqrt(speed*speed+2*gravity*(y-floor));
  const hit=(speed+impact)/gravity;
  const rebound=impact*(.12+rand()*.16);
  const stop=hit+2*rebound/gravity;
  return {x,y,z,dx:Math.sin(heading)*range,dz:Math.cos(heading)*range,
    speed,floor,rebound,hit,stop,delay:rand()*.22,
    axis:new T.Vector3().randomDirection(),spin:3+rand()*8};
}

const rotation=new T.Quaternion(),offset=new T.Vector3(),size=new T.Vector3();
function fly(m,p,t,sin,cos){
  const loose=1-smooth(t,4.08+p.delay,5.37+p.delay);
  const flight=Math.min(t,p.stop);
  const bounce=flight-p.hit;
  const y=bounce<0?p.y+flight*(p.speed-.5*gravity*flight)
                  :p.floor+bounce*(p.rebound-.5*gravity*bounce);
  // Air resistance, then a short slide after the first impact.
  const travel=loose*(1-Math.exp(-.87*(Math.min(t,p.hit)+Math.max(0,bounce)*.57)));
  const x=p.x+p.dx*travel,z=p.z+p.dz*travel;
  const depth=travel*(p.dz*cos-p.dx*sin);
  const zoom=10/Math.max(1.45,10-depth);
  const scale=zoom*(1-smooth(depth,8.1,9.1));
  offset.set(x*zoom,3.35+(p.y+(y-p.y)*loose-3.35)*zoom,z*zoom);
  rotation.setFromAxisAngle(p.axis,p.spin*flight*loose);
  return m.compose(offset,rotation,size.setScalar(scale));
}

export function explosion(sprays,decorations,uniforms,solid,spiral){
  const home=sprays.instanceMatrix.array.slice();
  const base=new T.Matrix4(),transform=new T.Matrix4();
  let twigs,balls,resting;
  function start(){
    resting=false;
    twigs=Array.from({length:sprays.count},(_,i)=>{
      const n=i*16+12;
      return launch(home[n],home[n+1],home[n+2],.03+Math.random()*.16);
    });
    balls=decorations.slots.map(({pos,size})=>launch(pos.x,pos.y,pos.z,size));
    solid.visible=spiral.visible=false;
  }
  function update(t,yaw){
    if(t>=duration){
      sprays.instanceMatrix.array.set(home);
      sprays.instanceMatrix.needsUpdate=true;
      decorations.position();
      uniforms.spread.value=0;
      solid.visible=spiral.visible=true;
      twigs=balls=null;
      return;
    }
    // Every piece has come to rest by 3.65s. Reuse those buffers until recall.
    if(resting&&t<4.08)return;
    resting=t>=3.65;
    const sin=Math.sin(yaw),cos=Math.cos(yaw);
    const density=1+.64*smooth(t,.06,.52)*(1-smooth(t,1.2,2.65));
    for(let i=0;i<twigs.length;i++){
      base.fromArray(home,i*16).setPosition(0,0,0);
      fly(transform,twigs[i],t,sin,cos);
      transform.scale(size.setScalar(density));
      sprays.setMatrixAt(i,transform.multiply(base));
    }
    sprays.instanceMatrix.needsUpdate=true;
    decorations.position((m,i)=>fly(m,balls[i],t,sin,cos));
    // The points hang in the air as the physical pieces land.
    uniforms.spread.value=(1-Math.exp(-2.6*t))*(1-smooth(t,4.21,5.52));
    solid.visible=t>5.34;
    spiral.visible=t>5.51;
  }
  return {start,update};
}
