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
    if (CLARITY_ID) { (function (c, l, a, r, i, t, y) { c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); }; t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i; y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y); })(window, document, 'clarity', 'script', CLARITY_ID); window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }); } // 16/12: EEA needs the consent signal, or Clarity runs cookieless and counts every page as a new user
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
  const wk = (document.getElementById('o2')||document.getElementById('work'));
  if (wk && 'IntersectionObserver' in window) { const io = new IntersectionObserver(es => { if (es.some(x => x.isIntersecting) && on) { track('projects_seen', { page: location.pathname }); io.disconnect(); } }, { threshold: .25 }); io.observe(wk); }
  // Form sent (the contact sheet shows .done when it succeeds)
  const done = document.querySelector('#cf .cfd')||document.querySelector('#sheet .done');
  if (done) new MutationObserver(() => { if (!done.hidden) track('form_sent', { page: location.pathname }); }).observe(done, { attributes: true, attributeFilter: ['hidden'] });

  let saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
  window.jnprCookies = () => { document.querySelector('.cookie-note')?.remove(); note(); }; // 11/11: footer link reopens the choice
  if (saved === 'yes') load();
  if (saved) return;
  const home = document.getElementById('hcat') && document.querySelector('.hero'); // 18/12 Mariana: on the home (phone and desktop) the note waits until the hero is out of view, so it never covers it
  const vi = () => { if (home ? home.getBoundingClientRect().bottom < 80 : scrollY > 80) { removeEventListener('scroll', vi); (window.requestIdleCallback || (f => setTimeout(f, 200)))(() => { if (!document.querySelector('.cookie-note')) note(); }, { timeout: 1200 }); } };
  if ((innerWidth < 900 || home) && document.documentElement.scrollHeight > innerHeight + 400) addEventListener('scroll', vi, { passive: true }); else note();
  function note() {

  const b = document.createElement('div');
  b.className = document.getElementById('hh-stage') ? 'cookie-note ck-top' : 'cookie-note'; b.setAttribute('role', 'dialog'); b.setAttribute('aria-label', es ? 'Cookies' : 'Cookies');
  b.innerHTML = `<div class="ck-h"><img src="/img/ast/chrome.webp" alt="" width="40" height="40"><p><b>${es ? 'Una pregunta rápida sobre cookies.' : 'A quick cookie question.'}</b>${es ? 'Solo uso cookies de analítica, para ver qué proyectos visitas.' : 'I only use analytics cookies, to see which projects you visit.'} <a href="${es ? '/politica-de-cookies/' : '/cookies/'}">${es ? 'Política de cookies' : 'Cookie policy'}</a></p></div>
    <div class="ck-b"><button type="button" data-c="no">${es ? 'Rechazar' : 'Reject'}</button><button type="button" data-c="yes">${es ? 'Aceptar' : 'Accept'}</button></div>`;
  const st = document.createElement('style');
  // 06/12 Mariana chose A2: frosted card, chrome asterisk, Reject and Accept the same size (no outline)
  st.textContent = `.cookie-note{position:fixed;left:16px;right:16px;bottom:calc(16px + env(safe-area-inset-bottom));z-index:9999;box-sizing:border-box;padding:24px;border-radius:32px;background:rgb(252 252 252/.88);-webkit-backdrop-filter:blur(24px) saturate(1.4);backdrop-filter:blur(24px) saturate(1.4);box-shadow:inset 0 0 0 1px rgb(255 255 255/.6),0 -8px 32px -16px rgb(31 17 64/.18);color:#1F1140;font:16px/1.5 'MN',system-ui,sans-serif;text-align:left}
.cookie-note .ck-h{display:flex;gap:16px;align-items:flex-start;margin:0;padding:0;min-height:0;position:static;background:none}.cookie-note .ck-h img{width:40px;height:40px;object-fit:contain;flex:none;filter:drop-shadow(0 4px 8px rgb(31 17 64/.25))}
.cookie-note p{margin:0;color:#4F4842;line-height:24px}.cookie-note p b{display:block;font-weight:400;font-size:18px;line-height:24px;color:#1F1140;margin-bottom:8px}.cookie-note a{color:#4F4842;text-decoration:underline!important;text-underline-offset:3px;white-space:nowrap}
.cookie-note .ck-b{display:flex;gap:8px;margin-top:24px}
.cookie-note button{all:unset;box-sizing:border-box;flex:1;height:48px;display:grid;place-items:center;text-align:center;cursor:pointer;font-family:'MW',system-ui,sans-serif;text-transform:uppercase;letter-spacing:.14em;font-size:12px;border-radius:99px;background:#F12009;color:#FCFCFC;box-shadow:0 8px 16px -8px rgb(241 32 9/.6)}
.cookie-note button[data-c="no"]{background:#EDEAE6;color:#1F1140;box-shadow:none}
.cookie-note.ck-top{top:82px;bottom:auto}
.cookie-note button:focus-visible,.cookie-note a:focus-visible{outline:2px solid #F12009;outline-offset:2px}
@supports not ((backdrop-filter:blur(1px)) or (-webkit-backdrop-filter:blur(1px))){.cookie-note{background:#FCFCFC}}
@media (max-width:899px){.cookie-note{padding:16px;border-radius:24px}.cookie-note .ck-h{gap:12px}.cookie-note .ck-h img{width:28px;height:28px}.cookie-note p{line-height:22px}.cookie-note p b{display:none}.cookie-note .ck-b{margin-top:12px}.cookie-note button{height:44px}}
@media (min-width:900px){.cookie-note{left:auto;right:24px;bottom:24px;width:400px}}`;
  st.textContent += `body.cookie-open .chromecta{bottom:calc(var(--cookie-h,56px) + 32px)!important}@media (min-width:900px){body.cookie-open .chromecta{bottom:calc(var(--cookie-h,56px) + 40px)!important;right:24px!important}}`; // 06/12: the floating Hire me sits 16 px above the card, same right edge
  st.textContent += `@media (prefers-reduced-motion:no-preference){.cookie-note{animation:ckIn .5s cubic-bezier(.22,1,.36,1) backwards}@keyframes ckIn{from{opacity:0;transform:translateY(24px)}}}`;
  document.head.appendChild(st); document.body.appendChild(b);
  // 06/12 (Sheik): the last block of the page (usually the footer) gets room under it so nothing stays hidden behind the card
  const last = [...document.body.children].reverse().find(x => x !== b && !/^(SCRIPT|STYLE|LINK|TEMPLATE)$/.test(x.tagName) && x.offsetHeight && getComputedStyle(x).position !== 'fixed');
  const sp = document.createElement('div'); sp.setAttribute('aria-hidden', 'true');
  if (last) { const bg = getComputedStyle(last).backgroundColor; sp.style.background = bg === 'rgba(0, 0, 0, 0)' ? getComputedStyle(document.body).backgroundColor : bg; last.after(sp); }
  const fit = () => { document.body.style.setProperty('--cookie-h', b.offsetHeight + 'px'); sp.style.height = (b.offsetHeight + 32) + 'px'; }; fit(); addEventListener('resize', fit);
  document.body.classList.add('cookie-open');
  b.addEventListener('click', e => {
    const c = e.target.closest('button'); if (!c) return;
    try { localStorage.setItem(KEY, c.dataset.c); } catch (err) {}
    if (c.dataset.c === 'yes') load();
    else { window.clarity?.('consentv2', { ad_Storage: 'denied', analytics_Storage: 'denied' }); } if (c.dataset.c !== 'yes') document.cookie.split(';').map(x => x.split('=')[0].trim()).filter(n => /^(_ga|_clck|_clsk)/.test(n)).forEach(n => { ['', '; domain=' + location.hostname.replace(/^www\./, ''), '; domain=.' + location.hostname.replace(/^www\./, '')].forEach(d => { document.cookie = n + '=; Max-Age=0; path=/' + d; }); }); // 11/11: declining removes Analytics cookies
    b.remove(); document.body.classList.remove('cookie-open'); removeEventListener('resize', fit); sp.remove();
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
  // 17/12: solo cuando el scroll se detiene. Medirlo durante el scroll (5 veces por segundo) trababa los toques en el celular.
  const go = () => { clearTimeout(q); q = setTimeout(() => requestAnimationFrame(paint), 120); };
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
