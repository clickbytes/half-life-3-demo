/* lab: the five sister repositories */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var BASE = 'https://github.com/clickbytes/';
  var REPOS = [['hl3', 'half-life-3'], ['foc', 'fate-of-carbon'], ['oo', 'origins-of-organization'], ['ra', 'recurrent-abiogenesis'], ['lw', 'lifeform-wannabies']];
  HL3.lab = {
    render: function () {
      var host = document.getElementById('lab-cards');
      host.textContent = '';
      REPOS.forEach(function (r) {
        var parts = String(HL3.th('lab.' + r[0])).split(/\n+/), title = parts.length > 1 ? parts.shift() : null;
        host.appendChild(HL3.h('article', { class: 'card' }, title ? HL3.h('h3', { html: title }) : null, HL3.h('p', { html: parts.join(' ') }),
          HL3.h('p', {}, HL3.h('a', { href: BASE + r[1], target: '_blank', rel: 'noopener noreferrer', text: 'clickbytes/' + r[1] }))));
      });
    }
  };
})();
