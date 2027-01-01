/* Laptop market board — Arabic/English, price bands, market filter, generation sort. */
const CARS = window.CARS || [];
const FX = window.FX, CEIL = window.CEILING, FX_DATE = window.FX_DATE, SV = window.SURVEY;
const svLabel = (lang) => SV[lang];
const svShort = (lang) => SV[lang + 'Short'];

const T = {
  'a11y.skip': { ar: 'تخطَّ إلى المحتوى', en: 'Skip to content' },
  'brand.name': { ar: 'سوق اللابتوبات', en: 'Laptop market' },
  'brand.tag': { ar: 'مصر · السعودية · الإمارات — أسعار حقيقية وتاريخ فحص', en: 'Egypt · Saudi Arabia · UAE — real prices, dated' },
  'nav.label': { ar: 'الأقسام', en: 'Sections' },
  'nav.ws': { ar: 'وركستشن', en: 'Workstations' },
  'nav.biz': { ar: 'أعمال', en: 'Business' },
  'nav.con': { ar: 'عادية ودراسة', en: 'Everyday' },
  'nav.game': { ar: 'جيمنج', en: 'Gaming' },
  'nav.mine': { ar: 'خاصتي', en: 'My shortlist' },
  'ws.eyebrow': { ar: 'آخر فحص: ' + SV.ar, en: 'Checked ' + SV.en },
  'ws.h1': { ar: 'محطات العمل المتنقلة', en: 'Mobile workstations' },
  'ws.lead': { ar: 'HP ZBook Fury / Studio / Power، Dell Precision، ThinkPad P — من متاجر وأفراد في مصر والسعودية والإمارات. كل كارت فيه البائع والسعر وتاريخ الفحص ولينك الإعلان، والمواصفات منقولة كلام البائع مش مواصفات مؤكدة.', en: 'ZBook Fury, Studio and Power, Dell Precision and ThinkPad P, from shops and private sellers in Egypt, Saudi Arabia and the UAE. Every card carries the seller, the price, the date checked and the listing link. The specs are the seller\u2019s claims, not confirmed by us.' },
  'hero.title': { ar: 'قاعدة السوق اللي بيتقاس عليها', en: 'The bar the market is read against' },
  'hero.c1': { ar: 'i7/i9 جيل عاشر أو أحدث', en: 'i7/i9, 10th gen or newer' },
  'hero.c2': { ar: 'معالج H مش U', en: 'H-series, not U' },
  'hero.c3': { ar: 'تاتش شرط', en: 'Touch required' },
  'hero.c4': { ar: 'السعر بالعملة الأصلية', en: 'Price in its own currency' },
  'biz.eyebrow': { ar: 'مصر · السعودية · الإمارات', en: 'Egypt · Saudi Arabia · UAE' },
  'biz.h1': { ar: 'لابتوبات الأعمال', en: 'Business laptops' },
  'biz.lead': { ar: 'ThinkPad T وLatitude وEliteBook: بناء أقوى وكيبورد أحسن وقطع متوفرة — مناسب للشغل والدراسة والبرمجة الخفيفة.', en: 'ThinkPad T, Latitude and EliteBook: stronger build, better keyboards, easy parts — good for work, study and light coding.' },
  'con.eyebrow': { ar: 'مصر · السعودية · الإمارات', en: 'Egypt · Saudi Arabia · UAE' },
  'con.h1': { ar: 'لابتوبات عادية ودراسة', en: 'Everyday and student laptops' },
  'con.lead': { ar: 'IdeaPad وVivoBook وAspire وInspiron: أرخص سعر جديد بضمان محلي للمهام اليومية والدراسة.', en: 'IdeaPad, VivoBook, Aspire and Inspiron: the cheapest new machines with a local warranty, for daily work and study.' },
  'game.eyebrow': { ar: 'مصر · السعودية · الإمارات', en: 'Egypt · Saudi Arabia · UAE' },
  'game.h1': { ar: 'لابتوبات جيمنج', en: 'Gaming laptops' },
  'game.lead': { ar: 'Legion وVictus وLOQ: كارت شاشة حديث وشاشة سريعة. الأرقام دي أسعار جديدة من المتاجر، مش مستعمل.', en: 'Legion, Victus and LOQ: a modern GPU and a fast panel. These are new-shop prices, not used.' },
  'mine.eyebrow': { ar: 'الفلتر الشخصي', en: 'The personal filter' },
  'mine.h1': { ar: 'خاصتي: اللي يعدّي شرطي', en: 'My shortlist: what clears the bar' },
  'mine.lead': { ar: 'نفس كروت الوركستشن، مفلترة على تاتش + معالج H جيل عاشر أو أحدث + متوفر. اللي فاضل فوق السقف ظاهر تحت عشان تشوف أقرب حاجة.', en: 'The same workstation cards, filtered to touch + H-series 10th gen or newer + in stock. Anything above the ceiling stays visible below, so the nearest option is still in view.' },
  'mine.note': { ar: 'الأرقام بالجنيه محوّلة تقديريًا بسعر 22 ديسمبر 2026 (1 ريال = 14.38 جنيه، 1 درهم = 14.69 جنيه). السعر اللي على الكارت هو سعر الإعلان بعملته، من غير شحن أو جمارك.', en: 'EGP figures are an indicative conversion at 22 December 2026 rates (SAR 1 = EGP 14.38, AED 1 = EGP 14.69). The price on the card is the listing price in its own currency, with no shipping or customs added.' },
  'foot.left': { ar: 'كل سعر ومواصفة هنا منقولة من صفحة البائع بين 22 و26 ديسمبر 2026.', en: 'Every price and spec here was read from the seller page between 22 and 26 December 2026.' },
  'foot.right': { ar: 'الأسعار بتتغير والمخزون بيخلص: أكّد مع البائع قبل ما تدفع.', en: 'Prices move and stock runs out: confirm with the seller before paying.' },
  'f.market': { ar: 'السوق', en: 'Market' },
  'f.all': { ar: 'التلاتة', en: 'All three' },
  'f.eg': { ar: 'مصر', en: 'Egypt' },
  'f.sa': { ar: 'السعودية', en: 'Saudi' },
  'f.ae': { ar: 'الإمارات', en: 'UAE' },
  'f.band': { ar: 'السعر', en: 'Price' },
  'f.anyband': { ar: 'كل الأسعار', en: 'Any price' },
  'f.sort': { ar: 'الترتيب', en: 'Sort' },
  'f.sortDefault': { ar: 'الافتراضي', en: 'Default' },
  'f.priceAsc': { ar: 'الأرخص أولًا', en: 'Cheapest first' },
  'f.priceDesc': { ar: 'الأغلى أولًا', en: 'Most expensive' },
  'f.genDesc': { ar: 'الأحدث جيلًا', en: 'Newest gen' },
  'f.genAsc': { ar: 'الأقدم جيلًا', en: 'Oldest gen' },
  'f.picks': { ar: '★ اختيار إسلام', en: '★ Islam\u2019s picks' },
  'f.ruled': { ar: 'إظهار المستبعد', en: 'Show ruled out' },
  'g.under10': { ar: 'أقل من 10,000 جنيه', en: 'Under EGP 10,000' },
  'g.10to20': { ar: 'من 10,000 لـ20,000 جنيه', en: 'EGP 10,000–20,000' },
  'g.20to30': { ar: 'من 20,000 لـ30,000 جنيه', en: 'EGP 20,000–30,000' },
  'g.over30': { ar: 'فوق 30,000 جنيه', en: 'Above EGP 30,000' },
  'lbl.price': { ar: 'السعر', en: 'Price' },
  'lbl.seller': { ar: 'البائع', en: 'Seller' },
  'lbl.checked': { ar: 'آخر فحص', en: 'Checked' },
  'lbl.cond': { ar: 'الحالة', en: 'Condition' },
  'lbl.warranty': { ar: 'الضمان', en: 'Warranty' },
  'lbl.link': { ar: 'افتح الإعلان', en: 'Open the listing' },
  'lbl.details': { ar: 'التفاصيل', en: 'Details' },
  'lbl.hide': { ar: 'إخفاء', en: 'Hide' },
  'lbl.verify': { ar: 'اسأل البائع على دي قبل ما تدفع', en: 'Ask the seller these before paying' },
  'v1': { ar: 'التاتش: شوف الشاشة بنفسك أو فيديو', en: 'Touch: see the screen yourself or on video' },
  'v2': { ar: 'الرامات: كام سلوت ومركبة إزاي', en: 'RAM: how many slots and how it is fitted' },
  'v3': { ar: 'الفاتورة باسمه؟', en: 'Is there an invoice in their name?' },
  'v4': { ar: 'الضمان: مدة ومين مسؤول عنه', en: 'Warranty: how long and who honours it' },
  'v5': { ar: 'المعالج H ولا U (من خصائص النظام)', en: 'CPU: H or U, from system properties' },
  'v6': { ar: 'حالة البطارية ونسبة الاستهلاك', en: 'Battery health and cycle count' },
  'lbl.specs': { ar: 'المواصفات كما كتبها البائع', en: 'Specs as the seller wrote them' },
  'lbl.pick': { ar: 'اختيار إسلام', en: 'Islam\u2019s pick' },
  'lbl.value': { ar: 'الأفضل قيمة', en: 'Best value' },
  'lbl.cheap': { ar: 'أفضل سعر', en: 'Best price' },
  'f.b25': { ar: 'فئة ٢٥ ألف', en: '25k class' },
  'lbl.pickWhy': { ar: 'من اللي أنا شخصيًا كنت هشتريه: تاتش + H + جيل 10 أو أحدث + متوفر', en: 'One he would buy himself: touch + H-series + 10th gen or newer + in stock' },
  'lbl.ruled': { ar: 'سبب الاستبعاد', en: 'Why it is ruled out' },
  'lbl.star': { ar: 'أهم', en: 'Important' },
  'lbl.contacted': { ar: 'كلّمت البائع', en: 'Contacted' },
  'lbl.hideCard': { ar: 'إخفاء', en: 'Hide' },
  'lbl.reset': { ar: 'إرجاع العلامات', en: 'Reset marks' },
  'st.in': { ar: 'متوفر', en: 'In stock' },
  'st.out': { ar: 'مش متوفر', en: 'Out of stock' },
  'st.unk': { ar: 'التوفر محتاج تأكيد', en: 'Stock to confirm' },
  'tc.y': { ar: 'تاتش ✓', en: 'Touch ✓' },
  'tc.n': { ar: 'بدون تاتش', en: 'No touch' },
  'tc.u': { ar: 'تاتش مش مذكور', en: 'Touch not stated' },
  'cd.new': { ar: 'جديد', en: 'New' },
  'cd.used': { ar: 'مستعمل', en: 'Used' },
  'cd.renewed': { ar: 'مجدّد', en: 'Renewed' },
  'lbl.ceiling': { ar: 'داخل سقف 29,999', en: 'Under the 29,999 ceiling' },
  'lbl.above': { ar: 'فوق السقف', en: 'Above the ceiling' },
  'lbl.empty': { ar: 'مفيش أجهزة في الفلتر ده. جرّب تشيل فلتر أو تفتح قسم تاني.', en: 'Nothing matches this filter. Clear a filter or open another tab.' },
  'lbl.count': { ar: 'جهاز', en: 'machines' },
  'lbl.picksCount': { ar: 'اختيار إسلام', en: 'Islam\u2019s picks' },
  'lbl.marketsCount': { ar: 'سوق مغطّى', en: 'markets covered' },
  'lbl.cheapestTouch': { ar: 'أرخص تاتش متوفر', en: 'Cheapest touch in stock' }
};
let lang = 'ar';
const tr = (v) => (v && typeof v === 'object' ? (v[lang] || v.en || '') : v || '');
const esc = (s) => String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const el = (id) => document.getElementById(id);
const egp = (c) => c.p * (FX[c.cu] || 1);
const money = (n) => Math.round(n).toLocaleString('en-US');
const curLabel = (cu) => (cu === 'EGP' ? (lang === 'ar' ? 'جنيه' : 'EGP') : cu);

