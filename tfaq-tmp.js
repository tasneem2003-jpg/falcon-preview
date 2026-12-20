// Tuition FAQs page (2026-12-19, the user: a separate FAQ page under Tuition and Aid, like Sidwell).
// Built from a duplicate of the Admissions FAQ page (22269): same banner, header and footer; the topic sidebar, the
// group cards, the banner intro and the navy CTA band go; one plain list remains ("+" on the left, thin rules).
//   mode 'live'  : the 7 tuition questions as they are on the live site today (taken from the page itself)
//   mode 'draft' : the same questions with the 2027–28 numbers + the 3 new ones from the PDF, with yellow Confirm tags
// tfaqBuild(html, mode) works on the widget HTML or on a whole rendered page (both copies: .ab-dsk and .ab-phn).
var TFAQ_MARK = 'tfaq 2026-12-19';
var TFAQ_URL = 'https://falconacademy.org/tuition-financial-aid/';

var TFAQ_LIVE = [
  'How much is tuition for 2027–28?',
  'Which payment plans can I choose?',
  'Is there a sibling discount?',
  'What is the application fee, and is it refundable?',
  'Are there other ways to save?',
  'Do you offer financial aid?',
  'Which services cost extra?'
];

// mode 'admissions' (2026-12-20, the user: "make Admissions FAQ like the Tuition FAQs style"): the live Admissions FAQ page
// itself becomes the same plain list, keeping the 16 questions approved on the canvas on 2026-12-17 (patches/faq_plain.py KEEP)
var AFAQ_KEEP = [
  'Which grades are you enrolling for 2027–28?',
  'How do I apply?',
  'What is the application fee, and is it refundable?',
  'Which documents will I need?',
  'What happens after I apply?',
  'How much is tuition for 2027–28?',
  'Do you offer financial aid?',
  'Is there a sibling discount?',
  'When can we tour a campus?',
  'Where are the campuses?',
  'What are the school hours?',
  'Is transportation offered?',
  'Is Falcon accredited?',
  'Are Arabic and Islamic Studies part of the program?',
  'Do you offer after-school care?',
  'Is school lunch available?'
];

function tfaqCf(t) { return ' <mark class="ab-cf">Confirm: ' + t + '</mark>'; }
function tfaqGo(label, href) {
  return '<p class="ab-fq-links"><a class="ab-fq-go" href="' + href + '"><span class="ab-u">' + label + '</span><span aria-hidden="true">→</span></a></p>';
}
function tfaqItem(q, a, label, href) {
  return '<details class="ab-fq-item"><summary>' + q + '<span class="ab-fq-ic" aria-hidden="true"></span></summary>' +
    '<div class="ab-fq-a"><p>' + a + '</p>' + (label ? tfaqGo(label, href) : '') + '</div></details>';
}

