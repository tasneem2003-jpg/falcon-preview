// Cognia accreditation, December 2026: school copy "Falcon-Cognia-Accreditation-Website-Copy.docx" (21 Dec 2026).
// The user's choices (2026-12-21): IB rule wins over the doc ("IB World School" only for the MYP, PYP stays a candidate),
// the Cognia seal stands in for the social post image, grades written KG – G5 / G6 – G12, preview first, WordPress after her OK.
// Plain ES5 so it runs in QuickJS (preview build) and in the WordPress admin tab (go-live).
// cogniaPatch(html, page, U) -> {html, errs}; page = 'home' | 'accr' | 'news' | 'faq' | 'story'
// cogniaArticle(html, U) -> {html, errs}: turns a copy of the IB news page into the Cognia story
// U = {art, accr, news, tour, seal, sealWide, thumb}  (absolute or preview-relative URLs)

var COG_TITLE = 'Falcon Academy Earns Full Cognia Accreditation';
var COG_SUM = 'Falcon Academy is now fully accredited by Cognia, the global nonprofit organization that sets quality standards for schools.';
var COG_DATE = '2026-12-21', COG_DAY = 'Dec 21', COG_DAYY = 'Dec 21, 2026';
var COG_FAQ = 'Yes. Falcon Academy is fully accredited by Cognia, the global nonprofit organization that sets quality standards for schools. We earned Cognia accreditation in December 2026 after a whole-school review. Falcon is also an IB World School for the Middle Years Programme (MYP) and an IB Candidate School for the Primary Years Programme (PYP).';
var COG_OLD_FAQ = /Falcon Academy is an IB World School for the Middle Years Programme \(MYP\), an IB Candidate School for the Primary Years Programme \(PYP\), and a Candidate for Accreditation with Cognia\.( We are actively committed to meeting and maintaining these high global educational standards\.)?/g;
var CHECK = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20 6 9 17l-5-5"></path></svg>';

