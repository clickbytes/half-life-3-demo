/* footer: provenance table and notes */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  HL3.footer = {
    render: function () {
      var t = HL3.t, h = HL3.h, P = HL3.model.provenance;
      var host = document.getElementById('prov');
      host.textContent = '';
      host.setAttribute('aria-label', t('ui.prov_table'));
      host.appendChild(h('table', { class: 'data small' },
        h('thead', {}, h('tr', {}, [t('ui.prov_table'), t('ui.prov_repo'), t('ui.prov_commit'), t('ui.prov_sha'), t('ui.prov_link')].map(function (c) { return h('th', { scope: 'col', text: c }); }))),
        h('tbody', {}, P.map(function (p) {
          return h('tr', {}, h('td', { text: p.table }), h('td', { text: p.repo + '@' + p.tag }), h('td', {}, h('code', { text: String(p.commit).slice(0, 7) })),
            h('td', {}, h('code', { text: String(p.sha256).slice(0, 12) })),
            h('td', {}, p.url ? h('a', { href: p.url, target: '_blank', rel: 'noopener noreferrer', text: p.path }) : p.path));
        }))));
      document.getElementById('foot-updated').innerHTML = HL3.th('foot.updated', { tag: P.length ? P[0].tag : '' });
    }
  };
})();
