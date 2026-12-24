// Scene builders are generators. The tree page runs them straight through. The
// invitation spreads them over the frames of its star game, so its closing
// animation and the tree's entrance do not have to share a frame with them.
export function finish(steps){
  let step;
  do step=steps.next();while(!step.done);
  return step.value;
}
// Continue after the next paint, or soon after if the page is not painting.
export const nextFrame=()=>new Promise(resolve=>{
  const late=setTimeout(resolve,120);
  requestAnimationFrame(()=>{clearTimeout(late);setTimeout(resolve)});
});
// Work in short slices while an animation is running, longer once it has ended.
export async function spread(steps,waiting){
  for(;;){
    await nextFrame();
    const start=performance.now(),budget=waiting()?40:5;
    do{
      const step=steps.next();
      if(step.done)return step.value;
    }while(performance.now()-start<budget);
  }
}