/* ---------- state ---------- */
const state = { market: 'all', band: 'all', sort: 'default', picks: false, showRuled: true, b25: false };
const STORE_KEY = 'laptop-board.v1';
let marks = {};
try { marks = JSON.parse(localStorage.getItem(STORE_KEY) || '{}') || {}; } catch (e) { marks = {}; }
const saveMarks = () => { try { localStorage.setItem(STORE_KEY, JSON.stringify(marks)); } catch (e) {} };

const isMatch = (c) => c.tc === 'y' && c.k === 'H' && c.g >= 10 && c.st === 'in';
const ruledReason = (c) => {
  if (c.why) return c.why;
  if (c.tc === 'n') return T['tc.n'][lang];
  if (c.k === 'U') return lang === 'ar' ? 'معالج U مش H' : 'U-series, not H';
  if (c.g < 10) return lang === 'ar' ? 'أقدم من جيل 10' : 'Older than 10th gen';
  return '';
};
const isRuled = (c) => Boolean(ruledReason(c));
const bandOf = (c) => { const v = egp(c); return v < 10000 ? 'under10' : v < 20000 ? '10to20' : v < 30000 ? '20to30' : 'over30'; };
const BANDS = [
  { key: 'under10', label: 'g.under10' },
  { key: '10to20', label: 'g.10to20' },
  { key: '20to30', label: 'g.20to30' },
  { key: 'over30', label: 'g.over30' }
];
const MARKETS = [
  { key: 'all', label: 'f.all' },
  { key: 'eg', label: 'f.eg' },
  { key: 'sa', label: 'f.sa' },
  { key: 'ae', label: 'f.ae' }
];
const FLAG = { eg: '', sa: '', ae: '' };
const SORTS = [
  { key: 'default', label: 'f.sortDefault' },
  { key: 'priceAsc', label: 'f.priceAsc' },
  { key: 'priceDesc', label: 'f.priceDesc' },
  { key: 'genDesc', label: 'f.genDesc' },
  { key: 'genAsc', label: 'f.genAsc' }
];

