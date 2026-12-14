/* JNPR Club · proyectos en escritorio: ficha con texto, slider y footer (14/12/2026) */
(()=>{const D=document,R=D.documentElement,es=R.lang==='es',rm=matchMedia('(prefers-reduced-motion:reduce)').matches,pc=()=>innerWidth>=900,p2=n=>String(n).padStart(2,'0');
const ic=d=>'<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="'+(d<0?'M15 6l-6 6 6 6':'M9 6l6 6-6 6')+'"/></svg>';
/* slider: todas las piezas a la misma altura; avanza solo hasta que lo tocas */
window.jnSl=box=>{const it=[...box.children];if(it.length<2){box.classList.add('uno');return}
const t=D.createElement('div');t.className='pst';t.append(...it);t.tabIndex=0;const c=D.createElement('div');c.className='psc';
c.innerHTML='<i><b></b></i><span></span><button type="button" aria-label="'+(es?'Anterior':'Previous')+'">'+ic(-1)+'</button><button type="button" aria-label="'+(es?'Siguiente':'Next')+'">'+ic(1)+'</button>';
box.classList.add('psl');box.append(t,c);const max=()=>t.scrollWidth-t.clientWidth,x=k=>Math.min(it[k].offsetLeft-it[0].offsetLeft,max());let k=0,T=0,f=0;
const pinta=()=>{c.querySelector('span').textContent=p2(k+1)+' / '+p2(it.length);c.querySelector('b').style.width=(k+1)/it.length*100+'%'};
const cabe=()=>{c.hidden=max()<8};
const go=d=>{const m=max();let n=k+d;if(d>0&&t.scrollLeft>=m-4)n=0;else if(d<0&&k===0)n=it.length-1;n=(n+it.length)%it.length;k=n;t.scrollTo({left:x(n),behavior:rm?'instant':'smooth'});pinta();f=Date.now()+700};
t.addEventListener('scroll',()=>{if(Date.now()<f)return;const s=t.scrollLeft;k=s>=max()-4?it.length-1:Math.max(0,it.findLastIndex((e,j)=>x(j)<=s+24));pinta()},{passive:true});
const para=()=>{clearInterval(T);T=-1};const[a,b]=c.querySelectorAll('button');a.onclick=()=>{para();go(-1)};b.onclick=()=>{para();go(1)};['pointerdown','wheel','keydown'].forEach(e=>t.addEventListener(e,para,{passive:true}));
it.forEach(e=>{const i=e.matches('img')?e:e.querySelector('img');i&&!i.complete&&i.addEventListener('load',cabe)});pinta();requestAnimationFrame(cabe);
if(!rm)T=setInterval(()=>{if(!t.isConnected)return clearInterval(T);const r=t.getBoundingClientRect();if(!D.hidden&&!t.matches(':hover')&&r.top<innerHeight*.8&&r.bottom>80&&max()>8&&!D.querySelector('#mvv.on'))go(1)},3400)};
/* carpetas de categoria: las capturas pasan al slider */
window.jnVi=w=>{if(!pc())return;const v=w.querySelector('.vi');if(!v)return;const r=[...v.children].filter(e=>!e.matches('.mo'));if(!r.length)return;const g=D.createElement('div');g.className='pjg';g.append(...r);v.after(g);const mon=v.children.length;if(!mon)v.remove();
if(r.length>8)g.classList.add('mil');else if(r.length>1)jnSl(g);else if(!mon)w.classList.add('solo');else g.classList.add('uno')};
/* proyectos del portafolio y del inicio */
let w,last,vio;const vid=/\.mp4(\?|$)/,esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const shut=()=>{if(w.hidden)return;w.hidden=true;w.innerHTML='<button type="button" class="pj-x">x</button>';w.firstChild.onclick=shut;R.style.overflow='';R.style.paddingRight='';vio&&vio.disconnect();last&&last.focus&&last.focus({preventScroll:true})};
window.vvProj=d=>{if(!pc()||!window.vvFull)return false;const L=d.i.map(s=>{const v=s.startsWith('v:')?s.slice(2):vid.test(s)?s:'';const q=v&&D.querySelector('video[src="'+v+'"],video[data-src="'+v+'"]');return v?{v,s:q&&q.poster||'',t:d.t}:{s,t:d.t}});
if(!w){w=D.createElement('div');w.id='pjv';w.setAttribute('role','dialog');w.setAttribute('aria-modal','true');D.body.append(w)}last=D.activeElement;
const a=j=>'--a:'+(d.a&&d.a[j]||1.2);
w.className=L.length===1?'solo':'';w.setAttribute('aria-label',d.t);
w.innerHTML='<button type="button" class="pj-x">x</button><div class="pjh"><div>'+(d.g?'<p class="kk">'+esc(d.g)+'</p>':'')+'<h2>'+esc(d.t)+'</h2></div><div class="pjt">'+(d.x?[].concat(d.x).map(p=>'<p>'+esc(p)+'</p>').join(''):'')+(d.u?'<a href="'+esc(d.u)+'" target="_blank" rel="noopener">'+(es?'Ver la web':'Visit site')+'</a>':'')+'</div></div><div class="pjg">'+L.map((x,j)=>'<button type="button" class="pji" style="'+a(j)+'" aria-label="'+(es?'Ver en grande ':'View larger ')+(j+1)+'">'+(x.v?'<video src="'+x.v+'#t=0.1"'+(x.s?' poster="'+x.s+'"':'')+' muted loop playsinline preload="metadata"></video>':'<img src="'+x.s+'" alt="" decoding="async"'+(j>3?' loading="lazy"':'')+'>')+'</button>').join('')+'</div>';
w.firstChild.onclick=shut;const g=w.querySelector('.pjg');[...g.children].forEach((b,j)=>b.addEventListener('click',()=>vvFull(L,j)));
if(L.length>8)g.classList.add('mil');else jnSl(g);
const F=D.querySelector('footer.ft');if(F){const k=F.cloneNode(true);k.removeAttribute('id');const t=k.querySelector('[data-top]');if(t)t.onclick=e=>{e.stopPropagation();w.scrollTo({top:0,behavior:'smooth'})};w.append(k)}
const sb=innerWidth-R.clientWidth;w.hidden=false;w.scrollTop=0;R.style.overflow='hidden';if(sb>0)R.style.paddingRight=sb+'px';
if(!rm)w.animate([{opacity:0},{opacity:1}],{duration:220,easing:'ease-out'});
vio=new IntersectionObserver(X=>X.forEach(x=>x.isIntersecting?x.target.play().catch(()=>{}):x.target.pause()),{threshold:.5});w.querySelectorAll('video').forEach(v=>vio.observe(v));return true};
addEventListener('keydown',e=>{if(e.key==='Escape'&&w&&!w.hidden&&!D.querySelector('#mvv.on'))shut()});
})();
