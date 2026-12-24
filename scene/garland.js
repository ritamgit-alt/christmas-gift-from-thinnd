import * as T from 'three';
import {rad} from './ornaments';

const tau=2*Math.PI,{smoothstep,lerp}=T.MathUtils;
// Seconds for the light to wind from the snow to the star, and between the
// starts of the softer glints that follow it later.
const climb=4.6,every=11;

// The thin glass spiral catches the cold light separately from the bulbs. A
// spark leads the light up it, and `tip` tells the bulbs nearby where it is.
export function* garland(spiral,px,tip,luminous){
  let seed=2412;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const cord=[],turns=4.64;
  for(let i=0;i<=318;i++){
    const t=i/300,a=t*tau*turns-1.79;
    // It comes out from under the branches and closes in below the star.
    const low=1-smoothstep(t,0,.055),high=Math.max(0,(t-1)/.06);
    const y=lerp(.43+Math.min(1,t)*5.74,.07,low)+high*.2;
    const r=lerp(rad(y)+.14,.05,high)-low*1.1;
    cord.push(new T.Vector3(Math.sin(a)*r,y,Math.cos(a)*r));
  }
  const path=new T.CatmullRomCurve3(cord);
  const head={value:0},power={value:0},grown={value:1};
  for(const [size,opacity,ink] of [[.066,.071,0x258cf9],[.036,.18,0x3389ee],[.018,.54,0x469def],[.008,.55,0x93d1ff]]){
    const material=new T.ShaderMaterial({
      uniforms:{head,power,grown,ink:{value:new T.Color(ink)},opacity:{value:opacity}},
      transparent:true,depthWrite:false,blending:T.AdditiveBlending,
      vertexShader:`varying float along;
      void main(){along=uv.x;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,
      fragmentShader:`uniform float head,power,grown,opacity;uniform vec3 ink;varying float along;
      void main(){
        if(along>grown)discard;
        float behind=head-along;
        float heat=power*(behind>0.?exp(-behind*17.):exp(behind*190.));
        // White only right at the spark, then a bright blue that settles.
        vec3 hot=mix(vec3(.16,.55,1.),vec3(.75,.93,1.),heat*heat*heat);
        gl_FragColor=vec4(mix(ink,hot,min(1.,heat*1.4)),min(1.,opacity*(1.+heat*2.6)));
        #include <colorspace_fragment>
      }`
    });
    spiral.add(new T.Mesh(new T.TubeGeometry(path,370,size,6,false),material));
    yield;
  }
  // Frost that shakes loose as the spark goes by. The first point is the spark.
  const at=[0,3,0],grain=[-1,1,0];
  for(let i=0;i<210;i++){
    const s=rand(),p=path.getPointAt(s);
    at.push(p.x+(rand()-.5)*.2,p.y+(rand()-.5)*.16,p.z+(rand()-.5)*.2);
    grain.push(s,.16+rand()**2*.5,rand()*tau);
  }
  const geometry=new T.BufferGeometry();
  geometry.setAttribute('position',new T.Float32BufferAttribute(at,3));
  geometry.setAttribute('grain',new T.Float32BufferAttribute(grain,3));
  const frost=new T.Points(geometry,new T.ShaderMaterial({
    uniforms:{head,power,px,tip},...luminous,
    vertexShader:`attribute vec3 grain;uniform float head,power,px;uniform vec4 tip;varying float bright,lead;
    void main(){
      vec3 p=position;
      lead=step(grain.x,-.5);
      float age=(head-grain.x)*11.;
      float falling=step(0.,age)*(1.-smoothstep(.35,1.,age));
      p.y-=age*age*.34;
      bright=power*mix(falling*(.62+.38*sin(age*21.+grain.z)),1.,lead);
      if(lead>.5)p=tip.xyz;
      gl_PointSize=bright>.004?px*mix(grain.y*(1.-.4*age),1.35*(.55+.45*power),lead):0.;
      gl_Position=bright>.004?projectionMatrix*modelViewMatrix*vec4(p,1.):vec4(0.,0.,9.,1.);
    }`,
    fragmentShader:`varying float bright,lead;
    void main(){
      vec2 uv=abs(gl_PointCoord-.5)*2.;
      float d=length(uv);
      float rays=exp(-min(uv.x,uv.y)*34.-d*4.2);
      vec3 c=vec3(.33,.66,1.)*exp(-d*d*6.)*mix(.2,.5,lead)+vec3(.72,.91,1.)*exp(-d*9.)*1.5+vec3(.97,1.,1.)*rays*1.3;
      c*=1.-smoothstep(.8,1.,d);
      gl_FragColor=vec4(c*bright,clamp(c.b*bright*.5,0.,1.));
    }`
  }));
  frost.frustumCulled=false;
  spiral.add(frost);
  yield;

  // `age` is seconds since the light set off. Without one the spiral is just lit.
  // Returns true in the frame when the light first reaches the star.
  let waiting=false;
  return function wind(age){
    const first=age!==null&&age<climb;
    // Later glints finish each round, so the first comes a while after the light.
    const p=age===null?-1:first?age/climb:((age-climb)%every-every)/climb+1;
    // Wide turns take a little longer than the narrow ones near the star.
    const s=p>0?1-(1-p)**1.45:0;
    grown.value=first?s:1;
    head.value=s;
    power.value=p>0?(first?1:.5)*smoothstep(p,0,.05)*(1-smoothstep(p,.95,1)):0;
    if(power.value)path.getPointAt(s,tip.value);
    tip.value.w=power.value;
    const arrived=waiting&&!first&&age!==null;
    waiting=first;
    return arrived;
  };
}