function cogRep(st, h, a, b, n, label) {
  var c = 0;
  var out = h.replace(a, function () { c++; return typeof b === 'function' ? b.apply(null, arguments) : b; });
  if (n !== null && c !== n) st.errs.push(label + ': ' + c + ' (want ' + n + ')');
  return out;
}
function cogG(s) { return new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'); }

var COG_CSS = '<style id="cognia-2026">' +
  // Home: three badges in one row under the two cards (IB | Cognia | PYP)
  'html body .ab-root .ab-dsk.ab-dsk .ab-kx.ab-kx-grid.ab-kx-3{grid-template-columns:repeat(6,minmax(0,1fr))}' +
  'html body .ab-root .ab-dsk.ab-dsk .ab-kx-3 > .ab-kx-main{grid-column:span 3}' +
  'html body .ab-root .ab-dsk.ab-dsk .ab-kx-3 > .ab-kx-box{grid-column:span 2;padding:22px 24px}' +
  'html body .ab-root .ab-kx-badge.ab-kx-seal{background:none;padding:0;border-radius:50%}' +
  // in the three-badge row every logo sits on its own line above the label, all 50px tall (the IB pills are 34px + 16px padding)
  'html body .ab-root .ab-dsk.ab-dsk .ab-kx-3 .ab-kx-top{flex-direction:column-reverse;flex-wrap:nowrap;align-items:flex-start;justify-content:flex-start;gap:14px}' +
  'html body .ab-root .ab-dsk.ab-dsk .ab-kx-3 .ab-kx-top > *{flex:none}' +
  'html body .ab-root .ab-kx-badge.ab-kx-seal img{height:50px;width:50px;max-width:none}' +
  'html body .ab-root .ab-phn.ab-phn .ab-kx-badge.ab-kx-seal{padding:0}' +
  'html body .ab-root .ab-phn.ab-phn .ab-kx-badge.ab-kx-seal img{height:52px;width:52px}' +
  // Accreditation: seal next to the section title, callout, two news cards
  'html body .ab-root .ab-cg-head{display:flex;align-items:center;gap:24px}' +
  'html body .ab-root .ab-cg-seal{flex:none;display:block;width:104px;height:104px}' +
  'html body .ab-root .ab-phn.ab-phn .ab-cg-head{gap:16px}' +
  'html body .ab-root .ab-phn.ab-phn .ab-cg-seal{width:76px;height:76px}' +
  'html body .ab-root .ab-cg-next{background:#F6F8FB;border-radius:10px;padding:18px 20px;display:flex;flex-direction:column;gap:6px}' +
  'html body .ab-root .ab-cg-next p{font-size:15px;line-height:1.6;color:#3D4A60;margin:0}' +
  'html body .ab-root .ab-cg-next p.ab-cg-next-h{font-size:16px;font-weight:600;color:#1A2740}' +
  'html body .ab-root .ab-cg-news{display:flex;flex-direction:column;gap:18px;width:100%;max-width:460px;justify-self:center}' +
  'html body .ab-root .ab-cg-news > a{max-width:none!important}' +
  // the September flyer a little smaller so the two cards end near the left column
  'html body .ab-root .ab-dsk.ab-dsk .ab-cg-news img[src*="cognia-visit"]{max-width:230px!important}' +
  '</style>';

function cogCss(st, h) {
  if (h.indexOf('id="cognia-2026"') >= 0) { st.errs.push('css: already there'); return h; }
  var i = h.indexOf('<div class="ab-root">');
  if (i < 0) { st.errs.push('css: no ab-root'); return h; }
  return h.slice(0, i) + COG_CSS + h.slice(i);
}

// ---- Home: Cognia badge next to the IB badge, PYP badge without Cognia, ticker item
function cogHome(st, h, U) {
  h = cogRep(st, h, /<div class="ab-kx ab-kx-grid">/g, '<div class="ab-kx ab-kx-grid ab-kx-3">', 2, 'kx grid');
  var box = '<a class="ab-kx-box" href="' + U.accr + '#cognia"><div class="ab-kx-top"><div class="ab-kx-tt"><span class="ab-cred-k">Accredited</span><h3>Cognia Accredited School</h3></div>' +
    '<span class="ab-kx-badge ab-kx-seal"><img width="400" height="400" src="' + U.seal + '" alt="Cognia Accredited seal" loading="lazy" decoding="async"></span></div>' +
    '<p>Fully accredited by Cognia, the global nonprofit organization that sets quality standards for schools, since December 2026.</p>' +
    '<span class="ab-kx-go">What Accreditation Means <span aria-hidden="true">→</span></span></a>';
  // after the IB (MYP) box
  h = cogRep(st, h, /(<a class="ab-kx-box" href="[^"]*middle-years[^"]*">[\s\S]*?<\/a>)(<a class="ab-kx-box")/g, function (m, a, b) { return a + box + b; }, 2, 'cognia box');
  h = cogRep(st, h, /<h3>“PYP” and “Cognia”<\/h3>/g, '<h3>IB Candidate School for the PYP</h3>', 2, 'pyp heading');
  h = cogRep(st, h, / The school is also a Candidate for Accreditation with Cognia\./g, '', 2, 'pyp text');
  // ticker: the newest story first (visible sets + aria-hidden copies)
  h = cogRep(st, h, /(<div class="ab-nt-set"( aria-hidden="true")?>)(<a class="ab-nt-item" href="[^"]*"( tabindex="-1")?>(<img[^>]*>))/g, function (m, set, hid, first, ti, img) {
    return set + '<a class="ab-nt-item" href="' + U.art + '"' + (hid ? ' tabindex="-1"' : '') + '>' + img + 'Falcon Academy is now Cognia Accredited.</a>' + first;
  }, null, 'ticker');
  if (h.indexOf('now Cognia Accredited.</a>') < 0) st.errs.push('ticker: not added');
  return h;
}

