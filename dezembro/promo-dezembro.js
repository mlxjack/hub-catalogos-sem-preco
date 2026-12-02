/* Promocao das Cores - DEZEMBRO/2026 - Chumbada Oficial
 * Banner no topo da home (so a home, nunca em pagina de produto).
 * Ativa sozinho de 01/12/2026 00:00 a 31/12/2026 23:59:59 (horario de Brasilia).
 * Fora da janela nao faz nada. Para pre-visualizar: abrir a pagina com ?dz=1
 * (ou window.DZ_FORCE = true). Nao depende de nenhum framework. */
(function () {
  var START = Date.UTC(2026, 11, 1, 3, 0, 0);        // 01/12/2026 00:00 BRT
  var END = Date.UTC(2027, 0, 1, 3, 0, 0) - 1000;    // 31/12/2026 23:59:59 BRT
  var forced = /[?&]dz=1(&|$|#)/.test(location.search + location.hash) || window.DZ_FORCE === true;
  var now = Date.now();
  if (!(forced || (now >= START && now <= END))) return;

  var base = (function () {
    var s = document.currentScript;
    return s && s.src ? s.src.replace(/promo-dezembro\.js(\?.*)?$/, '') : './dezembro/';
  })();

  if (!document.querySelector('link[data-dz]')) {
    var l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = base + 'promo-dezembro.css'; l.setAttribute('data-dz', '');
    document.head.appendChild(l);
  }

  function isHome() {
    // SPAs com HashRouter: home = '', '#', '#/' (com ou sem ?query). Produto fica sem banner.
    if (/\/produtos?\//.test(location.pathname)) return false; // paginas de produto prerenderizadas
    var p = location.hash.replace(/^#/, '').split('?')[0];
    return p === '' || p === '/';
  }

  var el = null;
  function build() {
    var s = document.createElement('section');
    s.className = 'dz-banner';
    s.setAttribute('aria-label', 'Promocao das cores - dezembro');
    s.innerHTML = '<div class="dz-stage"><img src="' + base + 'banner-cores-12-dezembro.webp" ' +
      'alt="Cores em promocao: 12% de desconto nas cores selecionadas - Cha, Rapadura, Roxo Estelar e Preto Brilhante" ' +
      'draggable="false"></div>';
    return s;
  }
  function sync() {
    var want = isHome();
    if (want && !el) {
      el = build();
      place();
    } else if (!want && el) {
      el.remove(); el = null;
    }
  }
  // O menu global (chumbada-nav) e sticky no topo: o banner entra logo abaixo dele.
  function place() {
    if (!el) return;
    var nav = document.querySelector('chumbada-nav');
    if (nav && nav.parentNode === document.body) {
      if (el.previousSibling !== nav) document.body.insertBefore(el, nav.nextSibling);
    } else if (document.body.firstChild !== el) {
      document.body.insertBefore(el, document.body.firstChild);
    }
  }
  function init() {
    sync();
    window.addEventListener('hashchange', sync);
    window.addEventListener('load', place); // o menu pode montar depois do banner
    setTimeout(place, 300);
  }
  if (document.body) init(); else document.addEventListener('DOMContentLoaded', init);
})();
