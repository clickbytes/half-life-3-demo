/* cube3d: setting group x organization x relation to life, one sphere per class (three.js r147 globals) */
(function () {
  'use strict';
  var HL3 = window.HL3 = window.HL3 || {};
  var t = function (k, v) { return HL3.t(k, v); };
  var h = function () { return HL3.h.apply(null, arguments); };
  var M = function () { return HL3.model; };
  var SP = { x: 1.7, y: 1.25, z: 1.25 };
  var built = false, webgl = null;
  var host, canvasWrap, renderer, scene, camera, controls, ray, mouse, tip, labelLayer;
  var meshes = [], labels = [], onScreen = false, hovered = null, down = null, pending = false, roPx = 0;

  function available() {
    if (webgl !== null) return webgl;
    webgl = false;
    try {
      if (window.THREE && THREE.OrbitControls) {
        var c = document.createElement('canvas');
        webgl = !!(window.WebGLRenderingContext && (c.getContext('webgl') || c.getContext('experimental-webgl')));
      }
    } catch (e) { webgl = false; }
    return webgl;
  }

  function hash(s) {
    var x = 2166136261;
    for (var i = 0; i < s.length; i++) { x ^= s.charCodeAt(i); x = Math.imul(x, 16777619); }
    return function () { x ^= x << 13; x ^= x >>> 17; x ^= x << 5; return ((x >>> 0) % 10000) / 10000; };
  }
  function pos(i, n, sp) { return (i - (n - 1) / 2) * sp; }

  function colour(id) {
    var s = M().STATUSES.filter(function (x) { return x.id === id; })[0];
    return new THREE.Color(M().cssVar(s ? s.css : '--st-unmeasured'));
  }

  function build() {
    host = document.getElementById('cand-cube');
    host.textContent = '';
    canvasWrap = h('div', { class: 'cube-canvas' });
    labelLayer = h('div', { class: 'cube-labels', 'aria-hidden': 'true' });
    tip = h('div', { class: 'tip', hidden: true });
    host.appendChild(canvasWrap);
    canvasWrap.appendChild(labelLayer);
    canvasWrap.appendChild(tip);
    host.appendChild(h('p', { class: 'note', id: 'cube-hint' }));

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    var cv = renderer.domElement;
    cv.setAttribute('role', 'img');
    cv.setAttribute('aria-label', t('cand.toggle3d'));
    canvasWrap.insertBefore(cv, labelLayer);
    scene = new THREE.Scene();
    camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
    camera.position.set(8.5, 5.5, 10.5);
    controls = new THREE.OrbitControls(camera, cv);
    controls.enablePan = false;
    controls.minDistance = 6; controls.maxDistance = 26;
    controls.addEventListener('change', render);
    scene.add(new THREE.AmbientLight(0xffffff, 0.75));
    var dl = new THREE.DirectionalLight(0xffffff, 0.7);
    dl.position.set(5, 8, 6);
    scene.add(dl);

    var G = M().GROUPS.length, O = M().ORGS.length, R = M().RELS.length;
    var hx = pos(G - 1, G, SP.x) + 0.8, hy = pos(O - 1, O, SP.y) + 0.7, hz = pos(R - 1, R, SP.z) + 0.7;
    var box = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(hx * 2, hy * 2, hz * 2)),
      new THREE.LineBasicMaterial({ color: new THREE.Color(M().cssVar('--line')) }));
    box.userData.edge = true;
    scene.add(box);
    scene.userData.box = box;
    scene.userData.half = { x: hx, y: hy, z: hz };

    var geo = new THREE.SphereGeometry(0.17, 16, 12);
    M().nature.forEach(function (r) {
      var gi = M().GROUPS.map(function (g) { return g.id; }).indexOf(r._g);
      var oi = M().ORGS.indexOf(r.organization);
      var ri = M().RELS.indexOf(r.relation_to_life);
      if (gi < 0 || oi < 0 || ri < 0) return;
      var rnd = hash(r.class_id);
      var m = new THREE.Mesh(geo, new THREE.MeshLambertMaterial({ color: colour(r.c14_status) }));
      m.position.set(pos(gi, G, SP.x) + (rnd() - 0.5) * 0.9, pos(oi, O, SP.y) + (rnd() - 0.5) * 0.7, pos(ri, R, SP.z) + (rnd() - 0.5) * 0.7);
      m.userData.row = r;
      scene.add(m);
      meshes.push(m);
    });

    ray = new THREE.Raycaster();
    mouse = new THREE.Vector2();
    cv.addEventListener('pointermove', onMove);
    cv.addEventListener('pointerleave', function () { setHover(null); });
    cv.addEventListener('pointerdown', function (e) { down = [e.clientX, e.clientY]; });
    cv.addEventListener('pointerup', function (e) {
      if (down && Math.abs(e.clientX - down[0]) + Math.abs(e.clientY - down[1]) < 6) {
        var m = pick(e);
        if (m) HL3.card.open(m.userData.row.class_id, null);
      }
      down = null;
    });

    if (window.ResizeObserver) new ResizeObserver(function () { requestAnimationFrame(resize); }).observe(host);
    window.addEventListener('resize', resize);
    if (window.IntersectionObserver) new IntersectionObserver(function (en) { onScreen = en[0].isIntersecting; if (onScreen) { resize(); } }).observe(host);
    else onScreen = true;
    built = true;
    makeLabels();
    update();
  }

  function addLabel(text, cls, vec) {
    var el = h('span', { class: 'cl ' + cls, text: text });
    labelLayer.appendChild(el);
    labels.push({ el: el, v: vec, key: null });
    return labels[labels.length - 1];
  }

  function makeLabels() {
    labelLayer.textContent = '';
    labels = [];
    var hf = scene.userData.half, G = M().GROUPS, O = M().ORGS, R = M().RELS;
    G.forEach(function (g, i) { addLabel(t(g.key), 'x', new THREE.Vector3(pos(i, G.length, SP.x), -hf.y - 0.4, hz(hf) + 0.5)).key = g.key; });
    O.forEach(function (o, i) { addLabel(t(M().orgKey(o)), 'y', new THREE.Vector3(-hf.x - 0.4, pos(i, O.length, SP.y), hz(hf) + 0.5)).key = M().orgKey(o); });
    R.forEach(function (r, i) { addLabel(t(M().relKey(r)), 'z', new THREE.Vector3(hf.x + 0.4, -hf.y - 0.4, pos(i, R.length, SP.z))).key = M().relKey(r); });
    addLabel(t('ui.group'), 'title', new THREE.Vector3(0, -hf.y - 1.2, hz(hf) + 0.9)).key = 'ui.group';
    addLabel(t('card.organization'), 'title', new THREE.Vector3(-hf.x - 1.2, 0, hz(hf) + 0.9)).key = 'card.organization';
    addLabel(t('card.relation'), 'title', new THREE.Vector3(hf.x + 1.2, -hf.y - 1.2, 0)).key = 'card.relation';
  }
  function hz(hf) { return hf.z; }

  function relabel() {
    if (!built) return;
    labels.forEach(function (l) { l.el.textContent = t(l.key); });
    host.querySelector('canvas').setAttribute('aria-label', t('cand.toggle3d'));
    document.getElementById('cube-hint').textContent = t('ui.cube_hint');
    render();
  }

  function resize() {
    if (!built || host.hidden) return;
    var w = canvasWrap.clientWidth;
    if (!w) return;
    var hh = Math.max(340, Math.min(560, Math.round(w * 0.72)));
    canvasWrap.style.height = hh + 'px';
    renderer.setSize(w, hh, false);
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    camera.aspect = w / hh;
    camera.updateProjectionMatrix();
    render();
  }

  var tmp;
  function render() {
    if (!built || host.hidden || !onScreen || document.hidden) return;
    if (pending) return;
    pending = true;
    requestAnimationFrame(function () {
      pending = false;
      if (!built || host.hidden) return;
      renderer.render(scene, camera);
      var w = canvasWrap.clientWidth, hh = canvasWrap.clientHeight;
      tmp = tmp || new THREE.Vector3();
      labels.forEach(function (l) {
        tmp.copy(l.v).project(camera);
        var vis = tmp.z < 1;
        l.el.style.display = vis ? '' : 'none';
        if (vis) l.el.style.transform = 'translate(' + ((tmp.x + 1) / 2 * w).toFixed(1) + 'px,' + ((1 - tmp.y) / 2 * hh).toFixed(1) + 'px) translate(-50%,-50%)';
      });
    });
  }

  function pick(e) {
    var r = renderer.domElement.getBoundingClientRect();
    mouse.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    ray.setFromCamera(mouse, camera);
    var vis = meshes.filter(function (m) { return m.visible; });
    var hit = ray.intersectObjects(vis, false);
    return hit.length ? hit[0].object : null;
  }
  function onMove(e) {
    if (e.buttons) { setHover(null); return; }
    var m = pick(e);
    setHover(m, e);
  }
  function setHover(m, e) {
    if (hovered && hovered !== m) { hovered.scale.set(1, 1, 1); }
    hovered = m;
    if (m) {
      m.scale.set(1.5, 1.5, 1.5);
      var r = canvasWrap.getBoundingClientRect();
      tip.hidden = false;
      tip.textContent = m.userData.row.class_id + ' ' + m.userData.row.structure;
      tip.style.left = Math.min(Math.max(e.clientX - r.left + 12, 4), Math.max(4, r.width - 230)) + 'px';
      tip.style.top = Math.max(e.clientY - r.top - 36, 4) + 'px';
      renderer.domElement.style.cursor = 'pointer';
    } else {
      tip.hidden = true;
      if (renderer) renderer.domElement.style.cursor = '';
    }
    render();
  }

  function update() {
    if (!built) return;
    meshes.forEach(function (m) { m.visible = HL3.candidates.passes(m.userData.row); });
    render();
  }

  function refreshColors() {
    if (!built) return;
    meshes.forEach(function (m) { m.material.color.copy(colour(m.userData.row.c14_status)); });
    scene.userData.box.material.color.set(M().cssVar('--line'));
    render();
  }

  function show() {
    if (!available()) return;
    var first = !built;
    if (first) build();
    host.hidden = false;
    relabel();
    update();
    resize();
    if (first) { onScreen = true; render(); }
  }
  function hide() { if (host) host.hidden = true; }

  HL3.cube = { available: available, show: show, hide: hide, update: update, relabel: relabel, refreshColors: refreshColors };
})();
