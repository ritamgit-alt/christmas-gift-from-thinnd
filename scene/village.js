// A later hour in the same valley as Bubu’s invitation.
export function paintVillage(canvas, w, h, ratio, ground, scale) {
  const c = canvas.getContext("2d");
  const small = w / h < .82;
  const u = Math.min(h / 860, w / 930);
  const horizon = ground - Math.min(h * .124, scale * 1.53);
  const tau = 2 * Math.PI;
  let seed = 907;
  function random() {
    seed = Math.imul(1664525, seed) + 1013904223 >>> 0;
    return seed / 4294967296;
  }
  canvas.width = Math.round(w * ratio);
  canvas.height = Math.round(h * ratio);
  c.setTransform(ratio, 0, 0, ratio, 0, 0);
  const left = 0, right = w;
  function linear(y, top, bottom, height) {
    const g = c.createLinearGradient(0, y, 0, y + height);
    g.addColorStop(0, top);
    g.addColorStop(1, bottom);
    return g;
  }
  function dot(x, y, r, paint, ry = r) {
    c.fillStyle = paint;
    c.beginPath();
    c.ellipse(x,y,r,ry,0,0,tau);
    c.fill();
  }
  function glow(x,y,r,core,edge) {
    const g = c.createRadialGradient(x, y, 0, x, y, r);
    g.addColorStop(0, core);
    g.addColorStop(1, edge);
    dot(x, y, r, g);
  }
  function path(d, fill, stroke, weight = 1) {
    const p = new Path2D(d);
    if (fill) { c.fillStyle = fill; c.fill(p); }
    if (stroke) { c.strokeStyle = stroke; c.lineWidth = weight; c.stroke(p); }
  }
  function bulb(x, y, r) {
    glow(x,y,r * 6.2,"#ffb34e99","#ff892200");
    glow(x,y,r * 2.8,"#ffdb75e6","#ffad4300");
    dot(x, y, r, "#fffcd5", r * 1.18);
  }
  c.lineJoin = c.lineCap = "round";
  const sky = c.createLinearGradient(0, 0, 0, horizon);
  sky.addColorStop(0, "#040c22");
  sky.addColorStop(.38, "#122952");
  sky.addColorStop(.76, "#544579");
  sky.addColorStop(1, "#ffa584");
  c.fillStyle = sky;
  c.fillRect(left,0,right-left,h);

  // The Milky Way and a crescent cut from the same sky.
  const mx = (small ? .123 : .174)*w;
  const my = horizon * (small?.37:.32);
  const moon = Math.min(w * .043, h * .032);
  glow(mx,my,moon*5,"#ffd19859","#ffde9a00");
  glow(mx,my,moon*2,"#ffd59560","#ffde9a00");
  c.save();
  c.translate(mx,my);
  c.rotate(-.53);
  c.beginPath();
  c.arc(0,0,moon, -.41*Math.PI, .41*Math.PI, true);
  c.bezierCurveTo(-moon*.75,moon*.47,-moon*.62,-moon*.61,moon*.28,-moon*.96);
  c.fillStyle="#fff4cc";
  c.fill();
  c.restore();
  for (let i=0; i<Math.min(620,w*.58); i++) {
    const x = left + random() * (right-left), y = random() * horizon * .85;
    const r = .34 + random() ** 3 * 1.14;
    if (Math.hypot(x-mx,y-my)<moon*1.12 || y<h*.17 && Math.abs(x-w*.5)<w*.2) continue;
    if (i%21) dot(x,y,r,random()<.55 ? "#ffe7b5af" : "#cfe5ffbf");
    else {
      glow(x,y,10,"#ffd69780","#ffbd6300");
      c.save();
      c.translate(x,y);
      const size = .5+random()*.72;
      c.scale(size,size);
      path("M0 -6Q.6 -.8 4 0Q.6 .8 0 6Q-.6 .8 -4 0Q-.6 -.8 0 -6", "#fff4d9");
      c.restore();
    }
  }

  // Lights loop down from each corner and leave the centre open.
  for (const sign of [-1,1]) {
    const span = w * (small ? .165 : .285);
    const count = Math.ceil(span / (small ? 20 : 37));
    const drop = Math.min(67, h*(small ? .055 : .077));
    const wire = t => drop * (1 - 4.8*(t-.336)**2);
    c.save();
    c.translate(sign<0 ? w : 0, 0);
    c.scale(sign,1);
    c.beginPath();
    for(let i=-12; i<=80; i++) c.lineTo(span * i/80, wire(i/80));
    c.lineWidth=2;
    c.strokeStyle="#141b32";
    c.stroke();
    for (let i=-1; i<=count; i++) {
      const t = (i+.28)/count, x=t*span, y=wire(t);
      const r = Math.min(4.5, 2.2 + u*2.35);
      c.fillStyle="#252236";
      c.fillRect(x-1.6,y-1,3.2,r*1.92);
      bulb(x,y+2.25*r,r);
    }
    c.restore();
  }

  // Uneven, snow-streaked ridgelines beyond the pines.
  for (let layer = 0; layer < 3; layer++) {
    const y0 = horizon*(.77 + layer*.078);
    const dx = Math.max(101, w/6.4);
    for(let x=left-dx; x<right+dx; x+=dx*.67) {
      const y = y0 - horizon*(random()*.128 + (layer===0 ? .07 : 0));
      const height = horizon*1.05 - y;
      c.save();
      c.translate(x,y);
      c.scale(dx/100, height/100);
      path("M-107 100L-76 64 -69 61 -45 31 -32 30 -9 5 0 0 24 24 40 33 49 47 62 47 124 100Z",
        ["#53578b","#394774","#273961"][layer]);
      path("M0 0L24 24 40 33 49 47 62 47 103 100 -13 100 8 62 -8 48 10 38Z", "#303f6e5c");
      path("M-55 44L-45 31 -32 30 -9 5 0 0 24 24 40 33 52 47 25 36 11 19 14 35 0 15 -14 27 -10 19 -29 38 -34 35Z",
        ["#cdb9d5","#8d92c5","#767ab0"][layer]);
      c.restore();
    }
  }
  const haze = c.createLinearGradient(0,horizon*.55,0,horizon);
  haze.addColorStop(0, "#5c5a9600");
  haze.addColorStop(1, "#d68b986e");
  c.fillStyle=haze;
  c.fillRect(left,horizon*.55,right-left,horizon*.535);
  function pine(x, y, size, distance, lit) {
    c.save();
    c.translate(x,y);
    c.scale(size/100,size/100);
    c.fillStyle="#303654";
    c.fillRect(-2,-18,4,19);
    if (distance > 1) {
      path("M0 -100L-11 -64 -7 -65 -18 -36 -13 -38 -24 0H24L13 -38 18 -36 7 -65 11 -64Z",
        distance === 2 ? "#354e78" : "#53668f");
      c.restore();
      return;
    }
    const needles = linear(-90, distance ? "#3d6180":"#204765", distance ? "#253f64":"#09273c", 86);
    const frosting = linear(-97, distance ? "#bed0eb":"#fcf8f6", distance ? "#6985a9":"#7591bd", 91);
    for(let j=0; j<5; j++) {
      const level=-39-j*14.5, width=30-j*4.65;
      c.save();
      c.translate(0,level);
      c.scale(width/30, j===4?.88:1);
      path("M0 -3C-6 7 -11 18 -32 30Q-27 33 -21 32L-25 36Q-12 36 -6 33Q-4 39 5 36L12 33Q20 36 27 35L24 31 33 30Q12 17 0 -3",needles);
      path("M0 -6C-4 -1 -6 12 -28 23C-36 29 -28 32 -21 29Q-17 32 -8 27Q-3 32 6 26Q13 30 17 27Q30 33 31 26C32 23 19 20 12 10Q5 3 0 -6",frosting);
      path("M-27 25Q-15 17 -8 13Q-16 24 -27 25M-12 24Q0 17 4 15Q-2 24 -12 24", "#ffffff58");
      c.restore();
      if (lit) {
        for(let k=0;k<6-j;k++){
          const a=(k+.39)/(5.8-j)*2-1;
          const pos = a*width*.87;
          const py=level+31-Math.abs(a)*9+random()*3;
          bulb(pos,py, .6+random()*.44);
        }
      }
    }
    c.restore();
  }
  for (let layer=3; layer>1; layer--) {
    const stride = Math.max(4,Math.min(w/82,13));
    for (let x=left; x<right+stride; x+=stride) {
      const height = horizon * (.09 + .165 * random() + .055 * Math.sin(x*.021+layer));
      pine(x, horizon * (1.14-layer*.07),height,layer,false);
    }
  }
  c.fillStyle = linear(horizon*.865,"#adbde2","#6986b3",h*.14);
  c.beginPath();
  c.moveTo(left,h);
  c.lineTo(left,horizon*.88);
  c.bezierCurveTo(w*.29,horizon*.89,w*.65,horizon*1.03,right,horizon*.84);
  c.lineTo(right,h); c.fill();

  function house(x,y,size,mirror) {
    c.save(); c.translate(x,y); c.scale(size*(mirror?-1:1),size);
    path("M-51 -1V-45L-10 -81 35 -83 68 -46V0Z","#693c4c");
    path("M-10 -81L32 -44V0H68V-48L34 -81Z","#472f46");
    for(let i=0;i<6;i++)path("M-50 "+(-5-i*7)+"h80",null,"#482536",1.5);
    path("M26 -69V-99H39V-65", "#633e4b");
    path("M24 -98h17",null,"#fff5eb",6);
    path("M-62 -41L-10 -88 41 -88 82 -41H30L-10 -77 -58 -36Z","#2b283f");
    path("M-11 -88H40L81 -46H33Z", "#9dadd5");
    path("M-61 -43L-11 -87 35 -44 79 -45M-10 -88L40 -88 78 -48",null,"#fff4ea",8);
    path("M-45 1V-13H-27V0M-1 0V-29Q10 -38 18 -29V1","#392235");
    for(const [xx,yy,sz] of [[-25,-27,10],[50,-22,9],[-10,-54,5.6],[8.5,-21,5]]) {
      c.fillStyle="#ffab49";c.fillRect(xx-sz,yy-sz,sz*2,sz*2.2);
      glow(xx,yy,sz*3.1,"#fff099","#ff851300");
      c.fillStyle="#995334";
      c.fillRect(xx-.86,yy-sz,1.72,sz*2.24);
      c.fillRect(xx-sz,yy-1,sz*2,1.8);
      path("M"+(xx-sz-1)+" "+(yy+sz*1.23)+"h"+(sz*2+2),null,"#ffebe3",2.4);
    }
    for(let x=-52;x<73;x+=8) bulb(x,x>30?-38:-80+Math.abs(x+10)*.94,1.35);
    c.restore();
  }
  {
    const houseScale = Math.min(w/790,h/680);
    house(w*(small?.10:.163),horizon*.994,houseScale,false);
    house(w*(small?.90:.837),horizon*.97,houseScale*.73,true);
    house(w*.943,horizon*.946,houseScale*.39,false);
    for(const [x,y,size,lit] of [[.028,1,.67,true],[.082,1.02,.37,false],[.242,1.02,.43,false],
      [.763,.99,.41,false],[.927,1.02,.62,true],[.98,1.05,.82,false]]) {
      pine(x*w,y*horizon,Math.min(w*.48,horizon*.85)*size,lit?0:1,lit);
    }
  }

  // A low snowbank leaves room for the presents.
  c.beginPath();
  c.moveTo(left,h);
  c.lineTo(left,horizon*.973);
  c.bezierCurveTo(.27*w,horizon*1.02,.65*w,horizon*.927,right,horizon*1.027);
  c.lineTo(right,h);
  const snow = c.createLinearGradient(0,horizon*.94,0,h);
  snow.addColorStop(0, "#7788b3");
  snow.addColorStop(.18,"#a0b6d6");
  snow.addColorStop(.53,"#d0ddee");
  snow.addColorStop(1,"#a3b8d5");
  c.fillStyle=snow;
  c.fill();
  c.save();c.clip();
  for (let i=0;i<2200;i++) {
    const x=left+random()*(right-left),y=random()*h;
    dot(x,y,.4+random()*.88,i%5?"#ffffff99":"#8996b636");
  }
  {
    // Two pairs of pawprints disappear into the snow behind the tree.
    for(const side of [-1,1]) {
      for (let i=0; i<9; i++) {
        const t=i/8;
        const x = w * (.5+side * ((w/h < 1.17 ? .305 : .223) + t*.288 + .038*Math.sin(6*t))) + (i%2?7:-7)*u;
        const y = horizon + h*(.041 + .344*t**1.4);
        c.save(); c.translate(x,y); c.rotate(-side * (.83-.41*t));
        c.scale((.42 + t)*u,(.32+t)*u);
        for(const [dx,dy,r] of [[0,0,6],[-6,-7,2.4],[0,-9,2.7],[6,-7,2.4]]) {
          dot(dx,dy+2,r,"#fffdf9cd");
          dot(dx,dy,r,"#7e94bb59");
        }
        c.restore();
      }
    }
  }
  c.restore();

  // Light reflected from the garland, with a contact shadow beneath the tree.
  c.save();
  c.translate(w/2,ground);
  c.scale(scale,scale*.21);
  glow(0,-.55,4.2,"#ffeabebb","#ffdb9700");
  glow(0,0,3.55,"#162142e6","#1b2f6200");
  glow(0,0,2.4,"#121c3bda","#19255100");
  c.restore();
}
