/* JNPR Club · comportamiento de todas las páginas: menú, regreso, toque y barra de los visores (13/12/2026) */
(()=>{const D=document,H=D.documentElement,sh=D.getElementById('sh');
/* menú */
if(sh){const b=sh.querySelector('.sh-btn'),n=sh.querySelector('nav');[...n.children].forEach((a,i)=>a.style.setProperty('--i',i));
const s=o=>{if(o){const r=b.getBoundingClientRect();n.style.setProperty('--mx',r.left+r.width/2+'px');n.scrollTop=0}sh.classList.toggle('open',o);H.classList.toggle('sh-lock',o);b.setAttribute('aria-expanded',o)};
b.addEventListener('click',()=>s(!sh.classList.contains('open')));n.addEventListener('click',e=>e.target.closest('a')&&s(false));addEventListener('keydown',e=>{if(e.key==='Escape'&&sh.classList.contains('open'))s(false)});
/* con el menú abierto, la página de atrás no se mueve */
D.addEventListener('touchmove',e=>{if(H.classList.contains('sh-lock')&&!(e.target.closest('#shnav')&&n.scrollHeight>n.clientHeight+1))e.preventDefault()},{passive:false})}
/* la flecha regresa a la página anterior si vienes de JNPR */
const bk=D.querySelector('.sh-back');if(bk&&!bk.hidden)bk.addEventListener('click',e=>{if(!e.defaultPrevented&&D.referrer.indexOf(location.origin)===0&&history.length>1){e.preventDefault();history.back()}});
/* iPhone: los botones se hunden al tocarlos, y la página siguiente se empieza a traer en cuanto pones el dedo */
D.addEventListener('touchstart',e=>{const a=e.target.closest&&e.target.closest('a[href]');if(!a||a.origin!==location.origin||a.pathname===location.pathname||a.hasAttribute('download')||a._f)return;a._f=1;fetch(a.href,{priority:'low'}).catch(()=>{})},{passive:true});
/* otros sitios, siempre en otra pestaña */
D.addEventListener('click',e=>{const a=e.target.closest('a[href^="http"]');if(a&&a.host!==location.host&&!a.target){a.target='_blank';a.rel='noopener'}},true)})();
