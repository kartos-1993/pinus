/* Pinus Hotel home page. Content behaviour first (works without motion), then motion.
   The page arrives complete and still. If this file never loads, or the visitor prefers reduced
   motion, nothing is missing: photos, prices, phone and WhatsApp links are all plain HTML. */
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import Lenis from 'lenis';
import { PinusHero } from './hero';
import { PinusFog } from './fog';
import { gpu } from './gpu';

const track=(name,data)=>{try{window.gtag?.('event',name,data)}catch{}};

export function start(){
const $=i=>document.getElementById(i),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement,hover=matchMedia('(hover:hover)').matches;
/* On a very slow signal the visitor may already be reading further down. Then the layout is left alone. */
const still=root.classList.contains('calm')||scrollY>innerHeight*.5,opening=!still&&root.classList.contains('boot')&&getComputedStyle($('load')).visibility!=='hidden';
if(!still){root.classList.remove('still');$('rooms').classList.remove('swipe');$('days').classList.remove('flat')}
let bar=()=>{};const clamp=(a,b,v)=>Math.min(b,Math.max(a,v)),mix=(a,b,t)=>a+(b-a)*t;let lenis;
$('mo').onclick=()=>{try{localStorage.setItem('pinus-motion','on')}catch{}location.reload()};
$('gt').innerHTML=(n=>{let o='<path pathLength="1" d="M60 216V6"/>';for(let i=0;i<n;i++){const t=i/n,y=12+t*178,w=6+t*46,d=8+t*16;for(const s of[-1,1]){let p=`M60 ${y}Q${60+s*w*.55} ${y+d*.15} ${60+s*w} ${y+d}`;for(let k=1;k<5;k++){const u=k/5;p+=`M${60+s*w*u} ${y+d*u*u*.8+d*.1*u}l${s*(3+t*3)} ${6+t*7}`}o+=`<path pathLength="1" d="${p}"/>`}}return o})(17);
const to=id=>{const e=$(id.slice(1));if(!e)return;history.replaceState(null,'',id==='#top'?location.pathname:id);const t=e.closest('.pin')||e;lenis?lenis.scrollTo(t,{offset:id==='#top'?0:-10,duration:1.6,force:true}):t.scrollIntoView()};
const lock=v=>{root.classList.toggle('lk',!!v);lenis?.[v?'stop':'start']()};

/* ---- the sun dial ---- */
const sun=$('sun'),names=[[16,'Sunrise'],[38,'Morning'],[62,'Clear day'],[84,'Sunset'],[101,'Stars']];let touched=false;
const setSun=(v,say=true)=>{PinusHero.day=v/100;PinusHero.redraw?.();const t=clamp(.03,.97,v/100),x=(1-t)**2*14+2*t*(1-t)*150+t*t*286,y=(1-t)**2*72-2*t*(1-t)*34+t*t*72;for(const c of[$('sg'),$('sn')]){c.setAttribute('cx',x);c.setAttribute('cy',y)}$('sn').setAttribute('fill',v>86?'#e9eefc':'#ffe3a0');const n=names.find(q=>v<q[0])[1];sun.setAttribute('aria-valuetext',n);if(say&&touched)$('so').textContent=n};
sun.addEventListener('input',()=>{touched=true;sg.t=+sun.value;if(still)setSun(sg.v=sg.t);else pull()});
const sg={v:50,t:50,on:0};const pull=()=>{if(sg.on)return;sg.on=1;let p=performance.now();const go=n=>{const k=1-Math.exp(-(n-p)/110);p=n;sg.v+=(sg.t-sg.v)*k;if(Math.abs(sg.t-sg.v)<.05){sg.v=sg.t;sg.on=0}setSun(sg.v);if(sg.on)requestAnimationFrame(go)};requestAnimationFrame(go)};
const aim=v=>{touched=true;sg.t=clamp(0,100,v);sun.value=sg.t;if(still)setSun(sg.v=sg.t);else pull()};
{const dial=$('dial'),hero=$('hero');let g=null;
 // On the arc the sun comes to the finger; anywhere else on the view a sideways swipe moves it along
 hero.addEventListener('pointerdown',e=>{if(e.button||e.target.closest('a'))return;const arc=dial.contains(e.target);if(!arc&&e.pointerType==='mouse')return;g={id:e.pointerId,x:e.clientX,v:sg.t,arc};if(arc){const b=dial.getBoundingClientRect(),m=()=>(e.clientX-b.left-14)/(b.width-28)*100;aim(m());g.v=sg.t}});
 addEventListener('pointermove',e=>{if(!g||e.pointerId!==g.id)return;const d=e.clientX-g.x;if(g.arc)aim(g.v+d/(dial.offsetWidth-28)*100);else if(Math.abs(d)>8)aim(g.v+(d-Math.sign(d)*8)/innerWidth*85)});
 for(const n of['pointerup','pointercancel'])addEventListener(n,()=>g=null)}
setSun(50);

/* ---- rooms ---- */
const R=$$('.rm').map(a=>{const b=a.querySelector('button'),i=a.querySelector('img');return{el:a,fig:a.querySelector('figure'),img:i,name:b.dataset.r,n:+b.dataset.n,...JSON.parse(a.dataset.room),price:a.querySelector('b').textContent,b}});
const S={room:0,a:null,b:null,g:2,m:0};

/* ---- booking: stay, dates, guests, message ---- */
$('ch').onchange=e=>{S.room=+e.target.value;S.g=R[S.room].n;paint();track('choose_room',{room:R[S.room].name})};
const D=864e5,today=new Date();today.setHours(0,0,0,0);const T0=today.getTime(),iso=t=>{const d=new Date(t);return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate()},nights=()=>S.a&&S.b?Math.round((S.b-S.a)/D):0,long=t=>new Date(t).toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'});
const add=(t,n)=>{const d=new Date(t);d.setDate(d.getDate()+n);return d.getTime()};
let hov=null;
const month=o=>{const f=new Date(today.getFullYear(),today.getMonth()+S.m+o,1),n=new Date(f.getFullYear(),f.getMonth()+1,0).getDate();let h=`<section><h4>${f.toLocaleDateString('en-GB',{month:'long',year:'numeric'})}</h4><div class="gd">${['Su','Mo','Tu','We','Th','Fr','Sa'].map(d=>`<i>${d}</i>`).join('')}`;
  for(let d=1;d<=n;d++){const t=new Date(f.getFullYear(),f.getMonth(),d).getTime();h+=`<button type="button" data-t="${t}"${d===1?` style="grid-column:${f.getDay()+1}"`:''}${t<T0?' disabled':''} aria-label="${long(t)}">${d}</button>`}return h+'</div></section>'};
const calendar=()=>{$('cal').innerHTML=`<div class="nv"><p id="ct" aria-live="polite"></p><div><button type="button" class="hb" data-g="-1" aria-label="Earlier months"${S.m<1?' disabled':''}><svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 4l-8 8 8 8"/></svg></button><button type="button" class="hb" data-g="1" aria-label="Later months"${S.m>16?' disabled':''}><svg viewBox="0 0 24 24" width="22" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 4l8 8-8 8"/></svg></button></div></div>`+month(0)+month(1);range()};
const range=()=>{const e=S.b||(S.a&&hov>S.a?hov:null);$$('.gd button').forEach(b=>{const t=+b.dataset.t,a=t===S.a,z=t===e;b.className=[a&&'a',z&&'b',S.a&&e&&t>=S.a&&t<=e&&'in'].filter(Boolean).join(' ');b.setAttribute('aria-pressed',a||t===S.b)});
  $('ct').textContent=!S.a?'Choose the day you arrive':!S.b?'Now choose the day you leave':`${nights()} ${nights()>1?'nights':'night'} in the pines`};
$('cal').addEventListener('click',e=>{const g=e.target.closest('[data-g]'),b=e.target.closest('[data-t]');if(g){const d=+g.dataset.g;S.m+=d;calendar();$('cal').querySelector(`[data-g="${d}"]:not(:disabled)`)?.focus({preventScroll:true})}else if(b){const t=+b.dataset.t;if(!S.a||S.b||t<=S.a){S.a=t;S.b=null}else{S.b=t;track('choose_dates',{nights:nights()})}hov=null;range();say()}});
$('cal').addEventListener('pointerover',e=>{const b=e.target.closest('[data-t]:not(:disabled)');if(b&&S.a&&!S.b){hov=+b.dataset.t;range()}});
$('cal').addEventListener('keydown',e=>{const b=e.target.closest('[data-t]'),k={ArrowLeft:-1,ArrowRight:1,ArrowUp:-7,ArrowDown:7}[e.key];if(!b||!k)return;e.preventDefault();const t=add(+b.dataset.t,k);if(t<T0)return;const q=()=>{const x=$('cal').querySelector(`[data-t="${t}"]`);return x&&x.offsetParent?x:null};if(!q()){S.m+=Math.sign(k);S.m=Math.max(0,S.m);calendar()}q()?.focus({preventScroll:true})});
const parts={};const say=()=>{const r=R[S.room],n=nights(),dm=t=>{const d=new Date(t);return d.toLocaleDateString('en-GB',{weekday:'long'})+' '+d.toLocaleDateString('en-GB',{day:'numeric',month:'long'})},yr=t=>' '+new Date(t).getFullYear(),P={room:`the ${r.name}`,g:`${S.g} ${S.g>1?'guests':'guest'}`,d:n?`from ${dm(S.a)}${yr(S.a)===yr(S.b)?'':yr(S.a)} to ${dm(S.b)}${yr(S.b)} (${n} ${n>1?'nights':'night'})`:S.a?`arriving ${dm(S.a)}${yr(S.a)}`:''},M=k=>{const nw=parts[k]!==undefined&&parts[k]!==P[k];parts[k]=P[k];return `<mark${nw?' class="n"':''}>${P[k]}</mark>`};
  const h=`Hello Pinus Hotel, I’d like to book ${M('room')} for ${M('g')}${P.d?', '+M('d')+'. Is it available?':'. Which dates do you have free?'}`;$('m').innerHTML=h;$('b2').href=$('wa').href='https://wa.me/9779855088360?text='+encodeURIComponent($('m').textContent);bar()};
const paint=()=>{$$('#ch input').forEach((i,k)=>i.checked=k===S.room);$('gn').textContent=S.g;say()};
$('gm').onclick=()=>{S.g=Math.max(1,S.g-1);paint()};$('gp').onclick=()=>{S.g=Math.min(200,S.g+1);paint()};$('f').onsubmit=e=>e.preventDefault();
calendar();paint();

/* ---- menu ---- */
const menu=$('menu'),mi=$$('#menu .v img');let mc=false;
$('mb').onclick=()=>{menu.showModal();lock(1);if(still)return;gsap.fromTo(menu,{clipPath:'circle(0% at calc(100% - 80px) 38px)'},{clipPath:'circle(150% at calc(100% - 80px) 38px)',duration:.9,ease:'power3.inOut'});gsap.fromTo('#menu .l a',{y:70,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',stagger:.055,delay:.3,clearProps:'transform,opacity'})};
const shut=then=>{if(mc||!menu.open)return;const end=()=>{menu.close();mc=false;lock(0);then?.()};if(still)return end();mc=true;gsap.to(menu,{clipPath:'circle(0% at calc(100% - 80px) 38px)',duration:.55,ease:'power3.inOut',onComplete:end})};
menu.addEventListener('cancel',e=>{e.preventDefault();shut()});$('menu').querySelector('.x').onclick=()=>shut();
$$('#menu [data-v]').forEach(a=>a.onpointerenter=a.onfocus=()=>mi.forEach((m,k)=>m.classList.toggle('on',k===+a.dataset.v)));
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(!a)return;e.preventDefault();const h=a.getAttribute('href');menu.open?shut(()=>to(h)):to(h)});

/* ---- a room opens from its photograph to the full screen ---- */
const rd=$('rd'),rh=$('rh');let ri=0,busy=false,moved=0;
const fill=i=>{const r=R[i];ri=i;$('rt1').textContent=r.name;$('rpr').textContent=r.price;$('rli').innerHTML=r.list.map(x=>`<li>${x}</li>`).join('');pk=0;$('rth').innerHTML=r.photos.map((p,k)=>`<button type="button" data-k="${k}" aria-pressed="${!k}" aria-label="${p.alt}"><img src="${pic(p,240)}" alt=""></button>`).join('')};let pk=0;
const pic=(p,want)=>{const w=p.widths.find(x=>x>=want)||p.widths.at(-1);return `${p.src}-${w}.${ext()}`},ext=()=>/avif(\?|$)/.test(R[0].img.currentSrc)?'avif':'webp';
const shot=(i,k=0)=>{const m=new Image,p=R[i].photos[k];m.style.cssText=p.blur?`background:url("${p.blur}") center/cover`:'';m.src=k?pic(p,innerWidth*(innerWidth>820?.6:1)*Math.min(2,devicePixelRatio)):R[i].img.currentSrc||pic(p,1200);m.alt=p.alt;if(!k&&innerWidth>820){const big=new Image;big.src=pic(p,innerWidth*.6*Math.min(2,devicePixelRatio));big.decode().then(()=>{m.src=big.src},()=>{})}return m};
const home=()=>{const b=R[ri].fig.getBoundingClientRect(),W=innerWidth,H=innerHeight;return b.right<40||b.left>W-40||b.bottom<0||b.top>H?{left:W*.3,top:H*.35,width:W*.4,height:H*.3}:{left:b.left,top:b.top,width:b.width,height:b.height}};
const openRoom=i=>{if(busy||rd.open)return;fill(i);rh.replaceChildren(shot(i));rh.removeAttribute('style');rd.showModal();lock(1);track('view_room',{room:R[i].name});if(still)return;busy=true;const f=rh.getBoundingClientRect(),a=home();
  R[i].fig.style.visibility='hidden';gsap.timeline({onComplete(){busy=false;R[i].fig.style.visibility='';gsap.set(rh,{clearProps:'all'})}}).fromTo(rh,{...a,borderRadius:28},{left:f.left,top:f.top,width:f.width,height:f.height,borderRadius:0,duration:1,ease:'expo.inOut'},0).fromTo('#rd .bg',{opacity:0},{opacity:1,duration:.6},.2).fromTo('#rd .pn>*',{y:50,opacity:0},{y:0,opacity:1,duration:.8,ease:'power3.out',stagger:.07},.6).fromTo('#rx',{opacity:0},{opacity:1,duration:.4},.8)};
const closeRoom=then=>{if(busy||!rd.open)return;const end=()=>{rd.close();busy=false;gsap.set([rh,'#rd .bg','#rd .pn>*','#rx'],{clearProps:'all'});R[ri].fig.style.visibility='';lock(0);then?.();R[ri].b.focus({preventScroll:true})};if(still)return end();busy=true;const a=home(),f=rh.getBoundingClientRect();R[ri].fig.style.visibility='hidden';
  gsap.timeline({onComplete:end}).to('#rd .pn>*,#rx',{opacity:0,duration:.25},0).to('#rd .bg',{opacity:0,duration:.6},.25).fromTo(rh,{left:f.left,top:f.top,width:f.width,height:f.height,borderRadius:0},{...a,borderRadius:28,duration:.85,ease:'expo.inOut'},.05)};
R.forEach((r,i)=>{r.b.onclick=()=>openRoom(i);r.fig.onclick=()=>{if(moved<7)openRoom(i)}});
rd.addEventListener('cancel',e=>{e.preventDefault();closeRoom()});$('rx').onclick=()=>closeRoom();
const swap=(m,d,text)=>{if(still){rh.replaceChildren(m);return}busy=true;const old=rh.lastElementChild;rh.append(m);const side=d>0?'inset(0% 0% 0% 100%)':'inset(0% 100% 0% 0%)';gsap.to(old,{x:-60*d,duration:.8,ease:'expo.inOut'});gsap.fromTo(m,{clipPath:side,x:80*d},{clipPath:'inset(0% 0% 0% 0%)',x:0,duration:.8,ease:'expo.inOut',onComplete(){m.style.clipPath=m.style.transform='';rh.replaceChildren(m);busy=false}});if(text)gsap.fromTo('#rd .pn>*',{x:26*d,opacity:0},{x:0,opacity:1,duration:.5,ease:'power3.out',stagger:.04,delay:.22,clearProps:'transform,opacity'})};
const step2=d=>{if(busy)return;const i=(ri+d+R.length)%R.length;fill(i);swap(shot(i),d,true)};
$('rth').onclick=e=>{const b=e.target.closest('[data-k]');if(!b||busy)return;const k=+b.dataset.k;if(k===pk)return;const d=k>pk?1:-1;pk=k;$$('#rth button').forEach((x,n)=>x.setAttribute('aria-pressed',n===k));swap(shot(ri,k),d)};
$('rnx').onclick=()=>step2(1);
{let g=null;rh.addEventListener('pointerdown',e=>{if(!busy)g={x:e.clientX,y:e.clientY}});rh.addEventListener('pointermove',e=>{if(!g||busy||still)return;const x=e.clientX-g.x,y=Math.max(0,e.clientY-g.y);const i=rh.lastElementChild;if(i)i.style.transform=Math.abs(x)>y?`translateX(${x*.35}px) scale(1.04)`:`translateY(${y*.5}px)`});const end=e=>{if(!g)return;const x=e.clientX-g.x,y=e.clientY-g.y;g=null;const i=rh.lastElementChild;if(e.type==='pointerup'&&y>80&&y>Math.abs(x)){closeRoom();return}if(e.type==='pointerup'&&Math.abs(x)>50){step2(x<0?1:-1);return}if(i&&!still)gsap.to(i,{x:0,y:0,scale:1,duration:.5,ease:'power3.out',clearProps:'transform'})};rh.addEventListener('pointerup',end);rh.addEventListener('pointercancel',end)}
$('rb').onclick=()=>{track('choose_room',{room:R[ri].name});S.room=ri;S.g=R[ri].n;paint();closeRoom(()=>to('#book'))};

/* ---- header and booking bar ---- */
let ly=0,barT='';const pins=[$('rpin'),document.querySelector('.pin.d')];bar=()=>{const y=scrollY,H=innerHeight,h=$('hd'),b=$('book').getBoundingClientRect(),phone=innerWidth<=760,held=(phone||H<=520)&&pins.some(p=>{const q=p.getBoundingClientRect();return q.top<H*.35&&q.bottom>H*.65});
 h.classList.toggle('on',y>H*(still?.9:phone?1.5:1.7));if(Math.abs(y-ly)>6){h.classList.toggle('up',y>ly&&y>H*.3);ly=y}
 const pick=phone&&b.top<H*.5&&b.bottom>H&&S.a&&S.b&&$('wa').getBoundingClientRect().top>H-40,on=y>H*1.2&&!held&&(b.top>H*.75||pick),k=pick?`${nights()} ${nights()>1?'nights':'night'}, ${S.g} ${S.g>1?'guests':'guest'}`:'From Nrs 2,000';
 if(on&&k!==barT){barT=k;$('bt').textContent=k;$('b1').hidden=!!pick;$('b2').hidden=!pick}$('bar').classList.toggle('on',on)};addEventListener('scroll',bar,{passive:true});

/* ---- forest sound, made in the browser: wind through needles and a few birds ---- */
let ac,mg,birds;const forest=()=>{ac=new(self.AudioContext||webkitAudioContext);mg=ac.createGain();mg.gain.value=0;mg.connect(ac.destination);const n=ac.sampleRate*6,buf=ac.createBuffer(2,n,ac.sampleRate);for(let c=0;c<2;c++){const d=buf.getChannelData(c);let b0=0,b1=0,b2=0;for(let i=0;i<n;i++){const w=Math.random()*2-1;b0=.997*b0+w*.029;b1=.985*b1+w*.032;b2=.95*b2+w*.048;d[i]=(b0+b1+b2+w*.02)*1.1}for(let i=0;i<4000;i++){const k=i/4000;d[i]=d[i]*k+d[n-4000+i]*(1-k)}}
  for(const[f,q,g,s,a]of[[420,.5,.55,.07,.25],[1500,.6,.32,.11,.18],[4200,.7,.10,.17,.07]]){const o=ac.createBufferSource(),b=ac.createBiquadFilter(),v=ac.createGain(),l=ac.createOscillator(),lg=ac.createGain();o.buffer=buf;o.loop=true;o.loopEnd=(n-4000)/ac.sampleRate;b.type='bandpass';b.frequency.value=f;b.Q.value=q;v.gain.value=g;l.frequency.value=s;lg.gain.value=a;l.connect(lg).connect(v.gain);o.connect(b).connect(v).connect(mg);o.start(0,Math.random()*3);l.start()}
  const dl=ac.createDelay(1),fb=ac.createGain(),wet=ac.createGain();dl.delayTime.value=.27;fb.gain.value=.35;wet.gain.value=.35;dl.connect(fb).connect(dl);dl.connect(wet).connect(mg);
  const bird=()=>{const p=ac.createStereoPanner(),base=2300+Math.random()*1500,k=2+Math.random()*4|0,t0=ac.currentTime+.05;p.pan.value=Math.random()*1.6-.8;p.connect(mg);p.connect(dl);for(let i=0;i<k;i++){const o=ac.createOscillator(),g=ac.createGain(),t=t0+i*(.13+Math.random()*.05),f=base*(1+(i%2)*.18);o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*(1.12+Math.random()*.2),t+.05);o.frequency.exponentialRampToValueAtTime(f*.86,t+.11);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.exponentialRampToValueAtTime(.0004,t+.12);o.connect(g).connect(p);o.start(t);o.stop(t+.14)}birds=setTimeout(bird,2200+Math.random()*6500)};birds=setTimeout(bird,1200)};
$('snd').onclick=e=>{const b=$('snd'),on=b.getAttribute('aria-pressed')!=='true';b.setAttribute('aria-pressed',on);if(!ac&&on)forest();if(on)track('forest_sound');if(!ac)return;if(on)ac.resume();mg.gain.cancelScheduledValues(ac.currentTime);mg.gain.setTargetAtTime(on?.5:0,ac.currentTime,.6)};
document.addEventListener('visibilitychange',()=>{if(ac)document.hidden?ac.suspend():$('snd').getAttribute('aria-pressed')==='true'&&ac.resume()});

/* ---- misted window ---- */
const glass=$('glass'),hint=$('hint');let mist=null;const words=t=>hint.querySelector('b').textContent=t;words(hover?'Wipe the glass':'Wipe with your finger');
const tall=matchMedia('(max-width:760px)');if(tall.matches){glass.dataset.fx='.12';glass.dataset.fy='.62'}
{const v=$('view');v.decode().catch(()=>{}).then(()=>{try{mist=gpu()&&PinusFog.call({},glass,$('fog'),v,{still,onStart(){hint.classList.add('off')},onClear(){words('All clear');track('wipe_glass');hint.classList.add('ok');hint.classList.remove('off');setTimeout(()=>hint.classList.add('off'),2600)}})}catch(e){console.warn('Mist:',e.message)}if(!mist){$('fog').remove();hint.remove()}})}
tall.addEventListener('change',()=>location.reload());

/* The pine skyline is a background picture, so it is fetched only when the visitor gets near it */
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){$('days').classList.add('near');o.disconnect()}},{rootMargin:'1800px 0px'}).observe($('days'));

