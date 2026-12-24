// The night all the way round the tree. A drag carries the camera around the
// hill, so the forests, northern lights, moon and stars have to exist in every
// direction. One pass of a small shader draws them, and only when something has
// changed.
const TAU=Math.PI*2;
const count=[250,310,400],columns=720;
// Everything is measured in the tree's units. The camera circles `middle`, a
// point halfway up the fir, and stands `away` from it.
const middle=3.35,reach=15;
export const away=11;
export const level=Math.atan(.1);
export const lowest=-.07,highest=.3;

// How far the snow stretches in each direction.
const edges=[[2,.6,.07],[3,2,.05],[5,4,.034],[11,1,.012]];
const edge=a=>reach*(1+edges.reduce((sum,[k,p,s])=>sum+s*Math.sin(k*a+p),0));

// Shader numbers need their decimal point, even when they are whole.
const num=n=>n.toFixed(4);

const view=`
uniform vec2 size,centre,tilt;uniform float focal,pan;
vec2 onto(vec3 v){
  float depth=v.z*tilt.x-v.y*tilt.y;
  return depth<.05?vec2(9.):(centre+focal*vec2(v.x,v.y*tilt.x+v.z*tilt.y)/depth)/size*2.-1.;
}`;
const landscape=[`#version 300 es
void main(){gl_Position=vec4(vec2(gl_VertexID==1?3.:-1.,gl_VertexID==2?3.:-1.),0.,1.);}`,
`#version 300 es
precision highp float;precision highp int;precision highp sampler2D;
uniform sampler2D land,lights,drifts;uniform vec3 orb,shade;uniform float breath;
${view}
out vec4 ink;
const float TAU=6.2831853;
float ridge(int row,int n,float u){
  float x=u*float(2*n);int i=int(x);
  return mix(texelFetch(land,ivec2(i%(2*n),row),0).r,texelFetch(land,ivec2((i+1)%(2*n),row),0).r,fract(x));
}
vec3 curtain(int row,float u,float el){
  float x=u*${num(columns)};int i=int(x);
  vec3 c=mix(texelFetch(lights,ivec2(i%${columns},row),0).rgb,texelFetch(lights,ivec2((i+1)%${columns},row),0).rgb,fract(x));
  float p=(el-c.x)/c.y;
  return vec3(c.z*smoothstep(-.3,.08,p)*pow(clamp(1.-p,0.,1.),2.1));
}
vec4 stops(float t,vec4 a,vec4 b,vec4 c,vec4 d,vec4 e,vec4 at){
  vec4 col=mix(a,b,clamp(t/at.x,0.,1.));
  col=mix(col,c,clamp((t-at.x)/(at.y-at.x),0.,1.));
  col=mix(col,d,clamp((t-at.y)/(at.z-at.y),0.,1.));
  return mix(col,e,clamp((t-at.z)/(at.w-at.z),0.,1.));
}
void main(){
  vec2 q=(gl_FragCoord.xy-centre)/focal;
  vec3 ray=vec3(q.x,q.y*tilt.x-tilt.y,tilt.x+q.y*tilt.y);
  float az=atan(ray.x,ray.z)+pan,u=fract(az/TAU),el=ray.y/length(ray.xz),px=1./focal;
  vec3 col=mix(vec3(.043,.09,.173),vec3(.039,.078,.161),clamp(el/.2,0.,1.));
  col=mix(col,vec3(.012,.024,.086),smoothstep(.17,.44,el));
  col+=vec3(.133,.839,.541)*curtain(0,u,el)+vec3(.224,.651,.749)*curtain(1,u,el);

  // Measured on the screen, so the moon stays round near the edge of a wide one.
  float r=length((gl_FragCoord.xy-orb.xy)/(focal*.2045));
  // The light around it swells with each breath. The moon itself holds still.
  float around=smoothstep(.133,.17,r);
  r=min(r,.16)+max(0.,r-.16)/(.86+.35*breath);
  vec4 lit=stops(r,vec4(.953,.965,1.,1.),vec4(.965,.975,1.,1.),vec4(.937,.953,1.,.52),vec4(.788,.831,.922,.3),vec4(.729,.788,.894,0.),vec4(.133,.16,.4,1.));
  col=mix(col,lit.rgb,min(1.,lit.a*mix(1.,.7+.75*breath,around))*orb.z);

  float a=ridge(0,${count[0]},u),b=ridge(1,${count[1]},u),c=ridge(2,${count[2]},u);
  const vec3 valley=vec3(.047,.071,.149);
  col=mix(col,mix(vec3(.035,.067,.145),valley,clamp((a-el)*1.7,0.,1.)),smoothstep(-px,px,a-el));
  col=mix(col,mix(vec3(.016,.031,.086),valley,clamp((b-el)*1.7,0.,1.)),smoothstep(-px,px,b-el));
  col=mix(col,mix(vec3(.012,.024,.063),valley,clamp((c-el)*1.7,0.,1.)),smoothstep(-px,px,c-el));

  if(ray.y<0.){
    // Where this line of sight meets the snow, seen from the tree.
    float k=(${num(middle)}+${num(away)}*tilt.y)/-ray.y;
    vec2 g=vec2(ray.x*k,ray.z*k-${num(away)}*tilt.x);
    float turn=atan(g.x,g.y)+pan,d=length(g);
    float rim=${num(reach)}*(1.+${edges.map(([k,p,s])=>`${num(s)}*sin(${num(k)}*turn+${num(p)})`).join('+')});
    vec4 snow=stops(d/rim,vec4(.882,.918,.973,1.),vec4(.675,.725,.8,1.),vec4(.525,.608,.737,.8),vec4(.314,.404,.545,.22),vec4(.192,.263,.38,0.),vec4(.47,.69,.88,1.));
    vec2 w=d*vec2(sin(turn),cos(turn));
    float wave=texture(drifts,w*.021).r*.65+texture(drifts,w*.057+.3).r*.35-.5;
    col=mix(col,snow.rgb*(1.+wave*.19*smoothstep(1.5,6.,d)),snow.a);
    // The fir and the presents rest on the snow. They are drawn without
    // perspective, so their shadow is too.
    float s=length((gl_FragCoord.xy-vec2(centre.x,shade.x))/shade.yz);
    vec4 dark=mix(vec4(.082,.153,.294,.81),vec4(.137,.212,.349,.376),clamp(s/.67,0.,1.));
    dark=mix(dark,vec4(.118,.176,.286,0.),clamp((s-.67)/.33,0.,1.));
    col=mix(col,dark.rgb,dark.a);
  }
  // A trace of noise keeps the dark gradients from showing bands.
  float grain=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
  ink=vec4(col+(grain-.5)/255.,1.);
}`];
// Stars are directions and glints lie on the snow, so both hold still as the
// world turns past.
const specks=[`#version 300 es
precision highp float;
in vec4 place;in vec2 look;uniform vec3 moon;uniform float ratio;
${view}
out vec4 tone;
void main(){
  float s=sin(pan),c=cos(pan);
  vec3 v=vec3(place.x*c-place.z*s,place.y,place.z*c+place.x*s);
  if(place.w>.5)v+=vec3(0.,-${num(middle)}-${num(away)}*tilt.y,${num(away)}*tilt.x);
  float wide=2.*look.x*ratio,shown=max(wide,1.5);
  tone=vec4(place.w>.5?vec3(1.):vec3(.867,.933,1.),look.y*wide*wide/(shown*shown));
  if(place.w<.5&&distance(normalize(place.xyz),moon)<.05)tone.a=0.;
  gl_PointSize=shown;gl_Position=vec4(onto(v),0.,1.);
}`,`#version 300 es
precision mediump float;in vec4 tone;out vec4 ink;
void main(){
  float d=length(gl_PointCoord-.5)*2.;
  ink=vec4(tone.rgb,tone.a*(1.-smoothstep(.6,1.,d)));
}`];