// ---- Accreditation page: the Cognia section and the FAQ answer
function cogAccr(st, h, U) {
  h = cogRep(st, h, /<div style="display: flex; flex-direction: column; gap: 6px;">\s*(<h2[^>]*>)Pursuing Cognia Accreditation<\/h2>\s*(<p class="ab-muted"[^>]*>A whole-school review[^<]*<\/p>)\s*<\/div>/g, function (m, h2, sub) {
    return '<div class="ab-cg-head"><img class="ab-cg-seal" width="400" height="400" src="' + U.seal + '" alt="Cognia Accredited seal" loading="lazy" decoding="async"><div style="display: flex; flex-direction: column; gap: 6px;">' + h2 + 'Cognia Accredited</h2>' + sub + '</div></div>';
  }, 2, 'cognia head');
  h = cogRep(st, h, /<p style="font-size: 16px; line-height: 1.65;">Falcon Academy is a <strong[^>]*>Candidate for Accreditation with Cognia<\/strong>\.[\s\S]*?<\/p>/g,
    '<p style="font-size: 16px; line-height: 1.65;">In December 2026, Falcon Academy earned full accreditation from Cognia, the global nonprofit organization that sets quality standards for schools. Cognia accredits schools in the United States and around the world through its accreditation divisions, NCA CASI, NWAC and SACS CASI, which appear on our seal.</p>' +
    '<p style="font-size: 16px; line-height: 1.65;">Accreditation is not a single test. Cognia’s team looked at the whole school: they visited classrooms, reviewed our evidence and met with school leaders, teachers, students and families. Earning it means Falcon meets Cognia’s standards for learning, leadership and student success.</p>', 2, 'cognia body');
  h = cogRep(st, h, />What Cognia evaluates</g, '>What Cognia evaluated<', 2, 'evaluated label');
  h = cogRep(st, h, /Falcon applied and was accepted as a candidate school\./g, 'Falcon applied and was accepted as a Cognia candidate school.', 2, 'step 1');
  h = cogRep(st, h, /The Cognia team visited classrooms and met leaders, teachers and families\./g, 'The Cognia team visited classrooms and met school leaders, teachers and families.', 2, 'step 2');
  h = cogRep(st, h, /<span class="ab-dot" style="background: rgb\(255, 255, 255\); border: 2px dashed[^"]*">3<\/span><div>(<p style="font-size: 16px; font-weight: 700; color: rgb\(26, 39, 64\);">)Accreditation decision<\/p><\/div><\/div>/g, function (m, p) {
    return '<span class="ab-dot" style="background: rgb(226, 243, 234); color: rgb(28, 107, 67);">' + CHECK + '</span><div>' + p + 'Accredited · December 2026</p><p class="ab-muted" style="font-size: 14.5px;">Cognia awarded Falcon Academy full accreditation.</p></div></div>' +
      '<div class="ab-cg-next"><p class="ab-cg-next-h">What Comes Next</p><p>Accreditation is not a one-time award. Cognia reviews accredited schools on a regular cycle, and we keep improving between reviews, using MAP results, classroom observations and family feedback.</p></div>';
  }, 2, 'step 3 + next');
  // news: the new story first, the September visit card kept under it
  h = cogRep(st, h, /(<a class="ab-card( ab-news-card)?" href="[^"]*\/news\/"[^>]*>\s*<div style="background: rgb\(238, 242, 247\); padding: 22px; display: flex; justify-content: center;"><img[^>]*cognia-visit[^>]*><\/div>[\s\S]*?<\/a>)/g, function (m, old, nc) {
    var card = '<a class="ab-card' + (nc || '') + '" href="' + U.art + '" style="overflow: hidden; display: flex; flex-direction: column; text-decoration: none; color: inherit; width: 100%;">' +
      '<div style="background: rgb(238, 242, 247); padding: 22px; display: flex; justify-content: center;"><img width="400" height="400" src="' + U.seal + '" alt="Cognia Accredited seal" style="width: 100%; max-width: 190px; height: auto; display: block;" loading="lazy" decoding="async"></div>' +
      '<div style="padding: 18px 20px; display: flex; flex-direction: column; gap: 6px;"><span class="ab-tag ab-t-blue" style="align-self: flex-start; font-size: 13px; font-weight: 700;">News · Dec 2026</span>' +
      '<p style="font-size: 17px; font-weight: 700; color: rgb(26, 39, 64);">Falcon Academy is now Cognia Accredited</p><span class="ab-more" style="font-size: 15px;">Read the story <span aria-hidden="true">→</span></span></div></a>';
    return '<div class="ab-cg-news">' + card + old + '</div>';
  }, 2, 'news cards');
  h = cogRep(st, h, COG_OLD_FAQ, COG_FAQ, 2, 'faq');
  return h;
}