/* Fresh reviews from Google, when the hotel has switched them on (see README). Otherwise the words already on the page stay. */
let again=()=>{};
const reviews=async()=>{const r=await fetch('/api/reviews',{signal:AbortSignal.timeout(6000)});if(r.status!==200)return;const d=await r.json();if(!d.reviews?.length)return;
  const el=(t,o={},...k)=>{const e=Object.assign(document.createElement(t),o);e.append(...k);return e};
  const items=d.reviews.map(v=>{const pic=el('img',{src:v.photo,alt:'',width:56,height:56,loading:'lazy',referrerPolicy:'no-referrer'});pic.onerror=()=>pic.remove();
    const who=el('a',{href:v.profile,target:'_blank',rel:'noopener'},v.name),stars=el('span',{className:'sr'},'\u2605'.repeat(v.stars));stars.setAttribute('role','img');stars.setAttribute('aria-label',v.stars+' out of 5 stars');
    return el('li',{},el('blockquote',{},'\u201C'+v.text+'\u201D'),el('p',{className:'who'},pic,el('span',{},who,stars,el('small',{},v.when))))});
  $('mq').replaceChildren(...items);again();$('gs').textContent=d.rating;$('gc').textContent=d.count;$('gn2').textContent='Reviews from Google Maps, most relevant first'};
