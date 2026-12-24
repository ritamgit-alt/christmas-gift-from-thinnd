import {ornaments,rad} from './ornaments';
import {explosion} from './explosion';
import {foliage} from './foliage';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const tau=2*Math.PI, V=(x,y,z)=>new T.Vector3(x,y,z);
const radial=(a,r,y)=>V(Math.sin(a)*r,y,Math.cos(a)*r);
const col=s=>new T.Color(s);

// Yields between steps so the invitation can build the tree across frames.
export function* buildFir(scene,compact) {
  const tree=new T.Group();
  scene.add(tree);
  let seed=812;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const materials=new Map();
  function material(tint,shine=28,spec=0x5e5950){
    const key=[tint,shine,spec].join('/');
    if(!materials.has(key)) materials.set(key,new T.MeshPhongMaterial({
      color:tint,shininess:shine,specular:spec,side:T.DoubleSide
    }));
    return materials.get(key);
  }
  const gold=material(0xffb632,45,0xffffbf);
  const berry=material(0xdb092d,38,0xff8e68);
  const batches=new Map();
  function add(geo,mat,p,rot){
    if(rot) geo.applyQuaternion(rot);
    geo.translate(p.x,p.y,p.z);
    if(!batches.has(mat))batches.set(mat,[]);
    batches.get(mat).push(geo.index?geo.toNonIndexed():geo);
    if(geo.index)geo.dispose();
  }
  const solid=new T.Group(),spiral=new T.Group();
  tree.add(solid,spiral);
  const sprays=yield* foliage(tree,compact,solid);
  add(new T.CylinderGeometry(.065,.19,6.32,12),material(0x482636),V(0,3.16,0));

  const lamps=[];
  const decorations=ornaments(tree,gold);
  yield;

  // The thin glass spiral catches the cold light separately from the bulbs.
  const cord=[],count=300,turns=4.64;
  for(let i=0;i<=count;i++){
    const t=i/count,a=t*tau*turns-1.79,y=.43+t*5.74;
    cord.push(radial(a,rad(y)+.14,y));
  }
  const path=new T.CatmullRomCurve3(cord);
  for(const [size,opacity,ink] of [[.066,.071,0x258cf9],[.036,.18,0x3389ee],[.018,.54,0x469def],[.008,.55,0x93d1ff]]){
    const material=new T.MeshBasicMaterial({color:ink,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
    spiral.add(new T.Mesh(new T.TubeGeometry(path,350,size,6,false),material));
    yield;
  }
  for(let j=0;j<(compact?680:790);j++){
    const y=.40+rand()*5.58;
    const distance=rad(y)*(.78+rand()*.27)+(j%4===0?.12+rand()*.34:0);
    lamps.push([radial(rand()*tau,distance,y),.42+rand()*.72,rand()*tau]);
  }
  // A separate halo of drifting motes catches light beyond the tips.
  const orbitStart=lamps.length;
  for(let i=0;i<236;i++){
    const y=.39+rand()*5.72;
    const r=rad(y)+.12+Math.pow(rand(),1.42)*1.04;
    lamps.push([radial(rand()*tau,r,y),.34+rand()*.75,rand()*tau]);
  }
  const pointGeo=new T.BufferGeometry();
  pointGeo.setAttribute('position',new T.Float32BufferAttribute(lamps.flatMap(([p])=>p.toArray()),3));
  pointGeo.setAttribute('glow',new T.Float32BufferAttribute(lamps.flatMap(([,s,a])=>[s,a]),2));
  pointGeo.setAttribute('orbit',new T.Float32BufferAttribute(lamps.map((_,i)=>i>=orbitStart?1:0),1));
  pointGeo.setAttribute('drift',new T.Float32BufferAttribute(lamps.flatMap(()=>{
    const a=rand()*tau,r=3.6+rand()*9.8;
    return [Math.sin(a)*r,(rand()-.5)*7.2,Math.cos(a)*r];
  }),3));
  const uniforms={litAge:{value:10},litHeight:{value:0},spread:{value:0},px:{value:90},time:{value:0},flash:{value:0}};
  // Use additive RGB and source-over coverage. Empty parts of a point sprite
  // must leave the transparent canvas clear over the painted sky.
  const luminous={
    transparent:true,blending:T.CustomBlending,depthWrite:false,
    blendSrc:T.OneFactor,blendDst:T.OneFactor,
    blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor
  };
  const lightMaterial=new T.ShaderMaterial({
    uniforms,...luminous,
    vertexShader:`attribute vec2 glow;attribute float orbit;
    attribute vec3 drift;uniform float px,time,flash,spread,litHeight,litAge;varying float bright,flare,warmth;
    void main(){
      bright=(.68+.32*sin(glow.y+time*2.15))*(1.-orbit*.15);
      flare=pow(max(0.,sin(glow.y*6.+time*1.3)),28.)+flash;
      // A wave of light runs from the new bauble in both directions.
      float wave=1.-smoothstep(0.,1.45,abs(abs(position.y-litHeight)-litAge*7.5));
      warmth=.75*wave+.25*(1.-smoothstep(0.,1.,litAge));
      flare+=warmth*1.08;
      bright+=warmth*.41;
      gl_PointSize=px*glow.x*(.43+.23*flare);
      vec3 p=position;
      float angle=time*.11*orbit;
      p.xz=mat2(cos(angle),sin(angle),-sin(angle),cos(angle))*p.xz;
      p.y+=orbit*.095*sin(time*.95+glow.y);
      vec3 delta=mat3(modelViewMatrix)*drift*spread;
      float zoom=10./max(3.,10.-delta.z);
      vec4 view=modelViewMatrix*vec4(p,1.);
      view.xy=(view.xy+delta.xy)*zoom;
      view.z+=delta.z;
      gl_PointSize*=mix(1.,1.49*zoom,spread);
      bright*=1.+.14*spread;
      view.y+=spread*.19*sin(time*1.7+glow.y);
      gl_Position=projectionMatrix*view;
    }`,
    fragmentShader:`varying float bright,flare,warmth;
    void main(){
      vec2 uv=abs(gl_PointCoord-.5)*2.;
      float d=length(uv);
      float rays=exp(-min(uv.x,uv.y)*40.-d*4.5)*(.77+flare);
      vec3 c=vec3(.54,.78,1.)*exp(-d*d*6.)*.19+vec3(.78,.93,1.)*exp(-d*10.)*1.22;
      c+=vec3(.97,1.,1.)*(rays+1.45*(1.-smoothstep(.052,.198,uv.x+uv.y)));
      c*=mix(vec3(1.),vec3(1.7,.91,.44),warmth);
      gl_FragColor=vec4(c*bright,clamp(c.b*.51,0.,1.));
    }`
  });
  tree.add(new T.Points(pointGeo,lightMaterial));
  yield;
  const star=new T.Group();
  star.position.y=6.62;
  scene.add(star);
  const points=[],colors=[];
  for(let i=0;i<10;i++){
    const polar=i=>V(.535*(i%2?.485:1)*Math.sin(i*Math.PI/5),.535*(i%2?.485:1)*Math.cos(i*Math.PI/5),0);
    for(const side of [-1,1]){
      points.push(0,0,side*.206,...polar(i).toArray(),...polar(i+1).toArray());
      colors.push(...col('#fffece').toArray(),...col(i%2?'#ff9b27':'#fff4a8').toArray(),...col(i%2?'#ffcb41':'#ffe988').toArray());
    }
  }
  const starGeo=new T.BufferGeometry();
  starGeo.setAttribute('position',new T.Float32BufferAttribute(points,3));
  starGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  star.add(new T.Mesh(starGeo,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
  const halo=new T.Mesh(new T.PlaneGeometry(3.55,3.55),new T.ShaderMaterial({
    ...luminous,
    vertexShader:`varying vec2 v;void main(){v=uv-.5;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
    fragmentShader:`varying vec2 v;void main(){
      float r=length(v);
      float streak=pow(abs(cos(5.*atan(v.y,v.x))),28.)*.4;
      float power=exp(-r*9.)*(1.3+streak)*(1.-smoothstep(.19,.28,r));
      gl_FragColor=vec4(vec3(1.,.56,.13)*power,power*.3);
    }`
  }));
  halo.position.z=-.12;
  star.add(halo);
  for(const [mat,parts] of batches){
    solid.add(new T.Mesh(mergeGeometries(parts),mat));
    for(const p of parts)p.dispose();
  }
  yield;
  const burst=explosion(sprays,decorations,uniforms,solid,spiral);
  return {tree,star,uniforms,gold,berry,material,decorations,burst};
}
