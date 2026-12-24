// Santa's flight. After the fourth tap on the star he crosses the sky behind the
// fir, lights up whatever he passes and dissolves into gold dust near the moon.
// The pictures come from santa.html in this folder.
const TAU=Math.PI*2;
const smooth=(a,b,x)=>{const t=Math.min(1,Math.max(0,(x-a)/(b-a)));return t*t*(3-2*t)};
const mix=(a,b,t)=>a+(b-a)*t;
const soft=.25;

// Frames per picture, cells per row, the model's units a cell is tall, and
// where the model's origin sits inside the cell.
const deer={frames:16,row:4,tall:3.3,x:.464,y:.627,beat:.66};
const santa={frames:12,row:4,tall:3.05,x:.507,y:.736,beat:1.5};

function sprite(size,paint){
  const c=document.createElement('canvas');c.width=c.height=size;
  const g=c.getContext('2d');g.translate(size/2,size/2);paint(g,size/2);
  return c;
}
function halo(stops){
  return sprite(128,(g,r)=>{
    const light=g.createRadialGradient(0,0,0,0,0,r);
    for(const [t,ink] of stops)light.addColorStop(t,ink);
    g.fillStyle=light;g.fillRect(-r,-r,2*r,2*r);
  });
}
function twinkle(ink,shine){
  return sprite(48,(g,r)=>{
    const light=g.createRadialGradient(0,0,0,0,0,r*.6);
    light.addColorStop(0,shine);light.addColorStop(1,'#0000');
    g.fillStyle=light;g.fillRect(-r,-r,2*r,2*r);
    g.fillStyle=ink;g.beginPath();
    for(let k=0;k<8;k++){
      const a=k*TAU/8,s=r*(k%2?.09:.96);
      g.lineTo(Math.cos(a)*s,Math.sin(a)*s);
    }
    g.fill();
  });
}
// Drifting cloud that tiles in both directions. Only his light makes it visible.
function cloud(){
  const w=128,h=64,c=document.createElement('canvas');c.width=w;c.height=h;
  const g=c.getContext('2d'),image=g.createImageData(w,h);
  const grid=Array.from({length:4096},()=>Math.random());
  function noise(x,y,cols,rows){
    const i=Math.floor(x),j=Math.floor(y),u=smooth(0,1,x-i),v=smooth(0,1,y-j);
    const at=(a,b)=>grid[(b%rows*cols+a%cols+cols*7)&4095];
    return mix(mix(at(i,j),at(i+1,j),u),mix(at(i,j+1),at(i+1,j+1),u),v);
  }
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){
    let n=0;
    for(let o=0,k=.54;o<4;o++,k*=.52){
      const cols=4<<o,rows=5<<o;
      n+=k*noise(x/w*cols,y/h*rows,cols,rows);
    }
    image.data[(y*w+x)*4+3]=255*smooth(.42,.78,n);
  }
  g.putImageData(image,0,0);
  return c;
}

