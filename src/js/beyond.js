/* beyond: cards on other clocks */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var KEYS = ['clocks', 'pathway', 'labels', 'chirality', 'distribution', 'complexity'];
  // A text may be "Title\nbody"; otherwise the whole text is the body.
  function card(text) {
    var parts = String(text).split(/\n+/), title = parts.length > 1 ? parts.shift() : null;
    return HL3.h('article', { class: 'card' }, title ? HL3.h('h3', { html: title }) : null, HL3.h('p', { html: parts.join(' ') }));
  }
  HL3.beyond = {
    render: function () {
      var host = document.getElementById('beyond-cards');
      host.textContent = '';
      KEYS.forEach(function (k) { host.appendChild(card(HL3.th('beyond.' + k))); });
    }
  };
})();
