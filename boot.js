/*
 * Runs before anything is drawn. A public page arrives already written; when it is about to give way to
 * another one, it stays hidden instead of flashing past: the language chosen on an earlier visit, or the
 * workspace of someone already signed in. src/main.tsx shows the page again.
 */
(function () {
  try {
    var root = document.documentElement;
    var path = location.pathname;
    var prefixed = /^\/(fr|en|ar)(\/|$)/.test(path);
    var entrance = /^(\/(fr|en|ar))?(\/(login|register))?\/?$/.test(path);
    var chosen = localStorage.getItem('xptm-language');
    var otherLanguage = !prefixed && /^(fr|en|ar)$/.test(chosen || '') && chosen !== root.lang;
    if (otherLanguage || (entrance && localStorage.getItem('xptm_user'))) {
      root.setAttribute('data-boot', 'wait');
      // The wait ends by itself when the code that should end it is late or missing.
      var show = function () { root.removeAttribute('data-boot'); };
      setTimeout(show, 4000);
      addEventListener('error', function (event) { if (event.target && event.target.tagName === 'SCRIPT') show(); }, true);
    }
  } catch (error) { /* Storage is blocked: nothing was chosen and nobody is signed in. */ }

  // The sky behind sign-in follows the reader's clock.
  function tellHour() {
    var hour = new Date().getHours();
    document.documentElement.setAttribute('data-hour', hour < 5 || hour >= 21 ? 'night' : hour < 9 ? 'dawn' : hour < 17 ? 'day' : 'dusk');
  }
  tellHour();
  setInterval(tellHour, 300000);
})();
