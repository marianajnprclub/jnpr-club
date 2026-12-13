/* Inicio: un solo sistema de entradas (13/12/2026, noche). Nada depende del alto de la ventana: en iPhone cambia al esconderse la barra de Safari */
(()=>{const D=document,A=(q,r=D)=>[...r.querySelectorAll(q)];if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const run=()=>{const E='cubic-bezier(.22,1,.36,1)';
/* 1. textos, números e imágenes: suben una vez al llegar; se rearman solo cuando quedaron muy abajo */
const R=A('#o1 .ch-h>*,#o1 .ch-h~*,#nv .cases>article.cs .cs-t>*,#nv .cases>article.cs .cs-m,#nv .cases>article.cs .cs-go,#nv .cases>article.cs .tv,#nv .fr-h,#o2>.nin>.ch-h>*,#o5 .ch-h>*,#o5 .wm,#o5 .ct,#clients .ctag-h,#clients .groups>*,#cai .ch-h>*,#cai .tlc,#cai .cgo,#tools .ch-h>*,#o4>.nslot,#gallery>a,#o6>.nslot,#clients>.cmarq,#clients>.c-all,#services>.motion-title').filter(e=>!e.closest('.dw-p'));
const S=new Set(R);const L=R.filter(e=>{for(let p=e.parentElement;p;p=p.parentElement)if(S.has(p))return false;return true});
L.forEach(e=>{if(e.getBoundingClientRect().top>innerHeight)e.classList.add('e0')});
const io=new IntersectionObserver(X=>{let k=0;X.filter(x=>x.isIntersecting).forEach(x=>{const t=x.target;if(!t.classList.contains('e0'))return;t.classList.remove('e0');t.animate([{opacity:0,translate:'0 40px'},{opacity:1,translate:'0 0'}],{duration:800,delay:Math.min(k++,5)*80,easing:E,fill:'backwards'})})},{rootMargin:'0px 0px -8% 0px'});
const far=new IntersectionObserver(X=>X.forEach(x=>{if(!x.isIntersecting&&x.boundingClientRect.top>innerHeight*1.8)x.target.classList.add('e0')}),{rootMargin:'0px 0px 80% 0px'});
L.forEach(e=>{io.observe(e);far.observe(e)});
/* 2. carpetas, grandes y chicas: el mismo brinquito al asomarse, una tras otra */
let nx=0;const pu=new IntersectionObserver(X=>X.forEach(x=>{const t=x.target;if(x.isIntersecting){if(t._p)return;t._p=1;const n=performance.now(),d=Math.max(0,Math.min(nx-n,700));nx=n+d+150;t.animate([{translate:'0 0',easing:'cubic-bezier(.33,0,.2,1)'},{translate:'0 -24px',offset:.42,easing:'cubic-bezier(.45,0,.25,1)'},{translate:'0 0'}],{duration:900,delay:d})}else if(x.boundingClientRect.top>innerHeight*1.2)t._p=0}),{rootMargin:'0px 0px -16% 0px'});
A('#nv .cases>article.cs,#nv .fw').forEach(f=>pu.observe(f))};
D.readyState==='loading'?addEventListener('DOMContentLoaded',run):run()})();