// 2027–28 answers: numbers and wording from "Falcon Academy Tuition - Financial Aid page_ updated content 2027–2028" (PDF)
function tfaqDraftItems() {
  var T = 'Tuition &amp; Financial Aid';
  return [
    tfaqItem('How much is tuition for 2027–28?',
      'Tuition is $14,000 per year, the same for every grade, or $1,400 a month over 10 months. The technology fee is $600 per student per year.' + tfaqCf('still includes books?'), T, TFAQ_URL),
    tfaqItem('Which payment plans can I choose?',
      '10 monthly payments of $1,400 (Aug 15, 2027 to May 15, 2028), 2 payments of $7,000 (Aug 15, 2027 and Jan 15, 2028), or pay in full by June 15, 2027 and save $500 per student. You choose your plan when you sign the enrollment contract.', T, TFAQ_URL),
    tfaqItem('Is there a sibling discount?',
      'Yes. You save 5% for each additional sibling, whenever you enroll.', T, TFAQ_URL),
    tfaqItem('What is the application fee, and is it refundable?',
      'It is $150 per child, paid by credit card with the application form. It is non-refundable, covers processing and the placement assessment, and is the only fee before enrollment.', T, TFAQ_URL),
    tfaqItem('What is the tuition deposit?',
      'Each student needs a $1,400 tuition deposit to hold their seat. It isn’t an extra cost: the full amount is applied to your annual tuition, and it stays $1,400 regardless of any discounts.', T, TFAQ_URL),
    tfaqItem('Are there other ways to save?',
      'Yes. Enroll early: Priority Re-Enrollment saves returning families $650 per student (sign by February 1, 2027), Early Bird saves $500 per student (sign and pay the deposit by February 15, 2027) and Pay in Full saves $500 per student (by June 15, 2027). A new family referred by a Falcon family gets $500 off for each new student, or $1,000 with a founding family’s Legacy Voucher code until April 16, 2027 (the founding family gets $1,000 too).' + tfaqCf('still automatic?'), T, TFAQ_URL),
    tfaqItem('Can I combine incentives and discounts?',
      'Yes. The enrollment incentives, the sibling discount and the Pay-in-Full incentive can all be combined. A new family can also use one referral program: the Referral Credit or the Legacy Voucher, not both.', T, TFAQ_URL),
    tfaqItem('I’m a returning family. What should I do first?',
      'Sign your tuition agreement by February 1, 2027 for Priority Re-Enrollment ($650 per student), then pay your $1,400 deposit by February 15 to add the Early Bird discount ($500 per student).', T, TFAQ_URL),
    tfaqItem('Do you offer financial aid?',
      'Yes, through the Falcon Family Support Program. Aid is need-based and confidential, reviewed through SSS (school code 201332), and the deadline is July 1. It covers base tuition, and applying never affects admission.' + tfaqCf('same deadline for 2027?'), T, TFAQ_URL),
    tfaqItem('Which services cost extra?',
      'All are optional: transportation from $2,500 a year on selected routes, school lunch at $8 a meal, Extended Care at $35 a day, and the yearbook, billed in spring.', T, TFAQ_URL)
  ];
}

function tfaqBlock(h, start, tag) {
  var rx = new RegExp('<(/?)' + tag + '\\b[^>]*>', 'g'), depth = 0, m;
  rx.lastIndex = start;
  while ((m = rx.exec(h))) {
    depth += m[1] ? -1 : 1;
    if (depth === 0) return [start, rx.lastIndex];
  }
  throw new Error('unbalanced ' + tag);
}
function tfaqCutAll(h, marker, tag) {
  var i;
  while ((i = h.indexOf(marker)) >= 0) { var r = tfaqBlock(h, i, tag); h = h.slice(0, r[0]) + h.slice(r[1]); }
  return h;
}

var TFAQ_CSS = [
  '.ab-fqp{background:#FFFFFF!important;padding:40px 0 72px!important}',
  '.ab-fqp-in{max-width:860px}',
  '.ab-fqp .ab-fq-item{border-top:0!important;border-bottom:1px solid #DCE2EB!important;background:none!important}',
  '.ab-fqp .ab-fq-item:first-child{border-top:1px solid #DCE2EB!important}',
  '.ab-fqp .ab-fq-item summary{justify-content:flex-start!important;gap:14px!important;min-height:0!important;padding:14px 0!important;font-size:16.5px!important;font-weight:600!important;line-height:1.45!important;color:#13233F!important}',
  '.ab-fqp .ab-fq-item summary:hover{color:#1F3659!important;text-decoration:underline;text-underline-offset:3px}',
  '.ab-fqp .ab-fq-ic{order:-1;width:14px!important;height:14px!important;border-radius:0!important;background:none!important}',
  '.ab-fqp .ab-fq-ic::before,.ab-fqp .ab-fq-ic::after{width:12px!important;height:1.5px!important;margin:-.75px 0 0 -6px!important;background:#13233F!important}',
  '.ab-fqp .ab-fq-item[open] .ab-fq-ic{background:none!important}',
  '.ab-fqp .ab-fq-a{padding:0 0 18px 28px!important;font-size:15.5px!important;line-height:1.6!important;color:#3D4A60!important}',
  '.ab-fqp .ab-fq-go{min-height:28px!important;font-size:14.5px!important;font-weight:600!important}',
  '.ab-fqp-more{margin:32px 0 0!important;font-size:16px!important;line-height:1.6!important;color:#3D4A60!important}',
  '.ab-fqp-more a{color:#13233F;font-weight:600;text-decoration:underline;text-underline-offset:3px}',
  '.ab-cf{display:inline-block;margin-left:6px;padding:1px 8px;border-radius:6px;background:#FFE58A;color:#5A4300;font-size:12px;font-weight:700;line-height:1.6;vertical-align:1px}'
];
var TFAQ_PHONE = [
  '.ab-fqp{padding:28px 0 56px!important}',
  '.ab-fqp .ab-fq-item summary{font-size:16px!important}'
];
function tfaqCss() {
  var D = 'body .ab-root .ab-dsk.ab-dsk ', P = 'body .ab-root .ab-phn.ab-phn ';
  function scope(r, pre) { var i = r.indexOf('{'); return r.slice(0, i).split(',').map(function (s) { return pre + s; }).join(',') + r.slice(i); }
  return '<style id="tfaq-css">/* ' + TFAQ_MARK + ' */' + TFAQ_CSS.map(function (r) { return scope(r, D); }).join('') +
    TFAQ_CSS.map(function (r) { return scope(r, P); }).join('') + TFAQ_PHONE.map(function (r) { return scope(r, P); }).join('') + '</style>';
}