// `glow` is a small canvas stretched over the sky for the soft light. `canvas`
// holds everything that has to be sharp.
export function createSleigh(glow,canvas){
  const layers=[glow,canvas],sky=glow.getContext('2d'),sharp=canvas.getContext('2d');
  let ctx=sharp;
  let art,wait,brushes,view,size=1,finest=2,lag=0,track,trip=null;
  let dust=[],stars=[],wake=[];

  // The pictures wait for the first tap on the star, three taps ahead of him.
  function load(){
    return wait??=Promise.all(['reindeer','santa'].map(name=>{
      const image=new Image();image.src='assets/'+name+'.webp';
      return image.decode().then(()=>image);
    })).then(images=>{art=images;prepare()});
  }
  function prepare(){
    const lit=document.createElement('canvas');lit.width=192;lit.height=128;
    brushes={
      // Warm near him, then rose, then the blue of a bright night. Orange alone
      // turns brown over a dark sky.
      sky:halo([[0,'#ffdf9cc4'],[.06,'#ffcb869a'],[.14,'#ff9d7d68'],[.27,'#dc78ab4a'],[.46,'#7c70da38'],[.7,'#4f80e01e'],[1,'#4f8fd800']]),
      mist:halo([[0,'#ffd993'],[.16,'#ffb77fc8'],[.4,'#ff86a884'],[.7,'#8f86ff42'],[1,'#7fa4ff00']]),
      warm:halo([[0,'#fff3cfc4'],[.2,'#ffd98a7a'],[.5,'#ffb04d2b'],[1,'#ff9a3c00']]),
      nose:halo([[0,'#fff'],[.09,'#ff8f7d'],[.2,'#ff2a1fd0'],[.45,'#ff1a1440'],[1,'#ff000000']]),
      gold:twinkle('#fff6d5','#ffcf6be6'),ice:twinkle('#fff','#a8dcffd9'),
      cloud:cloud(),lit
    };
  }
  // His path, from the far ridge up behind the star and on to the moon. Each
  // step also has a size, so he comes closer and then recedes.
  function plot(){
    const {width,scale,ground,safeTop,h}=view;
    const reach=Math.min(width/2,6.6*scale),cap=ground-6.61*scale;
    const moon=Math.max(safeTop+h*.186,ground-7.15*scale);
    const via=[[-reach-1.1*scale,ground-4.15*scale,.5],[-reach*.56,ground-4.85*scale,.82],[0,cap+.42*scale,1],
      [reach*.5,moon+.06*scale,.86],[reach*.93,Math.max(moon-.85*scale,safeTop+.7*scale),.4]];
    const points=[];
    let total=0;
    for(let i=0;i<via.length-1;i++)for(let k=0;k<40;k++){
      const t=k/40,p=[-1,0,1,2].map(j=>via[Math.min(via.length-1,Math.max(0,i+j))]);
      const at=[0,1,2].map(n=>.5*(2*p[1][n]+(p[2][n]-p[0][n])*t+(2*p[0][n]-5*p[1][n]+4*p[2][n]-p[3][n])*t*t
        +(3*p[1][n]-p[0][n]-3*p[2][n]+p[3][n])*t**3));
      const last=points.at(-1);
      if(last)total+=Math.hypot(at[0]-last[0],at[1]-last[1])/at[2];
      points.push([...at,total]);
    }
    const unit=scale*.3,pairs=width>720?4:2;
    // Everyone's place, measured forwards from the sleigh.
    const team=[];
    for(let i=0;i<pairs;i++){
      const ahead=3.55+i*2.45;
      team.push({ahead:ahead+.34,rise:.36,phase:i*.23+.13,far:true},{ahead,rise:0,phase:i*.23});
    }
    team.push({ahead:3.55+pairs*2.45+.1,rise:.12,phase:.07,nose:true});
    const length=team.at(-1).ahead*unit;
    track={points,total,unit,team,length,time:Math.min(11,Math.max(8.6,(total+length)/(6.4*unit)))};
  }
  function where(along){
    const {points,total}=track;
    const s=Math.min(total,Math.max(0,along));
    let lo=0,hi=points.length-1;
    while(hi-lo>1){const m=lo+hi>>1;if(points[m][3]<=s)lo=m;else hi=m}
    const a=points[lo],b=points[hi],t=(s-a[3])/(b[3]-a[3]||1);
    const dx=b[0]-a[0],dy=b[1]-a[1],n=Math.hypot(dx,dy)||1,grow=mix(a[2],b[2],t),over=(along-s)*grow;
    return {x:mix(a[0],b[0],t)+dx/n*over,y:mix(a[1],b[1],t)+dy/n*over,size:grow,tilt:Math.atan2(dy,dx)};
  }
  // He appears out of the distance and slips away again further on.
  const seen=along=>trip.still?1:smooth(0,.13*track.total,along)*(1-smooth(.63*track.total,.99*track.total,along));

  function shape(){
    // Nothing sharp comes lower than this, so leave the snow out of that layer.
    const base=Math.ceil(view.ground-1.4*view.scale);
    size=Math.min(view.dpr,finest,Math.sqrt(2200000/(view.width*base)));
    for(const [layer,h,k] of [[glow,view.height,soft],[canvas,base,size]]){
      layer.width=Math.ceil(view.width*k);layer.height=Math.ceil(h*k);
      layer.style.width=layer.width/k+'px';layer.style.height=layer.height/k+'px';
      layer.style.display='block';
    }
  }
  function fit(){
    shape();plot();
    stars=[];
    const {width,scale,ground,safeTop}=view,reach=Math.min(width/2,7*scale),low=ground-4.4*scale;
    for(let i=0;i<190;i++)stars.push({x:(Math.random()*2-1)*reach,y:mix(safeTop+8,low,Math.random()),
      r:mix(3,11,Math.random()**3),phase:Math.random()*TAU,ink:Math.random()<.4?'gold':'ice',lit:0});
  }
  function stamp(image,x,y,r,alpha){
    if(alpha<=.004)return;
    ctx.globalAlpha=alpha;ctx.drawImage(image,x-r,y-r,2*r,2*r);
  }
  function picture(image,kind,at,phase,alpha){
    if(alpha<=.004)return;
    const cell=image.width/kind.row,f=Math.floor((phase%1+1)%1*kind.frames);
    const u=track.unit*at.size,tall=kind.tall*u;
    ctx.save();ctx.translate(at.x,at.y);ctx.rotate(at.tilt);
    ctx.globalAlpha=alpha;
    ctx.drawImage(image,f%kind.row*cell,Math.floor(f/kind.row)*cell,cell,cell,-kind.x*tall,-kind.y*tall,tall,tall);
    ctx.restore();
  }
  function sprinkle(x,y,spread,push){
    if(dust.length>340)return;
    const a=Math.random()*TAU,d=Math.sqrt(Math.random())*spread,u=track.unit;
    dust.push({x:x+Math.cos(a)*d,y:y+Math.sin(a)*d,vx:(Math.random()-.5)*u*.8-push,vy:(Math.random()-.35)*u*.7,
      r:mix(.05,.24,Math.random()**2.4)*u,age:0,life:mix(.9,2.7,Math.random()),phase:Math.random()*TAU,ink:Math.random()<.17?'ice':'gold'});
  }

  // `move` is how far the sky has slid across the screen since the opening view.
  function paint(dt,move){
    const {width,height,scale,ground}=view,{unit,team,length,total}=track,{t,still}=trip;
    // Reduced motion shows the whole team at rest, just short of the star.
    const sleighAt=still?total*.47-length:mix(-length,total,t/track.time);
    for(const [c,k] of [[sky,soft],[sharp,size]]){
      c.setTransform(k,0,0,k,0,0);
      c.clearRect(0,0,width,height);
      c.translate(width/2+move.x,move.y);
    }

    const bob=(phase,k=1)=>still?0:Math.sin(t*2.3+phase)*.1*k*unit;
    const herd=team.map(m=>{
      const along=sleighAt+m.ahead*unit,at=where(along);
      at.y+=(bob(-m.ahead*.5)-m.rise*unit)*at.size;
      return {...m,at,alpha:seen(along)};
    });
    const seat=where(sleighAt),alpha=seen(sleighAt);
    seat.y+=bob(0)*seat.size;
    if(!still)seat.tilt+=Math.sin(t*1.7)*.025;
    // The light sits just ahead of him and outlasts him by a moment.
    const heart=where(sleighAt+length*.36);
    heart.y-=.35*unit*heart.size;
    const power=still?1:smooth(0,1.7,t)*(1-smooth(track.time*.86,track.time+1,t));
    if(!still)trip.light={x:(heart.x+move.x)/scale,y:(ground-heart.y-move.y)/scale,power:power*heart.size/(1+(move.x/(6*scale))**2)};

    ctx=sky;
    const wide=scale*7.4*mix(.75,1,heart.size);
    stamp(brushes.sky,heart.x,heart.y,wide,power);
    // Clouds stay where they are. The light moving over them brings them out.
    const lit=brushes.lit,c=lit.getContext('2d'),span=scale*4.6,tile=span*2/lit.width;
    c.setTransform(1,0,0,1,0,0);
    c.globalCompositeOperation='copy';
    c.drawImage(brushes.mist,0,0,lit.width,lit.height);
    c.globalCompositeOperation='destination-in';
    const drift=(heart.x+(still?0:t*3))/tile;
    c.setTransform(2,0,0,2,-drift,-heart.y/tile);
    c.fillStyle=brushes.pattern??=c.createPattern(brushes.cloud,'repeat');
    c.fillRect(drift/2,heart.y/tile/2,lit.width/2,lit.height/2);
    ctx.globalCompositeOperation='lighter';ctx.globalAlpha=.5*power;
    ctx.drawImage(lit,heart.x-span,heart.y-span*2/3,span*2,span*4/3);
    ctx.globalCompositeOperation='source-over';
    // A warm pool slides over the snow below.
    ctx.save();ctx.translate(heart.x,ground+scale*.75);ctx.scale(1,.24);
    stamp(brushes.warm,0,0,scale*3.4,.34*power*heart.size);ctx.restore();

    ctx=sharp;ctx.globalCompositeOperation='lighter';
    for(const s of stars){
      const near=1-smooth(scale*.9,scale*3.8,Math.hypot(s.x-heart.x,s.y-heart.y));
      s.lit=Math.max(near*power,s.lit*Math.exp(-dt*.55));
      stamp(brushes[s.ink],s.x,s.y,s.r*(.7+.5*s.lit),s.lit*(still?.9:.68+.32*Math.sin(t*5+s.phase)));
    }
    // Two fading tracks behind the runners.
    if(!still){
      wake.push({x:seat.x-Math.cos(seat.tilt)*1.1*unit*seat.size,y:seat.y+.4*unit*seat.size,size:seat.size,alpha,age:0});
      for(const w of wake)w.age+=dt;
      while(wake[0]?.age>1.7)wake.shift();
    }
    ctx.lineCap='round';
    for(let i=1;i<wake.length;i++){
      const a=wake[i-1],b=wake[i],u=1-b.age/1.7;
      for(const drop of [-.05,.13]){
        ctx.globalAlpha=.34*u*u*b.alpha;ctx.strokeStyle=drop<0?'#ffe2a0':'#ffb75a';
        ctx.lineWidth=Math.max(.6,.17*unit*b.size*u);
        ctx.beginPath();ctx.moveTo(a.x,a.y+drop*unit*a.size);ctx.lineTo(b.x,b.y+drop*unit*b.size);ctx.stroke();
      }
    }
    ctx.globalCompositeOperation='source-over';
    stamp(brushes.warm,seat.x+.2*unit*seat.size,seat.y-.4*unit*seat.size,unit*4.6*seat.size,.62*alpha);
    for(const m of herd)if(!m.far)stamp(brushes.warm,m.at.x,m.at.y-.2*unit*m.at.size,unit*2.9*m.at.size,.3*m.alpha);

    // Reins run from his mitten through every collar.
    const on=(at,x,y)=>{
      const u=unit*at.size,c=Math.cos(at.tilt),s=Math.sin(at.tilt);
      return [at.x+(x*c-y*s)*u,at.y+(x*s+y*c)*u];
    };
    function rein(row){
      let from=on(seat,.72,-.86),was=alpha;
      ctx.strokeStyle='#ffd98f';
      for(const m of row){
        const to=on(m.at,.2,-.3);
        ctx.globalAlpha=.8*Math.min(was,m.alpha);ctx.lineWidth=Math.max(.7,.055*unit*m.at.size);
        ctx.beginPath();ctx.moveTo(...from);
        ctx.quadraticCurveTo((from[0]+to[0])/2,(from[1]+to[1])/2+.16*unit*m.at.size,...to);ctx.stroke();
        from=to;was=m.alpha;
      }
    }
    const stride=m=>still?.2+m.phase:t/deer.beat+m.phase;
    rein(herd.filter(m=>m.far||m.nose));
    for(const m of herd)if(m.far)picture(art[0],deer,m.at,stride(m),m.alpha);
    for(const m of herd)if(!m.far)picture(art[0],deer,m.at,stride(m),m.alpha);
    rein(herd.filter(m=>!m.far));
    picture(art[1],santa,seat,still?.1:t/santa.beat,alpha);

    ctx.globalCompositeOperation='lighter';
    const lead=herd.at(-1),nose=on(lead.at,1.33,-.72),flicker=still?1:.9+.1*Math.sin(t*9);
    stamp(brushes.nose,...nose,unit*1.25*lead.at.size*flicker,lead.alpha);

    if(!still){
      const count=rate=>Math.floor(rate*dt+Math.random());
      const u=unit*seat.size;
      if(alpha>.05)for(let i=count(46);i--;)sprinkle(seat.x-1.1*u,seat.y+.3*u,.4*u,.6*unit);
      // The last of him comes apart as glitter.
      for(const m of [...herd,{at:seat,alpha}]){
        const going=t>track.time*.5&&m.alpha<.97&&m.alpha>.03;
        for(let i=count(going?(m.ahead?15:60):2.4*m.alpha);i--;)sprinkle(m.at.x,m.at.y-.1*unit,(m.ahead?1.1:1.6)*unit*m.at.size,0);
      }
      for(let i=dust.length;i--;){
        const p=dust[i];p.age+=dt;
        if(p.age>p.life){dust.splice(i,1);continue}
        p.vx*=1-.6*dt;p.vy+=unit*.34*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;
        const k=p.age/p.life;
        stamp(brushes[p.ink],p.x,p.y,p.r*(1.35-k*.6),(1-k)*(.62+.38*Math.sin(p.age*11+p.phase)));
      }
    }
    ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over';
    return heart.x+move.x;
  }
  function land(){
    trip=null;dust=[];wake=[];stars=[];
    for(const layer of layers){layer.width=layer.height=0;layer.style.display='none'}
  }
  return {
    load,
    get flying(){return !!trip},
    // Where his light falls on the tree, in the tree's own units.
    get light(){return trip?.light},
    // Resolves with the trip once he is on his way, or with nothing when the
    // pictures didn't arrive.
    async launch(next,still){
      const mine=trip={t:0,still};
      const late=new Promise((_,no)=>setTimeout(no,6000));
      try{await Promise.race([load(),late])}catch{if(!art)wait=null;if(trip===mine)trip=null;return}
      if(trip!==mine)return;
      view=next();mine.ready=true;
      fit();
      if(still){
        paint(0,{x:0,y:0});
        const show=layers.map(layer=>layer.animate([{opacity:0},{opacity:1,offset:.2},{opacity:1,offset:.7},{opacity:0}],
          {duration:7000,easing:'ease-in-out'}));
        show[0].finished.then(()=>{if(trip===mine)land()},()=>{});
      }
      return {time:track.time,still};
    },
    resize(next){
      if(!trip?.ready)return;
      view=next;fit();dust=[];wake=[];
      if(trip.still)paint(0,{x:0,y:0});
    },
    // Returns true in the frame when he passes behind the star.
    draw(dt,move){
      if(!trip?.ready||trip.still)return false;
      trip.t+=dt;
      // Trade sharpness for speed on a device that can't keep up.
      lag=Math.max(0,lag+(dt>.045?1:-1));
      if(lag>14&&size>1){lag=0;finest=Math.max(1,size*.7);shape()}
      if(trip.t>track.time+2.6){land();return false}
      const x=paint(dt,move),passing=!trip.met&&trip.x<0&&x>=0;
      trip.x=x;trip.met||=passing;
      return passing;
    },
    stop(){if(trip?.ready)land()},
    destroy(){trip=null}
  };
}
