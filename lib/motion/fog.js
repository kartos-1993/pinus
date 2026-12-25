/* The misted window. A finger (or mouse) wipes a small wetness map; the graphics card turns it into
   clear glass, fog, beads and slow drips over the hotel's own view. Falls back to the plain photograph. */
const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p,0.,1.); }`;
const FS = `#version 300 es
precision highp float;
uniform sampler2D tex, mask; uniform vec2 res, cell; uniform vec4 crop; uniform float T, px, shine, amt; out vec4 o;
float h1(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
vec2 cv(vec2 u){ return crop.xy+clamp(u,0.,1.)*crop.zw; }
float M(vec2 u){ return min(1.,texture(mask,u).r*1.6)*1.; }
vec3 bead(vec2 f, float S, float dens, float seed){            // xy = lens direction, z = coverage
  vec2 g=f/S, id=floor(g); float r=h1(id+seed); if(r>dens) return vec3(0.);
  vec2 c=.5+(vec2(h1(id+seed+7.),h1(id+seed+13.))-.5)*.5, d=fract(g)-c; d.y*=.86; float R=.12+.20*h1(id+seed+21.), l=length(d);
  return vec3(d/R, 1.-smoothstep(R*.78,R,l)); }
void main(){
  vec2 f=vec2(gl_FragCoord.x,res.y-gl_FragCoord.y), u=f/res; f/=px;
  float m=M(u); vec2 e=cell; vec2 n=vec2(M(u+vec2(e.x,0))-M(u-vec2(e.x,0)), M(u+vec2(0,e.y))-M(u-vec2(0,e.y)));
  float w=smoothstep(.12,.72,m);
  float col=floor(f.x/46.), ch=h1(vec2(col,3.)), dr=0., hd=0.; vec2 dn=vec2(0.);   // drips
  if(ch>.58){ float sp=.022+.03*ch, y=fract(T*sp+ch*7.)*1.35-.12, x=(col+.5+(ch-.8)*.9+sin(u.y*9.+ch*40.)*.07)*46., dx=(f.x-x);
    dr=smoothstep(3.2,1.2,abs(dx))*smoothstep(y-.42,y-.05,u.y)*step(u.y,y); vec2 q=vec2(dx,(u.y-y)*res.y/px)/4.6; hd=1.-smoothstep(.8,1.,length(q)); dn=q*hd; }
  float clear=max(w,dr*.85);
  vec3 sharp=texture(tex,cv(u-n*.012)).rgb;
  vec3 b=vec3(0.); for(int i=0;i<8;i++){ float a=float(i)*.785; b+=textureLod(tex,cv(u+vec2(cos(a),sin(a)*res.x/res.y)*.045),5.).rgb; } b/=8.;
  vec3 fog=mix(b,vec3(.90,.945,.945),.50+.10*smoothstep(.2,1.,length(u-.5)*1.5)); fog+=(h1(floor(f*2.))-.5)*.022;
  vec3 c=mix(fog,sharp,clear);
  float rim=smoothstep(.10,.34,m)*(1.-smoothstep(.34,.62,m));
  vec3 a=bead(f,13.,.42,0.), a2=bead(f+5.,27.,.26,40.), a3=bead(f+9.,9.,.75,80.); a3.z*=rim;
  vec3 d=a2.z>0.?a2:(a.z>0.?a:a3); float dz=d.z*(1.-w*(1.-rim)); if(hd>0.){ d.xy=dn; dz=max(dz,hd*(1.-w)); }
  if(dz>0.){ vec3 k=textureLod(tex,cv(u-d.xy*vec2(.05,.07)),2.).rgb; k=k*1.06+.05; k+=pow(max(0.,1.-length(d.xy-vec2(-.35,-.42))),5.)*.9; k-=.16*smoothstep(.55,1.,length(d.xy)); c=mix(c,k,dz*.86); }
  c+=rim*vec3(.10)*max(0.,-n.y-n.x);
  float s=u.x+u.y*.35-(shine*1.9-.45); c+=vec3(1.,.99,.95)*(exp(-s*s*180.)*.34+exp(-pow(s+.13,2.)*900.)*.18)*step(.001,shine)*(1.-step(.999,shine));
  o=vec4(mix(sharp,c,amt),1.);
}`;
export const PinusFog = function(box, cv, img, {still, onStart, onClear}){
  const g=cv.getContext('webgl2',{alpha:false,antialias:false,powerPreference:'high-performance'}); if(!g) return null;
  const sh=(t,s)=>{const x=g.createShader(t);g.shaderSource(x,s);g.compileShader(x);if(!g.getShaderParameter(x,g.COMPILE_STATUS))throw Error(g.getShaderInfoLog(x));return x};
  const pr=g.createProgram();g.attachShader(pr,sh(g.VERTEX_SHADER,VS));g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS));g.linkProgram(pr);if(!g.getProgramParameter(pr,g.LINK_STATUS))throw Error('link');g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);const lp=g.getAttribLocation(pr,'p');g.enableVertexAttribArray(lp);g.vertexAttribPointer(lp,2,g.FLOAT,false,0,0);
  const U={};for(const n of['tex','mask','res','cell','crop','T','px','shine','amt'])U[n]=g.getUniformLocation(pr,n);g.uniform1i(U.tex,0);g.uniform1i(U.mask,1);g.uniform1f(U.amt,1);
  const par=(mn)=>{g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,mn);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MAG_FILTER,g.LINEAR);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE);g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE)};
  g.activeTexture(g.TEXTURE0);g.bindTexture(g.TEXTURE_2D,g.createTexture());g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,img);g.generateMipmap(g.TEXTURE_2D);par(g.LINEAR_MIPMAP_LINEAR);
  g.activeTexture(g.TEXTURE1);g.bindTexture(g.TEXTURE_2D,g.createTexture());par(g.LINEAR);g.pixelStorei(g.UNPACK_ALIGNMENT,1);
  let W=0,H=0,s=4,cw=0,chh=0,A,B8,q=Math.min(devicePixelRatio||1,2),slow=0;
  const fit=()=>{W=box.clientWidth;H=box.clientHeight;cv.width=Math.round(W*q);cv.height=Math.round(H*q);g.viewport(0,0,cv.width,cv.height);s=Math.max(4,W/200);const nw=Math.ceil(W/s),nh=Math.ceil(H/s);if(nw!==cw||nh!==chh){cw=nw;chh=nh;A=new Float32Array(cw*chh);B8=new Uint8Array(cw*chh)}
    const ia=img.naturalWidth/img.naturalHeight,ba=W/H,fx=+box.dataset.fx||.5,fy=+box.dataset.fy||.5;const zw=ia>ba?ba/ia:1,zh=ia>ba?1:ia/ba;g.uniform4f(U.crop,(1-zw)*fx,(1-zh)*fy,zw,zh);g.uniform2f(U.res,cv.width,cv.height);g.uniform2f(U.cell,1.5/cw,1.5/chh);g.uniform1f(U.px,q)};
  const stamp=(x,y,r,p)=>{const R=r/s,X=x/s,Y=y/s,x0=Math.max(0,Math.floor(X-R)),x1=Math.min(cw-1,Math.ceil(X+R)),y0=Math.max(0,Math.floor(Y-R)),y1=Math.min(chh-1,Math.ceil(Y+R));for(let j=y0;j<=y1;j++)for(let i=x0;i<=x1;i++){const d=Math.hypot(i+.5-X,j+.5-Y)/R;if(d>=1)continue;const k=d<.45?1:1-(d-.45)/.55,v=k*k*(3-2*k)*1.55*p,n=j*cw+i;if(v>A[n])A[n]=v}};
  // The hand: a target (the finger) and a cloth that follows it on a soft spring, so strokes stay round
  const hand={on:false,tx:0,ty:0,x:0,y:0,vx:0,vy:0,t:0},base=()=>Math.max(38,Math.min(78,W*.115));let moved=0,done=false,shine=0,hold=0,said=false,vis=false,pr0=0,T=still?4:Math.random()*30,tick=0;
  const down=(x,y)=>{hand.on=true;hand.tx=hand.x=x;hand.ty=hand.y=y;hand.vx=hand.vy=0;hand.t=1;stamp(x,y,base()*.8,1);wake()};
  const move=(x,y)=>{if(!hand.on)return down(x,y);moved+=Math.hypot(x-hand.tx,y-hand.ty);hand.tx=x;hand.ty=y;hand.t=1;if(moved>60&&!said){said=true;onStart?.()}wake()};
  const up=()=>{hand.on=false};
  const hstep=dt=>{if(hand.t<=0)return;const f=1-Math.exp(-dt*26),ox=hand.x,oy=hand.y;if(hand.on){hand.x+=(hand.tx-hand.x)*f;hand.y+=(hand.ty-hand.y)*f;hand.vx=hand.vx*.6+(hand.x-ox)/dt*.4;hand.vy=hand.vy*.6+(hand.y-oy)/dt*.4}else{const rx=(hand.tx-hand.x)*f,ry=(hand.ty-hand.y)*f;hand.tx+=hand.vx*dt*.55;hand.ty+=hand.vy*dt*.55;hand.x+=rx;hand.y+=ry;const k=Math.exp(-dt*7);hand.vx*=k;hand.vy*=k;hand.t-=dt*2.6}
    const d=Math.hypot(hand.x-ox,hand.y-oy),r=base()*(1+Math.min(.35,d/dt/5200))*(hand.on?1:.75+.25*Math.max(0,hand.t)),n=Math.max(1,Math.ceil(d/(r*.16)));if(d>.2)for(let i=1;i<=n;i++)stamp(ox+(hand.x-ox)*i/n,oy+(hand.y-oy)*i/n,r,hand.on?1:Math.max(.2,hand.t))};
  const draw=dt=>{T+=dt;hstep(dt);let sum=0;const fade=done?(hold>0?0:.05):.045;for(let i=0;i<A.length;i++){let v=A[i];if(done&&hold>5.2)v=Math.min(1.7,v+dt*2.6);else if(v>0)v=Math.max(0,v-dt*fade*(v>1?1.6:1));A[i]=v;sum+=v>=.6?1:v/.6;B8[i]=v>=1.59?255:v*160}
    if(!done&&sum/A.length>.64&&moved>200){done=true;hold=6.4;shine=.001;onClear?.()}if(done){hold-=dt;if(shine>0&&shine<1)shine=Math.min(1,shine+dt*.72);if(hold<-4&&sum/A.length<.25){done=false;shine=0;moved=0}}
    g.activeTexture(g.TEXTURE1);g.texImage2D(g.TEXTURE_2D,0,g.R8,cw,chh,0,g.RED,g.UNSIGNED_BYTE,B8);g.uniform1f(U.T,T);g.uniform1f(U.shine,shine);g.drawArrays(g.TRIANGLES,0,3)};
  let run=false;const loop=ms=>{if(!vis){run=false;return}const dt=Math.min(.05,Math.max(.001,(ms-pr0)/1000));if(pr0&&ms-pr0>25&&ms-pr0<200){if(++slow>30&&q>1){q=Math.max(1,q*.7);slow=0;fit()}}else slow=Math.max(0,slow-1);pr0=ms;draw(dt);if(still&&hand.t<=0&&!hand.on&&++tick>400){run=false;return}requestAnimationFrame(loop)};
  const wake=()=>{tick=0;if(!run&&vis){run=true;pr0=0;requestAnimationFrame(loop)}};
  new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(vis)wake()},{rootMargin:'80px'}).observe(box);
  new ResizeObserver(()=>{if(Math.abs(box.clientWidth-W)>1||Math.abs(box.clientHeight-H)>1){fit();vis&&draw(.001)}}).observe(box);
  const at=(e,f)=>{const b=box.getBoundingClientRect();f(e.clientX-b.left,e.clientY-b.top)};
  box.addEventListener('pointerdown',e=>{this.demo=false;at(e,down);if(e.pointerType!=='mouse')try{box.setPointerCapture(e.pointerId)}catch{}});
  box.addEventListener('pointermove',e=>{if(e.pointerType!=='mouse'&&!hand.on)return;this.demo=false;const c=e.getCoalescedEvents?.()||[];(c.length?c:[e]).forEach(k=>at(k,move))});
  for(const n of['pointerup','pointercancel','pointerleave'])box.addEventListener(n,up);
  this.move=move;this.up=up;this.size=()=>[W,H];this.demo=false;fit();draw(.001);return this;
};

