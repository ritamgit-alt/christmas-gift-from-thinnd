// Cache the landscape between resizes. Hundreds of overlapping vertical
// ribbons give the northern lights their folds without a full-screen shader.
export function paintNight(canvas,w,h,dpr,ground,scale){
  canvas.width=w*dpr;canvas.height=h*dpr;
  const c=canvas.getContext('2d');
  c.setTransform(dpr,0,0,dpr,0,0);
  let seed=21772;
  function random(){seed=Math.imul(seed,1664525)+1013904223>>>0;return seed/4294967296}
  const tau=Math.PI*2;
  function gradient(g,colors){
    for(const [t,col] of colors)g.addColorStop(t,col);
    return g;
  }
  function disk(x,y,r,color){
    c.fillStyle=color;c.beginPath();c.arc(x,y,r,0,tau);c.fill();
  }
  const sky=gradient(c.createLinearGradient(0,0,0,h),[
    [0,'#030616'],[.23,'#0a1429'],[.43,'#11223b'],[.63,'#090e1e'],[1,'#030718']]);
  c.fillStyle=sky;c.fillRect(0,0,w,h);
  c.save();
  c.globalCompositeOperation='lighter';
  // A low-resolution light curtain softens the individual shafts.
  const veil=document.createElement('canvas');
  veil.width=Math.ceil(w/3);veil.height=Math.ceil(h/5);
  const a=veil.getContext('2d');
  for(let layer=0;layer<2;layer++){
    const ink=layer?'57,166,191':'34,214,138';
    for(let i=0;i<veil.width;i++){
      const u=i/veil.width;
      const foot=(.28+.049*Math.sin(6*u-2)+.034*Math.cos(12*u+1)+.012*Math.sin(30*u)+.014*Math.cos(21*u)-layer*.066)*veil.height;
      const len=(.16+.1*random())*veil.height;
      const power=(.125+.065*Math.sin(u*19)+.039*Math.cos(u*48)+.08*random())*(layer?.48:1);
      const g=gradient(a.createLinearGradient(0,foot-len,0,foot+len*.28),[
        [0,'rgba('+ink+',0)'],[.55,'rgba('+ink+','+power*.47+')'],
        [.76,'rgba('+ink+','+power+')'],[1,'rgba('+ink+',0)']]);
      a.fillStyle=g;a.fillRect(i,0,1,veil.height);
    }
  }
  c.filter='blur('+Math.max(3,scale*.104)*dpr+'px)';
  c.drawImage(veil,0,0,w,h*.64);c.restore();
  for(let i=0;i<Math.floor(w*h/1900);i++){
    const x=random()*w,y=random()*h*.425,r=.23+random()**5*1.04;
    disk(x,y,r,'rgba(221,238,255,'+(.35+.6*random())+')');
  }
  const x=w*.5-Math.min(.33*w,2.62*scale),y=Math.max(h*.192,ground-6.92*scale);
  const moon=scale*.324;
  const glow=gradient(c.createRadialGradient(x,y,0,x,y,moon*6.8),[
    [0,'#f8fcffda'],[.17,'#eff4ff86'],[.44,'#d7eaff45'],[1,'#accaff00']]);
  disk(x,y,moon*6.8,glow);
  c.shadowBlur=moon*.34*dpr;c.shadowColor='#eef6ff';disk(x,y,moon,'#f2f7ff');c.shadowBlur=0;
  // Ridges and the line of pines on the far shore.
  for(let row=0;row<3;row++){
    const base=h*(.357+row*.035),step=Math.max(5,scale*(.36-row*.068));
    c.beginPath();c.moveTo(-2,h);
    for(let i=-step;i<w+step;i+=step){
      const v=base+Math.sin(i/w*10+row)*h*.014+Math.sin(i/w*19+row*2)*h*.012;
      const top=v-step*(.32+random()*.81);
      c.lineTo(i,v);c.lineTo(i+step*.5,top);c.lineTo(i+step,v);
    }
    c.lineTo(w+2,h);c.closePath();
    c.fillStyle=gradient(c.createLinearGradient(0,base,0,h),[[0,['#091125','#040816','#030610'][row]],[1,'#0c1226']]);c.fill();
  }
  function pool(x,y,rx,ry,colors){
    c.save();c.translate(x,y);c.scale(rx,ry);
    disk(0,0,1,gradient(c.createRadialGradient(0,0,0,0,0,1),colors));c.restore();
  }
  const wide=Math.max(6.7*scale,w*.632);
  pool(w/2,ground+scale*1.38,wide,scale*3.86,[
    [0,'#e1eaf8'],[.5,'#c0ccde'],[.7,'#acb9cc'],[.83,'#869bbcc9'],[.94,'#50678b36'],[1,'#31436100']]);
  pool(w/2,ground+.12*scale,3.55*scale,.56*scale,[[0,'#15274bce'],[.67,'#23365960'],[1,'#1e2d4900']]);
  for(let i=0;i<1400;i++){
    const dx=random()*2-1,dy=random()*2-1;
    if(dx*dx+dy*dy<.59)disk(w/2+wide*dx,ground+scale*(1.38+4.05*dy),random()*.94,'#ffffff60');
  }
}
