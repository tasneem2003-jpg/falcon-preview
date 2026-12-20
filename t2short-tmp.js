// Tuition 2027-28, short version (2026-12-17): 9 sections -> 2 tabs (Tuition | Financial Aid) with plain tables, no cards.
// Runs on the widget HTML after tuition_2027_draft.js. shortenAll(html) -> html. Pure string work, no DOM.
// Used by tuition_2027_static.py (QuickJS) for the preview copy and pasted into the browser for WP draft 23481.
var T2_MARK = 't2-short 2026-12-17';

function t2idx(h, s, from) { var i = h.indexOf(s, from || 0); if (i < 0) throw new Error('t2: not found: ' + s.slice(0, 60)); return i; }

var CF_BOOKS = '<mark class="ab-cf">Confirm: still includes books?</mark>';
var CF_DEP = '<mark class="ab-cf">Confirm: how the deposit is credited against the monthly and 2-payment plans</mark>';
var CF_AUTO = '<mark class="ab-cf">Confirm: still automatic?</mark>';

// v3 (2026-12-17, the user: "like Sidwell"): navy uppercase headings, striped tables, one short label per row, a side column with the next steps
// 2026-12-20 (the user: "all tables the same", like Your Lowest Tuition): 3 levels in every row: the name dark 16, the details
// (the part in brackets, deadlines, savings used) grey 14, the amount navy 16 / 500
function t2row(k, v, w) {
  k = k.replace(/ \(([^()<>]+)\)/, ' <span class="t2-sub">($1)</span>');
  return '<tr><td class="t2-k">' + k + '</td>' + (w !== undefined ? '<td class="t2-w">' + w + '</td>' : '') + '<td class="t2-v">' + v + '</td></tr>';
}
function t2h(id, text) { return '<h2' + (id ? ' id="' + id + '"' : '') + ' class="t2-h2">' + text + '</h2>'; }

function t2tuition(S) {
  return '<section id="tuition' + S + '" class="t2-sec" aria-labelledby="tuition-title' + S + '">' +
    t2h('tuition-title' + S, '2027 – 28 School Year') +
    '<table class="t2-t"><tbody>' +
    t2row('KG – G5 (Chantilly Campus)', '$14,000') +
    t2row('G6 – G12 (Ashburn Campus)', '$14,000') +
    '</tbody></table>' +
    '</section>' +
    '<section id="fees' + S + '" class="t2-sec" aria-labelledby="fees-title' + S + '">' +
    t2h('fees-title' + S, 'Fees') +
    '<table class="t2-t"><tbody>' +
    t2row('Technology fee (per student, per year)' + CF_BOOKS, '$600') +
    t2row('Tuition deposit (applied to tuition)' + CF_DEP, '$1,400') +
    t2row('Application fee (one time, non-refundable)', '$150') +
    '</tbody></table>' +
    // 2026-12-20 (the user agreed): each condition sits under the table it belongs to, not in the side column
    '<p class="t2-note">The deposit holds your child’s seat. It counts toward tuition and stays $1,400 with any discount.</p>' +
    '</section>' +
    '<section id="plans' + S + '" class="t2-sec" aria-labelledby="plans-title' + S + '">' +
    t2h('plans-title' + S, 'Payment Plans') +
    '<table class="t2-t"><tbody>' +
    t2row('10 monthly payments (Aug 15 – May 15)', '$1,400 / month') +
    t2row('2 payments (Aug 15 and Jan 15)', '$7,000 × 2') +
    t2row('Pay in full (by June 15)', '$13,500') +
    '</tbody></table>' +
    '<p class="t2-note">You choose your plan when you sign the tuition agreement. Monthly payments are automatic, by card or bank. The technology fee is billed with the first payment.</p>' +
    '</section>' +
    '<section id="services' + S + '" class="t2-sec" aria-labelledby="services-title' + S + '">' +
    t2h('services-title' + S, 'Optional Services') +
    '<table class="t2-t"><tbody>' +
    t2row('Transportation (selected routes)', 'From $2,500 / year') +
    t2row('School lunch (halal)', '$8 / meal') +
    t2row('<a class="t2-a" href="https://falconacademy.org/extended-care/">Extended Care</a> (3:00 – 5:30 PM)', '$35 / day') +
    t2row('Yearbook (billed in spring)', 'Optional') +
    '</tbody></table>' +
    '</section>';
}

