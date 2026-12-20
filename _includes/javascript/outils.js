/* Page Outils : filtre par thème, état dans l'URL (?theme=climat).
   ATTENTION : le layout « compress » met tout le HTML sur une ligne.
   Donc uniquement des commentaires en bloc et des points-virgules partout. */
(function () {
  /* ── Paramètres ─────────────────────────────────────────────────────────── */
  var RACINE = document.querySelector('.outils');
  var PARAM_URL = 'theme';              /* nom du paramètre d'URL */
  var THEME_TOUS = 'all';

  var puces = RACINE.querySelectorAll('.outils-puce');
  var cartes = RACINE.querySelectorAll('.outil');

  /* ── Affichage : une puce active, les cartes d'un autre thème sont masquées ── */
  function appliquer(theme) {
    var i;
    for (i = 0; i < puces.length; i++) {
      puces[i].setAttribute('aria-pressed', puces[i].getAttribute('data-theme') === theme ? 'true' : 'false');
    }
    for (i = 0; i < cartes.length; i++) {
      cartes[i].hidden = !(theme === THEME_TOUS || cartes[i].getAttribute('data-theme') === theme);
    }
  }

  /* ── Thème demandé dans l'URL, « Tous » par défaut ou si le thème est inconnu ── */
  function themeDepuisUrl() {
    var m = new RegExp('[?&]' + PARAM_URL + '=([^&]*)').exec(window.location.search);
    var t = m ? decodeURIComponent(m[1]) : THEME_TOUS;
    var i;
    for (i = 0; i < puces.length; i++) {
      if (puces[i].getAttribute('data-theme') === t) { return t; }
    }
    return THEME_TOUS;
  }

  /* ── Clic sur une puce : filtre, puis met à jour l'URL sans recharger ── */
  function surClic(e) {
    var theme = e.currentTarget.getAttribute('data-theme');
    var url = window.location.pathname + (theme === THEME_TOUS ? '' : '?' + PARAM_URL + '=' + encodeURIComponent(theme)) + window.location.hash;
    appliquer(theme);
    if (window.history && window.history.replaceState) { window.history.replaceState(null, '', url); }
  }

  var k;
  for (k = 0; k < puces.length; k++) { puces[k].addEventListener('click', surClic); }
  appliquer(themeDepuisUrl());
})();
