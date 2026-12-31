(function () {
  var $ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  // links with no page behind them yet stay still
  document.addEventListener('click', function (e) { var a = e.target.closest('a[href="#"]'); if (a) e.preventDefault(); });
  // direct links for the review: ...#OurCampuses opens that page
  var P = ['ShareYourStory', 'OurCampuses', 'Chantilly', 'Ashburn', 'Careers', 'ContactUs', 'OurStory', 'Leadership', 'FacultyStaff', 'ElementarySchool', 'MiddleSchool', 'HighSchool', 'News'];
  function go() { var h = location.hash.slice(1); if (P.indexOf(h) > -1 && !document.querySelector('.p-' + h)) location.replace(h + '.html'); }
  if (document.querySelector('.idx')) go();
  addEventListener('hashchange', go);
  // tabs
  $('[data-t]').forEach(function (b) {
    b.addEventListener('click', function () {
      var k = b.dataset.t, g = k.slice(0, -1);
      $('[data-t^="' + g + '"]').forEach(function (x) { x.setAttribute('aria-selected', String(x === b)); });
      $('[data-p^="' + g + '"]').forEach(function (x) { x.hidden = x.dataset.p !== k; });
    });
    b.addEventListener('keydown', function (e) {
      if (e.key !== 'ArrowRight' && e.key !== 'ArrowLeft') return;
      var all = $('[data-t]', b.parentNode), n = all[(all.indexOf(b) + (e.key === 'ArrowRight' ? 1 : all.length - 1)) % all.length];
      n.focus(); n.click(); e.preventDefault();
    });
  });
  // Watch: the video plays in place of the card; choosing another one stops it
  function stop() { $('video.vdp').forEach(function (v) { v.pause(); v.previousElementSibling.hidden = false; v.remove(); }); }
  $('.wch, .vd.wd2').forEach(function (a) {
    a.addEventListener('click', function (e) {
      e.preventDefault(); stop();
      var v = document.createElement('video'); v.className = 'vdp'; v.src = a.href; v.poster = a.querySelector('img').src; v.controls = true; v.playsInline = true; v.setAttribute('aria-label', a.getAttribute('aria-label').replace('Play video: ', ''));
      a.after(v); a.hidden = true; v.focus(); v.play().catch(function () {});
    });
  });
  $('.ply [data-t]').forEach(function (b) { b.addEventListener('click', stop); });
  // arrows beside the parent videos: previous / next, and round again
  $('.var').forEach(function (a) {
    a.addEventListener('click', function () {
      var all = $('[data-t]', a.closest('.ply')), i = all.findIndex(function (x) { return x.getAttribute('aria-selected') === 'true'; });
      all[(i + Number(a.dataset.go) + all.length) % all.length].click();
    });
  });
  // phone menu
  var mb = document.querySelector('.hd .menu'), mm = document.getElementById('mm');
  if (mb && mm) mb.addEventListener('click', function () { mm.hidden = !mm.hidden; mb.setAttribute('aria-expanded', String(!mm.hidden)); });
  // contact form
  var f = document.querySelector('[data-form]'); if (!f) return;
  var dd = f.querySelector('.tdd'), btn = dd.querySelector('button'), menu = dd.querySelector('.tddm'), first = btn.querySelector('span').textContent;
  function open(v) { menu.hidden = !v; btn.setAttribute('aria-expanded', String(v)); }
  function sync() {
    var t = f.querySelector('[name=topic]:checked'), inMenu = menu.contains(t), fb = t.value === '2', an = fb && f.querySelector('[name=reply]:checked').value === 'anon';
    btn.classList.toggle('on', inMenu);
    btn.querySelector('span').textContent = inMenu ? t.parentNode.querySelector('span').textContent : first;
    $('[data-if]', f).forEach(function (x) { x.hidden = !{ fb: fb, anon: an, named: !an }[x.dataset.if]; });
  }
  btn.addEventListener('click', function () { open(menu.hidden); });
  menu.addEventListener('click', function (e) { if (e.target.matches('input') && e.detail) { open(false); btn.focus(); } });
  document.addEventListener('click', function (e) { if (!dd.contains(e.target)) open(false); });
  f.addEventListener('keydown', function (e) { if (!menu.hidden && (e.key === 'Escape' || (e.key === 'Enter' && menu.contains(e.target)))) { open(false); btn.focus(); e.preventDefault(); } });
  f.addEventListener('change', sync);
  f.addEventListener('submit', function (e) { e.preventDefault(); });
  var ta = f.querySelector('[data-count]'); ta.addEventListener('input', function () { f.querySelector('[data-n]').textContent = ta.value.length; });
  sync();
})();
