import * as T from 'three';
import {buildFir} from './fir';
import {parcels,giftSpecs} from './parcels';
import {slots,palette,baseCount,tag} from './ornaments';
import {duration} from './explosion';
import {paintNight} from './night';
import {finish,spread} from './prepare';
import {createSleigh} from './sleigh';

const clamp=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x));
const ease=t=>1-(1-clamp(t))**3;
const glide=t=>t<.5?4*t**3:1-4*(1-t)**3;
const mix=T.MathUtils.lerp;
const TAU=Math.PI*2;
// Leave room for the largest kick (18px) on every moving layer.
const pad=20;

export function measure(root){
  const width=root.clientWidth,height=root.clientHeight;
  const style=getComputedStyle(root);
  const safeTop=parseFloat(style.paddingTop)||0;
  const safeBottom=parseFloat(style.paddingBottom)||0;
  const dpr=Math.min(devicePixelRatio||1,2.25,Math.sqrt(3350000/(width*height)));
  const portrait=width/height<.79;
  const h=height-safeTop-safeBottom;
  const scale=Math.min(width/5.76,h*(portrait?.099:.096));
  const ground=safeTop+h*(portrait?.56:.55)+scale*3.35;
  return {width,height,dpr,safeTop,safeBottom,h,scale,ground};
}
export function* paintSky(canvas,{width,height,dpr,ground,scale}){
  const key=[width,height,dpr,ground,scale].join();
  if(canvas.dataset.sky===key)return;
  yield* paintNight(canvas,width+2*pad,height+2*pad,dpr,ground+pad,scale);
  canvas.dataset.sky=key;
}
// Returns null when WebGL 2 is missing.
export function* buildWorld(canvas){
  const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,powerPreference:'low-power'});
  if(!gl)return null;
  yield;
  const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true});
  try{
    renderer.setClearColor(0,0);
    const scene=new T.Scene();
    const camera=new T.OrthographicCamera(-1,1,1,-1,.1,80);
    scene.add(new T.HemisphereLight(0xffeddb,0xb7b9ff,1.54));
    const key=new T.DirectionalLight(0xffedbc,2.1);
    key.position.set(-5,9,6);
    const rim=new T.DirectionalLight(0xffbe64,1.6);
    rim.position.set(6,4,-3);
    scene.add(key,rim);
    const fir=yield* buildFir(scene,Math.min(innerWidth,innerHeight)<600);
    // Set the broad skirt far enough back to clear the five parcel bows.
    fir.tree.position.z=-.72;
    const boxes=yield* parcels(scene,fir);
    return {renderer,scene,camera,fir,boxes,rim};
  }catch(e){
    renderer.dispose();
    throw e;
  }
}
// Fit the drawing buffer and camera to the resting tree, or to the whole
// padded view while its pieces are in the air.
export function frameWorld(canvas,world,{width,height,dpr,scale,ground},flying){
  const cssW=flying?width+2*pad:Math.min(width,scale*7.7);
  const cssH=flying?height+2*pad:Math.min(height,scale*8.6);
  const pixelSize=Math.min(dpr,Math.sqrt(1610000/(cssW*cssH)));
  const facing=ground-3.35*scale;
  const top=flying?-pad:facing-cssH/2;
  canvas.style.cssText='width:'+cssW+'px;height:'+cssH+'px;left:'+((width-cssW)/2)+'px;top:'+top+'px';
  if(world){
    const {renderer,camera,fir}=world;
    const w=Math.round(cssW*pixelSize),h=Math.round(cssH*pixelSize);
    // Resizing clears and reallocates the buffer even at the same size.
    if(canvas.width!==w||canvas.height!==h)renderer.setSize(w,h,false);
    camera.left=-cssW/scale/2; camera.right=-camera.left;
    camera.top=(facing-top)/scale;camera.bottom=camera.top-cssH/scale;
    camera.position.set(0,6.35,30);
    camera.lookAt(0,3.35,0);
    camera.updateProjectionMatrix();
    fir.uniforms.px.value=scale*pixelSize;
  }else canvas.style.display='none';
  return pixelSize;
}

