/* 22/12: tira de especialidades. Avanza sola, se detiene con el mouse o el foco, y se arrastra con el mouse, el dedo o el trackpad */
(()=>{const e=document.querySelector('.esp');if(!e||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const t=e.querySelector('.esp-t'),u=t.firstElementChild,mouse=matchMedia('(hover:hover)').matches;
let w=0,x=0,v=0,last=0,raf=0,vis=false,over=false,foco=false,drag=null,moved=false;
const base=()=>innerWidth<761?-36:-48,mide=()=>{w=u.getBoundingClientRect().width},pinta=()=>{if(!w)return;x%=w;if(x>0)x-=w;t.style.transform='translate3d('+x+'px,0,0)'};
const paso=n=>{raf=0;if(!vis)return;const d=Math.min(.05,(n-last)/1000||0);last=n;if(!drag){v+=((over||foco?0:base())-v)*(1-Math.exp(-d*4));x+=v*d;pinta()}raf=requestAnimationFrame(paso)};
const anda=()=>{if(!raf&&vis){last=performance.now();raf=requestAnimationFrame(paso)}};
mide();v=base();e.classList.add('js');pinta();addEventListener('resize',()=>{mide();pinta()});document.fonts&&document.fonts.ready.then(()=>{mide();pinta()});
new IntersectionObserver(([i])=>{vis=i.isIntersecting;anda()}).observe(e);
if(mouse){e.addEventListener('mouseenter',()=>over=true);e.addEventListener('mouseleave',()=>over=false)}
e.addEventListener('focusin',ev=>{if(!ev.target.matches(':focus-visible'))return;foco=true;const r=ev.target.getBoundingClientRect();if(r.left<24||r.right>innerWidth-24){x-=r.left-24;v=0;pinta()}});e.addEventListener('focusout',()=>foco=false);
e.addEventListener('pointerdown',ev=>{if(ev.button)return;drag={id:ev.pointerId,px:ev.clientX,sx:ev.clientX,t:performance.now()};moved=false;v=0});
addEventListener('pointermove',ev=>{if(!drag||ev.pointerId!==drag.id)return;const n=performance.now(),dx=ev.clientX-drag.px;if(!moved&&Math.abs(ev.clientX-drag.sx)<6)return;moved=true;x+=dx;v=.6*v+.4*dx/Math.max(.008,(n-drag.t)/1000);drag.px=ev.clientX;drag.t=n;pinta()});
const suelta=ev=>{if(!drag||ev.pointerId!==drag.id)return;if(performance.now()-drag.t>90)v=0;v=Math.max(-2400,Math.min(2400,v));drag=null};addEventListener('pointerup',suelta);addEventListener('pointercancel',suelta);
e.addEventListener('click',ev=>{if(moved){ev.preventDefault();ev.stopPropagation();moved=false}},true);
e.addEventListener('wheel',ev=>{if(Math.abs(ev.deltaX)<=Math.abs(ev.deltaY))return;ev.preventDefault();x-=ev.deltaX;v=0;pinta()},{passive:false})})();
