/* Röst: färdiga MP3-filer i /ljud. Ingen talsyntes någonstans.
 * ljud/lines.js fyller window.__ROST = { "exakt mening": "filnamn" }.
 *
 *   window.__rost(text)        -> true om en fil spelades, annars false (tyst)
 *   window.__rost(text, true)  -> samma, men stoppar det som spelas först
 *   window.__rostStopp()       -> stoppar pågående fil
 *   window.__rostFinns(text)   -> true om texten har en fil
 *   window.__rostSpelar()      -> true medan en fil spelas
 */
(function () {
  var ROST = (window.__ROST = window.__ROST || {});
  var inne = null;

  function stopp() {
    if (inne) {
      try { inne.pause(); } catch (e) {}
      try { inne.currentTime = 0; } catch (e) {}
      inne = null;
    }
  }
  window.__rostStopp = stopp;
  window.__rostSpelar = function () { return !!(inne && !inne.paused && !inne.ended); };
  window.__rostFinns = function (text) { return !!(text && ROST[String(text).trim()]); };

  window.__rost = function (text) {
    if (!text) return false;
    var id = ROST[String(text).trim()];
    if (!id) { if (window.console) console.warn('saknar mp3:', text); return false; }
    stopp(); /* en röst i taget */
    try {
      var a = new Audio('ljud/' + id + '.mp3');
      a.preload = 'auto';
      inne = a;
      var p = a.play();
      if (p && p.catch) p.catch(function () { /* tyst: ljud kräver ett tryck först */ });
      return true;
    } catch (e) { return false; }
  };

  /* Ett tryck låser upp ljudet i iOS/Safari: spela första filen tyst en gång. */
  function ljudStart() {
    var första = window.__ROST_TYST || (Object.keys(ROST)[0] && ROST[Object.keys(ROST)[0]]);
    if (!första) return;
    try {
      var a = new Audio('ljud/' + första + '.mp3');
      a.volume = 0;
      var p = a.play();
      if (p && p.catch) p.catch(function () {});
      setTimeout(function () { try { a.pause(); } catch (e) {} }, 60);
    } catch (e) {}
    window.removeEventListener('pointerdown', ljudStart);
  }
  window.addEventListener('pointerdown', ljudStart, { once: true });
})();
