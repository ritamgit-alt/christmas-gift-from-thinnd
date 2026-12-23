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
  const greens=['#136055','#146054','#16715d','#176451','#146459','#227965'].map(col);
  const frost=col('#bee2ed');
  const radius=t=>2.48*Math.pow(1-t,.80);
  function shoot(a,b,side,size,shade,snow){
    const tint=greens[Math.floor(rand()*greens.length)];
    const peak=a.clone().lerp(b,.62);
    peak.y+=size*.16;
    const left=peak.clone().addScaledVector(side,-size*.49),right=peak.clone().addScaledVector(side,size*.49);
    tri(a,left,b,tint,[.12*shade,.53*shade,.9*shade]);
    tri(a,right,b,tint,[.1*shade,.28*shade,.8*shade]);
    const n=compact?5:7;
    for(let i=0;i<n;i++){
      const u=i/n, taper=1-u*.72;
      const start=a.clone().lerp(b,u);
      start.y+=size*.14*Math.sin(u*Math.PI);
      const end=a.clone().lerp(b,Math.min(1,u+.36));
      const shoulder=a.clone().lerp(b,u+.17*taper);
      for(const s of [-1,1]){
        const v=end.clone().addScaledVector(side,s*size*taper*(.51+rand()*.32));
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
          const snowy=(k>=n-3 && rand()<.52);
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
      shoot(along(.78),final,side,.21-t*.09,shade,rand()<.52);
    }
  }
  const foliage=new T.BufferGeometry();
  foliage.setAttribute("position",new T.Float32BufferAttribute(xyz,3));
  foliage.setAttribute("color",new T.Float32BufferAttribute(rgb,3));
  tree.add(new T.Mesh(foliage,new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})));
  add(new T.CylinderGeometry(.065,.19,6.32,12),material(0x482636),V(0,3.16,0));

  // Glossy glass baubles with a soft horizon, reflected windows and a gold cap.
  const balls=[],lamps=[],used=[];
  const palette=['#e60c29','#ffd359','#bc0828','#ffc64b','#fff1cc','#de1436','#d78a1f'];

  function rad(y){return radius(Math.max(0,Math.min(.999,(y-.87)/5.49)))+.045}
  const baubleMat=new T.ShaderMaterial({
    vertexShader:`varying vec3 N,C;
    void main(){
      C=instanceColor;N=normalize(normalMatrix*mat3(instanceMatrix)*normal);
      gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);
    }`,
    fragmentShader:`varying vec3 N,C;
    void main(){
      vec3 n=normalize(N);
      float facing=max(n.z,0.);
      float l=clamp(dot(n,normalize(vec3(-.6,.65,.68))),0.,1.);
      vec3 color=C*(.16+.94*l+.45*max(0.,-n.y-.3));
      color+=vec3(.84,.72,.57)*pow(1.-facing,3.)*.8;
      color+=vec3(.9,.64,.34)*pow(max(0.,dot(n,normalize(vec3(.78,-.29,.58)))),18.)*.45;
      color+=vec3(1.,.96,.79)*pow(max(0.,dot(n,normalize(vec3(-.34,.51,.82)))),38.)*1.4;
      color+=vec3(.97,.87,.65)*pow(max(0.,dot(n,normalize(vec3(.53,.43,.74)))),80.)*.7;
      gl_FragColor=vec4(color,1.);
      #include <colorspace_fragment>
    }`
  });
  for(let i=0;i<11;i++){
    const y=1.04+i*.46;
    const n=Math.ceil(rad(y)*3.95);
    for(let j=0;j<n;j++){
      const a=(j+jitter(.42)+i*.428)*tau/n;
      const Y=y+jitter(.24),sz=(.114+rand()*.078)*(1-.29*i/10);
      let p=radial(a,rad(Y)+.029,Y);
      if(used.some(v=>v.distanceTo(p)<.33))continue;
      used.push(p);
      const shade=palette[(j+i*3)%palette.length];
      balls.push([p,sz,shade]);
      add(new T.CylinderGeometry(sz*.25,sz*.3,sz*.32,7),gold,p.clone().add(V(0,sz*1.08,0)));
      // Each hanger reaches back from the cap into the nearest bough.
      const hook=p.clone().add(V(0,sz+.10,0));
      add(new T.CylinderGeometry(.008,.008,.18,4),gold,hook);
      const stem=radial(a,-.42,-.01);
      add(new T.CylinderGeometry(.019,.011,stem.length(),5),material(0x154e38,2,0),hook.clone().add(V(0,.086,0)).addScaledVector(stem,.5),
        new T.Quaternion().setFromUnitVectors(V(0,1,0),stem.normalize()));
    }
  }
  const ballBatch=new T.InstancedMesh(new T.SphereGeometry(1,18,14),baubleMat,balls.length);
  balls.forEach(([p,s,c],i)=>{
    ballBatch.setMatrixAt(i,new T.Matrix4().makeScale(s,s,s).setPosition(p));
    ballBatch.setColorAt(i,col(c));
  });
  tree.add(ballBatch);

  // Visible gold cord and little pools of amber light.
  const cord=[],count=compact?202:234;
  const turns=5.84;
  for(let i=0;i<=count;i++){
    const t=1-Math.sqrt(1-i/count),a=t*tau*turns+.36;
    const y=1.025+t*5.12+.135*Math.sin(3*a+.65)*(.98-.55*t);
    const r=rad(y)+.119+.028*Math.sin(a*8);
    const p=radial(a,r,y);
    cord.push(p);
    lamps.push([p,.78+rand()*.55,rand()*tau]);
  }
  add(new T.TubeGeometry(new T.CatmullRomCurve3(cord),480,.014,5,false),material(0xe4a844),V(0,0,0));
  for(let i=0;i<(compact?150:235);i++){
    const y=.68+rand()*5.36;
    lamps.push([radial(rand()*tau,rad(y)*(.76+.23*rand()),y),.47+rand()*.56,rand()*tau]);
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
      bright=.83+.17*sin(glow.y+time*2.15);
      flare=pow(max(0.,sin(glow.y*6.+time*1.3)),28.)+flash;
      gl_PointSize=px*glow.x*(.53+.16*flare);
      gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    }`,
    fragmentShader:`varying float bright,flare;
    void main(){
      vec2 uv=abs(gl_PointCoord-.5)*2.;
      float d=length(uv);
      float rays=exp(-min(uv.x,uv.y)*72.-d*4.8)*flare;
      vec3 c=vec3(1.,.43,.09)*exp(-d*d*6.)*.37+vec3(1.,.61,.14)*exp(-d*10.)*1.25;
      c+=vec3(1.,.92,.66)*(rays+1.5*(1.-smoothstep(.064,.119,d)));
      gl_FragColor=vec4(c*bright,clamp(c.r*.43,0.,1.));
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
  return {tree,star,uniforms,gold,berry,material};
}
