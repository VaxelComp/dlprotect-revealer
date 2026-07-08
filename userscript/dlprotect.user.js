// ==UserScript==
// @name         dl-protect.link revealer
// @namespace    https://github.com/gabindurand/dlprotect-revealer
// @version      1.1
// @description  Auto-clique la vérification dl-protect et récupère le lien final
// @match        https://dl-protect.link/*
// @match        https://dl-protect.net/*
// @run-at       document-idle
// @grant        GM_setClipboard
// ==/UserScript==

(function () {
  'use strict';

  const b64 = (s) => {
    try { return decodeURIComponent(escape(atob(s))); } catch { return null; }
  };

  // Nom du fichier (paramètre fn), juste pour info
  const params = new URLSearchParams(location.search);
  const fileName = params.get('fn') ? b64(params.get('fn')) : null;

  // Hôtes considérés comme "internes" / parasites : on les ignore
  const internalHosts = /dl-protect\.(link|net)$|hcaptcha|recaptcha|google|gstatic|cloudflare|one\.one\.one|1\.1\.1\.1|9\.9\.9\.9|quad9|opendns|adguard|nextdns|cdn-cgi/i;

  let found = false;

  function looksLikeFinalLink(a) {
    if (!a.href) return false;
    let host;
    try { host = new URL(a.href, location.href).hostname; } catch { return false; }
    if (internalHosts.test(host)) return false;
    if (a.href.startsWith('javascript:')) return false;
    if (a.href.startsWith(location.origin + '/')) return false;
    if (!/^https?:/i.test(a.href)) return false;

    // Ignore les liens situés dans un bloc d'avertissement / en-tête
    if (a.closest('header, nav, .alert, .warning, [class*="warn"], [class*="alert"], [class*="adblock"], [class*="dns"]')) {
      return false;
    }
    return true;
  }

  function showLink(url) {
    if (found) return;
    found = true;

    try { GM_setClipboard(url); } catch {}

    const box = document.createElement('div');
    box.style.cssText = `
      position:fixed;top:0;left:0;right:0;z-index:2147483647;
      background:#0d9488;color:#fff;padding:14px 18px;
      font:14px/1.4 system-ui,sans-serif;box-shadow:0 2px 12px rgba(0,0,0,.4);
      display:flex;gap:12px;align-items:center;flex-wrap:wrap;`;
    box.innerHTML = `
      <b>Lien récupéré${fileName ? ' — ' + fileName : ''} :</b>
      <a href="${url}" style="color:#fff;text-decoration:underline;word-break:break-all;flex:1">${url}</a>
      <button id="dlp-copy" style="cursor:pointer;padding:6px 12px;border:0;border-radius:6px;background:#fff;color:#0d9488;font-weight:600">Copier</button>`;
    document.body.appendChild(box);
    document.getElementById('dlp-copy').onclick = () => {
      try { GM_setClipboard(url); } catch { navigator.clipboard.writeText(url); }
    };
    console.log('[dl-protect] lien final:', url);
  }

  function scan() {
    if (found) return;

    // 1) liens directs vers un hôte externe
    for (const a of document.querySelectorAll('a[href]')) {
      if (looksLikeFinalLink(a)) { showLink(a.href); return; }
    }

    // 2) auto-clique les boutons de type "Continuer / Révéler / Télécharger"
    for (const el of document.querySelectorAll('button, input[type=submit], a')) {
      const t = (el.value || el.textContent || '').trim().toLowerCase();
      if (/continuer|révéler|reveler|obtenir|afficher|acc[eé]der|d[eé]bloquer|t[eé]l[eé]charger/i.test(t)
          && !el.dataset.dlpClicked) {
        el.dataset.dlpClicked = '1';
        el.click();
      }
    }
  }

  const obs = new MutationObserver(scan);
  obs.observe(document.documentElement, { childList: true, subtree: true, attributes: true });

  scan();
  const iv = setInterval(() => { if (found) clearInterval(iv); else scan(); }, 800);
})();
