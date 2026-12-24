(function () {
  var KEY = 'pinpunch-lang';
  var q = (location.search.match(/[?&]lang=(en|fr)/) || [])[1];
  if (q) { try { localStorage.setItem(KEY, q); } catch (e) {} }
  var stored = null;
  try { stored = localStorage.getItem(KEY); } catch (e) {}
  var lang = q || stored || ((navigator.language || 'en').slice(0, 2) === 'fr' ? 'fr' : 'en');
  var btn = document.getElementById('lang');
  var titles = {
    en: document.body.getAttribute('data-title-en') || 'PinPunch: staff hours from every site',
    fr: document.body.getAttribute('data-title-fr') || 'PinPunch : les heures de votre \u00e9quipe sur chaque site'
  };
  function apply() {
    document.documentElement.lang = lang;
    if (btn) btn.textContent = lang === 'fr' ? 'EN' : 'FR';
    document.title = titles[lang];
    // links to the demo and video keep the chosen language
    var links = document.querySelectorAll('a[data-keep-lang]');
    for (var i = 0; i < links.length; i++) {
      var href = links[i].getAttribute('href').split('?')[0];
      links[i].setAttribute('href', href + '?lang=' + lang);
    }
  }
  if (btn) btn.onclick = function () {
    lang = lang === 'fr' ? 'en' : 'fr';
    try { localStorage.setItem(KEY, lang); } catch (e) {}
    apply();
  };
  apply();
})();
