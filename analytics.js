/* Google Analytics 4 with a cookie notice (Spain: analytics cookies need consent).
   Nothing loads until the visitor accepts. Paste the Measurement ID below to switch it on. */
(() => {
  const GTM_ID = ''; // optional: Tag Manager container (GTM-M5ZQJSB9 not found in her accounts)
  const GA_ID = 'G-1FST6VRM2T'; // GA4 stream "JNPR Club web"
  const CLARITY_ID = 'zgkhjttm84'; // 20/11: Microsoft Clarity project ID (clarity.microsoft.com → Settings → Overview). Loads only after consent.
  // 30/11: GoatCounter counts every visit without cookies (no consent needed): page, referrer, country, device and utm_campaign.
  if (!window.goatcounter && !/^\/samenight/.test(location.pathname)) { const g = document.createElement('script'); g.async = true; g.src = 'https://gc.zgo.at/count.js'; g.dataset.goatcounter = 'https://jnprclub.goatcounter.com/count'; document.head.appendChild(g); }
  if (!GTM_ID && !GA_ID) return;
  const KEY = 'jnpr-consent', es = (document.documentElement.lang || '').startsWith('es');
  let on = false;
  const load = () => {
    if (on) return; on = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { dataLayer.push(arguments); };
    gtag('consent', 'default', { analytics_storage: 'granted', ad_storage: 'denied', ad_user_data: 'denied', ad_personalization: 'denied' });
    gtag('js', new Date());
    const s = document.createElement('script'); s.async = true;
    if (GTM_ID) { dataLayer.push({ 'gtm.start': Date.now(), event: 'gtm.js' }); s.src = 'https://www.googletagmanager.com/gtm.js?id=' + GTM_ID; }
    else { gtag('config', GA_ID); s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID; }
    document.head.appendChild(s);
    if (CLARITY_ID) { (function (c, l, a, r, i, t, y) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(window, document, 'clarity', 'script', CLARITY_ID); }
  };
  const track = (name, params) => { if (!on) return; if (GTM_ID) dataLayer.push(Object.assign({ event: name }, params || {})); else if (window.gtag) gtag('event', name, params || {}); };
  window.jnprTrack = track;

  // Clicks worth knowing about
  document.addEventListener('click', e => {
    const a = e.target.closest('a, button'); if (!a) return;
    const t = (a.textContent || '').trim().slice(0, 40), h = a.getAttribute('href') || '';
    if (/(^|\/)(work|portafolio)\/?$/.test(h)) track('portfolio_click', { label: t, page: location.pathname });
    else if (a.matches('.chromecta, .cta, .go') || /hire=web|Hire me|Contrátame|Quiero mi web|La quiero|Hablemos|Get your site|Consigue tu web/i.test(t + h)) track('cta_click', { label: t, page: location.pathname });
    else if (/\.pdf$/i.test(h)) track('cv_download', { label: t });
    else if (/linkedin\.com/i.test(h)) track('linkedin_click');
    else if (/^https?:/i.test(h) && !h.includes(location.host)) track('outbound_click', { url: h });
    else if (a.classList.contains('lang-sw')) track('language_switch', { to: t });
  }, true);
  // Did they reach the projects section on the home? (once per visit)
  const wk = document.getElementById('work');
  if (wk && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting) && on) { track('projects_seen', { page: location.pathname }); io.disconnect(); } }, { threshold: .25 }); io.observe(wk); }
  // Form sent (the contact sheet shows .done when it succeeds)
  const done = document.querySelector('#sheet .done');
  if (done) new MutationObserver(() => { if (!done.hidden) track('form_sent', { page: location.pathname }); }).observe(done, { attributes: true, attributeFilter: ['hidden'] });

  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  window.jnprCookies = () => { document.querySelector('.cookie-note')?.remove(); note(); }; // 11/11: footer link reopens the choice
  if (saved === 'yes') load();
  if (saved) return;
  note();
  function note() {

  const b = document.createElement('div');
  b.className = 'cookie-note'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', es ? 'Cookies' : 'Cookies');
  b.innerHTML = `<div class="ck-h"><img src="/img/ast/chrome.webp" alt="" width="30" height="30"><b>${es ? '¿Cookies?' : 'Cookies?'}</b></div><p>${es ? 'Solo para analítica.' : 'Only for analytics.'}</p>
    <div class="ck-b"><button type="button" data-c="no">${es ? 'No' : 'No'}</button><button type="button" data-c="yes">${es ? 'Aceptar' : 'Accept'}</button></div>`;
  const st = document.createElement('style');
  // 16/11: compact one-line bar, bottom right, so it never covers the projects or the portfolio button
  st.textContent = `.cookie-note{position:fixed;right:16px;bottom:16px;z-index:9999;display:flex;align-items:center;gap:14px;background:#FCFCFC;color:#222;border-radius:99px;padding:8px 8px 8px 12px;box-shadow:0 30px 60px -30px rgb(0 0 0/.35),0 6px 18px rgb(0 0 0/.08);font:13px/1.2 'MN',system-ui,sans-serif;white-space:nowrap}
.cookie-note .ck-h{display:flex;align-items:center;gap:8px;margin:0;padding:0;min-height:0;position:static;background:none}.cookie-note .ck-h img{width:24px;height:auto;animation:ck-spin 9s linear infinite;filter:drop-shadow(0 3px 5px rgb(0 0 0/.22))}.cookie-note .ck-h b{font-family:'MW',system-ui,sans-serif;text-transform:uppercase;letter-spacing:.08em;font-size:12px;color:#F12009;font-weight:400}@keyframes ck-spin{to{transform:rotate(360deg)}}@media (prefers-reduced-motion:reduce){.cookie-note .ck-h img{animation:none}}.cookie-note{animation:ck-in .5s cubic-bezier(.2,1.4,.4,1) both}@keyframes ck-in{from{opacity:0;transform:translateY(16px) scale(.96)}}.cookie-note p{margin:0}.cookie-note .ck-b{display:flex;gap:6px}
.cookie-note button{all:unset;cursor:pointer;font-family:'MW',system-ui,sans-serif;text-transform:uppercase;letter-spacing:.14em;font-size:12px;padding:12px 16px;border-radius:99px;background:#F12009;color:#FCFCFC}
.cookie-note button[data-c="no"]{background:#FCFCFC;color:#F12009;box-shadow:inset 0 0 0 1.5px #F12009}
.cookie-note button:focus-visible{outline:2px solid #F12009;outline-offset:2px}
@media (max-width:520px){.cookie-note{right:12px;bottom:12px;left:auto}.cookie-note p{display:none}}
@media (min-width:1024px){.cookie-note{flex-direction:column;align-items:stretch;white-space:normal;width:200px;border-radius:24px;padding:16px;gap:10px;text-align:center}.cookie-note .ck-h{justify-content:center}.cookie-note p{margin:0}.cookie-note .ck-b{display:flex;gap:8px}.cookie-note .ck-b button{flex:1;text-align:center}}
@media (min-width:1024px) and (max-width:1120px){body.cookie-open .story>*{padding-right:72px}}`; // 28/11: on desktop a narrow card that fits in the right margin, clear of the text
  st.textContent += `body.cookie-open:not(:has(footer.sf,.contact)){padding-bottom:calc(var(--cookie-h,56px) + 32px)}body.cookie-open footer.sf,body.cookie-open .contact{padding-bottom:calc(var(--cookie-h,56px) + 64px)!important}body.cookie-open .chromecta{bottom:calc(var(--cookie-h,56px) + 28px)!important}`; // 28/11: page ends clear of the bar; the floating Hire me sits above it
  document.head.appendChild(st); document.body.appendChild(b);
  const fit = () => document.body.style.setProperty('--cookie-h', b.offsetHeight + 'px'); fit(); addEventListener('resize', fit);
  document.body.classList.add('cookie-open');
  b.addEventListener('click', e => {
    const c = e.target.closest('button'); if (!c) return;
    try { localStorage.setItem(KEY, c.dataset.c); } catch (err) {}
    if (c.dataset.c === 'yes') load();
    else document.cookie.split(';').map(x => x.split('=')[0].trim()).filter(n => /^(_ga|_clck|_clsk)/.test(n)).forEach(n => { ['', '; domain=' + location.hostname.replace(/^www\./, ''), '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(d => { document.cookie = n + '=; Max-Age=0; path=/' + d; }); }); // 11/11: declining removes Analytics cookies
    b.remove(); document.body.classList.remove('cookie-open'); removeEventListener('resize', fit);
  });
  }
})();

/* 05/12: haptics only on the chrome pieces (TV keys, walkman keys, Game Boy, silver pills).
   Android vibrates; iOS 18+ Safari ticks via a hidden switch. A 60 ms throttle avoids double ticks. */
window.jnprHaptic = window.jnprHaptic || (() => {
  let l, t = 0;
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  return (ms = 10) => {
    const now = Date.now(); if (now - t < 60) return; t = now;
    try {
      if (!ios && navigator.vibrate) { navigator.vibrate(ms); return; }
      if (!ios) return;
      if (!l) {
        l = document.createElement('label'); l.setAttribute('aria-hidden', 'true');
        l.style.cssText = 'position:fixed;left:-99px;top:0;width:1px;height:1px;overflow:hidden;opacity:0;pointer-events:none';
        const i = document.createElement('input'); i.type = 'checkbox'; i.setAttribute('switch', ''); i.tabIndex = -1;
        l.append(i); document.body.append(l);
      }
      l.click();
    } catch (e) {}
  };
})();
const CHROME = '.wkey,.kb,.scrfs,.ml-b,.chromecta,.wel-more,#dpad,.z';
/* iOS only lets the switch tick inside a real tap (touchend / pointerup), not on pointerdown */
['pointerdown', 'pointerup'].forEach(type => document.addEventListener(type, e => {
  const ios = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  if (type !== (ios ? 'pointerup' : 'pointerdown')) return;
  if (e.pointerType === 'mouse' || !e.target.closest) return;
  const el = e.target.closest('a,button,[role=button],' + CHROME);
  if (!el) return;
  if (el.matches(CHROME) || /pill-silver|chrome/.test(getComputedStyle(el).backgroundImage)) window.jnprHaptic(8);
}, { capture: true, passive: true }));

/* 05/12: on iPhone the page background shows under Safari's see-through bottom bar as a blue strip.
   Keep the page background equal to whatever section is at the bottom of the screen. */
(() => {
  const R = document.documentElement; let q = 0, last = '';
  const paint = () => {
    q = 0;
    let c = '';
    for (const hit of document.elementsFromPoint(innerWidth / 2, innerHeight - 2)) {
      let el = hit, fixed = false, col = '';
      while (el && el !== R) { const st = getComputedStyle(el); if (st.position === 'fixed') { fixed = true; break; } if (!col) { const b = st.backgroundColor; if (b && b !== 'transparent' && !/rgba\(.*,\s*0\)$/.test(b)) col = b; } el = el.parentElement; }
      if (!fixed && col) { c = col; break; } // skip the cookie note, Hire me and the menu: they float over the page
    }
    if (c && c !== last) { last = c; R.style.setProperty('background', c, 'important'); }
  };
  const go = () => { if (!q) q = requestAnimationFrame(paint); };
  addEventListener('scroll', go, { passive: true }); addEventListener('resize', go);
  if (document.readyState !== 'loading') go(); else addEventListener('DOMContentLoaded', go);
})();

/* 05/12: the menus scroll on short phone screens; iOS hides scrollbars, so draw one on the right while the menu is open */
(() => {
  const bars = new Map();
  const hide = document.createElement('style');
  hide.textContent = 'html.sh-lock .cookie-note,body.mnav-open .cookie-note{visibility:hidden}.jsbar{position:fixed;right:6px;width:3px;border-radius:3px;background:rgb(252 252 252 / .28);z-index:2147483001;pointer-events:none;opacity:0;transition:opacity .2s}.jsbar.on{opacity:1}.jsbar b{position:absolute;left:0;right:0;border-radius:3px;background:#FCFCFC}';
  document.head.appendChild(hide);
  const tick = () => {
    for (const el of document.querySelectorAll('.mnav, .sh nav')) {
      let bar = bars.get(el);
      if (!bar) { bar = document.createElement('i'); bar.className = 'jsbar'; bar.setAttribute('aria-hidden', 'true'); bar.appendChild(document.createElement('b')); document.body.appendChild(bar); bars.set(el, bar); el.addEventListener('scroll', tick, { passive: true }); }
      const st = getComputedStyle(el), r = el.getBoundingClientRect();
      const open = st.visibility !== 'hidden' && st.display !== 'none' && r.height > 200 && el.scrollHeight > el.clientHeight + 4;
      bar.classList.toggle('on', open);
      if (!open) continue;
      const top = r.top + 8, h = r.height - 16, th = Math.max(32, h * el.clientHeight / el.scrollHeight);
      bar.style.top = top + 'px'; bar.style.height = h + 'px';
      const t = bar.firstChild; t.style.height = th + 'px'; t.style.top = (h - th) * el.scrollTop / (el.scrollHeight - el.clientHeight) + 'px';
    }
  };
  addEventListener('click', () => setTimeout(tick, 650), true); addEventListener('resize', tick);
  addEventListener('keydown', () => setTimeout(tick, 650));
})();

/* 05/12: the AI Lab and Motion lists swipe sideways on the phone; draw a bar under them so it reads as scrollable */
(() => {
  const css = document.createElement('style');
  css.textContent = '.hbar{display:none;position:relative;height:4px;margin-top:16px;border-radius:4px;background:rgb(252 252 252 / .3);pointer-events:none}.hbar.on{display:block}.hbar b{position:absolute;top:0;bottom:0;border-radius:4px;background:#FCFCFC;transition:left .1s linear}';
  document.head.appendChild(css);
  const set = () => {
    for (const el of document.querySelectorAll('.ml-list, .chl')) {
      let bar = el.nextElementSibling;
      if (!bar || !bar.classList.contains('hbar')) { bar = document.createElement('i'); bar.className = 'hbar'; bar.setAttribute('aria-hidden', 'true'); bar.appendChild(document.createElement('b')); el.after(bar); el.addEventListener('scroll', () => draw(el, bar), { passive: true }); }
      draw(el, bar);
    }
  };
  const draw = (el, bar) => {
    const can = el.scrollWidth > el.clientWidth + 4 && el.offsetParent !== null;
    bar.classList.toggle('on', can); if (!can) return;
    const w = Math.max(.12, el.clientWidth / el.scrollWidth), x = Math.min(1, Math.abs(el.scrollLeft) / (el.scrollWidth - el.clientWidth));
    bar.firstChild.style.width = w * 100 + '%'; bar.firstChild.style.left = x * (1 - w) * 100 + '%';
  };
  addEventListener('resize', set); addEventListener('click', () => setTimeout(set, 400), true);
  if (document.readyState !== 'loading') set(); else addEventListener('DOMContentLoaded', set);
  addEventListener('load', set);
})();

/* 06/12 Mariana: accessibility without a button. If the phone or computer asks to reduce motion,
   everything that loops stops (titles that run, spinning asterisks, autoplay videos). One-shot entrances (the intro) are never touched. */
(() => {
  const mq = matchMedia('(prefers-reduced-motion: reduce)');
  const apply = () => {
    if (!mq.matches) return;
    for (const a of document.getAnimations ? document.getAnimations() : []) {
      const t = a.effect && a.effect.getTiming ? a.effect.getTiming() : null;
      if (t && t.iterations === Infinity) a.pause();
    }
    for (const v of document.querySelectorAll('video[autoplay], video[loop]')) v.pause();
  };
  if (document.readyState !== 'loading') apply(); else addEventListener('DOMContentLoaded', apply);
  addEventListener('load', apply);
  setInterval(apply, 1500); /* loops that start later (on scroll) stop too */
})();