// Draw each piece once so its buffers reach the GPU before the entrance.
function* upload({renderer,scene,camera}){
  const parts=[];
  scene.traverse(o=>{if(o.isMesh||o.isPoints)parts.push(o)});
  for(const o of parts)o.visible=false;
  for(const o of parts){
    o.visible=true;
    renderer.render(scene,camera);
    o.visible=false;
    yield;
  }
  for(const o of parts)o.visible=true;
}
// Build and warm up the scene on detached canvases while the star game runs.
export async function prepareStage(waiting){
  const probe=document.createElement('div');
  probe.style.cssText='position:fixed;left:0;top:0;width:100%;height:100dvh;box-sizing:border-box;visibility:hidden;pointer-events:none;'+
    'padding:env(safe-area-inset-top) 0 env(safe-area-inset-bottom)';
  document.body.append(probe);
  const view=measure(probe);
  probe.remove();
  const canvas=document.createElement('canvas'),sky=document.createElement('canvas');
  canvas.id='fir';sky.id='village';
  await spread(paintSky(sky,view),waiting);
  // Reading a pixel back makes the browser finish the queued drawing now.
  await createImageBitmap(sky,0,0,1,1);
  const world=await spread(buildWorld(canvas),waiting);
  if(world){
    frameWorld(canvas,world,view);
    await world.renderer.compileAsync(world.scene,world.camera);
    await spread(upload(world),waiting);
  }
  return {canvas,sky,world};
}

// Where a bauble comes to rest in a close-up. Its note hangs below it, or
// beside it when the screen is too short.
function closeUp({width,safeTop,h}){
  const beside=h<430&&width>h*1.2;
  const r=clamp(Math.min(width*.16,h*.085),beside?h*.17:26,72);
  return {beside,r,
    x:width*.5-(beside?165:0),
    y:safeTop+(beside?h*.5:Math.max(r*1.35+12,h*(width/h<.79?.2:.27)))};
}

