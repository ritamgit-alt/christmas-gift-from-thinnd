import * as T from 'three';

export const palette=['#d41435','#f65da2','#ff8a32','#edb545','#ffe660','#33a86a',
  '#21bec3','#89daff','#2659cb','#8b44d4','#c2cede','#fffafa'];
export const colors=['Red','Pink','Orange','Gold','Yellow','Green','Teal','Sky','Blue','Purple','Silver','White'];

// Stable slots keep notes on the same branches across devices and quality levels.
export const radius=t=>2.46*Math.pow(1-t,1.02);
export const rad=y=>radius(Math.max(0,Math.min(.999,(y-.55)/5.73)))+.05;
function buildSlots(){
  const slots=[],tau=2*Math.PI;
  let seed=427;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Scatter them in little families with a denser band in the upper half.
  // Place by height and azimuth so a line of baubles never traces a tier.
  for(let tries=0;slots.length<118&&tries<6000;tries++){
    const a=rand()*tau;
    const h=.98+rand()*4.65;
    const r=rad(h)+.022+rand()*.084;
    const pos=new T.Vector3(r*Math.sin(a),h,r*Math.cos(a));
    const size=.163+rand()*.03;
    if(slots.some(o=>o.pos.distanceToSquared(pos)<(size+o.size+.007)**2))continue;
    const options=h>3.74?[0,0,0,0,1,3,4,0,0,6,9,3,0,8]:[0,0,0,1,1,2,3,4,4,6,0,7,9,10,8,5];
    const color=options[Math.floor(rand()*options.length)];
    slots.push({pos,size,color,phase:rand()*tau});
  }
  return slots;
}
export const slots=buildSlots();

// Small blank tags invite a note before the first bauble is personalised.
export const swingTags=new Set(slots.map((_,i)=>i).filter(i=>i%5===1));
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
  const tags=new T.InstancedMesh(new T.BoxGeometry(.73,1.05,.045),new T.MeshBasicMaterial({color:0xf3f6fa}),slots.length);
  for(const part of [balls,caps,tags]){part.frustumCulled=false;tree.add(part)}
  const m=new T.Matrix4(),v=new T.Vector3(),tilt=new T.Matrix4(),vScale=new T.Vector3();
  let noted=new Map();
  function position(amount){
    let marked=0;
    for(const [i,{pos,size,phase}] of slots.entries()){
      v.copy(pos);
      v.x+=amount*(2.5*Math.sin(phase)+pos.x*.64);
      v.z+=amount*(1.9*Math.cos(phase)+pos.z*.63);
      v.y+=amount*(1.25*Math.sin(phase*7)+.3);
      m.makeScale(size,size,size).setPosition(v);
      balls.setMatrixAt(i,m);
      m.elements[13]+=size*1.11;
      caps.setMatrixAt(i,m);
      if(noted.has(i)||swingTags.has(i)){
        m.makeRotationY(Math.atan2(pos.x,pos.z)).multiply(tilt.makeRotationZ(.36*Math.sin(phase)));
        m.scale(vScale.setScalar(size));
        v.x+=Math.sin(Math.atan2(pos.x,pos.z))*size*.84;
        v.z+=Math.cos(Math.atan2(pos.x,pos.z))*size*.84;
        v.y-=size*1.14;
        tags.setMatrixAt(marked++,m.setPosition(v));
      }
    }
    tags.count=marked;
    for(const part of [balls,caps,tags])part.instanceMatrix.needsUpdate=true;
  }
  function decorate(notes){
    noted=new Map(notes.map(n=>[n.slot,n]));
    slots.forEach((s,i)=>balls.setColorAt(i,new T.Color(palette[noted.get(i)?.color??s.color])));
    balls.instanceColor.needsUpdate=true;position(0);
  }
  decorate([]);
  return {slots,position,decorate};
}