// ---- News page: the story at the top of December 2026 (copies the first December row as the pattern)
function cogNews(st, h, U) {
  var k = 0;
  return cogRep(st, h, /(<h2 class="ab-ngroup-h">December 2026<\/h2>\s*)(<article class="ab-nrow-w"[\s\S]*?<\/article>)/g, function (m, head, row) {
    var r = row.replace(/data-k-topic="[^"]*"/, 'data-k-topic="academics"')
      .replace(/data-text="[^"]*"/, 'data-text="' + COG_TITLE + ' ' + COG_SUM + ' Academics"')
      .replace(/href="[^"]*"/, 'href="' + U.art + '"')
      .replace(/<img[^>]*class="ab-nthumb"[^>]*>/, '<img width="480" height="360" class="ab-nthumb" src="' + U.thumb + '" alt="" loading="lazy" decoding="async">')
      .replace(/<time datetime="[^"]*">[^<]*<\/time>/, '<time datetime="' + COG_DATE + '">' + COG_DAY + '</time>')
      .replace(/<span class="ab-ntag">[^<]*<\/span>/, '<span class="ab-ntag">Academics</span>')
      .replace(/<h3 class="ab-ntitle">[^<]*<\/h3>/, '<h3 class="ab-ntitle">' + COG_TITLE + '</h3>')
      .replace(/<span class="ab-nsum">[^<]*<\/span>/, '<span class="ab-nsum">' + COG_SUM + '</span>')
      .replace('<article class="ab-nrow-w"', '<article id="cognia' + (k++ ? '-m' : '') + '" class="ab-nrow-w"');
    return head + r + '\n          \n            ' + row;
  }, 2, 'news row');
}

function cogFaq(st, h) { return cogRep(st, h, COG_OLD_FAQ, COG_FAQ, null, 'faq'); }
function cogStory(st, h) {
  return cogRep(st, h, /an IB Candidate School for the PYP, and a candidate for Cognia accreditation\./g, 'an IB Candidate School for the PYP, and a Cognia Accredited school.', null, 'story');
}

function cogniaPatch(h, page, U) {
  var st = { errs: [] };
  if (page === 'home') { h = cogCss(st, h); h = cogHome(st, h, U); }
  else if (page === 'accr') { h = cogCss(st, h); h = cogAccr(st, h, U); }
  else if (page === 'news') h = cogNews(st, h, U);
  else if (page === 'faq') h = cogFaq(st, h);
  else if (page === 'story') h = cogStory(st, h);
  else st.errs.push('unknown page ' + page);
  return { html: h, errs: st.errs };
}

