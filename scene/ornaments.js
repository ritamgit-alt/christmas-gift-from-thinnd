import * as T from 'three';

export const palette=['#d41435','#f65da2','#ff8a32','#edb545','#ffe660','#33a86a',
  '#21bec3','#89daff','#2659cb','#8b44d4','#c2cede','#fffafa'];
export const colors=['Red','Pink','Orange','Gold','Yellow','Green','Teal','Sky','Blue','Purple','Silver','White'];

// Stable slots keep notes on the same branches across devices and quality levels.
export const radius=t=>2.30*Math.pow(1-t,.88);
export const rad=y=>radius(Math.max(0,Math.min(.999,(y-.87)/5.49)))+.045;
function buildSlots(){
  const slots=[],tau=2*Math.PI;
  let seed=295;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  for(let row=0;row<12;row++){
    const y=1.18+row*.416,n=Math.ceil(rad(y)*5.54);
    for(let i=0;i<n;i++){
      const angle=(i+row*.394+(rand()-.5)*.49)*tau/n;
      const h=y+(rand()-.5)*.20,r=rad(h)+.075;
      const pos=new T.Vector3(r*Math.sin(angle),h,r*Math.cos(angle));
      const size=(.167+rand()*.049)*(1-.18*row/11);
      const color=[0,3,6,0,1,11,4,0,8,7,2,9,10,5][(i*5+row*3)%14];
      if(!slots.some(o=>o.pos.distanceTo(pos)<size+o.size+.038))
        slots.push({pos,size,color,phase:rand()*tau});
    }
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
      vec3 color=C*(.29+.79*l+.54*max(0.,-n.y-.24));
      color+=vec3(.39,.58,.82)*rim*.74;
      color+=vec3(.95,.97,1.)*(glint(n,vec3(-.32,.53,.81),80.)*1.35+
             glint(n,vec3(.51,.38,.76),56.)*.85+glint(n,vec3(.12,.7,.7),100.)*.9);
      color+=vec3(.74,.87,1.)*glint(n,vec3(-.66,-.55,.5),36.)*.21;
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`
  });
  const balls=new T.InstancedMesh(new T.SphereGeometry(1,22,16),glass,slots.length);
  const caps=new T.InstancedMesh(new T.CylinderGeometry(.235,.285,.37,10),gold,slots.length);
  const tags=new T.InstancedMesh(new T.BoxGeometry(.61,.86,.04),new T.MeshBasicMaterial({color:0xfff9ea}),slots.length);
  for(const part of [balls,caps,tags]){part.frustumCulled=false;tree.add(part)}
  const m=new T.Matrix4(),v=new T.Vector3();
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
      if(noted.has(i)){
        m.makeRotationY(Math.atan2(pos.x,pos.z)).multiply(new T.Matrix4().makeRotationZ(.24*Math.sin(phase)));
        m.multiplyScalar(size);m.elements[15]=1;
        v.x+=Math.sin(Math.atan2(pos.x,pos.z))*size*.84;
        v.z+=Math.cos(Math.atan2(pos.x,pos.z))*size*.84;
        v.y-=size*.99;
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
