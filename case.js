/* Casos: visor, reproductor, carruseles y entradas (12/12/2026) */
(()=>{const es=document.documentElement.lang==='es',$=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],pad=n=>String(n).padStart(2,'0'),root=$('.cp');if(!root)return;
// imagenes al visor: cada seccion es una lista
$$('.sec,.ch',root).forEach(s=>{const b=$$('.op',s);b.forEach((x,k)=>x.addEventListener('click',()=>window.vvFull&&vvFull(b.filter(y=>y.offsetParent).map(y=>{const i=$('img',y);return{s:y.dataset.full||i.currentSrc||i.src,t:y.dataset.t||'',k:y.dataset.k||''}}),b.filter(y=>y.offsetParent).indexOf(x))))});
// carruseles
const reset=t=>t.scrollTo({left:0,behavior:'instant'});
$$('.cr',root).forEach(c=>{const t=$('.tk',c),it=[...t.children],d=document.createElement('div');d.className='ct';d.innerHTML='<span></span><span class="ln"><i></i></span><button type="button" class="pb" aria-label="'+(es?'Anterior':'Previous')+'"></button><button type="button" class="pb nx" aria-label="'+(es?'Siguiente':'Next')+'"></button>';c.append(d);
const [p,n]=$$('button',d),x0=()=>it[0].offsetLeft,end=()=>t.scrollLeft+t.clientWidth>=t.scrollWidth-4,cur=()=>{if(t.scrollLeft<4)return 0;if(end())return it.length-1;let k=0;it.forEach((e,i)=>{if(e.offsetLeft-x0()<=t.scrollLeft+8)k=i});return k};
const f=()=>{if(!t.clientWidth)return;const k=cur();d.firstChild.textContent=pad(k+1)+' / '+pad(it.length);$('i',d).style.width=(k+1)/it.length*100+'%';p.disabled=t.scrollLeft<4;n.disabled=end()};
const go=v=>{const k=Math.max(0,Math.min(it.length-1,cur()+v));t.scrollTo({left:it[k].offsetLeft-x0(),behavior:'smooth'})};p.onclick=()=>go(-1);n.onclick=()=>go(1);t.addEventListener('scroll',()=>requestAnimationFrame(f),{passive:true});addEventListener('resize',f);c._f=f;f();
new IntersectionObserver(([x])=>{if(!x.isIntersecting&&c._in)reset(t);c._in=x.isIntersecting}).observe(c)});
$$('.sg button',root).forEach(b=>b.onclick=()=>{$$('button',b.parentNode).forEach(x=>x.setAttribute('aria-selected',x===b));$$('.fu',root).forEach(f=>{f.hidden=f.dataset.f!==b.dataset.f;$$('video',f).forEach(v=>v.pause());reset($('.tk',f));f._f()})});
// reproductor
const I={pl:'<svg viewBox="0 0 24 24"><path d="M7 5l12 7-12 7z"/></svg>',pa:'<svg viewBox="0 0 24 24"><path d="M8 5v14M16 5v14"/></svg>',on:'<svg viewBox="0 0 24 24"><path d="M4 9.5v5h3.5L12 18V6L7.500 9.500zM15.500 9a4 4 0 010 6M18 6.500a8 8 0 010 11"/></svg>',of:'<svg viewBox="0 0 24 24"><path d="M4 9.500v5h3.500L12 18V6L7.500 9.500zM16 9.500l5 5M21 9.500l-5 5"/></svg>',fs:'<svg viewBox="0 0 24 24"><path d="M9 4H4v5M15 4h5v5M9 20H4v-5M15 20h5v-5"/></svg>'};
const T=s=>isFinite(s)?Math.floor(s/60)+':'+pad(Math.floor(s%60)):'0:00';
$$('video[data-pl]',root).forEach(v=>{const w=document.createElement('div');w.className='pl';w.style.setProperty('--a',v.dataset.pl);v.before(w);w.append(v);v.controls=false;v.removeAttribute('controls');
const mute=v.hasAttribute('data-mute');w.insertAdjacentHTML('beforeend','<button type="button" class="bp" aria-label="'+(es?'Reproducir':'Play')+'"></button><div class="pu"><button type="button" aria-label="'+(es?'Reproducir':'Play')+'">'+I.pl+'</button><span class="tm">0:00</span><span class="sp"></span>'+(mute?'<span></span>':'<button type="button" aria-label="'+(es?'Activar sonido':'Sound')+'">'+I.on+'</button>')+'<button type="button" aria-label="'+(es?'Pantalla completa':'Full screen')+'">'+I.fs+'</button><input type="range" min="0" max="1000" value="0" aria-label="Time"></div>');
const u=$('.pu',w),[pp]=$$('button',u),snd=mute?null:$$('button',u)[1],fs=$$('button',u).pop(),r=$('input',u),tm=$('.tm',u);let h;
const wake=()=>{w.classList.remove('idle');clearTimeout(h);if(!v.paused)h=setTimeout(()=>w.classList.add('idle'),2200)},tg=()=>v.paused?v.play().catch(()=>{}):v.pause();
$('.bp',w).onclick=tg;pp.onclick=tg;v.onclick=()=>{if(w.classList.contains('idle')&&matchMedia('(hover:none)').matches)wake();else tg()};w.addEventListener('pointermove',wake);
v.addEventListener('play',()=>{$$('video',root).forEach(o=>{if(o!==v)o.pause()});w.classList.add('run','was');pp.innerHTML=I.pa;pp.setAttribute('aria-label',es?'Pausa':'Pause');wake()});
v.addEventListener('pause',()=>{w.classList.remove('run');pp.innerHTML=I.pl;pp.setAttribute('aria-label',es?'Reproducir':'Play');wake()});
const t=()=>{const d=v.duration||0;tm.textContent=T(v.currentTime)+' / '+T(d);if(d&&!r._d){r.value=v.currentTime/d*1000}r.style.setProperty('--p',(r.value/10)+'%')};v.addEventListener('timeupdate',t);v.addEventListener('loadedmetadata',t);
r.addEventListener('input',()=>{r._d=1;if(v.duration)v.currentTime=r.value/1000*v.duration;t();wake()});r.addEventListener('change',()=>{r._d=0});
if(snd)snd.onclick=()=>{v.muted=!v.muted;snd.innerHTML=v.muted?I.of:I.on;wake()};
fs.onclick=()=>{const D=document;if(D.fullscreenElement||D.webkitFullscreenElement)(D.exitFullscreen||D.webkitExitFullscreen).call(D);else if(w.requestFullscreen)w.requestFullscreen().catch(()=>{});else if(w.webkitRequestFullscreen)w.webkitRequestFullscreen();else if(v.webkitEnterFullscreen)v.webkitEnterFullscreen()};
new IntersectionObserver(([x])=>{if(!x.isIntersecting&&!v.paused)v.pause()}).observe(w)});
// entradas, siempre
if(!matchMedia('(prefers-reduced-motion:reduce)').matches&&window.IntersectionObserver){const E=$$('.ch .no,.ch h1,.ch .cat,.ch .ld,.sec>h2,.sec .hd>*,.two>*,.gl .op,.fg>*,.cr,.sg,.hw>div,.qt,.sec>.pl,.sec>.tx,.nxt b,#mag',root).filter(e=>!e.parentElement.closest('.rv'));
const o=new IntersectionObserver(es=>es.filter(x=>x.isIntersecting&&x.target.classList.contains('rv')&&!x.target.classList.contains('rv-in')).forEach((x,k)=>{x.target.style.setProperty('--rd',Math.min(k,3)*40+'ms');x.target.classList.add('rv-in')}),{rootMargin:'0px 0px 80px 0px'}),q=new IntersectionObserver(es=>es.forEach(x=>{if(!x.isIntersecting)x.target.classList.add('rv')}),{rootMargin:'140px 0px'});
E.forEach(e=>{e.classList.add('rv');e.addEventListener('animationend',ev=>{if(ev.target===e)e.classList.remove('rv','rv-in')});o.observe(e);q.observe(e)})}
})();
