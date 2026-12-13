/* JNPR Club · comportamiento único del sitio (13/12/2026) */
(()=>{const D=document,H=D.documentElement,$=(q,r=D)=>r.querySelector(q),A=(q,r=D)=>[...r.querySelectorAll(q)],rm=matchMedia('(prefers-reduced-motion:reduce)').matches,es=H.lang==='es',e=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/"/g,'&quot;');
const sh=$('#sh');if(sh){const f=()=>H.style.setProperty('--bar',Math.round(sh.getBoundingClientRect().height)+'px');f();addEventListener('resize',f)}
/* categoría activa a la vista, sin animar */
const ci=$('.ci');if(ci){const on=$('.on',ci),f=()=>ci.style.setProperty('--w',on.offsetWidth/2+4+'px');f();addEventListener('resize',f);D.fonts&&D.fonts.ready.then(f);let x0=null,mv=0;ci.addEventListener('dragstart',v=>v.preventDefault());ci.addEventListener('pointerdown',v=>{x0=v.clientX;mv=0});addEventListener('pointerup',v=>{if(x0===null)return;const d=v.clientX-x0;x0=null;if(Math.abs(d)>30){mv=1;location.href=$(d<0?'.cb .an':'.cb .ap').href}});ci.addEventListener('click',v=>{if(mv)v.preventDefault()},true)}
/* letrero: las palabras suben una por una y el asterisco gira */
A('.bd h2').forEach(h=>{h.innerHTML=h.textContent.trim().split(' ').map(w=>'<span class="w">'+w+'</span>').join(' ')+'<img src="/img/ast/chrome.webp" alt="" loading="lazy">';if(rm)return;let on=0;new IntersectionObserver(L=>L.forEach(x=>{if(x.isIntersecting&&!on){on=1;A('.w,img',h).forEach((w,k)=>w.animate([{opacity:0,translate:'0 90px'},{opacity:1,translate:'0 0'}],{duration:850,delay:k*90,easing:'cubic-bezier(.16,1,.3,1)',fill:'backwards'}))}else if(!x.isIntersecting&&x.boundingClientRect.top>innerHeight)on=0}),{rootMargin:'0px 0px -14% 0px'}).observe(h)});
/* entrada: aparece al llegar; solo se rearma cuando quedó muy por debajo de la pantalla */
if(!rm){const R=A('.kt .hd>*,.kt .s>h2,.sh2>*,.fx>*,.tc,.li>li,.pj .im2,.pj .tl,.pj dl div,.rl,.bd>div,.nx b,.ft .f1>*,.ft .f2>*').filter(x=>!x.closest('.vw'));R.forEach(x=>x.classList.add('rv'));
const io=new IntersectionObserver(L=>{let k=0;L.filter(x=>x.isIntersecting).forEach(x=>{const t=x.target;if(t.classList.contains('on'))return;t.style.setProperty('--d',Math.min(k++,5)*.07+'s');t.classList.add('on')})},{rootMargin:'0px 0px -6% 0px'});
const far=new IntersectionObserver(L=>L.forEach(x=>{if(!x.isIntersecting&&x.boundingClientRect.top>innerHeight*1.5)x.target.classList.remove('on')}),{rootMargin:'0px 0px 60% 0px'});R.forEach(x=>{io.observe(x);far.observe(x)});
/* carpetas: se empujan hacia arriba una tras otra al llegar, como las del inicio */
const PF=A('.pf').filter(x=>!x.closest('.vw'));let nx=0;const pio=new IntersectionObserver(L=>L.forEach(x=>{const t=x.target;if(x.isIntersecting){if(t._p)return;t._p=1;const n=performance.now(),d=Math.max(0,Math.min(nx-n,480));nx=n+d+150;t.animate([{translate:'0 0',easing:'cubic-bezier(.33,0,.2,1)'},{translate:'0 -32px',offset:.45,easing:'cubic-bezier(.45,0,.25,1)'},{translate:'0 0'}],{duration:1000,delay:d})}else if(x.boundingClientRect.top>innerHeight)t._p=0}),{rootMargin:'0px 0px -14% 0px'});PF.forEach(x=>pio.observe(x))}
/* fotos que cambian: la siguiente se carga y se decodifica antes de aparecer */
const V=new Set(),vi=new IntersectionObserver(L=>L.forEach(x=>x.isIntersecting?V.add(x.target):V.delete(x.target)),{threshold:.5});
A('.fd').forEach((b,k)=>{const S=A(':scope>.sl',b);if(S.length<2||rm)return;b._s=S;b._i=0;vi.observe(b)});
const prep=s=>Promise.all(A('img',s).map(i=>{if(i.dataset.src){i.src=i.dataset.src;i.removeAttribute('data-src')}return i.decode()}));
setInterval(()=>{if(D.hidden||H.classList.contains('no-sc'))return;const B=[...V].filter(b=>!b._w);B.forEach(b=>b._w=1);Promise.all(B.map(b=>prep(b._s[(b._i+1)%b._s.length]).then(()=>1,()=>0))).then(K=>B.forEach((b,q)=>{b._w=0;if(!K[q])return;const a=b._s[b._i];b._i=(b._i+1)%b._s.length;const n=b._s[b._i];A(':scope>.off',b).forEach(x=>x.classList.remove('off'));a.classList.remove('on');a.classList.add('off');n.classList.remove('off');n.classList.add('on')}))},2400);
/* adelanto: cuando la página ya cargó, trae las portadas de abajo una por una */
addEventListener('load',()=>setTimeout(async()=>{for(const i of A('.sl.on img[loading=lazy]')){i.loading='eager';await i.decode().catch(()=>{})}},600));
/* videos: solo los que se ven */
const pv=new IntersectionObserver(L=>L.forEach(x=>{const v=x.target;if(x.isIntersecting&&!H.classList.contains('no-sc')){if(v.dataset.src){v.src=v.dataset.src;v.removeAttribute('data-src')}v.muted=true;v.play().catch(()=>{})}else v.pause()}),{threshold:.45});const ld=new IntersectionObserver(L=>L.forEach(x=>{const v=x.target;if(x.isIntersecting&&v.dataset.src){v.preload='auto';v.src=v.dataset.src;v.removeAttribute('data-src');ld.unobserve(v)}}),{rootMargin:'500px 0px'});A('video[data-auto]').forEach(v=>{pv.observe(v);ld.observe(v)});addEventListener('touchend',()=>A('video[data-auto]').forEach(v=>{const r=v.getBoundingClientRect();if(v.paused&&v.src&&r.bottom>0&&r.top<innerHeight&&!H.classList.contains('no-sc'))v.play().catch(()=>{})}),{passive:true});
/* visor de proyecto y de reels; regresar lo cierra */
const G=$('#pgd'),P=G?JSON.parse(G.textContent):[];let w,y=0,own=false;
const shut=()=>{if(!w||w.hidden)return;A('video',w).forEach(v=>v.pause());w.hidden=true;w.innerHTML='';H.classList.remove('no-sc');scrollTo({top:y,behavior:'instant'});A('video[data-auto]').forEach(v=>{const r=v.getBoundingClientRect();if(r.bottom>0&&r.top<innerHeight)v.play().catch(()=>{})})};
const show=(h,c)=>{if(!w){w=D.createElement('div');w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');D.body.append(w)}y=scrollY;w.className='vw '+(c||'');w.innerHTML=h;w.hidden=false;w.scrollTop=0;rm||w.animate([{opacity:0,transform:'translateY(48px)'},{opacity:1,transform:'none'}],{duration:420,easing:'cubic-bezier(.22,1,.36,1)'});H.classList.add('no-sc');A('video[data-auto]').forEach(v=>v.pause());A('video',w).forEach(v=>v.play().catch(()=>{}))};
const pic=i=>i[3]?'<div class="ph"><img src="/'+i[0]+'" width="'+i[1]+'" height="'+i[2]+'" alt="" loading="lazy" decoding="async"></div>':'<img'+(i[1]/i[2]>1.6?' class="w"':'')+' src="/'+i[0]+'" width="'+i[1]+'" height="'+i[2]+'" alt="" loading="lazy" decoding="async">';
const open=(q,push)=>{if(push){history.pushState({vw:1},'','#'+q.s);own=true}
if(q.v)return show('<video src="/'+q.v+'" poster="/'+q.po+'" controls playsinline loop></video>','vv');
show('<div class="vh"><div><p class="kk">'+e(q.c)+'</p><h2 style="margin-top:8px">'+e(q.n)+'</h2></div><div class="vt">'+q.t.map(t=>'<p>'+e(t)+'</p>').join('')+(q.u?'<p><a class="go" style="display:inline-flex;align-items:center;min-height:44px;padding:0 24px;border-radius:999px;background:#F12009;color:#FFF;font:400 16px/1 MW,sans-serif;text-transform:uppercase;text-decoration:none" href="'+e(q.u)+'" target="_blank" rel="noopener">'+(es?'Ver la web':'Visit site')+'</a></p>':'')+'</div></div><div class="vi">'+(q.m?'<div class="mo w"><video muted loop playsinline autoplay poster="/video/webs/'+q.m+'.webp" src="/video/webs/'+q.m+'.mp4"></video></div>':'')+q.i.map(pic).join('')+'</div>'+(q.l?'<p class="leg">'+e(q.l)+'</p>':''))};
const close=()=>{if(own){own=false;history.back()}else{history.replaceState(null,'',location.pathname);shut()}};
A('[data-o]').forEach(b=>b.addEventListener('click',()=>open(P[+b.dataset.o],true)));
const hash=()=>{const q=P.find(x=>x.s===location.hash.slice(1));q?open(q,false):shut()};addEventListener('popstate',()=>{own=false;hash()});if(P.length&&location.hash)hash();
const bk=$('.sh-back');if(bk)bk.addEventListener('click',ev=>{if(w&&!w.hidden){ev.preventDefault();ev.stopImmediatePropagation();close()}},true);
addEventListener('keydown',ev=>{if(ev.key==='Escape'&&w&&!w.hidden)close()});

/* reproductor de Motion: 12 canales; el siguiente se trae antes de que lo pidas */
{const tv=$('.tv');if(tv){
 const v=$('.scr video'),cv=$('.scr canvas'),x=cv.getContext('2d'),sc=$('.scr'),B=A('.chl button'),D=B.map(b=>JSON.parse(b.dataset.v));
 let k=0,vis=false,pa=false,T;
 const sync=()=>{vis&&!pa&&!document.hidden&&!$('.vw:not([hidden])')?v.play().catch(()=>{}):v.pause()};
 const ruido=()=>{const m=x.createImageData(160,120);for(let i=0;i<m.data.length;i+=4){m.data[i]=m.data[i+1]=m.data[i+2]=Math.random()*255;m.data[i+3]=255}x.putImageData(m,0,0)};
 const tune=(i,mudo)=>{k=(i+D.length)%D.length;const d=D[k];if(!mudo&&!matchMedia('(prefers-reduced-motion:reduce)').matches){clearInterval(T);cv.classList.add('on');let f=0;T=setInterval(()=>{ruido();if(++f>6){clearInterval(T);cv.classList.remove('on')}},40)}
  v.poster='/'+d.p;v.preload='auto';v.src='/'+d.v.replace('video/','video/p/');sync();$('.scr .ch').textContent=String(k+1).padStart(2,'0');$('.nw b').textContent=d.n;$('.nw i').textContent=d.t;
  B.forEach((b,j)=>{b.classList.toggle('on',j===k);b.setAttribute('aria-pressed',j===k)});const L=$('.chl');if(L.scrollWidth>L.clientWidth)L.scrollTo({left:B[k].offsetLeft-24,behavior:mudo?'auto':'smooth'})};
 B.forEach((b,i)=>b.onclick=()=>tune(i));$('.kb.prev').onclick=()=>tune(k-1);$('.kb.next').onclick=()=>tune(k+1);$('.kb.play').onclick=()=>{pa=!pa;tv.classList.toggle('pa',pa);sync()};
 A('.kb,.scr button',tv).forEach(b=>{let t0=0;const off=()=>setTimeout(()=>b.classList.remove('pr'),Math.max(0,150-(performance.now()-t0)));b.addEventListener('pointerdown',()=>{t0=performance.now();b.classList.add('pr');navigator.vibrate&&navigator.vibrate(10)});['pointerup','pointercancel','pointerleave'].forEach(e=>b.addEventListener(e,off))});
 const son=q=>{v.muted=!q;sc.classList.toggle('snd',q);$('.spk').setAttribute('aria-pressed',q)};$('.spk').onclick=()=>son(v.muted);
 $('.ful').onclick=()=>{son(false);v.pause();$('.rl[data-o="'+k+'"]').click()};
 let sx=null;sc.addEventListener('touchstart',e=>sx=e.touches[0].clientX,{passive:true});sc.addEventListener('touchend',e=>{const d=e.changedTouches[0].clientX-sx;if(Math.abs(d)>40)tune(k+(d<0?1:-1))});
 new IntersectionObserver(([e])=>{vis=e.isIntersecting;if(!vis)son(false);sync()},{threshold:.35}).observe(tv);document.addEventListener('visibilitychange',sync);addEventListener('popstate',()=>setTimeout(sync,60));
 /* /motion/#casa-pacha llega a ese canal y deja la consola a la vista */
 const h=location.hash.slice(1),j=h?D.findIndex(d=>d.n.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^a-z0-9]+/g,'-')===h):-1;tune(Math.max(0,j),true);
 if(j>=0)addEventListener('load',()=>tv.scrollIntoView({block:'center',behavior:'instant'}))}}
})();
