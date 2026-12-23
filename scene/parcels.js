import * as T from 'three';
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';

const V=(x,y,z)=>new T.Vector3(x,y,z);
function add(group,geo,mat,x=0,y=0,z=0){
  const mesh=new T.Mesh(geo,mat);
  mesh.position.set(x,y,z);
  group.add(mesh);
  return mesh;
}
// Fold the ribbons back on themselves and turn the ends over the lid.
function bow(mat,scale) {
  const group=new T.Group();
  const vertices=[];
  function strip(path,width,side,tail){
    const curve=new T.CatmullRomCurve3(path.map(([x,y,z])=>V(x*side,y,z)));
    let last;
    for(let i=0;i<=18;i++){
      const t=i/18,p=curve.getPoint(t),d=curve.getTangent(t);
      const n=tail?V(.8,-.4*side,.2):V(-d.y,d.x,.68);
      n.normalize().multiplyScalar(width*(.6+.5*Math.sin(Math.PI*t)));
      const pair=[p.clone().sub(n),p.clone().add(n)];
      if(i)for(const v of [last[0],last[1],pair[0],pair[0],last[1],pair[1]]) vertices.push(...v.toArray());
      last=pair;
    }
  }
  for(const s of [-1,1]){
    strip([[0,0,0],[.17,.23,-.032],[.36,.27,.005],[.42,.15,.025],[.32,.06,.05],[0,0,0]],.057,s,false);
    strip([[0,0,0],[.13,.027,.09],[.24,-.095,.24],[.31,-.27,.28]],.082,s,true);
  }
  const geo=new T.BufferGeometry();
  geo.setAttribute('position',new T.Float32BufferAttribute(vertices,3));
  geo.computeVertexNormals();
  const knot=new T.SphereGeometry(.09,10,7).scale(1.13,.93,1).translate(0,.01,.056).toNonIndexed();
  knot.deleteAttribute('uv');
  add(group,mergeGeometries([geo,knot]),mat);
  geo.dispose();knot.dispose();
  group.scale.setScalar(scale);
  return group;
}
export const giftSpecs=[
  [-1.77,1.92,1.04,.83,-.32,0xc3112b],
  [1.71,2.01,.99,.97,.32,0x01685b],
  [-.16,2.34,.9,.77,.13,0xefd4a1],
  [-1.05,2.91,.73,.56,.35,0x177672],
  [.94,2.87,1.04,.65,-.22,0xe72137]
];

export function parcels(scene,fir) {
  const {material,gold,berry,tree}=fir;
  const silk=material(0xffdea1,28,0xffcb71);
  const ruby=material(0xd91532,32,0xff8242);
  const ornament=bow(ruby,.74);
  for(let i=0;i<10;i++){
    const y=[1.55,2.95,4.59,3.8,2,1.26,3.25,4.95,2.45,5.48][i];
    const a=[-.48,.6,-.62,2.65,-2.62,1.7,-1.47,1.98,-.19,.33][i];
    const r=2.48*(1-(y-.87)/5.49)**.8+.18;
    const b=ornament.clone();
    b.position.set(Math.sin(a)*r,y,Math.cos(a)*r);
    b.rotation.set(.15,a,.12*Math.sin(i*12.7));
    tree.add(b);
  }
  return giftSpecs.map(([x,z,w,h,ang,color],i)=>{
    const ribbon=[gold,gold,berry,silk,gold][i];
    const group=new T.Group(), lid=new T.Group();
    group.position.set(x,0,z);
    group.rotation.y=ang;
    scene.add(group);
    const paper=material(color,24,0x75372e);
    const depth=w*.9;
    function box(root,x,y,z,mat,cy){
      return add(root,new RoundedBoxGeometry(x,y,z,1,.022),mat,0,cy,0);
    }
    function wrap(root,width,height,depth,cy) {
      box(root,width,height,depth,paper,cy);
      box(root,.17*w,height+.009,depth+.011,ribbon,cy);
      box(root,width+.011,height+.014,.16*w,ribbon,cy);
    }
    wrap(group,w,h*.83,depth,h*.415);
    box(group,w+.009,.05,depth+.01,material(0x641f29),h*.80);
    group.add(lid);
    lid.position.y=h*.836;
    wrap(lid,w*1.065,h*.242,depth*1.065,0);
    const ribbonBow=bow(ribbon,w*.93);
    ribbonBow.position.y=h*.15;
    ribbonBow.rotation.y=.19;
    lid.add(ribbonBow);
    const dots=[];
    for(const sign of [-1,1])for(let row=0;row<3;row++){
      for(let j=0;j<2;j++){
        const pos=sign*(.19+j*.165+.052*(row%2))*w;
        dots.push(new T.CircleGeometry(w*(row===1?.021:.015),7).translate(pos,(.17+row*.23)*h,depth*.5+.002));
      }
    }
    add(group,mergeGeometries(dots),ribbon);
    for(const d of dots)d.dispose();
    const shadow=new T.MeshBasicMaterial({color:0x1e1a3b,transparent:true,opacity:.27,depthWrite:false});
    add(group,new T.CircleGeometry(w*.83,28).rotateX(-Math.PI/2),shadow,0,-.006,.05);
    return {group,lid,h,w,z,x,opened:-10};
  });
}