// ---- The story page, made from a copy of the IB story page (same header, footer, More News look)
function cogArticleBody(S, U) {
  var h1 = S ? '<p data-fa-h1 role="heading" aria-level="1" id="art-title-m">' + COG_TITLE + '</p>' : '<h1 id="art-title">' + COG_TITLE + '</h1>';
  return '<article class="ab-card ab-art" aria-labelledby="art-title' + S + '">\n' +
    '        <a class="ab-art-back" href="' + U.news + '">← All News</a>\n' +
    '        <header style="display: flex; flex-direction: column; gap: 12px;">\n' +
    '          <p class="ab-art-meta"><time datetime="' + COG_DATE + '">' + COG_DAYY + '</time><span class="ab-art-bar" aria-hidden="true">|</span>Academics</p>\n' +
    '          ' + h1 + '\n' +
    '        </header>\n' +
    '        <figure class="ab-art-fig">\n' +
    '          <img width="1136" height="600" src="' + U.sealWide + '" alt="The Cognia Accredited seal, with the accreditation divisions NCA CASI, NWAC and SACS CASI" fetchpriority="high" loading="eager" decoding="async">\n' +
    '        </figure>\n' +
    '        <div class="ab-art-body">\n' +
    '          <p>We are proud to share that Falcon Academy is now fully accredited by Cognia, the global nonprofit organization that sets quality standards for schools.</p>\n' +
    '          <p>Accreditation is a voluntary, whole-school review. In September 2026, a Cognia team visited our campuses, observed classrooms and met with school leaders, teachers, students and families. They looked at how Falcon is led, how our teachers teach and how the school runs every day. In December 2026, Cognia awarded Falcon Academy full accreditation.</p>\n' +
    '          <p>For families, accreditation means an outside, independent body has checked that our school meets clear standards for learning, leadership and student success. It also commits us to keep improving: Cognia reviews accredited schools on a regular cycle.</p>\n' +
    '          <p>This milestone belongs to our whole Falcon family: our dedicated teachers and staff, our hardworking students, and the parents who trust us every day. Thank you.</p>\n' +
    '          <p>Falcon Academy is an IB World School for the Middle Years Programme (MYP) and a Cognia Accredited school, with campuses in Chantilly (KG – G5) and Ashburn (G6 – G12).</p>\n' +
    '        </div>\n' +
    '        <nav class="ab-art-next" aria-label="Next steps">\n' +
    '          <h2>See Falcon for Yourself</h2>\n' +
    '          <a class="ab-btn ab-btn-gold" href="' + U.tour + '">Schedule a Tour</a>\n' +
    '          <a class="ab-btn ab-btn-outline" href="' + U.accr + '#cognia">What Accreditation Means</a>\n' +
    '        </nav>\n' +
    '    </article>';
}

function cogniaArticle(h, U) {
  var st = { errs: [] };
  var n = 0;
  h = h.replace(/<article class="ab-card ab-art" aria-labelledby="art-title(-m)?">[\s\S]*?<\/article>/g, function (m, mm) { n++; return cogArticleBody(mm || '', U); });
  if (n !== 2) st.errs.push('article copies: ' + n);
  // More News: the ISLA story first, then the IB story, then the newest other one (no self link)
  h = cogRep(st, h, /(<div class="ab-mn-grid">\s*)(<a class="ab-card ab-news-card ab-mn-card"[\s\S]*?<\/a>)(\s*<a class="ab-card ab-news-card ab-mn-card"[\s\S]*?<\/a>)(\s*<a class="ab-card ab-news-card ab-mn-card"[\s\S]*?<\/a>)/g, function (m, head, c1, c2, c3) {
    function card(c, href, img, w, hh, pos, tag, tcls, dt, dtxt, title) {
      return c.replace(/href="[^"]*"/, 'href="' + href + '"')
        .replace(/<img[^>]*>/, '<img width="' + w + '" height="' + hh + '" src="' + img + '" alt="" style="object-position: ' + pos + ';" loading="lazy" decoding="async">')
        .replace(/<span class="ab-tag[^"]*">[^<]*<\/span>/, '<span class="ab-tag ' + tcls + '">' + tag + '</span>')
        .replace(/<time datetime="[^"]*">[^<]*<\/time>/, '<time datetime="' + dt + '">' + dtxt + '</time>')
        .replace(/<span class="ab-mn-title">[^<]*<\/span>/, '<span class="ab-mn-title">' + title + '</span>');
    }
    var isla = card(c1, U.isla, 'https://falconacademy.org/wp-content/uploads/2026/12/falcon-isla-retreat-guests-applauding-w480.webp', 480, 360, '50% 40%', 'School Life', 'ab-t-slate', '2026-12-04', 'Dec 4, 2026', 'In Their Words: Islamic School Leaders Visit Falcon Academy');
    var ib = card(c1, U.ib, 'https://falconacademy.org/wp-content/uploads/2026/11/falcon-ib-certificate-of-authorization-falcon-academy-is-w800.webp', 800, 567, '4% 28%', 'Academics', 'ab-t-blue', '2026-11-12', 'Nov 12, 2026', 'Falcon Academy Is Now an IB World School for the MYP');
    return head + isla + '\n        ' + ib + '\n        ' + c1;
  }, 2, 'more news');
  return { html: h, errs: st.errs };
}