// `ready` holds canvases and a scene built ahead of time by prepareStage.
// `tapped` gets the slot of a tapped bauble. Baubles only sparkle without it, or
// when it returns false.
export function createStage(root,fromDudu,ready,tapped) {
  let bg=root.querySelector('#village'),canvas=root.querySelector('#fir');
  const fx=root.querySelector('#flakes');
  if(ready?.world?.renderer.getContext().isContextLost())ready=null;
  if(ready){
    bg.replaceWith(ready.sky);bg=ready.sky;
    canvas.replaceWith(ready.canvas);canvas=ready.canvas;
  }
  const moon=root.querySelector('#moon');
  const sleigh=createSleigh(root.querySelector('#glow'),root.querySelector('#sleigh'));
  const ctx=fx.getContext('2d'), target=root.querySelector('.star-btn');
  const buttons=Array.from(root.querySelectorAll('.present'));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const state={yaw:0,velocity:0,quiet:motion.matches,lastDrag:-6,hit:-10,grab:null};
  let world,renderer,scene,camera,fir,rim,boxes=[],frame,elapsed=0,prior=0;
  let view,viewKey,width,height,scale,ground,dpr,pixelSize=1,dirty=true;
  let paddedWidth,paddedHeight;
  const particles=[],flakes=Array.from({length:580},()=>({
    x:Math.random(),y:Math.random(),size:Math.random()**3,phase:Math.random()*TAU
  }));
  const scatterButton=root.querySelector('.scatter');
  let noted=[],flight=null,litAt=-10,litHeight=0,glowAnimation;
  // The spiral lights up from the snow once the tree is there.
  let windAt=fromDudu?1.3:.6;
  const keyName='fir-colours-v1-'+(fromDudu?'bubu':'public');
  let placed=new Map(),own=placed,taken=new Set(),shared=false,stale=false;
  try{
    const saved=JSON.parse(localStorage.getItem(keyName));
    if(Array.isArray(saved))for(const pair of saved){
      if(!Array.isArray(pair))continue;
      const [i,c]=pair;
      if(Number.isInteger(i)&&slots[i]&&Number.isInteger(c)&&palette[c])placed.set(i,c);
    }
  }catch{}
  const point=new T.Vector3(),upright=new T.Vector3(0,1,0);
  let focus=null;
  // Screen position of a bauble at rest, or of its white tag. Null round the back of the tree.
  function locate(slot,onTag){
    const {pos,size}=slots[slot];
    point.set(0,0,0);
    if(onTag)point.copy(tag).multiplyScalar(size).applyAxisAngle(upright,renderer?Math.atan2(pos.x,pos.z):0);
    point.add(pos);
    if(renderer)point.applyMatrix4(fir.tree.matrixWorld);
    if(point.z<(renderer?fir.tree.position.z:0)-.01)return null;
    return {
      sx:width*.5+point.x*scale,
      sy:ground-(3.35+(point.y-3.35-.1*(point.z-(renderer?0:.72)))/Math.sqrt(1.01))*scale
    };
  }
  function baubleAt(x,y){
    let found=null,nearest=Infinity;
    function consider(slot,onTag,least,radii){
      const at=locate(slot,onTag);
      if(!at)return;
      const distance=Math.hypot(at.sx-x,at.sy-y);
      if(distance<Math.max(least,slots[slot].size*scale*radii)&&distance<nearest){nearest=distance;found=slot}
    }
    // Tags hang in front, often over the next bauble down.
    for(const slot of noted)consider(slot,true,10,.75);
    if(found!==null)return found;
    for(const slot of slots.keys())if(slot<baseCount||placed.has(slot))consider(slot,false,17,1.2);
    return found;
  }
  function decorate(){
    // Pieces in the air keep their places. Catch up when they are back.
    if(flight!==null){stale=true;return}
    stale=false;
    // The open note stands in for its own tag.
    fir?.decorations.decorate(placed,noted.filter(slot=>!focus?.open||slot!==focus.slot));
  }
  function place(color,x,y){
    if(flight!==null||focus)return null;
    const auto=x===undefined;
    let best=null,score=Infinity;
    for(const slot of slots.keys()){
      const at=taken.has(slot)?null:locate(slot);
      if(!at)continue;
      const {sx,sy}=at;
      const distance=auto?Math.random():Math.hypot(sx-x,sy-y)/scale;
      if(!auto&&distance>.86)continue;
      // Favour a bare branch, but let a direct drop change an existing colour.
      const occupied=slot<baseCount||placed.has(slot);
      const cost=distance+(occupied?(auto?2:.21):0)+(placed.has(slot)&&auto?2:0);
      if(cost<score){score=cost;best={slot,sx,sy}}
    }
    if(!best)return null;
    const {slot,sx,sy}=best;
    placed.set(slot,color);
    if(!shared)try{localStorage.setItem(keyName,JSON.stringify([...placed]))}catch{}
    decorate();
    state.lastDrag=elapsed;state.velocity=0;
    litAt=elapsed;litHeight=slots[slot].pos.y;
    burst(sx,sy,26);
    if(!renderer||state.quiet){
      glowAnimation?.cancel();
      const layer=renderer?canvas:root.querySelector('#fallback');
      glowAnimation=layer.animate([{filter:'brightness(1.19) drop-shadow(0 0 10px #ffd58866)'},{filter:'none'}],
        {duration:state.quiet?450:950,easing:'ease-out'});
    }
    refresh();
    return slot;
  }
  function fallback(){
    root.classList.add('still');
    canvas.style.display='none';
    renderer=null;
    if(flight!==null){
      fir.burst.update(duration,state.yaw);
      land();
    }
    root.querySelector(".turn").textContent="Tap the star";
  }
  // Phones take the 3D context away in the background and hand it back later.
  function recover(){
    if(!world)return;
    renderer=world.renderer;
    root.classList.remove('still');
    root.querySelector(".turn").textContent="Drag to turn";
    rescale();refresh();
  }
  function land(){
    flight=null;
    root.classList.remove('impact');
    scatterButton.disabled=false;
    rescale();
    if(stale)decorate();
  }
  function init(){
    try {
      world=ready?ready.world:finish(buildWorld(canvas));
      if(!world)return fallback();
      ({renderer,scene,camera,fir,boxes,rim}=world);
      decorate();
    } catch (e) {
      console.warn('Using the still winter scene',e);
      renderer?.dispose();
      fallback();
    }
  }
  function rescale(){
    pixelSize=frameWorld(canvas,renderer&&{renderer,camera,fir},view,flight!==null||focus!==null);
  }
  function aim(){
    const to=closeUp(view);
    root.classList.toggle('beside',to.beside);
    root.style.setProperty('--bauble-x',to.x+'px');
    root.style.setProperty('--bauble-y',to.y+'px');
    root.style.setProperty('--bauble-r',to.r+'px');
    return to;
  }
  // Glide the camera between the whole tree and a single bauble. Returns the
  // current magnification.
  function zoomIn(dt){
    const step=state.quiet||!renderer?1:dt/(focus.open?1.05:.8);
    focus.k=clamp(focus.k+(focus.open?step:-step));
    if(!focus.open&&focus.k===0){
      focus=null;
      rescale();
      return 1;
    }
    if(!renderer)return 1;
    const e=glide(focus.k),{pos,size}=slots[focus.slot];
    // Turn the bauble to face the visitor, and leave the tree there afterwards.
    if(focus.open)state.yaw=focus.from+focus.turn*e;
    fir.tree.rotation.y=state.yaw;
    fir.tree.updateMatrixWorld();
    point.copy(pos).applyMatrix4(fir.tree.matrixWorld).applyMatrix4(camera.matrixWorldInverse);
    const to=closeUp(view),facing=ground-3.35*scale;
    const zoom=(to.r/(size*scale))**e,unit=scale*zoom;
    const x=T.MathUtils.lerp(width*.5+scale*point.x,to.x,e);
    const y=T.MathUtils.lerp(facing-scale*point.y,to.y,e);
    camera.left=point.x-(x+pad)/unit;camera.right=camera.left+paddedWidth/unit;
    camera.top=point.y+(y+pad)/unit;camera.bottom=camera.top-paddedHeight/unit;
    camera.updateProjectionMatrix();
    return zoom;
  }
  function resize(){
    if(!root.clientWidth||!root.clientHeight)return;
    const next=measure(root),key=Object.values(next).join();
    // The observer reports the initial size again right after the first layout.
    if(key===viewKey)return;
    view=next;viewKey=key;
    ({width,height,dpr,scale,ground}=view);
    const {safeTop,h}=view;
    const px=x=>x+'px';
    root.style.setProperty('--floor',px(ground));
    root.style.setProperty('--moon-height',px(Math.max(safeTop+h*.186,ground-7.15*scale)));
    root.style.setProperty('--s',px(scale));
    root.style.setProperty('--cap',px(ground-6.61*scale));
    target.style.width=target.style.height=px(Math.max(44,scale*1.1));
    buttons.forEach((b,j)=>{
      const [x,z,w,h]=giftSpecs[j];
      b.style.left=px(width*.5+scale*x);
      b.style.top=px(ground-scale*(h*.57-z*.1));
      b.style.width=px(Math.max(39,w*scale));
      b.style.height=px(Math.max(44,h*scale*1.26));
    });
    paddedWidth=width+2*pad;
    paddedHeight=height+2*pad;
    for(const layer of [bg,fx]){
      layer.style.inset=-pad+'px';
      layer.style.width=paddedWidth+'px';
      layer.style.height=paddedHeight+'px';
    }
    finish(paintSky(bg,view));
    fx.width=paddedWidth*dpr;fx.height=paddedHeight*dpr;
    ctx.setTransform(dpr,0,0,dpr,pad*dpr,pad*dpr);
    sleigh.resize(view);
    rescale();aim();dirty=true;
    if(!state.grab)render(0);
  }
  function burst(x,y,n=34){
    if(state.quiet)return;
    for(let i=0;i<n;i++){
      const angle=Math.random()*TAU,speed=scale*(.48+Math.random()*1.92);
      particles.push({x,y,vx:Math.cos(angle)*speed,vy:Math.sin(angle)*speed-scale*.45,
        life:Math.random()*.73+.47,age:0,r:Math.random()*1.65+.65});
    }
    if(particles.length>240) particles.splice(0,particles.length-240);
  }
  const flake=document.createElement('canvas');
  flake.width=flake.height=48;
  const fc=flake.getContext('2d'),glow=fc.createRadialGradient(24,24,0,24,24,24);
  glow.addColorStop(0,'#fff');glow.addColorStop(.31,'#eef5ffd9');glow.addColorStop(1,'#e3efff00');
  fc.fillStyle=glow;fc.fillRect(0,0,48,48);
  function snow(dt){
    ctx.clearRect(-pad,-pad,paddedWidth,paddedHeight);
    if(flight!==null&&flight<.46){
      const x=width*.5,y=ground-3.35*scale;
      const light=ctx.createRadialGradient(x,y,0,x,y,scale*(6+flight*7));
      light.addColorStop(0,'#e1faff');light.addColorStop(.58,'#89dfff80');light.addColorStop(1,'#73bcff00');
      ctx.globalAlpha=.72*(1-flight/.46)**2;
      ctx.fillStyle=light;ctx.fillRect(-pad,-pad,paddedWidth,paddedHeight);ctx.globalAlpha=1;
    }
    // Match the static render's orthographic projection on non-WebGL devices.
    if(!renderer)for(const [slot,color] of placed){
      const {pos,size}=slots[slot];
      if(pos.z<0)continue;
      const x=width*.5+pos.x*scale,y=ground-(3.35+(pos.y-3.35-.1*(pos.z-.72))/Math.sqrt(1.01))*scale;
      const r=size*scale;
      const tint=ctx.createRadialGradient(x-.35*r,y-.45*r,0,x,y,r);
      tint.addColorStop(0,'white');tint.addColorStop(.21,palette[color]);tint.addColorStop(.78,palette[color]);tint.addColorStop(1,'#243047');
      ctx.fillStyle=tint;ctx.beginPath();ctx.arc(x,y,r,0,TAU);ctx.fill();
      ctx.fillStyle='#f6c55b';ctx.fillRect(x-.24*r,y-1.23*r,.48*r,.26*r);
    }
    if(!renderer)for(const slot of noted){
      const at=locate(slot);
      if(!at)continue;
      const r=slots[slot].size*scale;
      ctx.save();ctx.translate(at.sx+tag.x*r,at.sy-tag.y*r);ctx.rotate(-tag.tilt);
      ctx.fillStyle='#f2f4f6';ctx.fillRect(-.5*tag.w*r,-.5*tag.h*r,tag.w*r,tag.h*r);
      ctx.restore();
    }
    ctx.fillStyle='#fffcf3';
    const count=Math.min(580,Math.round(width*height/2300+83));
    for(let j=0;j<count;j++){
      const f=flakes[j],s=f.size;
      const x=(paddedWidth*f.x+Math.sin(elapsed*.37+f.phase)*18+elapsed*5)%(paddedWidth+15)-pad;
      const y=(paddedHeight*f.y+elapsed*(11+s*23))%(paddedHeight+12)-6-pad;
      ctx.globalAlpha=(.41+s*.48)*(.87+Math.sin(f.phase+elapsed)*.13);
      if(s>.18){
        const r=1.8+s*s*6.8;
        ctx.drawImage(flake,x-r,y-r,r*2,r*2);
      }else{
        ctx.beginPath();ctx.arc(x,y,.63+s*3,0,TAU);ctx.fill();
      }
    }
    ctx.globalAlpha=1;
    for(let j=particles.length-1;j>=0;j--){
      const p=particles[j];p.age+=dt;
      if(p.age>=p.life){particles.splice(j,1);continue}
      const u=p.age/p.life;
      p.x+=dt*p.vx;p.y+=dt*p.vy;p.vy+=dt*scale*2.7;
      ctx.save();ctx.translate(p.x,p.y);ctx.rotate(p.age*2);
      ctx.globalAlpha=(1-u)**.75;ctx.fillStyle='#fff4bc';
      ctx.shadowColor='#ffad3d';ctx.shadowBlur=8;
      ctx.beginPath();
      for(let k=0;k<8;k++){
        const a=k*TAU/8,s=(k%2?.46:2.55)*p.r*(1-u*.5);
        ctx.lineTo(Math.cos(a)*s,Math.sin(a)*s);
      }
      ctx.fill();ctx.restore();
    }
  }
  let slowFrames=0;
  function render(dt){
    const t=state.quiet?0:elapsed;
    const zoom=focus?zoomIn(dt):1;
    if(!state.grab&&!state.quiet&&flight===null&&!focus){
      state.yaw+=state.velocity*dt;
      state.velocity*=Math.exp(-dt*3.5);
      if(elapsed-state.lastDrag>4)state.yaw+=.082*dt;
    }
    // Parallax follows the tree's rotation. Keep the moon out of the
    // greeting and star even when the frame is very narrow.
    const orbit=state.quiet?0:state.yaw;
    const dx=Math.cos(orbit)*Math.min(width*.317,scale*2.83);
    moon.style.transform='translate3d('+dx+'px,0,0)';
    moon.style.opacity=String(clamp((Math.abs(dx)/scale-.94)/.84));
    if(sleigh.draw(dt)){
      // The star answers as he passes behind it.
      state.hit=elapsed;
      burst(width*.5,ground-scale*6.61,46);
    }
    if(renderer){
      // Bound the pixel cost when the device cannot sustain the initial resolution.
      // Resizing empties the canvas, so do it before drawing or the tree blinks.
      if(!state.quiet&&!state.grab)slowFrames=Math.max(0,slowFrames+(dt>.051?1:-1));
      if(slowFrames>30 && pixelSize>1.1){
        slowFrames=0;pixelSize=Math.max(1,pixelSize*.8);
        renderer.setSize(canvas.clientWidth*pixelSize,canvas.clientHeight*pixelSize,false);
      }
      if(flight!==null)windAt=elapsed+.25;
      if(fir.wind(state.quiet?null:elapsed-windAt)){
        // The light has reached the star.
        state.hit=elapsed;
        if(!focus)burst(width*.5,ground-scale*6.61,60);
      }
      const flare=state.quiet?0:Math.exp(-5*(elapsed-state.hit));
      fir.tree.rotation.y=state.yaw;
      fir.star.rotation.y=.27*Math.sin(.94*t);
      fir.star.rotation.z=.049*Math.sin(1.37*t);
      const intro=fromDudu&&!state.quiet?ease((t-.05)/1.15):1;
      // Start exactly over the invitation's star, allowing for the camera tilt.
      const from=3.35+.31+Math.sqrt(1.01)*((ground-height/2)/scale-3.35);
      fir.star.position.y=from+(6.62-from)*intro;
      fir.star.position.z=3.1*(1-intro);
      const reveal=fromDudu&&!state.quiet?ease((t-.05)/1.32):1;
      fir.tree.scale.setScalar(Math.max(.001,reveal));
      fir.tree.position.y=(1-reveal)*1.6;
      // Grow the lights with the tree or they merge into a white blob.
      fir.uniforms.px.value=scale*pixelSize*reveal*zoom**.5;
      fir.star.scale.setScalar((.19+.81*intro)*(1+.022*Math.sin(2*t)+.32*flare));
      fir.uniforms.time.value=t;
      fir.uniforms.flash.value=flare*3;
      // His light catches the edge of the branches and baubles on its way past.
      const {x,y,power}=sleigh.light??{x:0,y:0,power:0};
      rim.position.set(mix(6,x*1.3,power),mix(4,y-3,power),mix(-3,-1.6,power));
      rim.intensity=1.6+2.9*power;
      fir.uniforms.litHeight.value=litHeight;
      fir.uniforms.litAge.value=state.quiet?10:elapsed-litAt;
      for(const b of boxes){
        const giftScale=fromDudu&&!state.quiet?ease((t-.71-Math.abs(b.x)*.094)/.48):1;
        // A present in front of the close-up shrinks out of its way.
        const aside=focus?.blocked.includes(b)?ease(focus.k/.6):0;
        b.group.scale.setScalar(Math.max(.001,giftScale*(1-aside)));
        const age=elapsed-b.opened;
        const bump=state.quiet?0:Math.sin(clamp(age/.69)*Math.PI);
        b.lid.position.y=b.h*.836+bump*.51;b.lid.rotation.z=bump*.29;
      }
      if(flight!==null){
        fir.burst.update(flight,state.yaw);
        if(flight>=duration)land();
      }
      renderer.render(scene,camera);
    }
    snow(dt);dirty=false;
  }
  function draw(now){
    if(document.hidden)return;
    const delta=prior?(now-prior)*.001:0;
    if(!prior||delta>=.016||dirty){
      const dt=Math.min(.19,delta);prior=now;
      elapsed+=dt;
      if(flight!==null)flight=state.quiet?duration:flight+delta;
      if(!state.quiet||dirty)render(dt);
    }
    if(!state.quiet)frame=requestAnimationFrame(draw);
  }
  function refresh(){
    dirty=true;
    if(state.quiet)render(0);
  }
  function visibility(){
    cancelAnimationFrame(frame);prior=0;state.quiet=motion.matches;
    if(!document.hidden){dirty=true;frame=requestAnimationFrame(draw)}
  }
  // A finger's click comes after its pointerup, and would land on the note it just opened.
  let spent=false;
  function lifted(e){
    if(spent)e.preventDefault();
    spent=false;
  }
  function down(e){
    spent=false;
    if(flight!==null||focus||e.button!==0||state.grab||e.target.closest('button,dialog,aside,nav,form,footer'))return;
    state.grab={x:e.clientX,ox:e.clientX,y:e.clientY,id:e.pointerId,time:e.timeStamp,moved:false};
    state.velocity=0;root.setPointerCapture(e.pointerId);
  }
  function move(e){
    const g=state.grab;
    if(!g||g.id!==e.pointerId)return;
    const dx=e.clientX-g.x,step=dx/(scale*2.15);
    if(Math.hypot(e.clientX-g.ox,e.clientY-g.y)>5)g.moved=true;
    state.yaw+=step;state.velocity=clamp(step*1000/Math.max(14,e.timeStamp-g.time),-2.6,2.6);
    state.lastDrag=elapsed;g.x=e.clientX;g.time=e.timeStamp;refresh();
  }
  function end(e){
    const g=state.grab;
    if(!g||g.id!==e.pointerId)return;
    if(!g.moved&&e.type==='pointerup'){
      const slot=tapped?baubleAt(e.clientX,e.clientY):null;
      spent=slot!==null&&tapped(slot);
      if(!spent)burst(e.clientX,e.clientY);
    }
    if(e.timeStamp-g.time>100)state.velocity=0;
    state.grab=null;state.lastDrag=elapsed;
  }
  const listeners=[];
  function listen(el,name,fn){el.addEventListener(name,fn);listeners.push(()=>el.removeEventListener(name,fn))}
  init();
  listen(canvas,'webglcontextlost',()=>{fallback();refresh()});
  listen(canvas,'webglcontextrestored',recover);
  listen(root,'pointerdown',down);listen(root,'pointermove',move);
  for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(root,name,end);
  listen(root,'touchend',lifted);
  listen(document,'visibilitychange',visibility);listen(motion,'change',()=>{sleigh.stop();visibility()});
  const observer=new ResizeObserver(resize);observer.observe(root);
  resize();visibility();
  return {
    place,
    // Put a white tag on each of `tags`. `items`, once they are known, are
    // everyone's baubles, hung over this browser's own colours.
    show(tags,items){
      noted=tags;
      if(items){
        shared=true;
        placed=new Map([...own,...items.map(i=>[i.slot,i.color])]);
        taken=new Set(items.map(i=>i.slot));
      }
      decorate();refresh();
    },
    // Returns the bauble's colour, or null while the tree is in pieces.
    focus(slot){
      if(flight!==null||focus)return null;
      const {pos,size,color}=slots[slot],from=state.yaw;
      const turn=T.MathUtils.euclideanModulo(-Math.atan2(pos.x,pos.z)-from+Math.PI,TAU)-Math.PI;
      // Facing the visitor puts a low bauble behind the presents. Compare heights
      // on screen, where the camera's tilt raises whatever is further back.
      const front=renderer?fir.tree.position.z+Math.hypot(pos.x,pos.z):0,low=pos.y-.1*front-1.3*size;
      const blocked=boxes.filter(({x,z,w,h})=>Math.abs(x)<.65*w+1.3*size&&low<h+.28*w-.1*z);
      focus={slot,from,turn,blocked,k:0,open:true};
      state.velocity=0;state.grab=null;
      root.classList.add('close-up');
      decorate();rescale();refresh();
      return placed.get(slot)??color;
    },
    leave(){
      if(!focus?.open)return;
      focus.open=false;
      state.lastDrag=elapsed;
      root.classList.remove('close-up');
      decorate();refresh();
    },
    scatter(){
      if(state.quiet||!renderer||flight!==null||focus)return;
      state.velocity=0;
      flight=0;
      scatterButton.disabled=true;
      fir.burst.start();
      rescale();
      root.classList.add('impact');
      refresh();
    },
    // Returns true while Santa is in the sky.
    star(){
      sleigh.load().catch(()=>{});
      state.hit=elapsed;
      burst(width*.5,ground-scale*6.61,88);
      if(state.quiet)target.animate([{background:"#fff0b69c"},{background:"transparent"}],{duration:280});
      return sleigh.flying;
    },
    // Send Santa across the sky, towards the moon.
    santa(){
      return sleigh.launch(()=>view,state.quiet||Math.cos(state.yaw)>=0?1:-1,state.quiet)
        .then(trip=>{refresh();return trip});
    },
    gift(j){
      if(boxes[j])boxes[j].opened=elapsed;
      const r=buttons[j].getBoundingClientRect();
      burst(r.x+r.width/2,r.y,42);
    },
    turn(sign){state.yaw+=sign*.32;state.lastDrag=elapsed;state.velocity=0;refresh()},
    reset(){state.yaw=state.velocity=0;state.lastDrag=elapsed;refresh()},
    destroy(){
      glowAnimation?.cancel();sleigh.destroy();
      cancelAnimationFrame(frame);observer.disconnect();listeners.forEach(f=>f());
      scene?.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});renderer?.dispose();
    }
  };
}
