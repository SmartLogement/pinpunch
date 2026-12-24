/* Laura, PinPunch's AI receptionist (ElevenLabs voice agent).
   Adds the "Talk to us" widget and keeps its language in step with the page's EN/FR switch. */
(function () {
  var AGENT_ID = 'agent_5001mak92txteejtqjdnsb9fy11z';
  var current = null;
  function lang() { return document.documentElement.lang === 'fr' ? 'fr' : 'en'; }
  function mount() {
    var l = lang();
    if (current && current.getAttribute('override-language') === l) return;
    if (current) current.remove();
    current = document.createElement('elevenlabs-convai');
    current.setAttribute('agent-id', AGENT_ID);
    current.setAttribute('override-language', l);
    document.body.appendChild(current);
  }
  var s = document.createElement('script');
  s.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
  s.async = true;
  s.type = 'text/javascript';
  document.body.appendChild(s);
  mount();
  new MutationObserver(mount).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
})();
