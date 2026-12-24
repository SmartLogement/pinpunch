/* Laura, PinPunch's AI receptionist (ElevenLabs voice agent).
   Adds the "Talk to us" widget and keeps its language in step with the page's EN/FR switch. */
(function () {
  var AGENT_ID = 'agent_5001mak92txteejtqjdnsb9fy11z';
  function lang() { return document.documentElement.lang === 'fr' ? 'fr' : 'en'; }
  var el = document.createElement('elevenlabs-convai');
  el.setAttribute('agent-id', AGENT_ID);
  el.setAttribute('override-language', lang());
  document.body.appendChild(el);
  // keep the widget's language in step with the page switch (the element stays in place)
  new MutationObserver(function () {
    if (el.getAttribute('override-language') !== lang()) el.setAttribute('override-language', lang());
  }).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] });
  var s = document.createElement('script');
  s.src = 'https://unpkg.com/@elevenlabs/convai-widget-embed';
  s.async = true;
  s.type = 'text/javascript';
  document.body.appendChild(s);
})();