function t2low(f, u, t, v) { return '<tr><td class="t2-k">' + f + '</td><td class="t2-u">' + u + '</td><td class="t2-w">' + t + '</td><td class="t2-v">' + v + '</td></tr>'; }
function t2save(S) {
  return '<section id="save' + S + '" class="t2-sec" aria-labelledby="save-title' + S + '">' +
    t2h('save-title' + S, 'Ways to Save') +
    '<table class="t2-t t2-t3 t2-ways" id="incentives' + S + '"><thead><tr><th scope="col">Saving</th><th scope="col">Deadline</th><th scope="col">Amount</th></tr></thead><tbody>' +
    t2row('Priority Re-Enrollment (returning)', '$650 / student', 'Feb 1, 2027') +
    t2row('Early Bird', '$500 / student', 'Feb 15, 2027') +
    t2row('Pay in Full', '$500 / student', 'Jun 15, 2027') +
    t2row('Sibling Discount', '5% / sibling', 'Ongoing') +
    t2row('Referral Credit (new families)', '$500 / student', 'Ongoing') +
    t2row('Founding Family Legacy Voucher', '$1,000 / family', 'Apr 16, 2027') +
    '</tbody></table>' +
    // 2026-12-20 (the user: too much text): one line. "Savings add up" is said by Your Lowest Tuition right below; the founding family's $1,000 is in the 2027–28 FAQ
    '<p class="t2-note">To use a referral, add the Falcon family’s name or your Legacy Voucher code to your application. New families can use one, not both.' + CF_AUTO + '</p>' +
    '</section>' +
    // 2026-12-19, the user could not tell how the lowest-tuition table relates to Ways to Save: it is now its own section
    // that says it is the savings above added up, with the savings each family uses (the PDF's "Incentives used" column)
    '<section id="lowest' + S + '" class="t2-sec" aria-labelledby="lowest-title' + S + '">' +
    t2h('lowest-title' + S, 'Your Lowest Tuition') +
    '<p class="t2-lead">The savings above add up. This is what one student’s tuition can come to.</p>' +
    '<table class="t2-t t2-low"><thead><tr><th scope="col">Family</th><th scope="col">Savings used</th><th scope="col">Tuition</th><th scope="col">You save</th></tr></thead><tbody>' +
    t2low('Returning', 'Priority Re‑Enrollment + Early Bird + Pay in Full', '$12,350', '$1,650') +
    t2low('New', 'Early Bird + Pay in Full', '$13,000', '$1,000') +
    t2low('New, referred', 'Early Bird + Pay in Full + Referral Credit', '$12,500', '$1,500') +
    '</tbody></table>' +
    '<p class="t2-note">Tuition only. Excludes the technology fee, the sibling discount and Legacy Voucher credits.</p>' +
    '</section>';
}

