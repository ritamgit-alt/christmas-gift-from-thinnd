import * as T from 'three';
import {buildFir} from './fir';
import {parcels,giftSpecs} from './parcels';
import {slots,palette,baseCount} from './ornaments';
import {duration} from './explosion';
import {paintNight} from './night';
import {finish,spread} from './prepare';

const clamp=(x,lo=0,hi=1)=>Math.min(hi,Math.max(lo,x));
const ease=t=>1-(1-clamp(t))**3;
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
    return {renderer,scene,camera,fir,boxes};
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

// `ready` holds canvases and a scene built ahead of time by prepareStage.
export function createStage(root,fromDudu,ready) {
  let bg=root.querySelector('#village'),canvas=root.querySelector('#fir');
  const fx=root.querySelector('#flakes');
  if(ready?.world?.renderer.getContext().isContextLost())ready=null;
  if(ready){
    bg.replaceWith(ready.sky);bg=ready.sky;
    canvas.replaceWith(ready.canvas);canvas=ready.canvas;
  }
  const moon=root.querySelector('#moon');
  const ctx=fx.getContext('2d'), target=root.querySelector('.star-btn');
  const buttons=Array.from(root.querySelectorAll('.present'));
  const motion=matchMedia('(prefers-reduced-motion: reduce)');
  const state={yaw:0,velocity:0,quiet:motion.matches,lastDrag:-6,hit:-10,grab:null};
  let renderer,scene,camera,fir,boxes=[],frame,elapsed=0,prior=0;
  let view,viewKey,width,height,scale,ground,dpr,pixelSize=1,dirty=true;
  let paddedWidth,paddedHeight;
  const particles=[],flakes=Array.from({length:580},()=>({
    x:Math.random(),y:Math.random(),size:Math.random()**3,phase:Math.random()*TAU
  }));
  const scatterButton=root.querySelector('.scatter');
  let flight=null,litAt=-10,litHeight=0,glowAnimation;
  const keyName='fir-colours-v1-'+(fromDudu?'bubu':'public');
  const placed=new Map();
  try{
    const saved=JSON.parse(localStorage.getItem(keyName));
    if(Array.isArray(saved))for(const pair of saved){
      if(!Array.isArray(pair))continue;
      const [i,c]=pair;
      if(Number.isInteger(i)&&slots[i]&&Number.isInteger(c)&&palette[c])placed.set(i,c);
    }
  }catch{}
  const point=new T.Vector3();
  function place(color,x,y){
    if(flight!==null)return false;
    const auto=x===undefined;
    let best=null,score=Infinity;
    for(const [slot,{pos}] of slots.entries()){
      point.copy(pos);
      if(renderer)point.applyMatrix4(fir.tree.matrixWorld);
      if(point.z<(renderer?fir.tree.position.z:0)-.01)continue;
      const sx=width*.5+point.x*scale;
      const sy=ground-(3.35+(point.y-3.35-.1*(point.z-(renderer?0:.72)))/Math.sqrt(1.01))*scale;
      const distance=auto?Math.random():Math.hypot(sx-x,sy-y)/scale;
      if(!auto&&distance>.86)continue;
      // Favour a bare branch, but let a direct drop change an existing colour.
      const occupied=slot<baseCount||placed.has(slot);
      const cost=distance+(occupied?(auto?2:.21):0)+(placed.has(slot)&&auto?2:0);
      if(cost<score){score=cost;best={slot,sx,sy}}
    }
    if(!best)return false;
    const {slot,sx,sy}=best;
    placed.set(slot,color);
    try{localStorage.setItem(keyName,JSON.stringify([...placed]))}catch{}
    fir?.decorations.decorate(placed);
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
    return true;
  }
  function fallback(){
    root.classList.remove('impact');
    root.classList.add('still');
    canvas.style.display='none';
    renderer=null;
    root.querySelector(".turn").textContent="Tap the star";
  }
  function init(){
    try {
      const world=ready?ready.world:finish(buildWorld(canvas));
      if(!world)return fallback();
      ({renderer,scene,camera,fir,boxes}=world);
      fir.decorations.decorate(placed);
    } catch (e) {
      console.warn('Using the still winter scene',e);
      renderer?.dispose();
      fallback();
    }
  }
  function rescale(){
    pixelSize=frameWorld(canvas,renderer&&{renderer,camera,fir},view,flight!==null);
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
    rescale();dirty=true;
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
    if(!state.grab&&!state.quiet&&flight===null){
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
    if(renderer){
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
      fir.uniforms.px.value=scale*pixelSize*reveal;
      fir.star.scale.setScalar((.19+.81*intro)*(1+.022*Math.sin(2*t)+.32*flare));
      fir.uniforms.time.value=t;
      fir.uniforms.flash.value=flare*3;
      fir.uniforms.litHeight.value=litHeight;
      fir.uniforms.litAge.value=state.quiet?10:elapsed-litAt;
      for(const b of boxes){
        const giftScale=fromDudu&&!state.quiet?ease((t-.71-Math.abs(b.x)*.094)/.48):1;
        b.group.scale.setScalar(Math.max(.001,giftScale));
        const age=elapsed-b.opened;
        const bump=state.quiet?0:Math.sin(clamp(age/.69)*Math.PI);
        b.lid.position.y=b.h*.836+bump*.51;b.lid.rotation.z=bump*.29;
      }
      if(flight!==null){
        fir.burst.update(flight,state.yaw);
        if(flight>=duration){
          flight=null;
          root.classList.remove('impact');
          scatterButton.disabled=false;
          rescale();
        }
      }
      renderer.render(scene,camera);
      // Bound the pixel cost when the device cannot sustain the initial resolution.
      if(!state.quiet&&!state.grab)slowFrames=Math.max(0,slowFrames+(dt>.051?1:-1));
      if(slowFrames>30 && pixelSize>1.1){
        slowFrames=0;pixelSize=Math.max(1,pixelSize*.8);
        renderer.setSize(canvas.clientWidth*pixelSize,canvas.clientHeight*pixelSize,false);
      }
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
  function down(e){
    if(flight!==null||e.button!==0||state.grab||e.target.closest('button,dialog,aside,nav,form,footer'))return;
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
    if(!g.moved&&e.type==='pointerup')burst(e.clientX,e.clientY);
    if(e.timeStamp-g.time>100)state.velocity=0;
    state.grab=null;state.lastDrag=elapsed;
  }
  const listeners=[];
  function listen(el,name,fn){el.addEventListener(name,fn);listeners.push(()=>el.removeEventListener(name,fn))}
  init();
  listen(canvas,'webglcontextlost',()=>{fallback();refresh()});
  listen(root,'pointerdown',down);listen(root,'pointermove',move);
  for(const name of ['pointerup','pointercancel','lostpointercapture'])listen(root,name,end);
  listen(document,'visibilitychange',visibility);listen(motion,'change',visibility);
  const observer=new ResizeObserver(resize);observer.observe(root);
  resize();visibility();
  return {
    place,
    scatter(){
      if(state.quiet||!renderer||flight!==null)return;
      state.velocity=0;
      flight=0;
      scatterButton.disabled=true;
      fir.burst.start();
      rescale();
      root.classList.add('impact');
      refresh();
    },
    star(){
      state.hit=elapsed;
      burst(width*.5,ground-scale*6.61,88);
      if(state.quiet)target.animate([{background:"#fff0b69c"},{background:"transparent"}],{duration:280});
    },
    gift(j){
      if(boxes[j])boxes[j].opened=elapsed;
      const r=buttons[j].getBoundingClientRect();
      burst(r.x+r.width/2,r.y,42);
    },
    turn(sign){state.yaw+=sign*.32;state.lastDrag=elapsed;state.velocity=0;refresh()},
    reset(){state.yaw=state.velocity=0;state.lastDrag=elapsed;refresh()},
    destroy(){
      glowAnimation?.cancel();
      cancelAnimationFrame(frame);observer.disconnect();listeners.forEach(f=>f());
      scene?.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});renderer?.dispose();
    }
  };
}