function tfaqBuild(h, mode) {
  if (h.indexOf(TFAQ_MARK) >= 0) throw new Error('already built');
  var more = '<p class="ab-fqp-more">Have a question that’s not listed here? Email ' +
    '<a href="mailto:admissions@falconacademy.org">admissions@falconacademy.org</a> or call <a href="tel:5718001382">571-800-1382</a>.</p>';
  var n = 0, from = 0, i;
  while ((i = h.indexOf('<main class="ab-fmain"', from)) >= 0) {
    var r = tfaqBlock(h, i, 'main'), main = h.slice(r[0], r[1]), items;
    if (mode === 'draft') items = tfaqDraftItems();
    else {
      var got = {}, rx = /<details class="ab-fq-item"[^>]*>[\s\S]*?<\/details>/g, m;
      while ((m = rx.exec(main))) {
        var q = /<summary[^>]*>\s*([^<]+?)\s*</.exec(m[0])[1];
        got[q] = m[0].replace(/<details class="ab-fq-item"[^>]*>/, '<details class="ab-fq-item">');
      }
      items = (mode === 'admissions' ? AFAQ_KEEP : TFAQ_LIVE).map(function (q) { if (!got[q]) throw new Error('missing: ' + q); return got[q]; });
    }
    var nu = '<main class="ab-fmain ab-fqp"><div class="ab-wrap"><div class="ab-fqp-in"><div class="ab-fqp-list">' +
      items.join('') + '</div>' + more + '</div></div></main>';
    h = h.slice(0, r[0]) + nu + h.slice(r[1]);
    from = r[0] + nu.length; n++;
  }
  if (n !== 2) throw new Error('expected 2 copies, found ' + n);
  h = tfaqCutAll(h, '<div class="ab-pb-intro"', 'div');
  h = tfaqCutAll(h, '<div class="ab-pb-below"', 'div'); // the phone copy of the banner intro (missed on 2026-12-19, fixed 12-20)
  h = tfaqCutAll(h, '<section class="ab-fh"', 'section');
  h = tfaqCutAll(h, '<section class="ab-cta-band"', 'section');
  if (mode !== 'admissions') h = h.split('<span class="ab-eyebrow ab-pg-name">Admissions FAQ</span>Admissions Questions, Clearly Answered')
    .join('<span class="ab-eyebrow ab-pg-name">Tuition FAQs</span>Tuition and Financial Aid Questions');
  var root = h.indexOf('<div class="ab-root">');
  return root >= 0 ? h.slice(0, root) + tfaqCss() + h.slice(root) : tfaqCss() + h;
}
