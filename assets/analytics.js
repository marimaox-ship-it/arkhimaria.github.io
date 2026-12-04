(() => {
  'use strict';
  const id = 114873109;
  const key = 'arkhimaria.analytics-consent.v1';
  const tagUrl = 'https://mc.yandex.ru/metrika/tag.js?id=' + id;
  let loaded = false;
  const savedChoice = () => {
    try { return localStorage.getItem(key); } catch { return null; }
  };
  let choice = savedChoice();

  function startAnalytics() {
    if (loaded || choice !== 'yes') return;
    loaded = true;
    window.ym = window.ym || function () { (window.ym.a = window.ym.a || []).push(arguments); };
    window.ym.l = Date.now();
    window.ym(id, 'init', { webvisor: false, clickmap: false, trackLinks: false, accurateTrackBounce: true });
    const tag = document.createElement('script');
    tag.async = true;
    tag.src = tagUrl;
    document.head.appendChild(tag);
  }

  const style = document.createElement('style');
  style.textContent = [
    '.site-analytics-panel{box-sizing:border-box;position:fixed;z-index:10001;right:1rem;bottom:1rem;left:1rem;margin-left:auto;max-width:31rem;padding:1rem 1.2rem;background:#fff;color:#161b22;border:1px solid #bac3c9;border-radius:12px;box-shadow:0 6px 24px #0003;font:15px/1.5 system-ui,sans-serif}',
    '.site-analytics-panel[hidden]{display:none!important}',
    '.site-analytics-heading{display:flex;align-items:center;gap:.65rem;margin-bottom:.5rem;font-size:1.07rem;line-height:1.25}',
    '.site-analytics-heading img{display:block;width:48px;height:48px;flex:0 0 48px;object-fit:contain}',
    '.site-analytics-panel p{margin:0 0 .75rem}',
    '.site-analytics-actions{display:flex;flex-wrap:wrap;gap:.5rem}',
    '.site-analytics-panel button{cursor:pointer;background:#fff;color:#161b22;border:1px solid #66727d;border-radius:6px;padding:.55rem .8rem;font:inherit}',
    '.site-analytics-settings{display:block;margin:.75rem auto;color:inherit;background:transparent;border:0;text-decoration:underline;cursor:pointer;font:inherit;font-size:.875rem}'
  ].join('');
  document.head.appendChild(style);

  const panel = document.createElement('section');
  panel.className = 'site-analytics-panel';
  panel.id = 'site-analytics-panel';
  panel.setAttribute('aria-label', 'Настройки аналитики');
  panel.hidden = choice === 'yes' || choice === 'no';
  panel.innerHTML = '<div class="site-analytics-heading"><img src="/assets/images/zimnyaya-kormushka.webp" width="48" height="48" alt=""><strong>Покрошите печеньки голубям? 😄</strong></div><p>Голубям крошки, Яндекс Метрике куки для статистики визитов и кликов. Без них сайт работает как обычно.</p><div class="site-analytics-actions"><button type="button" data-choice="yes" aria-label="Да, разрешить аналитику">Да</button><button type="button" data-choice="no" aria-label="Нет, без аналитики">Нет</button></div>';
  document.body.appendChild(panel);

  const settings = document.createElement('button');
  settings.type = 'button';
  settings.className = 'site-analytics-settings';
  settings.textContent = 'Настройки аналитики';
  settings.setAttribute('aria-controls', panel.id);
  settings.addEventListener('click', () => {
    panel.hidden = !panel.hidden;
    if (!panel.hidden) panel.querySelector('button').focus();
  });
  (document.querySelector('footer') || document.body).appendChild(settings);

  panel.querySelectorAll('[data-choice]').forEach(button => button.addEventListener('click', () => {
    const next = button.dataset.choice;
    const wasTracking = loaded;
    choice = next;
    try { localStorage.setItem(key, next); } catch {}
    panel.hidden = true;
    if (next === 'yes') startAnalytics();
    else if (wasTracking) window.location.reload();
  }));

  function trackContact(event) {
    if (choice !== 'yes' || !loaded || typeof window.ym !== 'function') return;
    if (event.type === 'auxclick' && event.button !== 1) return;
    const anchor = event.target.closest?.('a[href]');
    if (!anchor) return;
    let url;
    try { url = new URL(anchor.href, window.location.href); } catch { return; }
    if (url.protocol !== 'https:') return;
    const host = url.hostname.toLowerCase();
    const path = url.pathname.toLowerCase().replace(/\/$/, '');
    if (host === 't.me' && path === '/arkhimaria') window.ym(id, 'reachGoal', 'contact_telegram');
    if (host === 'max.ru' && path.startsWith('/u/')) window.ym(id, 'reachGoal', 'contact_max');
  }
  document.addEventListener('click', trackContact, true);
  document.addEventListener('auxclick', trackContact, true);
  startAnalytics();
})();