new IntersectionObserver((e,o)=>{if(e.some(x=>x.isIntersecting)){o.disconnect();if(!/claude/.test(location.hostname))reviews().catch(()=>{})}},{rootMargin:'1200px 0px'}).observe($('mq'));

const heroReady=PinusHero.init($('hero'),still).catch(()=>false);

if(still)root.classList.remove('boot');
else{
gsap.registerPlugin(ScrollTrigger);ScrollTrigger.config({ignoreMobileResize:true});const Q=gsap.utils.toArray,wide=innerWidth>760,ease=wide?.6:.3;
const hold=(p,o)=>({trigger:p,start:'top top',end:()=>'+='+Math.max(1,p.offsetHeight-p.querySelector('section').offsetHeight),scrub:ease,invalidateOnRefresh:true,...o});
lenis=new Lenis({lerp:.1});lenis.on('scroll',ScrollTrigger.update);gsap.ticker.add(t=>lenis.raf(t*1000));gsap.ticker.lagSmoothing(0);

/* Sunrise opening: the logo fills with real loading progress, then the sun and the name come up behind the ridge */
if(opening){gsap.set('#nmi',{'--in':52});gsap.set('#ld>*',{opacity:0,y:30});const imgs=$$('#hero img');let done=0;const step=()=>$('load').style.setProperty('--p',++done/(imgs.length+1));imgs.forEach(i=>i.decode().then(step,step));
Promise.race([Promise.all([heroReady,document.fonts.ready]),new Promise(r=>setTimeout(r,2500))]).then(()=>{step();$('load').style.setProperty('--p',1);const o={v:PinusHero.ready?6:50};setSun(o.v);sun.value=sg.v=sg.t=o.v;
  gsap.timeline({delay:wide?.3:.15}).to('#load',{clipPath:'inset(0% 0% 100% 0%)',duration:1.1,ease:'expo.inOut'}).set('#load',{display:'none'}).to('#nmi',{'--in':0,duration:wide?2.4:2,ease:'power3.out'},.6).to(o,{v:50,duration:wide?3.8:3.1,ease:'sine.inOut',onUpdate(){if(!touched){sun.value=sg.v=sg.t=o.v;setSun(o.v)}}},.8).to('#ld>*',{opacity:1,y:0,duration:1.1,ease:'power3.out',stagger:.1},wide?1.8:1.2)});
gsap.set('#load',{clipPath:'inset(0% 0% 0% 0%)',animation:'none'})}else root.classList.remove('boot');

/* The name: letters grow heavier near the pointer; it sinks behind the ridge on scroll */
if(hover){const L=$$('#nmi i').map(e=>({e,w:400,t:400}));$('hero').addEventListener('pointermove',e=>L.forEach(l=>{const b=l.e.getBoundingClientRect(),d=Math.hypot(e.clientX-(b.left+b.width/2),(e.clientY-(b.top+b.height/2))*.8);l.t=400+300*Math.max(0,1-d/(innerWidth*.22))}));$('hero').addEventListener('pointerleave',()=>L.forEach(l=>l.t=400));gsap.ticker.add(()=>L.forEach(l=>{if(Math.abs(l.t-l.w)>.6){l.w+=(l.t-l.w)*.09;l.e.style.setProperty('--w',Math.round(l.w))}}))}
gsap.timeline({scrollTrigger:hold($('hero').parentElement),defaults:{ease:'none'}}).fromTo('#ld',{autoAlpha:1,y:0},{autoAlpha:0,y:-40,duration:.18},0).fromTo('#nm',{y:0},{y:'50svh',duration:.8},0).to('#land',{scale:1.12,duration:1},0).to('.hero .f1',{opacity:.6,duration:.6},.25).to('#veil',{opacity:1,duration:.34,ease:'power1.in'},.62).to('.hero .scene',{opacity:0,duration:.02},.98);

/* Words light up; the pine draws itself */
const s=$('say');s.innerHTML=s.textContent.split(' ').map(w=>`<span>${w}</span>`).join(' ');
gsap.fromTo('#say span',{opacity:.1},{opacity:1,stagger:.1,ease:'none',scrollTrigger:{trigger:s,start:wide?'top 62%':'top 72%',end:wide?'bottom 48%':'bottom 52%',scrub:true}});
gsap.fromTo('#gt path',{strokeDasharray:1,strokeDashoffset:1},{strokeDashoffset:0,stagger:.05,ease:'none',scrollTrigger:{trigger:wide?'.air':'#gt',start:wide?'top 65%':'top 88%',end:wide?'bottom 70%':'bottom 72%',scrub:ease}});
$$('[data-split]').forEach(h=>{h.innerHTML=h.textContent.split(' ').map(w=>`<span style="display:inline-block;overflow:hidden;padding:.08em .04em .2em;margin:-.08em -.04em -.2em"><span style="display:inline-block">${w}</span></span>`).join(' ');gsap.from(h.querySelectorAll('span>span'),{yPercent:115,rotate:wide?5:3,duration:wide?1.15:.95,ease:'power4.out',stagger:wide?.07:.045,scrollTrigger:h.closest('#grow')?{trigger:'#grow',start:wide?'top 10%':'top 34%'}:{trigger:h,start:'top 88%'}})});
Q('[data-up]').forEach(e=>gsap.from(e,{y:wide?46:30,opacity:0,duration:wide?1.1:.8,ease:'power3.out',scrollTrigger:{trigger:e,start:'top 92%'}}));
gsap.timeline({scrollTrigger:{trigger:'#grow',start:wide?'top 70%':'top 82%',end:wide?'bottom bottom':'top 8%',scrub:ease}}).fromTo('#gr',{clipPath:wide?'inset(16% 34% 0% 34% round 400px 400px 0px 0px)':'inset(9% 13% 0% 13% round 400px 400px 0px 0px)'},{clipPath:'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',ease:'none'}).fromTo('#gr img',{scale:1.3},{scale:1,ease:'none'},0);
Q('[data-cut]').forEach(f=>{gsap.fromTo(f,{clipPath:'inset(100% 0% 0% 0% round 28px)'},{clipPath:'inset(0% 0% 0% 0% round 28px)',duration:wide?1.5:1.1,ease:'power4.inOut',scrollTrigger:{trigger:f,start:wide?'top 82%':'top 86%'}});gsap.fromTo(f.querySelector('img'),{yPercent:-14},{yPercent:0,ease:'none',scrollTrigger:{trigger:f,start:'top bottom',end:'bottom top',scrub:true}})});
/* One soft wipe shows the gesture, then the glass belongs to the guest */
ScrollTrigger.create({trigger:glass,start:wide?'top 45%':'top 38%',once:true,onEnter(){if(!mist)return;const[w,h]=mist.size(),o={t:0};mist.demo=true;gsap.to(o,{t:1,duration:wide?2.2:1.9,ease:'sine.inOut',onUpdate(){if(!mist.demo)return;const a=o.t;mist.move(w*(wide?mix(.14,.62,a):.5-.34*Math.cos(a*Math.PI*2.0)),h*(wide?.42+.2*Math.sin(a*Math.PI*3):mix(.26,.5,a)))},onComplete(){if(mist.demo){mist.demo=false;mist.up();hint.classList.remove('off')}}})}});

/* Rooms: the green opens like a door, photographs lean with scroll speed, drag works too */
const rail=$('rail'),rpin=$('rpin'),rooms=$('rooms'),intro=$('ri'),rv=$('rv'),mm=gsap.matchMedia();
gsap.fromTo(rooms,{clipPath:wide?'inset(0% 5% 0% 5% round 60px 60px 0px 0px)':'inset(0% 3% 0% 3% round 34px 34px 0px 0px)'},{clipPath:'inset(0% 0% 0% 0% round 0px 0px 0px 0px)',ease:'none',scrollTrigger:{trigger:rpin,start:'top bottom',end:'top top',scrub:true}});
mm.add('(min-width:761px)',()=>{rail.prepend(intro);const dist=()=>Math.max(1,rail.scrollWidth-innerWidth),size=()=>rpin.style.height=rooms.offsetHeight+dist()+'px';size();ScrollTrigger.addEventListener('refreshInit',size);
 const tw=gsap.to(rail,{x:()=>-dist(),ease:'none',scrollTrigger:hold(rpin,{onUpdate(t){$('rp').style.setProperty('--p',t.progress);let k=0;R.forEach((r,i)=>{if(r.el.getBoundingClientRect().left<innerWidth*.55)k=i});$('rn').textContent=`Room ${k+1} of 4`}})});
 Q('.rm figure img').forEach(i=>gsap.fromTo(i,{xPercent:-7},{xPercent:7,ease:'none',scrollTrigger:{trigger:i.closest('.rm'),containerAnimation:tw,start:'left right',end:'right left',scrub:true}}));
 const fo=e=>{if(e.target.matches('button:focus-visible')&&!busy){const st=tw.scrollTrigger,r=e.target.closest('.rm');rooms.scrollLeft=0;lenis.scrollTo(st.start+Math.min(dist(),Math.max(0,r.offsetLeft-innerWidth*.1)))}};
 let dg=null;const pd=e=>{moved=0;if(e.pointerType==='mouse'&&!e.button)dg={x:e.clientX,s:lenis.scroll}},pm=e=>{if(!dg)return;const d=e.clientX-dg.x;moved=Math.max(moved,Math.abs(d));if(moved>6){rail.classList.add('drag');const t=tw.scrollTrigger;lenis.scrollTo(clamp(t.start+1,t.end-1,dg.s-d*1.25),{lerp:.18})}},pu=()=>{dg=null;rail.classList.remove('drag')},ds=e=>e.preventDefault();
 rail.addEventListener('focusin',fo);rail.addEventListener('dragstart',ds);rail.addEventListener('pointerdown',pd);addEventListener('pointermove',pm);addEventListener('pointerup',pu);
 return()=>{rooms.prepend(intro);rpin.style.height='';ScrollTrigger.removeEventListener('refreshInit',size);rail.removeEventListener('focusin',fo);rail.removeEventListener('dragstart',ds);rail.removeEventListener('pointerdown',pd);removeEventListener('pointermove',pm);removeEventListener('pointerup',pu)}});
/* Phones: one card at a time. Scrolling down glides to the next card and rests on it; a sideways swipe does the same */
mm.add('(max-width:760px)',()=>{rooms.classList.add('ph');const N=R.length,LEAD=.1,MOVE=.40,REST=.13,END=.16,total=LEAD+(N-1)*MOVE+(N-2)*REST+END,stops=[LEAD/2];rpin.style.height=`calc(100lvh + ${Math.round(total*100)}svh)`;
 const X=i=>(innerWidth-R[i].el.offsetWidth)/2-R[i].el.offsetLeft,ds=$$('#dt i'),drag={x:0};let cur=0;
 const tl=gsap.timeline({scrollTrigger:hold(rpin,{onUpdate(t){const p=t.progress*total;let k=0;for(let i=1;i<N;i++)if(p>=stops[i]-REST/2-MOVE/2)k=i;cur=k;ds.forEach((d,i)=>d.style.setProperty('--p',clamp(0,1,i?(p-(stops[i]-REST/2-MOVE))/MOVE:1)))}})});
 let t=LEAD;for(let i=1;i<N;i++){tl.fromTo(rail,{x:()=>X(i-1)},{x:()=>X(i),duration:MOVE,ease:'power2.inOut',immediateRender:i===1},t);t+=MOVE;stops.push(t+REST/2);t+=REST}tl.set({},{},total);ds[0].style.setProperty('--p',1);
 const im=R.map(r=>r.img),W=()=>R.map(r=>r.el.offsetLeft+r.el.offsetWidth/2);let mid=W();const re=()=>mid=W();ScrollTrigger.addEventListener('refresh',re);let was='';
 const tick=()=>{const b=rpin.getBoundingClientRect();if(b.top>innerHeight||b.bottom<0)return;const x=+gsap.getProperty(rail,'x')+drag.x,key=x.toFixed(1);if(key===was)return;was=key;rv.style.transform=`translate3d(${drag.x}px,0,0)`;R.forEach((r,i)=>{const c=(mid[i]+x-innerWidth/2)/innerWidth,k=Math.min(1,Math.abs(c));r.el.style.transform=`scale(${1-.07*k})`;r.el.style.opacity=1-.5*k;im[i].style.transform=`translate3d(${clamp(-1,1,c)*-9}%,0,0)`})};gsap.ticker.add(tick);
 let g=null;const pd=e=>{moved=0;if(!busy)g={x:e.clientX,t:e.timeStamp,id:e.pointerId}},pm=e=>{if(!g||e.pointerId!==g.id)return;const d=e.clientX-g.x;moved=Math.max(moved,Math.abs(d));const edge=(cur===0&&d>0)||(cur===N-1&&d<0);gsap.killTweensOf(drag);drag.x=edge?d*.28:d*.9},pu=e=>{if(!g||e.pointerId!==g.id)return;const d=e.clientX-g.x,v=d/Math.max(1,e.timeStamp-g.t);g=null;const go=e.type==='pointerup'&&(Math.abs(d)>46||Math.abs(v)>.35)&&moved>12?-Math.sign(d):0,k=clamp(0,N-1,cur+go),st=tl.scrollTrigger;if(go&&k!==cur)setTimeout(()=>lenis.scrollTo(st.start+(st.end-st.start)*stops[k]/total,{duration:.7,easing:u=>1-Math.pow(1-u,3),force:true}),20);/* after touchend, or Lenis cancels it */gsap.to(drag,{x:0,duration:go?.75:.5,ease:'power3.out'})},nd=e=>e.preventDefault();
 rail.addEventListener('pointerdown',pd);addEventListener('pointermove',pm);addEventListener('pointerup',pu);addEventListener('pointercancel',pu);rail.addEventListener('dragstart',nd);
 const fo=e=>{const i=R.findIndex(r=>r.el.contains(e.target));if(i>=0&&e.target.matches(':focus-visible')&&!busy&&i!==cur){const st=tl.scrollTrigger;rooms.scrollLeft=0;lenis.scrollTo(st.start+(st.end-st.start)*stops[i]/total)}};rail.addEventListener('focusin',fo);
 return()=>{gsap.ticker.remove(tick);ScrollTrigger.removeEventListener('refresh',re);rooms.classList.remove('ph');rpin.style.height='';rv.style.transform='';R.forEach((r,i)=>{r.el.style.transform=r.el.style.opacity=im[i].style.transform=''});rail.removeEventListener('pointerdown',pd);removeEventListener('pointermove',pm);removeEventListener('pointerup',pu);removeEventListener('pointercancel',pu);rail.removeEventListener('focusin',fo);rail.removeEventListener('dragstart',nd)}});
const lean=hover?gsap.quickTo('.rm figure','skewX',{duration:.6,ease:'power3'}):()=>{};

/* One day: morning walk, dusk, fire */
const A=Q('.tx article'),I=Q('.fr img');gsap.set(A.slice(1),{opacity:0,y:60});gsap.set('.sky.e,.sky.n',{opacity:0});gsap.set(I.slice(1),{clipPath:'inset(100% 0% 0% 0%)'});
let night=0;const T=gsap.timeline({scrollTrigger:hold($('days').parentElement,{onUpdate:x=>night=Math.max(0,(x.progress-.35)/.35)}),defaults:{ease:'none'}});
[1,2].forEach(k=>{const p=k===1?.6:2;T.to(A[k-1],{opacity:0,y:-60,duration:.35},p).to(k===1?'.sky.e':'.sky.n',{opacity:1,duration:.8},p).to(I[k],{clipPath:'inset(0% 0% 0% 0%)',duration:.7,ease:'power2.inOut'},p).fromTo(I[k],{scale:1.25},{scale:1,duration:.9},p).to(A[k],{opacity:1,y:0,duration:.35},p+.26)});T.fromTo('.days .edge.nt',{opacity:0},{opacity:.42,duration:.8},.6).to('.days .edge.nt',{opacity:1,duration:.8},2);T.to({},{duration:.45});
if(wide)gsap.fromTo('.days .edge.m',{backgroundPositionX:'0px'},{backgroundPositionX:'-160px',ease:'none',scrollTrigger:{trigger:$('days').parentElement,start:'top bottom',end:'bottom top',scrub:true}});

/* The road up: the line draws, the dot drives, the altitude climbs */
$$('.here svg').forEach(v=>{const rt=v.querySelector('.rl'),len=rt.getTotalLength(),c=v.querySelector('.rc'),tl=v.classList.contains('tall'),alt=v.querySelector('.ra')||$('alt');gsap.fromTo(rt,{strokeDashoffset:1},{strokeDashoffset:0,ease:'none',scrollTrigger:{trigger:v,start:tl?'top 68%':'top 80%',end:tl?'bottom 66%':'bottom 50%',scrub:ease},onUpdate(){const p=this.progress(),q=rt.getPointAtLength(len*p);c.setAttribute('cx',q.x);c.setAttribute('cy',q.y);c.setAttribute('r',p>0&&p<.985?(tl?13:10):0);if(v.getClientRects().length)alt.textContent=Math.round(mix(1400,2000,p)).toLocaleString('en-GB')+' m'}});
 gsap.from(v.querySelector('.re'),{scale:0,transformOrigin:'50% 50%',duration:.8,ease:'back.out(3)',scrollTrigger:{trigger:v,start:tl?'bottom 68%':'bottom 52%'}})});
gsap.from('#fn',{yPercent:75,ease:'none',scrollTrigger:{trigger:'footer',start:'top 60%',end:'bottom bottom',scrub:.4}});

/* Guest words drift, and run faster in the direction you scroll */
const mq=$('mq'),twice=()=>$$('li',mq).forEach(l=>{const c=l.cloneNode(true);c.ariaHidden='true';c.querySelectorAll('a').forEach(a=>a.tabIndex=-1);mq.append(c)});twice();again=twice;let mx=0,ms=1,hd=0,mon=0,mg=null,mv=0;new IntersectionObserver(([e])=>mon=e.isIntersecting).observe(mq);mq.onpointerenter=()=>hd=1;mq.onpointerleave=()=>hd=0;
mq.addEventListener('pointerdown',e=>{mg={x:e.clientX,id:e.pointerId};mv=0});addEventListener('pointermove',e=>{if(!mg||e.pointerId!==mg.id)return;mv=e.clientX-mg.x;mx+=mv;mg.x=e.clientX});for(const n of['pointerup','pointercancel'])addEventListener(n,()=>{if(mg){mg=null;ms=clamp(-26,26,-mv*1.1)}});
gsap.ticker.add((t,dt)=>{const v=clamp(-60,60,lenis.velocity||0);lean(clamp(-5,5,v*-.09));if(!mon)return;ms+=((mg||(hd&&hover)?0:1)+v*.35-ms)*.08;const w=mq.scrollWidth/2;mx=((mx-ms*dt*.055)%w-w)%w;mq.style.transform=`translate3d(${mx}px,0,0)`});

/* Pointer: a label over things you can use, and buttons that lean towards you */
if(hover){const c=$('cur'),X=gsap.quickTo(c,'x',{duration:.35,ease:'power3'}),Y=gsap.quickTo(c,'y',{duration:.35,ease:'power3'});let k=null;addEventListener('pointermove',e=>{X(e.clientX);Y(e.clientY);const n=e.target.closest?.('[data-cur]');if(n!==k){k=n;if(n)c.textContent=n.dataset.cur;gsap.to(c,{scale:n?1:0,duration:.4,ease:n?'back.out(1.8)':'power3.out'})}});document.addEventListener('pointerleave',()=>{k=null;gsap.to(c,{scale:0,duration:.3})});
 $$('.btn').forEach(b=>{b.addEventListener('pointermove',e=>{const r=b.getBoundingClientRect();gsap.to(b,{x:(e.clientX-r.left-r.width/2)*.18,y:(e.clientY-r.top-r.height/2)*.28,duration:.4,ease:'power3.out'})});b.addEventListener('pointerleave',()=>gsap.to(b,{x:0,y:0,duration:.8,ease:'elastic.out(1,.4)'}))})}

/* Fireflies by night */
const field=(cv,N,stp)=>{const x=cv.getContext('2d');let on=0,w,h,P;const rs=()=>{w=cv.width=cv.offsetWidth;h=cv.height=cv.offsetHeight};rs();addEventListener('resize',rs);P=Array.from({length:N},()=>({x:Math.random(),y:Math.random(),s:Math.random(),a:Math.random()*6.3}));const go=t=>{if(!on)return;x.clearRect(0,0,w,h);P.forEach(p=>stp(x,p,t/1000,w,h));requestAnimationFrame(go)};new IntersectionObserver(([e])=>{const was=on;on=e.isIntersecting;if(on&&!was){rs();requestAnimationFrame(go)}}).observe(cv)};
field($('fly'),wide?60:30,(x,p,t,w,h)=>{const k=Math.min(1,night)*Math.max(0,Math.sin(t*(.6+p.s)+p.a*3));if(k<.02)return;const X=(p.x+Math.sin(t*.18+p.a)*.05)*w,Y=(.3+p.y*.68+Math.cos(t*.23+p.a*2)*.04)*h,r=3+p.s*7,g=x.createRadialGradient(X,Y,0,X,Y,r);g.addColorStop(0,`rgba(255,236,160,${k})`);g.addColorStop(.25,`rgba(239,202,116,${k*.6})`);g.addColorStop(1,'rgba(239,202,116,0)');x.fillStyle=g;x.fillRect(X-r,Y-r,r*2,r*2)});
if(document.readyState!=='complete')addEventListener('load',()=>ScrollTrigger.refresh());document.fonts?.ready.then(()=>ScrollTrigger.refresh());
}
/* Arrived by a link to one part of the page */
if(location.hash.length>1)requestAnimationFrame(()=>{const e=$(location.hash.slice(1)),t=e?.closest('.pin')||e;if(t)lenis?lenis.scrollTo(t,{offset:-10,immediate:true,force:true}):t.scrollIntoView()});
root.classList.add('ready');
}
