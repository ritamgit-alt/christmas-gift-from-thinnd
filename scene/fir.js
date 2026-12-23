import {ornaments} from './ornaments';
import * as T from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

const tau=2*Math.PI, V=(x,y,z)=>new T.Vector3(x,y,z);
const radial=(a,r,y)=>V(Math.sin(a)*r,y,Math.cos(a)*r);
const col=s=>new T.Color(s);

export function buildFir(scene,compact) {
  const tree=new T.Group();
  scene.add(tree);
  let seed=812;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const jitter=n=>(rand()-.5)*n;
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
  // The boughs are bent in local radial coordinates. Each smaller shoot
  // has its own droop, paired needles and pale upper surface.
  const xyz=[],rgb=[];
  function tri(a,b,c,tint,lum){
    xyz.push(a.x,a.y,a.z,b.x,b.y,b.z,c.x,c.y,c.z);
    for(const k of lum) rgb.push(tint.r*k,tint.g*k,tint.b*k);
  }
  const greens=['#135941','#114633','#155337','#186844','#13502f','#26764a'].map(col);
  const frost=col('#498360');
  const radius=t=>2.30*Math.pow(1-t,.88);
  function shoot(a,b,side,size,shade,snow){
    const tint=greens[Math.floor(rand()*greens.length)];
    const peak=a.clone().lerp(b,.62);
    peak.y+=size*.16;
    const left=peak.clone().addScaledVector(side,-size*.49),right=peak.clone().addScaledVector(side,size*.49);
    tri(a,left,b,tint,[.12*shade,.53*shade,.9*shade]);
    tri(a,right,b,tint,[.1*shade,.28*shade,.8*shade]);
    const n=compact?7:9;
    for(let i=0;i<n;i++){
      const u=i/n, taper=1-u*.72;
      const start=a.clone().lerp(b,u);
      start.y+=size*.14*Math.sin(u*Math.PI);
      const end=a.clone().lerp(b,Math.min(1,u+.36));
      const shoulder=a.clone().lerp(b,u+.115*taper);
      for(const s of [-1,1]){
        const v=end.clone().addScaledVector(side,s*size*taper*(.53+rand()*.46));
        v.y+=size*(.32*rand()-.18);
        const lum=shade*(.65+rand()*.55);
        tri(start,v,shoulder,tint,[.16*lum,(.64+u*.58)*lum,.28*lum]);
        if(snow&&i>0&&i<n-1){
          const snowcap=shoulder.clone();
          snowcap.y+=size*.10;
          const edge=v.clone().lerp(shoulder,.18);
          edge.y+=size*.09;
          tri(start,snowcap,edge,frost,[.21*lum,.56*lum,.89*lum]);
        }
      }
    }
  }
  for(let tier=0;tier<13;tier++){
    const t=tier/13;
    const count=Math.floor(23-14*t);
    const reach=radius(t);
    const offset=rand()*tau;
    for(let j=0;j<count;j++){
      const a=offset+(j+jitter(.32))*tau/count;
      const forward=radial(a,1,0),side=radial(a+Math.PI/2,1,0);
      const r=reach*(.87+.16*rand()),y=.87+t*5.49+jitter(.25)*(1-t*.55);
      const dy=.67-.46*t+jitter(.18),bend=jitter(.41);
      function along(u){
        const p=forward.clone().multiplyScalar(u*r).addScaledVector(side,bend*u*u);
        p.y=y+dy*(1-u)+.18*Math.cos(Math.PI*1.65*u)+.11*u*u;
        return p;
      }
      const base=along(.05),tip=along(1);
      const tint=greens[tier%6];
      for(const s of [-1,1])tri(base,along(.69).addScaledVector(side,s*(.42-.27*t)),tip,tint,[.07,.15,.4]);
      const shade=.64+.5*rand();
      const n=compact?6:8;
      for(let k=0;k<n;k++){
        const u=.19+.81*k/n;
        const p=along(u);
        const len=(.55-.24*t)*(1.02-.36*u);
        for(const s of [-1,1]){
          const q=along(Math.min(1,u+.18)).addScaledVector(side,len*s*(.65+rand()*.47)).addScaledVector(forward,.055);
          q.y+=jitter(.26)-.09;
          const snowy=(k>=n-3 && rand()<.21);
          shoot(p,q,side,len*.65,shade*(u+.19),snowy);
          if(k>n*.4){
            const tuft=q.clone().lerp(p,.32).addScaledVector(forward,len*.48);
            tuft.y+=.14+rand()*.11;
            shoot(p.clone().lerp(q,.36),tuft,side,len*.43,shade*(u+.28),snowy&&rand()>.42);
          }
        }
      }
      const final=tip.clone().addScaledVector(forward,.14);
      final.y+=.09;
      shoot(along(.78),final,side,.21-t*.09,shade,rand()<.21);
    }
  }
  const foliage=new T.BufferGeometry();
  foliage.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
  foliage.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
  tree.add(new T.Mesh(foliage,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
  add(new T.CylinderGeometry(.065,.19,6.32,12),material(0x482636),V(0,3.16,0));

  const lamps=[];
  const rad=y=>radius(Math.max(0,Math.min(.999,(y-.87)/5.49)))+.045;
  const decorations=ornaments(tree,rad,gold);

  // The thin glass spiral catches the cold light separately from the bulbs.
  const cord=[],count=200,turns=3.63;
  for(let i=0;i<=count;i++){
    const t=i/count,a=t*tau*turns+.18,y=1.02+t*5.15;
    cord.push(radial(a,rad(y)+.18,y));
  }
  const path=new T.CatmullRomCurve3(cord);
  for(const [size,opacity,ink] of [[.048,.18,0x208eff],[.021,.76,0x51c4ff],[.009,1,0xddfaff]]){
    const material=new T.MeshBasicMaterial({color:ink,opacity,transparent:true,depthWrite:false,blending:T.AdditiveBlending});
    tree.add(new T.Mesh(new T.TubeGeometry(path,350,size,6,false),material));
  }
  for(let j=0;j<(compact?515:710);j++){
    const y=.78+rand()*5.43;
    const distance=rad(y)*(.76+rand()*.29)+(j%4===0?rand()*.68:0);
    lamps.push([radial(rand()*tau,distance,y),.42+rand()*.72,rand()*tau]);
  }
  const pointGeo=new T.BufferGeometry();
  pointGeo.setAttribute('position',new T.Float32BufferAttribute(lamps.flatMap(([p])=>p.toArray()),3));
  pointGeo.setAttribute('glow',new T.Float32BufferAttribute(lamps.flatMap(([,s,a])=>[s,a]),2));
  const uniforms={px:{value:90},time:{value:0},flash:{value:0}};
  // Use additive RGB and source-over coverage. Empty parts of a point sprite
  // must leave the transparent canvas clear over the painted sky.
  const luminous={
    transparent:true,blending:T.CustomBlending,depthWrite:false,
    blendSrc:T.OneFactor,blendDst:T.OneFactor,
    blendSrcAlpha:T.OneFactor,blendDstAlpha:T.OneMinusSrcAlphaFactor
  };
  const lightMaterial=new T.ShaderMaterial({
    uniforms,...luminous,
    vertexShader:`attribute vec2 glow;
    uniform float px,time,flash;varying float bright,flare;
    void main(){
      bright=.72+.28*sin(glow.y+time*2.15);
      flare=pow(max(0.,sin(glow.y*6.+time*1.3)),28.)+flash;
      gl_PointSize=px*glow.x*(.46+.21*flare);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:`varying float bright,flare;
    void main(){
      vec2 uv=abs(gl_PointCoord-.5)*2.;
      float d=length(uv);
      float rays=exp(-min(uv.x,uv.y)*40.-d*4.5)*(.77+flare);
      vec3 c=vec3(.19,.57,1.)*exp(-d*d*6.)*.29+vec3(.35,.76,1.)*exp(-d*10.)*1.35;
      c+=vec3(.95,1.,1.)*(rays+1.6*(1.-smoothstep(.049,.18,uv.x+uv.y)));
      gl_FragColor=vec4(c*bright,clamp(c.b*.51,0.,1.));
    }`
  });
  tree.add(new T.Points(pointGeo,lightMaterial));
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
    tree.add(new T.Mesh(mergeGeometries(parts),mat));
    for(const p of parts)p.dispose();
  }
  return {tree,star,uniforms,gold,berry,material,decorations};
}