/* ---------- card ---------- */
function chip(text, cls) { return '<span class="job-tag ' + (cls || '') + '">' + esc(text) + '</span>'; }

function card(c) {
  const m = marks[c.i] || {};
  const key = c.i;
  const ruled = isRuled(c);
  const inCeiling = egp(c) <= CEIL;
  const tags = [
    chip((FLAG[c.m] ? FLAG[c.m] + ' ' : '') + T['f.' + c.m][lang], 'chip-market'),
    chip(T['tc.' + c.tc][lang], c.tc === 'y' ? 'chip-touch' : c.tc === 'n' ? 'chip-notouch' : 'chip-unstated'),
    chip(T['st.' + c.st][lang], c.st === 'in' ? 'chip-in' : c.st === 'out' ? 'chip-out' : 'chip-unstated'),
    c.tc === 'y' && c.st === 'in' && !ruled ? chip(inCeiling ? T['lbl.ceiling'][lang] : T['lbl.above'][lang], 'chip-ok') : ''
  ].join('');

  const head = '<span class="job-num" aria-hidden="true">' + (c.g >= 10 ? c.g : '·') + '</span>' +
    '<div class="job-id">' +
    '<span class="job-org">' + esc(c.s) + '</span>' +
    '<h3 class="job-role">' + esc(c.mo) + '</h3>' +
    '<p class="price-row"><span class="price-main">' + money(c.p) + '</span><span class="price-cur">' + curLabel(c.cu) + '</span>' +
    (c.cu === 'EGP' ? '' : '<span class="price-egp">≈ ' + money(egp(c)) + ' ج.م</span>') + '</p>' +
    '<p class="spec-line"><b>' + esc(c.c) + '</b> · ' + esc(c.r) + ' · ' + esc(c.h) + ' · ' + esc(c.v) + ' · ' + esc(c.d) + '</p>' +
    (tags ? '<div class="job-tags">' + tags + '</div>' : '') +
    (c.pick ? '<div class="job-tags"><span class="pick-badge">★ ' + esc(T['lbl.pick'][lang]) + '</span></div>' : '') +
    (c.value ? '<div class="job-tags"><span class="value-badge">' + esc(T['lbl.value'][lang]) + '</span></div>' : '') +
    (c.cheap ? '<div class="job-tags"><span class="cheap-badge">' + esc(T['lbl.cheap'][lang]) + '</span></div>' : '') +
    '</div>';

  const body = '<p class="job-why"><b>' + esc(T['lbl.specs'][lang]) + ': </b>' + esc(tr({ ar: c.n, en: c.ne || c.n })) + '</p>' +
    '<dl class="job-facts">' +
    '<div class="job-fact"><span class="f-label">' + esc(T['lbl.seller'][lang]) + '</span><span class="f-value">' + esc(c.s) + '</span></div>' +
    '<div class="job-fact"><span class="f-label">' + esc(T['lbl.cond'][lang]) + '</span><span class="f-value">' + esc(T['cd.' + c.cd][lang]) + '</span></div>' +
    '<div class="job-fact"><span class="f-label">' + esc(T['lbl.warranty'][lang]) + '</span><span class="f-value">' + esc(c.w || (lang === 'ar' ? 'مش مذكور' : 'Not stated')) + '</span></div>' +
    '<div class="job-fact"><span class="f-label">' + esc(T['lbl.checked'][lang]) + '</span><span class="f-value">' + esc(svLabel(lang)) + '</span></div>' +
    '</dl>' +
    '<div class="verify-box"><p class="verify-title">' + esc(T['lbl.verify'][lang]) + '</p><ul class="verify-list">' +
    ['v1', 'v2', 'v3', 'v4', 'v5', 'v6'].map((k) => '<li>' + esc(T[k][lang]) + '</li>').join('') + '</ul></div>' +
    (c.pick ? '<p class="seller-line"><b>★ ' + esc(T['lbl.pick'][lang]) + ':</b> ' + esc(T['lbl.pickWhy'][lang]) + '</p>' : '') +
    '<div class="job-links"><a class="btn btn-sm btn-primary" href="' + esc(c.u) + '" target="_blank" rel="noopener noreferrer">' + esc(T['lbl.link'][lang]) + ' ↗</a></div>';

  const reason = ruled ? '<p class="ruled-line"><b>' + esc(T['lbl.ruled'][lang]) + ': </b>' + esc(ruledReason(c)) + '</p>' : '';

  const cls = 'job-card is-collapsed' + (ruled ? ' is-ruled' : '') + (c.pick ? ' is-pick' : '') +
    (m.star ? ' is-imp' : '') + (m.done ? ' is-done' : '');

  return '<article class="' + cls + '" data-key="' + esc(key) + '">' +
    '<div class="job-top">' + head + '</div>' + reason +
    '<div class="card-tools">' +
    '<button type="button" class="mark-btn is-imp' + (m.star ? ' is-on' : '') + '" data-mark="star" data-key="' + esc(key) + '">★ ' + esc(T['lbl.star'][lang]) + '</button>' +
    '<button type="button" class="mark-btn is-done' + (m.done ? ' is-on' : '') + '" data-mark="done" data-key="' + esc(key) + '">✓ ' + esc(T['lbl.contacted'][lang]) + '</button>' +
    '<button type="button" class="mark-btn is-low' + (m.hidden ? ' is-on' : '') + '" data-mark="hidden" data-key="' + esc(key) + '">⊘ ' + esc(T['lbl.hideCard'][lang]) + '</button>' +
    '<button type="button" class="expand-btn" data-expand="' + esc(key) + '" aria-expanded="false"><span class="expand-label">' + esc(T['lbl.details'][lang]) + '</span> <span class="caret">▾</span></button>' +
    '</div>' +
    '<div class="job-body" hidden>' + body + '</div>' +
    '</article>';
}