// side column v4 (2026-12-19, the user: "put the PDF's information in the side column instead of buttons, keep the colours"):
// gold = the one call to action, navy = key dates (what to do by when), light = good to know + using a referral, then the office.
function t2date(d, t) { return '<li><span class="t2-dd">' + d + '</span><span class="t2-dt">' + t + '</span></li>'; }
function t2side(S) {
  return '<aside class="t2-side" aria-label="Dates and details">' +
    '<a class="t2-box t2-box-gold" href="https://falconacademy.org/how-to-apply/"><span class="t2-box-t">Ready to Apply?</span><span class="t2-box-s">Start the process here <span aria-hidden="true">→</span></span></a>' +
    '<section class="t2-pn t2-pn-navy" aria-labelledby="t2-dates' + S + '"><h3 class="t2-pn-t" id="t2-dates' + S + '">Key Dates</h3><ol class="t2-dl">' +
    t2date('Feb 1, 2027', 'Returning families: sign your tuition agreement for Priority Re‑Enrollment') +
    t2date('Feb 15, 2027', 'Sign and pay the $1,400 deposit for Early Bird') +
    t2date('Mar 31, 2027', 'Deposit due for Priority Re‑Enrollment') +
    t2date('Apr 16, 2027', 'Last day for Legacy Voucher codes') +
    t2date('Jun 15, 2027', 'Pay in full to save $500') +
    t2date('Jul 1, 2027', 'Financial aid deadline') +
    t2date('Aug 15, 2027', 'First payment, with the technology fee') +
    '</ol></section>' +
    // 2026-12-20: "Good to Know" and "Using a Referral" left the side column; their lines now sit under Fees, Payment Plans and Ways to Save
    // (next to the price they explain, and not below everything on phone). Key Dates stays as the one summary worth repeating.
    '<div class="t2-office"><p class="t2-pn-t">Admissions Office</p>' +
    '<a class="t2-a" href="tel:5718001382">571-800-1382</a><a class="t2-a" href="mailto:admissions@falconacademy.org">admissions@falconacademy.org</a>' +
    '<p class="t2-links"><a class="t2-a" href="https://falconacademy.org/visit-book-a-tour/">Book a free tour <span aria-hidden="true">→</span></a><a class="t2-a" href="https://falconacademy.org/tuition-faqs/">Questions? See the FAQs <span aria-hidden="true">→</span></a></p></div>' +
    '</aside>';
}

var CF_COMB = '<mark class="ab-cf">Confirm: aid combines with the incentives?</mark>';
var CF_DL = '<mark class="ab-cf">Confirm: same deadline for 2027?</mark>';
var SSS_URL = 'https://sssandtadsfa.my.site.com/familyportal/FamilyLogin?startURL=%2Ffamilyportal';

// Financial Aid (v3): the same striped tables as the Tuition tab
function t2aid(S) {
  return '<section id="aid' + S + '" class="t2-sec" aria-labelledby="aid-title' + S + '">' +
    t2h('aid-title' + S, 'Financial Aid') +
    '<table class="t2-t"><tbody>' +
    t2row('Based on financial need, not grades', '') +
    t2row('Never affects admission', '') +
    t2row('Covers tuition only, not books or transport', '') +
    t2row('Works with the sibling discount and other savings' + CF_COMB, '') +
    t2row('Renew every year; decisions in 3–4 weeks', '') +
    '</tbody></table>' +
    '</section>' +
    '<section id="aid-steps' + S + '" class="t2-sec" aria-labelledby="aid-steps-title' + S + '">' +
    t2h('aid-steps-title' + S, 'Apply in 3 Steps') +
    '<ol class="t2-step">' +
    '<li><span class="t2-sn" aria-hidden="true">1</span><span class="t2-st">Open the SSS Family Portal</span></li>' +
    '<li><span class="t2-sn" aria-hidden="true">2</span><span class="t2-st">Enter Falcon’s school code <span class="t2-code">201332</span></span></li>' +
    '<li><span class="t2-sn" aria-hidden="true">3</span><span class="t2-st">Upload your latest W-2s and 1040</span></li>' +
    '</ol>' +
    '<p class="t2-dl3">Deadline: <strong>July 1</strong>' + CF_DL + '</p>' +
    '<a class="t2-btn" href="' + SSS_URL + '" target="_blank" rel="noopener noreferrer">Start Aid Application <span aria-hidden="true">↗</span></a>' +
    '</section>';
}

