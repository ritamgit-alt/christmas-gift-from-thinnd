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

// A paper gift tag, sized in bauble radii and hung clear of its neighbours.
function paperTags(tree){
  const outline=new T.Shape([[-.36,.86],[.36,.86],[.6,.56],[.6,-.86],[-.6,-.86],[-.6,.56]].map(p=>new T.Vector2(...p)));
  outline.holes.push(new T.Path().absarc(0,.6,.11,0,2*Math.PI,true));
  const tags=new T.InstancedMesh(new T.ShapeGeometry(outline,6),
    new T.MeshLambertMaterial({color:0xfff0cd,emissive:0x8a7a5c,side:T.DoubleSide}),slots.length);
  tags.frustumCulled=false;
  tree.add(tags);
  return tags;
}
const tagHang=new T.Matrix4().makeRotationZ(-.2).scale(new T.Vector3(1.32,1.32,1.32)).setPosition(.36,-1.3,1.75);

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
      const tag=tagged.indexOf(i);
      if(tag>=0)tags.setMatrixAt(tag,m.multiply(turn.makeRotationY(Math.atan2(pos.x,pos.z))).multiply(tagHang));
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