function sorted(list) {
  const arr = list.slice();
  if (state.sort === 'priceAsc') arr.sort((a, b) => egp(a) - egp(b));
  else if (state.sort === 'priceDesc') arr.sort((a, b) => egp(b) - egp(a));
  else if (state.sort === 'genDesc') arr.sort((a, b) => b.g - a.g || egp(a) - egp(b));
  else if (state.sort === 'genAsc') arr.sort((a, b) => a.g - b.g || egp(a) - egp(b));
  else arr.sort((a, b) => (a.pick === b.pick ? egp(a) - egp(b) : a.pick ? -1 : 1));
  return arr;
}

function renderList(tabId, list) {
  const visible = list.filter((c) => !(marks[c.i] || {}).hidden);
  if (!visible.length) { el(tabId).innerHTML = '<p class="empty-line">' + esc(T['lbl.empty'][lang]) + '</p>'; return; }
  let html = '';
  BANDS.forEach((b) => {
    const inBand = visible.filter((c) => bandOf(c) === b.key);
    if (!inBand.length) return;
    html += '<section class="group" data-group="' + b.key + '">' +
      '<div class="group-head"><h3 class="group-title">' + esc(T[b.label][lang]) + '</h3>' +
      '<span class="group-count">' + inBand.length + '</span></div>' +
      sorted(inBand).map(card).join('') + '</section>';
  });
  el(tabId).innerHTML = html;
}

