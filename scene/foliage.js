import * as T from 'three';
import {radius} from './ornaments.js';

// Local +Z runs down the twig, +X across its paired needles. The same
// small spray is instanced in thousands of different orientations.
function sprayGeometry(small){
  const vertices=[],colors=[];
  function triangle(a,b,c,shade){
    vertices.push(...a,...b,...c);
    for(const light of shade)colors.push(light*.73,light,light*.87);
  }
  const base=[0,0,0],tip=[0,.17,1];
  for(const s of [-1,1]){
    const edge=[s*.16,-.02,.52];
    triangle(base,edge,tip,[.04,.26,.72]);
    triangle(base,[s*.04,.12,.43],tip,[.07,.32,.49]);
  }
  const count=small?7:10;
  for(let i=0;i<count;i++){
    for(const side of [-1,1]){
      const t=(i+(side+1)*.21)/count;
      const taper=1-.60*t*t;
      const bend=.17*t*t;
      const root=[0,bend,t];
      const width=.31*taper*(.91+.13*Math.cos(i*13.8+side));
      const height=.14*Math.sin(i*2.39+side)*taper;
      const point=[side*width,bend+height,t+.27*taper];
      const light=.84+.26*Math.cos(i*1.7);
      triangle(root,point,[side*.012,bend+.009,t+.095*taper],[.07,light,.22]);
      if(i%2===0){
        triangle(root,[side*width*.64,bend+.19*taper,t+.26*taper],[0,bend,t+.071],[.1,light*.82,.28]);
      }
    }
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
  return geo;
}

export function* foliage(tree,small,solid){
  let seed=553;
  const rand=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  const vary=amount=>(rand()-.5)*amount;
  const tau=Math.PI*2;
  const mat=new T.MeshBasicMaterial({side:T.DoubleSide,vertexColors:true});
  const sprays=new T.InstancedMesh(sprayGeometry(small),mat,6800);
  const m=new T.Matrix4(),axis=new T.Vector3(),across=new T.Vector3(),up=new T.Vector3();
  const light=new T.Color(),vertical=new T.Vector3(0,1,0);
  const greens=['#175528','#104521','#113920','#0d3a1c','#1d602e','#145133'].map(c=>new T.Color(c));
  let index=0;
  function twig(a,b,width,shade){
    axis.subVectors(b,a);
    const len=axis.length();
    axis.normalize();
    across.crossVectors(vertical,axis).normalize().applyAxisAngle(axis,vary(1.7));
    up.crossVectors(axis,across);
    m.makeBasis(across,up,axis).scale(new T.Vector3(width,width,len)).setPosition(a);
    sprays.setMatrixAt(index,m);
    light.copy(greens[Math.floor(rand()*greens.length)]).multiplyScalar(shade*(.66+.6*rand()));
    sprays.setColorAt(index++,light);
  }
  const core=[],tints=[];
  const tiers=17;
  for(let row=0;row<tiers;row++){
    const t=row/tiers;
    const count=Math.floor(24-15*t);
    const angle=rand()*tau;
    for(let i=0;i<count;i++){
      const a=angle+(i+vary(.45))*tau/count;
      const outward=new T.Vector3(Math.sin(a),0,Math.cos(a));
      const tangent=new T.Vector3(Math.cos(a),0,-Math.sin(a));
      const span=radius(t)*(.911+rand()*.134);
      const h=.55+5.73*t+vary(.31)*(1-.57*t);
      const droop=.67-.46*t+vary(.25),bend=vary(.38)*(1-.6*t);
      const pitch=vary(.24);
      function branch(u){
        const p=outward.clone().multiplyScalar(u*span).addScaledVector(tangent,bend*u*u);
        p.y=h+droop*(1-u)**1.55+(.075+pitch)*(u**5);
        return p;
      }
      // A dark spine keeps the interior in shadow behind the fine needles.
      for(const side of [-1,1]){
        for(const v of [branch(.01),branch(.56).addScaledVector(tangent,side*(.42-.27*t)),branch(.99)]){
          core.push(v.x,v.y,v.z);tints.push(.001,.008,.003);
        }
      }
      const n=(small?5:7)-Math.floor(t*2);
      for(let j=0;j<n;j++){
        const u=.30+.66*j/n;
        const q=branch(u),length=(.57-.29*t)*(1.12-.43*u);
        for(const side of [-1,1]){
          const end=branch(Math.min(1,u+.17)).addScaledVector(tangent,side*length*(.6+.32*rand()));
          end.y+=vary(.20);
          const shade=(.13+.70*u*u)*(.75+.4*rand());
          twig(q,end,length,shade);
          if(u>.64){
            const tip=end.clone().lerp(q,.22).addScaledVector(outward,length*.51);
            tip.y+=length*(.17+.55*rand());
            twig(q.clone().lerp(end,.26),tip,length*.71,shade*1.27);
          }
        }
      }
      const tip=branch(1).addScaledVector(outward,.106+.08*(1-t));
      twig(branch(.77),tip,.4-.19*t,.79);
      const shoot=tip.clone().addScaledVector(tangent,vary(.22));
      shoot.y+=.13+rand()*.12;
      twig(branch(.84),shoot,.31-.13*t,.87);
      if(i%4===3)yield;
    }
    yield;
  }
  sprays.count=index;
  tree.add(sprays);
  const inner=new T.BufferGeometry();
  inner.setAttribute('position',new T.Float32BufferAttribute(core,3));
  inner.setAttribute('color',new T.Float32BufferAttribute(tints,3));
  solid.add(new T.Mesh(inner,mat));
  return sprays;
}
