/* Inicio: un solo sistema de entradas (13/12/2026, noche). Nada depende del alto de la ventana: en iPhone cambia al esconderse la barra de Safari */
(()=>{const D=document,A=(q,r=D)=>[...r.querySelectorAll(q)];if(!window.IntersectionObserver||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const nv=performance.getEntriesByType('navigation')[0];let quieto=!!nv&&nv.type==='back_forward';
const run=()=>{const E='cubic-bezier(.22,1,.36,1)';
/* 1. textos, números e imágenes: suben una vez al llegar; se rearman solo cuando quedaron muy abajo */
const R=A('#o1 .ch-h>*,#o1 .ch-h~*,#nv .cases>article.cs .cs-t>*,#nv .cases>article.cs .cs-m,#nv .cases>article.cs .cs-go,#nv .cases>article.cs .tv,#nv .fr-h,#o2>.nin>.ch-h>*,#o5 .ch-h>*,#o5 .wm,#o5 .ct,#clients .ctag-h,#clients .groups>*,#cai .ch-h>*,#cai .tlc,#cai .cgo,#tools .ch-h>*,#o4>.nslot,#gallery>a,#clients>.cmarq,#clients>.c-all,#services>.motion-title').filter(e=>!e.closest('.dw-p'));
const S=new Set(R);const L=R.filter(e=>{for(let p=e.parentElement;p;p=p.parentElement)if(S.has(p))return false;return true});
const arma=()=>L.forEach(e=>{if(e.getBoundingClientRect().top>innerHeight)e.classList.add('e0')});if(quieto){const ya=()=>{if(!quieto)return;quieto=false;arma()};['wheel','touchmove','keydown','pointerdown'].forEach(t=>addEventListener(t,ya,{once:true,passive:true}));setTimeout(ya,2500)}else arma();
const io=new IntersectionObserver(X=>{let k=0;X.filter(x=>x.isIntersecting).forEach(x=>{const t=x.target;if(!t.classList.contains('e0'))return;t.classList.remove('e0');if(!quieto)t.animate([{opacity:0,translate:'0 24px'},{opacity:1,translate:'0 0'}],{duration:420,delay:Math.min(k++,3)*40,easing:E,fill:'backwards'})})},{rootMargin:'0px 0px 0px 0px'});
const far=new IntersectionObserver(X=>X.forEach(x=>{if(!x.isIntersecting&&!quieto)x.target.classList.add("e0")}),{rootMargin:'0px 0px 80% 0px'});
L.forEach(e=>{io.observe(e);far.observe(e)});
/* 2. carpetas, grandes y chicas: el mismo brinquito al asomarse, una tras otra */
let nx=0;const pu=new IntersectionObserver(X=>X.forEach(x=>{const t=x.target;if(x.isIntersecting){if(t._p)return;t._p=1;if(quieto)return;const n=performance.now(),d=Math.max(0,Math.min(nx-n,240));nx=n+d+60;t.animate([{translate:'0 0',easing:'cubic-bezier(.33,0,.2,1)'},{translate:'0 -24px',offset:.42,easing:'cubic-bezier(.45,0,.25,1)'},{translate:'0 0'}],{duration:520,delay:d})}else t._p=0}),{rootMargin:'0px 0px -16% 0px'});
A('#nv .cases>article.cs,#nv .fw').forEach(f=>pu.observe(f))
/* 3. capítulos 01–05: cada sección entra completa de lado, alternando izquierda y derecha */
const BK=A('.ch-h>.no').map(n=>{const b=n.closest('.nin')||n.closest('section');return b&&b.parentElement.id==='o5'?b.parentElement:b}).filter((b,i,a)=>b&&a.indexOf(b)===i);
const cbg=e=>{let n=e;while(n){const c=getComputedStyle(n).backgroundColor;if(c!=='rgba(0, 0, 0, 0)')return c;n=n.parentElement}return''};BK.forEach((b,i)=>{const o=getComputedStyle(b).backgroundColor;b._k=o!=='rgba(0, 0, 0, 0)'&&o!==cbg(b.parentElement)?[...b.children]:[b];b._dx=i%2?1:-1;if(b.getBoundingClientRect().top>innerHeight)b._arm=1});
const bio=new IntersectionObserver(X=>X.forEach(x=>{const b=x.target;if(x.isIntersecting){if(!b._arm)return;b._arm=0;if(!quieto)b._k.forEach(t=>t.animate([{opacity:0,transform:'translateX('+(b._dx*Math.min(120,innerWidth*.2))+'px)'},{opacity:1,transform:'none'}],{duration:480,easing:E,fill:'backwards'}))}else if(x.boundingClientRect.top>0)b._arm=1}),{rootMargin:"0px 0px 0px 0px",threshold:0});
BK.forEach(b=>bio.observe(b));
};
D.readyState==='loading'?addEventListener('DOMContentLoaded',run):run()})();