/* ---------- filters + stats ---------- */
function passFilters(c, ignoreBand) {
  if (state.market !== 'all' && c.m !== state.market) return false;
  if (!ignoreBand && state.band !== 'all' && bandOf(c) !== state.band) return false;
  if (state.picks && !c.pick) return false;
  if (state.b25 && !(c.m === 'eg' && egp(c) >= 22000 && egp(c) <= 29999)) return false;
  if (!state.showRuled && isRuled(c)) return false;
  return true;
}

function renderFilters() {
  const base = CARS;
  el('marketRow').innerHTML = '<span class="filter-label">' + esc(T['f.market'][lang]) + '</span>' +
    MARKETS.map((m) => {
      const n = base.filter((c) => (m.key === 'all' || c.m === m.key) && !isRuled(c)).length;
      return '<button type="button" class="fchip' + (state.market === m.key ? ' is-on' : '') + '" data-f="market" data-v="' + m.key + '">' + esc(T[m.label][lang]) + '<span class="n">' + n + '</span></button>';
    }).join('');
  el('bandRow').innerHTML = '<span class="filter-label">' + esc(T['f.band'][lang]) + '</span>' +
    '<button type="button" class="fchip' + (state.band === 'all' ? ' is-on' : '') + '" data-f="band" data-v="all">' + esc(T['f.anyband'][lang]) + '</button>' +
    BANDS.map((b) => '<button type="button" class="fchip' + (state.band === b.key ? ' is-on' : '') + '" data-f="band" data-v="' + b.key + '">' + esc(T[b.label][lang]) + '</button>').join('') +
    '<button type="button" class="fchip fchip-25' + (state.b25 ? ' is-on' : '') + '" data-f="b25" data-v="1">' + esc(T['f.b25'][lang]) + '<span class="n">' + CARS.filter((c) => { const v = egp(c); return c.m === 'eg' && v >= 22000 && v <= 29999; }).length + '</span></button>';
  el('sortRow').innerHTML = '<span class="filter-label">' + esc(T['f.sort'][lang]) + '</span>' +
    SORTS.map((s) => '<button type="button" class="fchip' + (state.sort === s.key ? ' is-on' : '') + '" data-f="sort" data-v="' + s.key + '">' + esc(T[s.label][lang]) + '</button>').join('') +
    '<button type="button" class="fchip fchip-pick' + (state.picks ? ' is-on' : '') + '" data-f="picks" data-v="1">' + esc(T['f.picks'][lang]) + '<span class="n">' + CARS.filter((c) => c.pick).length + '</span></button>' +
    '<button type="button" class="fchip' + (state.showRuled ? ' is-on' : '') + '" data-f="ruled" data-v="1">' + esc(T['f.ruled'][lang]) + '</button>';
}

