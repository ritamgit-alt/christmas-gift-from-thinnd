import * as T from 'three';

export const palette=['#d41435','#f65da2','#ff8a32','#edb545','#ffe660','#33a86a',
  '#21bec3','#89daff','#2659cb','#8b44d4','#c2cede','#fffafa'];
export const colors=['Red','Pink','Orange','Gold','Yellow','Green','Teal','Sky','Blue','Purple','Silver','White'];

// Keep the initial layout stable and reserve empty spots for new ornaments.
export const baseCount=118;
export const radius=t=>2.46*Math.pow(1-t,1.02);
export const rad=y=>radius(Math.max(0,Math.min(.999,(y-.55)/5.73)))+.05;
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
    if(slots.some(o=>o.pos.distanceToSquared(pos)<(size+o.size+.007)**2))continue;
    const options=h>3.74?[0,0,0,0,1,3,4,0,0,6,9,3,0,8]:[0,0,0,1,1,2,3,4,4,6,0,7,9,10,8,5];
    const color=options[Math.floor(rand()*options.length)];
    rand(); // Preserve the seed sequence for the original 118 ornaments.
    slots.push({pos,size,color});
  }
  return slots;
}
export const slots=buildSlots();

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
      float l=max(0.,dot(n,normalize(vec3(-.6,.65,.68))));
      vec3 color=C*(.31+.46*l+.24*max(0.,-n.y-.24));
      color+=vec3(.39,.58,.82)*rim*.32;
      color+=vec3(.95,.97,1.)*(glint(n,vec3(-.32,.53,.81),95.)*.67+
             glint(n,vec3(.51,.38,.76),72.)*.49+glint(n,vec3(.12,.7,.7),108.)*.34);
      color+=vec3(.74,.87,1.)*glint(n,vec3(-.66,-.55,.5),36.)*.21;
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`
  });
  const balls=new T.InstancedMesh(new T.SphereGeometry(1,22,16),glass,slots.length);
  const caps=new T.InstancedMesh(new T.CylinderGeometry(.235,.285,.37,10),gold,slots.length);
  for(const part of [balls,caps]){part.frustumCulled=false;tree.add(part)}
  const m=new T.Matrix4(),cap=new T.Matrix4(),offset=new T.Matrix4().makeTranslation(0,1.11,0),scale=new T.Vector3();
  const active=[];
  function position(flight){
    for(const [i,{pos,size}] of active.entries()){
      if(flight)flight(m,i);
      else m.identity().setPosition(pos);
      m.scale(scale.setScalar(size));
      balls.setMatrixAt(i,m);
      caps.setMatrixAt(i,cap.multiplyMatrices(m,offset));
    }
    for(const part of [balls,caps]){
      part.count=active.length;
      part.instanceMatrix.needsUpdate=true;
    }
  }
  function decorate(placed){
    active.length=0;
    slots.forEach((s,i)=>{
      if(i>=baseCount&&!placed.has(i))return;
      balls.setColorAt(active.length,new T.Color(palette[placed.get(i)??s.color]));
      active.push(s);
    });
    balls.instanceColor.needsUpdate=true;
    position();
  }
  decorate(new Map());
  return {slots:active,position,decorate};
}
