/* The living view: the hotel's own photograph, relit in WebGL from sunrise to stars.
   Two canvases (sky behind the name, land in front) share one shader. If WebGL2 is missing, the plain photographs stay. */
import { gpu } from './gpu';

const PHONE = '(max-width:700px) and (max-aspect-ratio:4/5)';
const VS = `#version 300 es
in vec2 p; void main(){ gl_Position = vec4(p, 0., 1.); }`;
const FS = `#version 300 es
precision highp float;
uniform sampler2D tex; uniform vec2 res; uniform vec4 rect; uniform float T, day, part; uniform vec2 ptr; uniform float cut; out vec4 o;
float h21(vec2 p){ p = fract(p*vec2(234.34,435.35)); p += dot(p, p+34.23); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ return ns(p)*.5 + ns(p*2.1+7.)*.27 + ns(p*4.3+3.)*.15 + ns(p*8.7)*.08; }
void main(){
  vec2 f = vec2(gl_FragCoord.x, res.y-gl_FragCoord.y);
  vec2 q = (f-rect.xy)/rect.zw;
  float dawn = 1.-smoothstep(.10,.38,day), night = smoothstep(.84,.98,day), dusk = smoothstep(.62,.80,day)*(1.-night);
  float clear = 1.-max(dawn,max(dusk,night));
  if(part < .5){                                             // sky
    float hz = rect.y + .57*rect.w, h = clamp((hz-f.y)/hz,0.,1.), x = f.x/res.x;
    vec2 s = vec2(q.x, q.y*1305./921.);
    vec3 c = mix(vec3(.157,.408,.694), vec3(.122,.361,.651), smoothstep(.6,1.,1.-f.y/res.y));
    if(s.y>0. && s.y<1.){ vec4 k = texture(tex, clamp(s,.001,.999)); c = c*(1.-k.a)+k.rgb; }
    vec3 a = mix(mix(vec3(.86,.60,.62), vec3(.60,.54,.76), smoothstep(0.,.36,h)), vec3(.24,.36,.66), smoothstep(.25,1.,h));
    a += vec3(.75,.42,.12)*.62*exp(-(pow((x-.92)*2.3,2.)+h*h*13.));
    vec3 u = mix(mix(vec3(.90,.58,.36), vec3(.76,.47,.48), smoothstep(0.,.32,h)), vec3(.25,.31,.58), smoothstep(.22,1.,h));
    u += vec3(.8,.46,.10)*.62*exp(-(pow((x-.06)*2.2,2.)+h*h*12.));
    float w = smoothstep(.48,.8,fbm(vec2(x*2.6+T*.006, h*9.)))*smoothstep(.02,.2,h)*(1.-smoothstep(.45,.8,h));
    a = mix(a, vec3(1.,.74,.70), w*.5); u = mix(u, vec3(1.,.62,.45), w*.6);
    vec3 n = mix(vec3(.13,.21,.40), vec3(.02,.04,.12), smoothstep(0.,.8,h));
    float px = 5.*res.y/900.; vec2 g = f/px, id = floor(g); float r = h21(id);
    if(r>.985){ vec2 d = fract(g)-.5-(vec2(h21(id+3.),h21(id+9.))-.5)*.5; float b = (r-.985)/.015; n += vec3(.85,.92,1.)*smoothstep(.20+.30*b,.0,length(d))*(.5+.7*b)*(.7+.3*sin(T*(1.+b*2.)+r*900.))*smoothstep(0.,.25,h); }
    float mw = exp(-pow((h-.25-x*.55)*4.,2.)); n += vec3(.20,.24,.38)*mw*fbm(vec2(x*5.,h*7.))*.45;
    c = c*clear + a*dawn + u*dusk + n*night;
    c += (h21(f+fract(T))-.5)/200.; o = vec4(c,1.); return;
  }
  float dp = smoothstep(.68,.98,q.y);   // land
  q += ptr*vec2(.0055,.003)*dp;
  if(q.x>cut){ o = vec4(0.); return; }
  vec4 k = texture(tex, vec2(q.x/cut,q.y)); vec3 c0 = k.rgb/max(k.a,.01);
  float gr = smoothstep(.01,.13,c0.g-c0.b)*dp;
  if(k.a<.004 && gr<=0.){ o = vec4(0.); return; }
  float gust = fbm(vec2(q.x*3.-T*.16, q.y*2.+T*.03));
  q.x += gr*sin(T*1.5+q.x*70.+q.y*30.)*.0011*(.25+gust*1.7); q.y += gr*cos(T*1.2+q.x*55.)*.0004*gust;
  if(q.y<0. || q.x<0. || q.x>1.){ o = vec4(0.); return; }
  k = texture(tex, vec2(min(q.x/cut,.999),min(q.y,.999))); vec3 c = k.rgb/max(k.a,.01);
  float l = dot(c,vec3(.3,.59,.11)), mn = min(c.r,min(c.g,c.b));
  float sn = smoothstep(.46,.66,mn)*(1.-smoothstep(.60,.64,q.y));
  float sh = smoothstep(.45,.72,fbm(vec2(q.x*2.2-T*.018, q.y*3.)));
  vec3 d = c*(1.-.17*sh*(1.-sn)*smoothstep(.72,.84,q.y));
  float fg = dawn<=0. ? 0. : smoothstep(.60,.68,q.y)*(1.-smoothstep(.72,.92,q.y))*smoothstep(.30,.7,fbm(vec2(q.x*4.+T*.012,q.y*10.)))*(1.-gr);
  vec3 a = c*vec3(.60,.56,.74)+vec3(.05,.035,.075); a = mix(a, vec3(.86,.78,.86), fg*.62); a = mix(a, vec3(1.,.72,.60)*(.52+.78*l), sn); a += vec3(.32,.15,.04)*l*q.x*(1.-sn);
  vec3 u = c*vec3(1.12,.76,.52)*mix(1.05,.72,q.x)+vec3(.05,.02,.02); u = mix(u, vec3(1.,.82,.58)*(.52+.74*l), sn);
  vec3 n = c*vec3(.15,.21,.37)+vec3(.004,.010,.028); n += vec3(.16,.2,.3)*sn*l;
  vec2 cell = floor(q*vec2(420.,196.)); float tw = smoothstep(.40,.58,l)*(1.-smoothstep(.02,.1,c.g-max(c.b,c.r)))*smoothstep(.64,.70,q.y)*step(.66,h21(cell))*smoothstep(.36,.48,mn);
  n += vec3(1.,.70,.32)*tw*(.75+.25*sin(T*2.+h21(cell)*40.));
  c = d*clear + a*dawn + u*dusk + n*night;
  // On a clear day only the lower trees are drawn here; above them the photograph itself shows through, at full sharpness.
  float m = max(smoothstep(.68,.78,q.y), smoothstep(0.,.12,1.-clear)); o = vec4(c*k.a*m, k.a*m);
}`;
const make = (cv, src, part) => {
  const g = cv.getContext('webgl2', {alpha:true, premultipliedAlpha:true, antialias:false, powerPreference:'high-performance'}); if(!g) return null;
  const sh = (t,s) => { const x=g.createShader(t); g.shaderSource(x,s); g.compileShader(x); if(!g.getShaderParameter(x,g.COMPILE_STATUS)) throw Error(g.getShaderInfoLog(x)); return x; };
  const pr = g.createProgram(); g.attachShader(pr,sh(g.VERTEX_SHADER,VS)); g.attachShader(pr,sh(g.FRAGMENT_SHADER,FS)); g.linkProgram(pr); if(!g.getProgramParameter(pr,g.LINK_STATUS)) throw Error('link'); g.useProgram(pr);
  g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer()); g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW); const a=g.getAttribLocation(pr,'p'); g.enableVertexAttribArray(a); g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
  g.bindTexture(g.TEXTURE_2D,g.createTexture()); g.pixelStorei(g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true); g.texImage2D(g.TEXTURE_2D,0,g.RGBA,g.RGBA,g.UNSIGNED_BYTE,src); g.generateMipmap(g.TEXTURE_2D);
  g.texParameteri(g.TEXTURE_2D,g.TEXTURE_MIN_FILTER,g.LINEAR_MIPMAP_LINEAR); g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_S,g.CLAMP_TO_EDGE); g.texParameteri(g.TEXTURE_2D,g.TEXTURE_WRAP_T,g.CLAMP_TO_EDGE);
  const u={}; for(const n of ['res','rect','T','day','part','ptr','cut']) u[n]=g.getUniformLocation(pr,n); g.uniform1f(u.part,part);
  return {cv,g,u};
};
export const PinusHero = {
  day:.5, ready:false,
  async init(hero, still){
    if(!gpu()) return false;
    const mq=matchMedia(PHONE), cut=()=>mq.matches?.56:1; const [skyC,landC] = hero.querySelectorAll('canvas'), imgs = hero.querySelectorAll('img.ridge');
    await Promise.all([...imgs].map(i => i.decode())); if(!imgs[1].naturalWidth) return false;
    let S,Lm; try{ S=make(skyC,imgs[0],0); Lm=S&&make(landC,imgs[1],1); }catch(e){ console.warn('Hero shader:',e.message); return false; } if(!S||!Lm) return false;
    const me=this, P={x:0,y:0,tx:0,ty:0}; let on=true, w=0,h=0, last=-1, slow=0, q=Math.min(devicePixelRatio||1,2);
    const fit = () => { w=hero.clientWidth; h=hero.clientHeight; const phone=mq.matches, W=phone?h*1.55:Math.max(w*1.08,h*1.08*1.55), x=phone?w*.2-W*.13:(w-W)/2, H=W*1305/2800, R=[x,h-H,W,H];
      for(const [o,k] of [[S,q*.6],[Lm,q]]){ o.cv.width=Math.round(w*k); o.cv.height=Math.round(h*k); o.g.viewport(0,0,o.cv.width,o.cv.height); o.g.uniform2f(o.u.res,o.cv.width,o.cv.height); o.g.uniform4f(o.u.rect,...R.map(v=>v*k)); o.g.uniform1f(o.u.cut,cut()); } last=-1; };
    const ss=(a,b,x)=>{x=Math.min(1,Math.max(0,(x-a)/(b-a)));return x*x*(3-2*x)}; let rest=false;
    const draw = t => { const d=me.day, clear=1-Math.max(1-ss(.10,.38,d),ss(.62,.80,d)*(1-ss(.84,.98,d)),ss(.84,.98,d)); hero.classList.toggle('off',clear<.86); landC.style.opacity=rest&&clear>.999?0:1; P.x+=(P.tx-P.x)*.05; P.y+=(P.ty-P.y)*.05; for(const o of [S,Lm]){ o.g.uniform1f(o.u.T,t); o.g.uniform1f(o.u.day,me.day); o.g.uniform2f(o.u.ptr,P.x,P.y); o.g.clear(o.g.COLOR_BUFFER_BIT); o.g.drawArrays(o.g.TRIANGLES,0,3); } };
    fit(); new ResizeObserver(()=>{ if(hero.clientWidth!==w||hero.clientHeight!==h){ fit(); draw(still?3:performance.now()/1000); } }).observe(hero);
    /* A device that stays slow even at the lowest sharpness gets a still view, redrawn only when the sun moves. Phones draw every second frame. */
    let prev=0, odd=0, was=-1; const small=innerWidth<=760; const loop = ms => { if(!on||rest) return; if(small&&me.day===was&&(odd^=1)){ requestAnimationFrame(loop); return; } was=me.day; const dt=ms-prev; prev=ms; if(dt>(small?42:25)&&dt<1500){ slow+=dt>90?5:1; if(slow>30){ slow=0; if(q>1.5){ q*=.75; fit(); } else { rest=true; draw(ms/1000); return; } } } else slow=Math.max(0,slow-1); draw(ms/1000); requestAnimationFrame(loop); };
    if(still) draw(3); else { new IntersectionObserver(([e])=>{ const was=on; on=e.isIntersecting; if(on&&!was&&!rest) requestAnimationFrame(loop); }).observe(hero); requestAnimationFrame(loop);
      if(matchMedia('(hover:hover)').matches) hero.addEventListener('pointermove',e=>{ P.tx=e.clientX/innerWidth*2-1; P.ty=e.clientY/innerHeight*2-1; }); }
    imgs[1].addEventListener('load',()=>{ Lm.g.pixelStorei(Lm.g.UNPACK_PREMULTIPLY_ALPHA_WEBGL,true); Lm.g.texImage2D(Lm.g.TEXTURE_2D,0,Lm.g.RGBA,Lm.g.RGBA,Lm.g.UNSIGNED_BYTE,imgs[1]); Lm.g.generateMipmap(Lm.g.TEXTURE_2D); fit(); draw(3); });
    for(const o of [S,Lm]) o.cv.addEventListener('webglcontextlost',()=>{ on=false; hero.classList.remove('gl'); });
    this.redraw = () => (still||rest) && draw(3); this.ready=true; hero.classList.add('gl'); return true;
  }
};