function tile(num, label) { return '<div class="stat-tile"><span class="stat-num">' + num + '</span><span class="stat-label">' + esc(label) + '</span></div>'; }

function renderStats(id, list) {
  const live = list.filter((c) => !isRuled(c) && (marks[c.i] || {}).hidden !== true);
  const picks = list.filter((c) => c.pick);
  const touchIn = list.filter((c) => c.tc === 'y' && c.st === 'in' && !(marks[c.i] || {}).hidden);
  const cheapest = touchIn.slice().sort((a, b) => egp(a) - egp(b))[0];
  el(id).innerHTML = tile(live.length + ' / ' + list.length, T['lbl.count'][lang] + ' — ' + (lang === 'ar' ? 'مطابق' : 'matching')) +
    tile(picks.length, T['lbl.picksCount'][lang]) +
    tile(cheapest ? money(cheapest.p) + ' ' + curLabel(cheapest.cu) : '—', T['lbl.cheapestTouch'][lang]) +
    '<div class="stat-tile"><span class="stat-num stat-date">' + svShort(lang) + '</span><span class="stat-label">' + esc(T['lbl.checked'][lang]) + ' 2026</span></div>';
}

/* ---------- render ---------- */
function render() {
  renderFilters();
  const ws = CARS.filter((c) => c.t === 'workstations' && passFilters(c));
  renderList('list-ws', ws);
  renderStats('stats-ws', CARS.filter((c) => c.t === 'workstations'));

  const biz = CARS.filter((c) => c.t === 'business' && passFilters(c));
  renderList('list-business', biz);
  renderStats('stats-biz', CARS.filter((c) => c.t === 'business'));

  const con = CARS.filter((c) => c.t === 'consumer' && passFilters(c));
  renderList('list-consumer', con);
  renderStats('stats-con', CARS.filter((c) => c.t === 'consumer'));

  const game = CARS.filter((c) => c.t === 'gaming' && passFilters(c));
  renderList('list-gaming', game);
  renderStats('stats-game', CARS.filter((c) => c.t === 'gaming'));

  const mine = CARS.filter((c) => c.t === 'workstations' && c.tc === 'y' && c.k === 'H' && c.g >= 10 && !(marks[c.i] || {}).hidden &&
    (state.market === 'all' || c.m === state.market));
  renderList('list-mine', mine);
  renderStats('stats-mine', mine);

  const sub = el('tabSub');
  if (sub) sub.textContent = '';
}

