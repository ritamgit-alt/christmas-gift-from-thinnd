import * as T from 'three';

export const palette=['#e00b2c','#ff4f9f','#ff7a14','#f5b01e','#ffe02e','#12a84c',
  '#0cc3c9','#74d4ff','#1652e0','#8a32e2','#c6d0dc','#fffafa'];
export const colors=['Red','Pink','Orange','Gold','Yellow','Green','Teal','Sky','Blue','Purple','Silver','White'];

// Keep the initial layout stable and reserve empty spots for new ornaments.
export const baseCount=118;
export const radius=t=>2.46*Math.pow(1-t,1.02);
export const rad=y=>radius(Math.max(0,Math.min(.999,(y-.55)/5.73)))+.05;
const touching=(o,pos,size)=>o.pos.distanceToSquared(pos)<(size+o.size+.007)**2;
function buildSlots(){
  const slots=[],tau=2*Math.PI;
  let seed=427;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Scatter them in little families with a denser band in the upper half.
  // Place by height and azimuth so a line of baubles never traces a tier.
  for(let tries=0;slots.length<baseCount+140&&tries<12000;tries++){
    const a=rand()*tau;
    const extra=slots.length>=baseCount;
    const h=extra?.72+rand()*5.13:.98+rand()*4.65;
    const r=rad(h)+(extra?.16:.022+rand()*.084);
    const pos=new T.Vector3(r*Math.sin(a),h,r*Math.cos(a));
    const size=extra?.17:.163+rand()*.03;
    if(slots.some(o=>touching(o,pos,size)))continue;
    const options=h>3.74?[0,0,0,0,1,3,4,0,0,6,9,3,0,8]:[0,0,0,1,1,2,3,4,4,6,0,7,9,10,8,5];
    const color=options[Math.floor(rand()*options.length)];
    rand(); // Preserve the seed sequence for the original 118 ornaments.
    slots.push({pos,size,color});
  }
  // Under the lowest branches there is nothing for an extra bauble to rest on,
  // so tuck those in as far as their neighbours allow. Doing it last keeps every
  // spot's number the same.
  for(const s of slots.slice(baseCount)){
    const low=Math.min(1,Math.max(0,(1.15-s.pos.y)/.3)),r=Math.hypot(s.pos.x,s.pos.z);
    for(let tuck=.17*low;tuck>.01;tuck-=.01){
      const k=(r-tuck)/r,pos=new T.Vector3(s.pos.x*k,s.pos.y,s.pos.z*k);
      if(slots.some(o=>o!==s&&touching(o,pos,s.size)))continue;
      s.pos=pos;
      break;
    }
  }
  return slots;
}
export const slots=buildSlots();

// A little white card, sized in bauble radii and hung over the bauble's lower edge.
export const tag={w:.8,h:1.08,x:.14,y:-.98,z:1.4,tilt:.24};
function paperTags(tree){
  const tags=new T.InstancedMesh(new T.PlaneGeometry(tag.w,tag.h),
    new T.MeshBasicMaterial({color:'#f2f4f6',side:T.DoubleSide}),slots.length);
  tags.frustumCulled=false;
  tree.add(tags);
  return tags;
}
const tagHang=new T.Matrix4().makeRotationZ(tag.tilt).setPosition(tag.x,tag.y,tag.z);

export function ornaments(tree,gold){
  const glass=new T.ShaderMaterial({
    vertexShader:`varying vec3 N,C;
    void main(){
      C=instanceColor;N=normalize(normalMatrix*mat3(instanceMatrix)*normal);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,
    fragmentShader:`varying vec3 N,C;
    float glint(vec3 n,vec3 sun,float focus){return pow(max(0.,dot(n,normalize(sun))),focus);}
    void main(){
      vec3 n=normalize(N);
      float rim=pow(1.-clamp(n.z,0.,1.),3.);
      float l=max(0.,dot(n,normalize(vec3(-.45,.6,.68))));
      // Lit from within as much as from outside, so the colour stays pure all the
      // way across. Only the highlights are white.
      vec3 color=C*(.36+.84*l*l+.16*max(0.,-n.y-.2)-.16*rim);
      color+=mix(C,vec3(.7,.85,1.),.4)*rim*max(0.,n.y+.3)*.42;
      color+=vec3(1.)*(glint(n,vec3(-.36,.5,.8),150.)*1.1+glint(n,vec3(-.34,.5,.8),22.)*.13+
             glint(n,vec3(.5,.38,.78),130.)*.5);
      gl_FragColor=vec4(min(color,1.),1.);
      #include <colorspace_fragment>
    }`
  });
  const balls=new T.InstancedMesh(new T.SphereGeometry(1,22,16),glass,slots.length);
  const caps=new T.InstancedMesh(new T.CylinderGeometry(.235,.285,.37,10),gold,slots.length);
  for(const part of [balls,caps]){part.frustumCulled=false;tree.add(part)}
  const m=new T.Matrix4(),cap=new T.Matrix4(),offset=new T.Matrix4().makeTranslation(0,1.11,0),scale=new T.Vector3();
  const active=[],turn=new T.Matrix4();
  let tags=null,tagged=[];
  function position(flight){
    for(const [i,{pos,size}] of active.entries()){
      if(flight)flight(m,i);
      else m.identity().setPosition(pos);
      m.scale(scale.setScalar(size));
      balls.setMatrixAt(i,m);
      caps.setMatrixAt(i,cap.multiplyMatrices(m,offset));
      // Tags face outwards from the trunk, whichever branch they hang on.
      const at=tagged.indexOf(i);
      if(at>=0)tags.setMatrixAt(at,m.multiply(turn.makeRotationY(Math.atan2(pos.x,pos.z))).multiply(tagHang));
    }
    if(tags){
      tags.count=tagged.length;
      tags.instanceMatrix.needsUpdate=true;
    }
    for(const part of [balls,caps]){
      part.count=active.length;
      part.instanceMatrix.needsUpdate=true;
    }
  }
  function decorate(placed,noted=[]){
    active.length=0;tagged=[];
    slots.forEach((s,i)=>{
      if(i>=baseCount&&!placed.has(i))return;
      if(noted.includes(i))tagged.push(active.length);
      balls.setColorAt(active.length,new T.Color(palette[placed.get(i)??s.color]));
      active.push(s);
    });
    balls.instanceColor.needsUpdate=true;
    if(tagged.length)tags??=paperTags(tree);
    position();
  }
  decorate(new Map());
  return {slots:active,position,decorate};
}