// The same scenery on every visit.
function* scenery(){
  let seed=21772;
  const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296);
  // Valleys and treetops alternate, and the shader joins them with straight lines.
  const land=new Float32Array(1024*3);
  count.forEach((n,row)=>{
    for(let i=0;i<n;i++)for(let half=0;half<2;half++){
      const a=(i+half/2)/n*TAU;
      land[row*1024+2*i+half]=[.083,.051,.02][row]+.013*Math.sin(9*a+row)+.01*Math.sin(17*a+2*row)+.012*Math.sin(3*a+1.3*row+.6)
        +(half?TAU/n*(.32+.81*random()):0);
    }
  });
  const ridge=a=>Math.max(...count.map((n,row)=>land[row*1024+2*Math.floor((a/TAU%1+1)%1*n)+1]));
  yield;
  const lights=new Float32Array(columns*2*4);
  for(let layer=0;layer<2;layer++){
    const raw=Array.from({length:columns},random);
    for(let i=0;i<columns;i++){
      const a=i/columns*TAU,shaft=.5*raw[i]+.25*(raw[(i+1)%columns]+raw[(i+columns-1)%columns]);
      lights.set([
        .262+.037*Math.sin(3*a+.4)+.034*Math.sin(5*a+4.2)+.02*Math.sin(13*a+1)+.008*Math.cos(29*a)+layer*.045,
        .13+.075*shaft,
        Math.max(.02,.115+.05*Math.sin(4*a+.9)+.04*Math.sin(19*a)+.022*Math.cos(47*a)+.13*(shaft-.4))*(layer?.6:1.2),1
      ],(layer*columns+i)*4);
    }
  }
  yield;
  const place=[],look=[];
  while(look.length<2*4300){
    const a=random()*TAU,y=random()*.8,el=y/Math.sqrt(1-y*y),size=.23+random()**5*1.04;
    const bright=.35+.6*random();
    if(el<ridge(a)+.012)continue;
    place.push(Math.sin(a),el,Math.cos(a),0);look.push(size,bright);
  }
  const stars=look.length/2;
  yield;
  for(let i=0;i<1500;i++){
    const a=random()*TAU,d=Math.sqrt(random())*.6*edge(a);
    place.push(Math.sin(a)*d,0,Math.cos(a)*d,1);look.push(.15+random()*.8,.38);
  }
  return {land,lights,stars,place:new Float32Array(place),look:new Float32Array(look),
    drifts:Uint8Array.from({length:64*64},()=>random()*256)};
}