/* ---------- interactions ---------- */
document.addEventListener('click', (ev) => {
  const f = ev.target.closest('.fchip');
  if (f) {
    const kind = f.dataset.f, v = f.dataset.v;
    if (kind === 'market') state.market = v;
    if (kind === 'band') state.band = v;
    if (kind === 'b25') state.b25 = !state.b25;
    if (kind === 'sort') state.sort = v;
    if (kind === 'picks') state.picks = !state.picks;
    if (kind === 'ruled') state.showRuled = !state.showRuled;
    render();
    return;
  }
  const mk = ev.target.closest('.mark-btn');
  if (mk) {
    const k = mk.dataset.key, kind = mk.dataset.mark;
    marks[k] = marks[k] || {};
    marks[k][kind] = !marks[k][kind];
    if (!marks[k][kind]) delete marks[k][kind];
    saveMarks(); render(); return;
  }
  const ex = ev.target.closest('.expand-btn');
  if (ex) {
    const cardEl = ex.closest('.job-card');
    const body = cardEl.querySelector('.job-body');
    const open = cardEl.classList.toggle('is-open');
    cardEl.classList.toggle('is-collapsed', !open);
    body.hidden = !open;
    ex.setAttribute('aria-expanded', String(open));
    ex.querySelector('.expand-label').textContent = open ? T['lbl.hide'][lang] : T['lbl.details'][lang];
    ex.querySelector('.caret').textContent = open ? '▴' : '▾';
    return;
  }
});

/* ---------- language + router ---------- */
function applyLang(next) {
  lang = next;
  document.documentElement.lang = lang;
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.querySelectorAll('[data-i18n]').forEach((node) => {
    const k = node.getAttribute('data-i18n');
    if (T[k]) node.textContent = T[k][lang];
  });
  el('langLabel').textContent = lang === 'ar' ? 'English' : 'العربية';
  el('langBtn').setAttribute('aria-label', lang === 'ar' ? 'Switch to English' : 'التبديل إلى العربية');
  render();
}
const ROUTES = ['workstations', 'business', 'consumer', 'gaming', 'mine'];
function go() {
  const want = (location.hash || '').replace('#/', '').trim();
  const route = ROUTES.includes(want) ? want : 'workstations';
  document.querySelectorAll('.page').forEach((p) => p.classList.toggle('is-live', p.dataset.page === route));
  document.querySelectorAll('.tab').forEach((t) => {
    const on = t.dataset.route === route;
    t.classList.toggle('is-active', on);
    if (on) t.setAttribute('aria-current', 'page'); else t.removeAttribute('aria-current');
  });
  window.scrollTo(0, 0);
}
el('langBtn').addEventListener('click', () => applyLang(lang === 'ar' ? 'en' : 'ar'));
window.addEventListener('hashchange', go);
const q = new URLSearchParams(location.search).get('lang');
applyLang(q === 'en' ? 'en' : 'ar');
go();
window.__APP_READY = true;
