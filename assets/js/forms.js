/*
 * Formulieren via Web3Forms (https://web3forms.com).
 * - Formulieren met data-web3forms worden hier verstuurd; de bestaande meldingen
 *   .w-form-done en .w-form-fail blijven in gebruik.
 * - "Email Form 2" is enkel een filter en wordt nooit verstuurd.
 * - "Cookie Preferences" wordt door de Finsweet-cookiebanner afgehandeld.
 */
(function () {
  'use strict';
  var ENDPOINT = 'https://api.web3forms.com/submit';

  function show(el, visible) { if (el) el.style.display = visible ? 'block' : 'none'; }

  function send(form) {
    if (form.getAttribute('data-bezig') === '1') return;
    var wrap = form.closest('.w-form') || form.parentNode;
    var done = wrap.querySelector('.w-form-done');
    var fail = wrap.querySelector('.w-form-fail');
    var button = form.querySelector('input[type="submit"]');
    var label = button ? button.value : '';

    var data = {};
    new FormData(form).forEach(function (value, key) {
      data[key] = typeof value === 'string' ? value.trim() : value;
    });
    if (data.email) data.replyto = data.email;

    form.setAttribute('data-bezig', '1');
    show(fail, false);
    if (button) { button.disabled = true; button.value = button.getAttribute('data-wait') || label; }

    fetch(ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data)
    }).then(function (res) {
      return res.json().then(function (json) {
        if (!res.ok || !json.success) throw new Error(json.message || 'Versturen mislukt');
      });
    }).then(function () {
      form.reset();
      show(form, false);
      show(done, true);
      if (done) { done.setAttribute('tabindex', '-1'); done.focus(); }
    }).catch(function () {
      show(fail, true);
      if (fail) { fail.setAttribute('tabindex', '-1'); fail.focus(); }
    }).then(function () {
      form.removeAttribute('data-bezig');
      if (button) { button.disabled = false; button.value = label; }
    });
  }

  // Capture-fase: zo komt Webflows eigen afhandeling er nooit aan te pas.
  document.addEventListener('submit', function (event) {
    var form = event.target;
    if (form.hasAttribute('data-web3forms')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      send(form);
    } else if (form.getAttribute('data-name') === 'Email Form 2') {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);

  // "Show more": Finsweet laadt de volgende lijst in de pagina zelf. Wie klikt voor dat
  // script klaar is, mag niet op het losse lijstbestand terechtkomen.
  document.addEventListener('click', function (event) {
    var link = event.target.closest && event.target.closest('a.w-pagination-next');
    if (link) event.preventDefault();
  });
})();