// Returns null when WebGL 2 is missing. With `patient`, it yields while the
// browser compiles in the background instead of making the page wait.
export function* buildHorizon(canvas,patient){
  const gl=canvas.getContext('webgl2',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});
  if(!gl)return null;
  const nature=yield* scenery();
  function* prepare(){
    const programs=[landscape,specks].map(sources=>{
      const program=gl.createProgram();
      for(const [i,source] of sources.entries()){
        const shader=gl.createShader(i?gl.FRAGMENT_SHADER:gl.VERTEX_SHADER);
        gl.shaderSource(shader,source);gl.compileShader(shader);gl.attachShader(program,shader);
      }
      gl.bindAttribLocation(program,0,'place');gl.bindAttribLocation(program,1,'look');
      gl.linkProgram(program);
      return program;
    });
    const aside=patient&&gl.getExtension('KHR_parallel_shader_compile'),start=performance.now();
    while(aside&&performance.now()-start<3000&&!programs.every(p=>gl.getProgramParameter(p,aside.COMPLETION_STATUS_KHR)))yield;
    const parts=programs.map(program=>{
      if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error([program,...gl.getAttachedShaders(program)].map((o,i)=>i?gl.getShaderInfoLog(o):gl.getProgramInfoLog(o)).join(' '));
      const at={};
      for(let i=gl.getProgramParameter(program,gl.ACTIVE_UNIFORMS);i--;){
        const {name}=gl.getActiveUniform(program,i);
        at[name]=gl.getUniformLocation(program,name);
      }
      return {program,at};
    });
    function sheet(unit,w,h,inner,format,type,data){
      gl.activeTexture(gl.TEXTURE0+unit);gl.bindTexture(gl.TEXTURE_2D,gl.createTexture());
      gl.pixelStorei(gl.UNPACK_ALIGNMENT,1);
      gl.texImage2D(gl.TEXTURE_2D,0,inner,w,h,0,format,type,data);
      const soft=type===gl.UNSIGNED_BYTE;
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MIN_FILTER,soft?gl.LINEAR_MIPMAP_LINEAR:gl.NEAREST);
      gl.texParameteri(gl.TEXTURE_2D,gl.TEXTURE_MAG_FILTER,soft?gl.LINEAR:gl.NEAREST);
      if(soft)gl.generateMipmap(gl.TEXTURE_2D);
    }
    sheet(0,1024,3,gl.R32F,gl.RED,gl.FLOAT,nature.land);
    sheet(1,columns,2,gl.RGBA32F,gl.RGBA,gl.FLOAT,nature.lights);
    sheet(2,64,64,gl.R8,gl.RED,gl.UNSIGNED_BYTE,nature.drifts);
    const empty=gl.createVertexArray(),points=gl.createVertexArray();
    gl.bindVertexArray(points);
    for(const [i,data] of [nature.place,nature.look].entries()){
      gl.bindBuffer(gl.ARRAY_BUFFER,gl.createBuffer());gl.bufferData(gl.ARRAY_BUFFER,data,gl.STATIC_DRAW);
      gl.enableVertexAttribArray(i);gl.vertexAttribPointer(i,i?2:4,gl.FLOAT,false,0,0);
    }
    gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);
    return {parts,empty,points};
  }
  let ready=yield* prepare(),shown='';

  return {
    canvas,
    get lost(){return gl.isContextLost()},
    // The browser handed the drawing context back empty.
    revive(){
      patient=false;
      const steps=prepare();let step;
      do step=steps.next();while(!step.done);
      ready=step.value;shown='';
    },
    // `moon` is where it hangs in the opening view, in pixels from the middle of
    // the tree. `breath` runs from 0 to 1 as its light swells. `crisp` below 1
    // saves work.
    draw({width,height,pad,dpr,scale,ground},{pan,tilt,standing,moon,glow,breath=.4},crisp=1){
      if(gl.isContextLost())return;
      const ratio=dpr*crisp,w=Math.round((width+2*pad)*ratio),h=Math.round((height+2*pad)*ratio);
      const turn=pan%TAU,key=[w,h,scale,ground,turn,tilt,standing,moon.x,moon.y,glow,breath].join();
      if(key===shown)return;
      shown=key;
      if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
      gl.viewport(0,0,w,h);
      const focal=away*scale,facing=ground-middle*scale;
      // Undo the opening tilt to find the moon's place in the sky.
      const [x,y]=[moon.x/focal,moon.y/focal],c=Math.cos(level),s=Math.sin(level);
      const far=[x,y*c-s,c+y*s],n=Math.hypot(...far),ct=Math.cos(tilt),st=Math.sin(tilt);
      const side=far[0]*Math.cos(turn)-far[2]*Math.sin(turn),ahead=far[2]*Math.cos(turn)+far[0]*Math.sin(turn);
      const depth=ahead*ct-far[1]*st,centre=[w/2,h-(facing+pad)*ratio];
      const base=ground-middle*scale*(1-Math.cos(standing))-.3*scale*Math.sin(standing);
      for(const [i,{program,at}] of ready.parts.entries()){
        gl.useProgram(program);
        gl.uniform2f(at.size,w,h);gl.uniform2f(at.tilt,ct,st);
        gl.uniform2f(at.centre,...centre);
        gl.uniform1f(at.focal,focal*ratio);gl.uniform1f(at.pan,turn);
        if(i){
          gl.uniform1f(at.ratio,ratio);gl.uniform3f(at.moon,far[0]/n,far[1]/n,far[2]/n);
          gl.bindVertexArray(ready.points);gl.enable(gl.BLEND);
          // Fewer stars on a small screen, which sees them closer together.
          gl.drawArrays(gl.POINTS,0,Math.min(nature.stars,Math.round(5*focal*focal/800)));
          gl.drawArrays(gl.POINTS,nature.stars,nature.look.length/2-nature.stars);
        }else{
          const near=focal*ratio/Math.max(.05,depth);
          gl.uniform3f(at.orb,centre[0]+near*side,centre[1]+near*(far[1]*ct+ahead*st),depth>.05?glow:0);
          gl.uniform1f(at.breath,breath);
          gl.uniform1i(at.land,0);gl.uniform1i(at.lights,1);gl.uniform1i(at.drifts,2);
          gl.uniform3f(at.shade,h-(base+pad)*ratio,3.55*scale*ratio,5.6*Math.sin(standing)*scale*ratio);
          gl.bindVertexArray(ready.empty);gl.disable(gl.BLEND);
          gl.drawArrays(gl.TRIANGLES,0,3);
        }
      }
    },
    // Draw again next time, even if nothing has moved.
    stale(){shown=''},
    // Yields until the graphics chip has finished the first drawing, which is
    // the slow one. Nothing on the page has to stop for it.
    *settle(){
      const done=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
      gl.flush();
      const start=performance.now();
      while(done&&performance.now()-start<3000&&gl.getSyncParameter(done,gl.SYNC_STATUS)===gl.UNSIGNALED)yield;
      gl.deleteSync(done);
    },
    release(){gl.getExtension('WEBGL_lose_context')?.loseContext()}
  };
}