function shortenCopy(h, S) {
  if (h.indexOf('class="t2-tabs"') >= 0) throw new Error('t2: already applied');
  // 1. jump links -> two tabs with a sliding gold line
  var n0 = t2idx(h, '<nav class="ab-jump"'), n1 = t2idx(h, '</nav>', n0) + 6;
  var tabs = '<div class="t2-tabs" role="tablist" aria-label="Tuition and Financial Aid">' +
    '<button type="button" class="t2-tab" role="tab" id="t2-tab-tu' + S + '" aria-controls="t2-tu' + S + '" aria-selected="true">Tuition</button>' +
    '<button type="button" class="t2-tab" role="tab" id="t2-tab-aid' + S + '" aria-controls="t2-aid' + S + '" aria-selected="false" tabindex="-1">Financial Aid</button>' +
    '<span class="t2-ind" aria-hidden="true"></span></div>';
  h = h.slice(0, n0) + tabs + h.slice(n1);
  // 2. nine sections -> two panels
  var r0 = t2idx(h, '<section id="tuition' + S + '"'), r1 = t2idx(h, '<section id="faq' + S + '"', r0);
  var c0 = t2idx(h, '<section id="calculator' + S + '"', r0), c1 = t2idx(h, '<section id="plans' + S + '"', c0);
  var a0 = t2idx(h, '<section id="aid' + S + '"', r0), a1 = t2idx(h, '<section id="save' + S + '"', a0);
  var calc = h.slice(c0, c1).replace(/ style="margin-top: 38px;/, ' style="margin-top: 44px;');
  var aid = t2aid(S);
  var panels = '<div class="t2-grid"><div class="t2-main">' +
    '<div class="t2-panel" role="tabpanel" id="t2-tu' + S + '" aria-labelledby="t2-tab-tu' + S + '" tabindex="-1">' +
    t2tuition(S) + t2save(S) + calc + '</div>' +
    '<div class="t2-panel" role="tabpanel" id="t2-aid' + S + '" aria-labelledby="t2-tab-aid' + S + '" tabindex="-1" hidden>' + aid + '</div>' +
    '</div>' + t2side(S) + '</div>';
  h = h.slice(0, r0) + panels + h.slice(r1);
  // 2b. the FAQ leaves this page (like Sidwell: "FAQs" sits under Tuition in the Admissions menu); its 4 questions move to Admissions FAQ on switch day
  var f0 = t2idx(h, '<section id="faq' + S + '"'), f1 = t2idx(h, '</section>', f0) + 10;
  h = h.slice(0, f0) + h.slice(f1);
  // 2c. the intro line under the banner goes (2026-12-17, the user did not like it; Sidwell has none): the tabs follow the photo
  var i0 = h.indexOf('No hidden fees');
  if (i0 >= 0) { var q0 = h.lastIndexOf('<section', i0), q1 = t2idx(h, '</section>', i0) + 10; h = h.slice(0, q0) + h.slice(q1); }
  // 3. the "Still Not Sure" band is now a line at the end of Financial Aid
  var b0 = h.indexOf('<section class="ab-cta-band">');
  if (b0 >= 0) { var b1 = t2idx(h, '</section>', b0) + 10; h = h.slice(0, b0) + h.slice(b1); }
  return h;
}

var T2_RULES = [
  '.t2-tabs{display:flex;gap:40px;position:relative;border-bottom:1px solid #DCE2EB}',
  '.t2-tab{appearance:none;-webkit-appearance:none;background:none;border:0;margin:0;padding:15px 0 13px;font-family:inherit;font-size:16px;font-weight:600;line-height:1.2;color:#5E6878;cursor:pointer;transition:color .25s ease}',
  '.t2-tab:hover,.t2-tab[aria-selected="true"]{color:#13233F;background:none}',
  '.t2-tab:focus-visible{outline:3px solid #E7A11C;outline-offset:3px;border-radius:4px}',
  '.t2-ind{position:absolute;left:0;bottom:-1px;height:3px;width:0;background:#E7A11C;transform:translateX(0);transition:transform .4s cubic-bezier(.22,.8,.24,1),width .4s cubic-bezier(.22,.8,.24,1)}',
  '.ab-tu-bar{position:static!important;top:auto!important;box-shadow:none!important}',
  '.ab-tu-bar + main{background:#FFFFFF!important;padding-top:36px!important;border-top:0!important}',
  '.t2-grid{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:56px;align-items:start}',
  '.t2-main{min-width:0}',
  '.t2-panel[hidden]{display:none}',
  '.t2-panel:focus{outline:0}',
  '.t2-sec + .t2-sec{margin-top:36px;padding-top:28px;border-top:1px solid #DCE2EB}',
  '.t2-h2{font-size:20px;font-weight:700;line-height:1.3;letter-spacing:.03em;text-transform:uppercase;color:#13233F;margin:0 0 16px}',
  '.t2-t{width:100%;border-collapse:collapse;font-size:16px;line-height:1.45;color:#243044}',
  '.t2-t tbody tr:nth-child(odd){background:#ECEFF4}',
  '.t2-t tbody tr:nth-child(even){background:#F6F8FB}',
  '.t2-t th{text-align:left;font-size:12px;font-weight:600;letter-spacing:.07em;text-transform:uppercase;color:#5E6878;padding:0 20px 8px}',
  '.t2-t td{padding:12px 20px;vertical-align:middle}',
  '.t2-t th:last-child,.t2-t td:last-child{text-align:right}',
  '.t2-t .t2-k{font-weight:400}',
  '.t2-t .t2-v{font-weight:500;color:#13233F;white-space:nowrap}',
  '.t2-t .t2-w{white-space:nowrap}',
  '.t2-t .t2-sub,.t2-ways .t2-w,.t2-low .t2-u{font-size:14px;color:#5E6878;font-weight:400}',
  '.t2-low .t2-v{color:#243044;font-weight:400}',
  '.t2-note{font-size:14px;line-height:1.5;text-wrap:pretty;color:#5E6878;margin:10px 0 0;max-width:none!important}',
  '.t2-lead{margin:-6px 0 16px;font-size:16px;text-wrap:pretty;line-height:1.5;color:#5E6878;max-width:none!important}',
  '.t2-low .t2-w{color:#13233F;font-weight:500}',
  '.t2-h3{margin:32px 0 10px;font-size:16px;font-weight:600;line-height:1.35;color:#13233F}',
  '.t2-a{color:#13233F;font-weight:500;text-decoration:underline;text-underline-offset:3px;text-decoration-thickness:1.5px}',
  '.t2-a:hover{color:#B4740A}',
  '.t2-n{display:inline-flex;align-items:center;justify-content:center;width:22px;height:22px;margin-right:12px;box-sizing:border-box;border:1.5px solid #13233F;border-radius:50%;color:#13233F;font-size:12px;font-weight:600;line-height:1;vertical-align:-1px}',
  '.t2-code{display:inline-block;padding:0 8px;border:1px dashed #A9B3C2;border-radius:6px;font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;font-size:14px;letter-spacing:.06em;color:#13233F;background:#FFFFFF}',
  '.t2-step{list-style:none;margin:8px 0 0;padding:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:0 24px}',
  '.t2-step li{position:relative;display:flex;flex-direction:column;align-items:flex-start;gap:14px}',
  '.t2-step li::after{content:"";position:absolute;top:17px;left:48px;right:-12px;height:1.5px;background:#C3CBD8}',
  '.t2-step li:last-child::after{display:none}',
  '.t2-sn{display:inline-flex;align-items:center;justify-content:center;width:36px;height:36px;border-radius:50%;background:#13233F;color:#FFFFFF;font-size:14px;font-weight:600;line-height:1}',
  '.t2-st{font-size:16px;line-height:1.5;color:#243044}',
  '.t2-st .t2-code{margin-left:4px}',
  '.t2-dl3{margin:28px 0 0;font-size:16px;line-height:1.5;color:#5E6878}',
  '.t2-dl3 strong{font-weight:600;color:#13233F}',
  '.t2-btn{display:inline-flex;align-items:center;gap:8px;margin-top:20px;min-height:44px;padding:0 20px;box-sizing:border-box;border:1.5px solid #13233F;border-radius:8px;background:transparent;color:#13233F;font-size:16px;font-weight:500;text-decoration:none;transition:background .25s ease,color .25s ease}',
  '.t2-btn:hover,.t2-btn:focus-visible{background:#13233F;color:#FFFFFF}',
  '.t2-side{display:flex;flex-direction:column;gap:12px;position:static}',
  '.t2-box{display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;min-height:96px;padding:20px 24px;box-sizing:border-box;border-radius:8px;text-align:center;text-decoration:none;transition:filter .25s ease}',
  '.t2-box:hover{filter:brightness(1.06)}',
  '.t2-box-t{font-size:16px;font-weight:700;letter-spacing:.03em;text-transform:uppercase;line-height:1.25}',
  '.t2-box-s{font-size:14px;line-height:1.4}',
  '.t2-box-gold{background:#E7A11C;color:#13233F}',
  '.t2-box-navy{background:#13233F;color:#FFFFFF}',
  '.t2-box-light{background:#ECEFF4;color:#13233F;min-height:72px}',
  '.t2-box-gold{min-height:88px}',
  '.t2-pn{padding:22px 24px;border-radius:8px}',
  '.t2-pn-navy{background:#13233F;color:#FFFFFF}',
  '.t2-pn-light{background:#ECEFF4;color:#243044}',
  '.t2-pn-t{margin:0 0 12px;font-size:14px;font-weight:700;line-height:1.3;letter-spacing:.05em;text-transform:uppercase;color:#13233F}',
  '.t2-pn-navy .t2-pn-t{color:#FFFFFF}',
  '.t2-dl{list-style:none;margin:0;padding:0}',
  '.t2-dl li{display:flex;flex-direction:column;gap:2px;padding:11px 0;border-top:1px solid rgba(255,255,255,.16)}',
  '.t2-dl li:last-child{padding-bottom:0}',
  '.t2-dd{font-size:12px;font-weight:600;letter-spacing:.06em;text-transform:uppercase;color:#E7A11C}',
  '.t2-dt{font-size:14px;text-wrap:pretty;line-height:1.45;color:#DCE4EF}',
  '.t2-kl{list-style:none;margin:0;padding:0}',
  '.t2-kl li{padding:10px 0;border-top:1px solid #D3DAE5;font-size:14px;line-height:1.5;color:#3D4A60}',
  '.t2-kl li:last-child{padding-bottom:0}',
  '.t2-kl strong{font-weight:600;color:#13233F}',
  '.t2-office{display:flex;flex-direction:column;align-items:flex-start;gap:6px;padding:8px 4px 0;font-size:14px}',
  '.t2-office .t2-pn-t{margin:0 0 4px}',
  '.t2-links{display:flex;flex-direction:column;gap:6px;margin:10px 0 0;padding-top:12px;border-top:1px solid #DCE2EB;align-self:stretch}',
  '.t2-side-h{margin:16px 0 0;font-size:14px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#13233F;text-align:center}',
  '.t2-contact{display:flex;flex-direction:column;align-items:center;gap:6px;padding:16px;background:#F6F8FB;border-radius:8px;font-size:14px}'
];
// calculator in the page's own look (2026-12-17, the user: "fit it to the page"): no navy card, a section like the others,
// navy outline choice buttons, the result as a light panel with the same rules as the tables. $CALC = #calculator / #calculator-m
var T2_CALC = [
  '$CALC{background:#FFFFFF!important;color:#243044!important;border-radius:0!important;margin-top:36px!important;padding:28px 0 0!important;border-top:1px solid #DCE2EB!important;gap:24px 48px!important;display:grid!important;grid-template-columns:minmax(0,1fr) 340px;align-items:start}',
  '$CALC > div{min-width:0!important;max-width:none!important}',
  '$CALC h2{color:#13233F!important;font-size:20px!important;font-weight:700!important;line-height:1.3!important;letter-spacing:.03em!important;text-transform:uppercase!important}',
  '$CALC h2 + p{color:#5E6878!important;font-size:14px!important;line-height:1.55!important;margin-top:6px!important}',
  '$CALC .ab-clabel{color:#5E6878!important;font-size:12px!important;font-weight:600!important;letter-spacing:.06em!important;margin-top:20px!important}',
  '$CALC [role="group"]{margin-top:10px!important}',
  '$CALC .ab-pill{min-height:40px!important;padding:0 16px!important;border:1px solid #C3CBD8!important;border-radius:8px!important;background:#FFFFFF!important;color:#13233F!important;font-size:14px!important;font-weight:500!important;transition:background-color .2s ease,border-color .2s ease,color .2s ease}',
  '$CALC .ab-pill:hover{border-color:#13233F!important}',
  '$CALC .ab-pill:focus-visible{outline:3px solid #E7A11C;outline-offset:2px}',
  '$CALC .ab-pill.ab-pill-on,$CALC .ab-pill.ab-pill-on:hover{background:#13233F!important;border-color:#13233F!important;color:#FFFFFF!important}',
  '$CALC > div:last-child{background:#F6F8FB!important;border:0!important;border-radius:8px!important;padding:24px 24px 18px!important;margin-top:4px}',
  '$CALC [data-amount]{color:#13233F!important;font-size:38px!important;font-weight:700!important;letter-spacing:-.02em!important}',
  '$CALC [data-unit]{color:#5E6878!important;font-size:14px!important}',
  '$CALC [data-lines]{border-top:1px solid #DCE2EB!important;margin-top:16px!important;padding-top:10px!important}',
  '$CALC .ab-ln{color:#3D4A60!important;font-size:14px!important;line-height:1.5!important;padding:3px 0!important}',
  '$CALC > div:last-child > p.ab-ln{border-top:1px solid #DCE2EB!important;margin-top:8px!important;padding-top:10px!important;color:#13233F!important;font-weight:600!important}'
];
var T2_CALC_PHONE = [
  '$CALC{display:flex!important;padding-top:24px!important;gap:20px!important}',
  '$CALC h2{font-size:18px!important}',
  '$CALC .ab-pill{min-height:44px!important;padding:4px 8px!important;font-size:14px!important}',
  '$CALC > div:last-child{padding:20px 18px 14px!important}',
  '$CALC [data-amount]{font-size:34px!important}',
  '$CALC [aria-labelledby="opt-label-m"]{grid-template-columns:1fr!important}'
];
var T2_PHONE = [
  '.t2-tabs{gap:0}',
  '.t2-tab{flex:1 1 0;text-align:center;font-size:16px}',
  '.ab-tu-bar + main{padding-top:24px!important}',
  '.t2-grid{display:block}',
  '.t2-side{position:static;margin-top:40px}',
  '.t2-h2{font-size:18px}',
  '.t2-t{font-size:16px}',
  '.t2-t td{padding:11px 14px}',
  '.t2-t th{padding:0 14px 8px}',
  '.t2-t .t2-v{white-space:normal}',
  '.t2-step{grid-template-columns:1fr;gap:20px}',
  '.t2-step li{flex-direction:row;align-items:center}',
  '.t2-step li::after{top:42px;bottom:-16px;left:17px;right:auto;width:1.5px;height:auto}',
  '.t2-ways thead{display:none}',
  '.t2-ways tr{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px}',
  '.t2-ways td.t2-k{grid-column:1;grid-row:1;padding-bottom:2px}',
  '.t2-ways td.t2-w{grid-column:1;grid-row:2;padding-top:0;text-align:left;font-size:14px;color:#5E6878}',
  '.t2-ways td.t2-v{grid-column:2;grid-row:1 / span 2;align-self:center}',
  '.t2-low thead{display:none}',
  '.t2-low tr{display:grid;grid-template-columns:minmax(0,1fr) auto;column-gap:12px;padding:12px 14px}',
  '.t2-low td{padding:0!important}',
  '.t2-low td.t2-k{grid-column:1;grid-row:1;font-weight:500;color:#13233F}',
  '.t2-low td.t2-u{grid-column:1;grid-row:2;margin-top:2px;font-size:14px;line-height:1.4}',
  '.t2-low td.t2-w{grid-column:2;grid-row:1;text-align:right}',
  '.t2-low td.t2-v{grid-column:2;grid-row:2;text-align:right;font-size:14px;margin-top:2px;color:#5E6878}',
  '.t2-low td.t2-v::before{content:"Save "}'
];
function t2css() {
  var D = 'body .ab-root .ab-dsk.ab-dsk ', P = 'body .ab-root .ab-phn.ab-phn ';
  function scope(rule, pre) { var i = rule.indexOf('{'); return rule.slice(0, i).split(',').map(function (s) { return pre + s; }).join(',') + rule.slice(i); }
  return '/* ' + T2_MARK + ' */' + T2_RULES.map(function (r) { return scope(r, D); }).join('') +
    T2_RULES.map(function (r) { return scope(r, P); }).join('') + T2_PHONE.map(function (r) { return scope(r, P); }).join('') +
    T2_CALC.map(function (r) { return scope(r.replace(/\$CALC/g, '#calculator'), D); }).join('') +
    T2_CALC.concat(T2_CALC_PHONE).map(function (r) { return scope(r.replace(/\$CALC/g, '#calculator-m'), P); }).join('');
}

var T2_JS = '<script id="t2-tabs-js">(function(){function pos(bar){var t=bar.querySelector(\'.t2-tab[aria-selected="true"]\'),i=bar.querySelector(".t2-ind");if(t&&i&&t.offsetWidth){i.style.width=t.offsetWidth+"px";i.style.transform="translateX("+t.offsetLeft+"px)";}}' +
  'function sel(bar,t,focus){[].forEach.call(bar.querySelectorAll(".t2-tab"),function(x){var on=x===t;x.setAttribute("aria-selected",on?"true":"false");x.tabIndex=on?0:-1;var p=document.getElementById(x.getAttribute("aria-controls"));if(p)p.hidden=!on;});pos(bar);if(focus)t.focus();}' +
  'function owner(bar,id){var hit=null;if(!id)return hit;[].forEach.call(bar.querySelectorAll(".t2-tab"),function(t){var p=document.getElementById(t.getAttribute("aria-controls"));if(p&&(p.id===id||p.querySelector("[id=\\""+id+"\\"]")))hit=t;});return hit;}' +
  'function init(){[].forEach.call(document.querySelectorAll(".t2-tabs"),function(bar){if(bar.dataset.t2)return;bar.dataset.t2="1";var tabs=[].slice.call(bar.querySelectorAll(".t2-tab"));' +
  'tabs.forEach(function(t,i){t.addEventListener("click",function(){sel(bar,t);});t.addEventListener("keydown",function(e){var d=e.key==="ArrowRight"?1:e.key==="ArrowLeft"?-1:0;if(!d)return;e.preventDefault();sel(bar,tabs[(i+d+tabs.length)%tabs.length],true);});});' +
  'var h=decodeURIComponent(location.hash.slice(1)),o=owner(bar,h)||owner(bar,h+"-m");sel(bar,o||tabs[0]);if(window.ResizeObserver)new ResizeObserver(function(){pos(bar);}).observe(bar);});}' +
  'function go(){var h=decodeURIComponent(location.hash.slice(1));[].forEach.call(document.querySelectorAll(".t2-tabs"),function(bar){var o=owner(bar,h);if(o&&o.getAttribute("aria-selected")!=="true")sel(bar,o);});}' +
  'if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",init);else init();window.addEventListener("hashchange",go);})();</script>';

function shortenAll(h) {
  if (h.indexOf(T2_MARK) >= 0) throw new Error('t2: already applied');
  var cut = t2idx(h, '<div class="ab-phn"');
  h = shortenCopy(h.slice(0, cut), '') + shortenCopy(h.slice(cut), '-m');
  var s0 = t2idx(h, '<style id="t27-css">'), s1 = t2idx(h, '</style>', s0);
  h = h.slice(0, s1) + t2css() + '</style>' + T2_JS + h.slice(s1 + 8);
  return h;
}
