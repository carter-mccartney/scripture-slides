// ===== Scripture parsing & slide building (no DOM) =====
const BOOKS = [
  ['Genesis',0,['Genesis','Gen','Gn','Ge']],
  ['Exodus',0,['Exodus','Exod','Exo','Ex']],
  ['Leviticus',0,['Leviticus','Lev','Lv']],
  ['Numbers',0,['Numbers','Num','Nm','Nu']],
  ['Deuteronomy',0,['Deuteronomy','Deut','Deu','Dt']],
  ['Joshua',0,['Joshua','Josh','Jos']],
  ['Judges',0,['Judges','Judg','Jdg','Jg']],
  ['Ruth',0,['Ruth','Ru']],
  ['1 Samuel',1,['Samuel','Sam','Sm','Sa']],
  ['2 Samuel',2,['Samuel','Sam','Sm','Sa']],
  ['1 Kings',1,['Kings','Kgs','Kin','Ki']],
  ['2 Kings',2,['Kings','Kgs','Kin','Ki']],
  ['1 Chronicles',1,['Chronicles','Chron','Chr','Ch']],
  ['2 Chronicles',2,['Chronicles','Chron','Chr','Ch']],
  ['Ezra',0,['Ezra','Ezr']],
  ['Nehemiah',0,['Nehemiah','Neh','Ne']],
  ['Esther',0,['Esther','Esth','Est']],
  ['Job',0,['Job','Jb']],
  ['Psalms',0,['Psalms','Psalm','Pslm','Psa','Pss','Ps']],
  ['Proverbs',0,['Proverbs','Prov','Prv','Pro','Pr']],
  ['Ecclesiastes',0,['Ecclesiastes','Eccles','Eccl','Ecc','Qoh']],
  ['Song of Solomon',0,['Song of Solomon','Song of Songs','Song','SOS','Canticles']],
  ['Isaiah',0,['Isaiah','Isa','Is']],
  ['Jeremiah',0,['Jeremiah','Jer','Je']],
  ['Lamentations',0,['Lamentations','Lam','La']],
  ['Ezekiel',0,['Ezekiel','Ezek','Eze','Ezk']],
  ['Daniel',0,['Daniel','Dan','Dn','Da']],
  ['Hosea',0,['Hosea','Hos','Ho']],
  ['Joel',0,['Joel','Jl']],
  ['Amos',0,['Amos','Am']],
  ['Obadiah',0,['Obadiah','Obad','Ob']],
  ['Jonah',0,['Jonah','Jon','Jnh']],
  ['Micah',0,['Micah','Mic','Mc']],
  ['Nahum',0,['Nahum','Nah','Na']],
  ['Habakkuk',0,['Habakkuk','Hab','Hb']],
  ['Zephaniah',0,['Zephaniah','Zeph','Zep','Zp']],
  ['Haggai',0,['Haggai','Hag','Hg']],
  ['Zechariah',0,['Zechariah','Zech','Zec','Zc']],
  ['Malachi',0,['Malachi','Mal','Ml']],
  ['Matthew',0,['Matthew','Matt','Mat','Mt']],
  ['Mark',0,['Mark','Mrk','Mk','Mr']],
  ['Luke',0,['Luke','Luk','Lk']],
  ['John',0,['John','Jhn','Joh','Jn']],
  ['Acts',0,['Acts','Act','Ac']],
  ['Romans',0,['Romans','Rom','Rm','Ro']],
  ['1 Corinthians',1,['Corinthians','Cor','Co']],
  ['2 Corinthians',2,['Corinthians','Cor','Co']],
  ['Galatians',0,['Galatians','Gal','Ga']],
  ['Ephesians',0,['Ephesians','Ephes','Eph']],
  ['Philippians',0,['Philippians','Phil','Php','Pp']],
  ['Colossians',0,['Colossians','Col']],
  ['1 Thessalonians',1,['Thessalonians','Thess','Thes','Th']],
  ['2 Thessalonians',2,['Thessalonians','Thess','Thes','Th']],
  ['1 Timothy',1,['Timothy','Tim','Ti']],
  ['2 Timothy',2,['Timothy','Tim','Ti']],
  ['Titus',0,['Titus','Tit']],
  ['Philemon',0,['Philemon','Philem','Phlm','Phm']],
  ['Hebrews',0,['Hebrews','Heb']],
  ['James',0,['James','Jas','Jm']],
  ['1 Peter',1,['Peter','Pet','Pt','Pe']],
  ['2 Peter',2,['Peter','Pet','Pt','Pe']],
  ['1 John',1,['John','Jhn','Joh','Jn','Jo']],
  ['2 John',2,['John','Jhn','Joh','Jn','Jo']],
  ['3 John',3,['John','Jhn','Joh','Jn','Jo']],
  ['Jude',0,['Jude','Jud']],
  ['Revelation',0,['Revelation','Revelations','Rev','Rv','Re']],
];
const AVAILABLE = { BSB: 'Berean Standard Bible', KJV: 'King James Version', ASV: 'American Standard Version' };
// Every English version on Bible.com (YouVersion): id:abbreviation:name. Refresh with
// https://nodejs.bible.com/api/bible/versions/3.1?language_tag=eng&type=all
const BIBLE_COM_LIST = `4670:AFINTEXP:African International New Testament Explanatory Paraphrase (American English Edition)|4669:AFINTLIT:African International New Testament Literal Translation (British English Edition)|4253:AFV:A Faithful Version|1588:AMP:Amplified Bible|8:AMPC:Amplified Bible, Classic Edition|12:ASV:American Standard Version|31:BOOKS:The Books of the Bible NT|3034:BSB:Berean Standard Bible|37:CEB:Common English Bible|392:CEV:Contemporary English Version|303:CEVDCI:Contemporary English Version Interconfessional Edition|294:CEVUK:Contemporary English Version (Anglicised) 2012|1275:CJB:Complete Jewish Bible|42:CPDV:Catholic Public Domain Version|1713:CSB:Christian Standard Bible|4124:CSBA:Christian Standard Bible Anglicised|478:DARBY:Darby's Translation 1890|55:DRC1752:Douay-Rheims Challoner Revision 1752 ✠|2079:EASY:EasyEnglish Bible 2024|4224:EHV:Evangelical Heritage Version - 2021|406:ERV:Holy Bible Easy-to-Read Version|59:ESV:English Standard Version 2025|4765:ESVUK25:Anglicised English Standard Version 2025|1932:FBV:Free Bible Version|4926:FHB:Father's Heart Bible™ in Divine Voice™ Color|3633:FNVNT:First Nations Version|416:GNBDC:Good News Bible (British) with DC section 2017|431:GNBDK:Good News Bible (British) Catholic Edition 2017|296:GNBUK:Good News Bible (British Version) 2017|68:GNT:Good News Translation|69:GNTD:Good News Translation (US Version)|2163:GNV:Geneva Bible|70:GW:GOD'S WORD|1047:GWC:St Paul from the Trenches 1916|72:HCSB:Holman Christian Standard Bible|1359:ICB:International Children’s Bible|1077:JUB:Jubilee Bible|1:KJV:King James Version|546:KJVAAE:King James Version with Apocrypha, American Edition|547:KJVAE:King James Version, American Edition|90:LEB:Lexham English Bible|3345:LSB:Legacy Standard Bible|2660:LSV:Literal Standard Version|1171:MEV:Modern English Version|4540:MP1562:Metrical Psalms and Scripture Selections 1562 (Sternhold and Hopkins)|1365:MP1650:Psalms of David in Metre 1650 (Scottish Psalter)|2593:MP1696:Metrical Psalms and Scripture Selections 1698 (Brady & Tate)|3051:MP1781:Scottish Metrical Paraphrases 1781|4754:MSB:Majority Standard Bible|97:MSG:The Message|463:NABRE:New American Bible, revised edition|100:NASB1995:New American Standard Bible - NASB 1995|2692:NASB2020:New American Standard Bible - NASB|105:NCV:New Century Version|107:NET:New English Translation|110:NIrV:New International Reader’s Version|111:NIV:New International Version|113:NIVUK:New International Version (Anglicised)|114:NKJV:New King James Version|116:NLT:New Living Translation|4249:NLTCE:New Living Translation Catholic Edition|2135:NMV:New Messianic Version Bible|2015:NRSV-CI:New Revised Standard Version Catholic Interconfessional|3523:NRSVUE:New Revised Standard Version Updated Edition 2021|4732:NTFE:The New Testament for Everyone|3915:OYBCENGL:The third line (in English) translating the meaning of each word in the Orthodox Yiddish Brit Chadashah (New Testament)|4557:OYTNKHEG:English word for word translation of Orthodox Yiddish Tanakh (OYTANAKH)|4070:OYTORHEG:Translation into English of Orthodox Yiddish Torah (OYTORAH)|2530:PEV:Plain English Version|2753:RAD:Radiate New Testament|2020:RSV:Revised Standard Version|2017:RSV-C:Revised Standard Version Old Tradition 1952|3548:RSVCI:Revised Standard Version|477:RV1885:Revised Version 1885|1922:RV1895:Revised Version with Apocrypha 1885, 1895|3427:TCENT:The Text-Critical English New Testament|3010:TEG:Isaiah 1830, 1842 (John Jones alias Ioan Tegid)|314:TLV:Tree of Life Version|130:TOJB2011:The Orthodox Jewish Bible|1849:TPT:The Passion Translation (In Review)|316:TS2009:The Scriptures 2009|2407:WBMS:Wycliffe's Bible with Modern Spelling|1204:WEBBE:World English Bible British Edition|206:WEBUS:World English Bible, American English Edition, without Strong's Numbers|1209:WMB:World Messianic Bible|1207:WMBBE:World Messianic Bible British Edition|4108:YALL:Y'all Version Bible|821:YLT98:Young's Literal Translation 1898|4829:YW:YAHWEH'S WORD`;
const BIBLE_COM = {};   // UPPERCASE code -> { id, code, name, url (code in Bible.com links) }
BIBLE_COM_LIST.split('|').forEach(e => { const [id, code, name] = e.split(':'); BIBLE_COM[code.toUpperCase()] = { id: +id, code, name, url: code }; });
BIBLE_COM.NASB = { ...BIBLE_COM.NASB2020, code: 'NASB', name: 'New American Standard Bible (2020)' };       // "NASB" means the current (2020) edition
// Common misspellings and other names for a version
const VERSION_ALIASES = { NASV: 'NASB', NSAB: 'NASB', NASB2020: 'NASB', NASB95: 'NASB1995', NIRV: 'NIrV', YLT: 'YLT98', WEB: 'WEBUS', NRSVUE: 'NRSVUE' };
// Versions offered in the menu (more can be added from the full Bible.com list)
const MENU_VERSIONS = ['NIV','ESV','NKJV','NLT','CSB','NASB','NASB1995','AMP','AMPC','MSG','NET','NRSVUE','RSV','LSB','CEV','GNT','NIrV','CEB','TPT','HCSB','LEB','MEV','CJB','TLV','ICB','ERV','GW','NCV'];
// Turns a typed or tagged version into the code used everywhere ("niv" -> "NIV", "NASV" -> "NASB"), or null
function canonVersion(v) {
  if (!v) return null;
  const up = v.toUpperCase();
  const alias = VERSION_ALIASES[up];
  if (alias) return BIBLE_COM[alias.toUpperCase()] ? BIBLE_COM[alias.toUpperCase()].code : alias;
  if (BIBLE_COM[up]) return BIBLE_COM[up].code;
  return KNOWN_VERSIONS.includes(up) ? up : null;
}
const KNOWN_VERSIONS = ['NASV','NSAB','NASB1995','NASB2020','TLV','CJB','GW','NKJV','NASB95','NASB','NIRV','NRSVUE','NRSV','HCSB','NLT','NIV','ESV','CSB','RSV','AMPC','AMP','MSG','NET','WEB','CEV','GNT','GNB','TPT','LSB','YLT','BBE','NCV','ERV','KJV','BSB','ASV','ISV','CEB','NABRE','NAB','TLB','LEB','NOG','MEV','ICB','EHV','BSB'];

const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
const stemKey = new Map(); // "num|stem" -> book index
const allStems = new Set(), numStems = new Set();
BOOKS.forEach(([name, num, stems], i) => {
  stems.forEach(s => {
    stemKey.set((num || '') + '|' + s.toLowerCase(), i);
    allStems.add(s);
    if (num) numStems.add(s);
  });
});
const altOf = set => [...set].sort((a, b) => b.length - a.length).map(s => esc(s).replace(/ /g, '\\s+')).join('|');
const STEM_ALT = altOf(allStems), NUMSTEM_ALT = altOf(numStems);
const D = String.raw`\d{1,3}(?!\d)`;
// A reference never breaks a line before its dash or around a colon, and a range's end only counts as chapter:verse when the colon
// is tight ("3:16-4:2"), so "Zechariah 11:12-13: 30 pieces of silver" stops at verse 13.
const PT = String.raw`${D}(?:[ \t]*:[ \t]*${D})?[ab]?`;
const PT_END = String.raw`${D}(?::${D})?[ab]?`;
const RANGE = String.raw`${PT}(?:[ \t]*[-–—]\s*${PT_END})?`; // "15:3-" may wrap onto the next line
const PREFIX = String.raw`(?:(1st|2nd|3rd|First|Second|Third|III|II|I|[123])\s*\.?\s*)?`;
const tagAlt = extra => [...new Set([...KNOWN_VERSIONS, ...MENU_VERSIONS, ...extra].map(v => v.toUpperCase()))].sort((a, b) => b.length - a.length).map(esc).join('|');
// Items after a comma, semicolon or "and" ("and 47" only when no word follows it). Only a lone 1, 2 or 3 can be the start of the next reference
// ("John 3:16, 1 Cor 13"), so only that is checked against what follows; a range like "31-39" at the
// end of a line is kept whole even when the next line starts with another reference.
const LONE = String.raw`(?:[123](?!\d)[ab]?(?!\s*\.?\s*(?:${NUMSTEM_ALT})\b)(?!\s*[A-Za-z]{2,}\s+\d)|(?![123](?!\d))${D}[ab]?)`;
const ITEM = String.raw`(?:${PT}[ \t]*[-–—]\s*${PT_END}|${D}[ \t]*:[ \t]*${D}[ab]?|${LONE})`;
const refRe = VERS_ALT => new RegExp(
  String.raw`(?<![A-Za-z0-9])${PREFIX}(${STEM_ALT})\.?\s*(${RANGE}(?:\s*[,;]\s*(?:and\s+|&\s*)?${ITEM}|[ \t]+(?:and|&)[ \t]+${ITEM}(?![ \t]*[A-Za-z]))*)(?:\s*,?\s*[(\[]?\s*(${VERS_ALT})\b\s*[)\]]?)?`,
  'gi');
let REF_RE = refRe(tagAlt([]));
// Versions the user added from Bible.com also count as tags after a reference ("John 3:16 TLV")
function addVersionTags(codes) { REF_RE = refRe(tagAlt(codes)); }

const NUMWORD = { '1':1,'2':2,'3':3,'i':1,'ii':2,'iii':3,'1st':1,'2nd':2,'3rd':3,'first':1,'second':2,'third':3 };

// In "Another Worship Song / 3) Testimony" or "Read Mark / 2. Prayer" the number starts the next item
// of a numbered list; it isn't a chapter. `gap` is what sits between the book name and the number.
function isListNumber(text, gap, at, spec) {
  if (!gap.includes('\n') || !/^\d+$/.test(spec)) return false;
  if (/\n[ \t]*\r?\n/.test(gap)) return true;                // a blank line between
  const mark = (text.slice(at + spec.length).match(/^[.)](?=\s*\S)/) || [])[0];
  if (!mark) return false;
  if (mark === ')' && text.slice(0, at).lastIndexOf('(') > text.slice(0, at).lastIndexOf(')')) return false; // "(see Acts / 2)"
  if (mark === ')') return true;
  const item = n => new RegExp(String.raw`^[ \t]*${n}[.)]`, 'm');
  return item(+spec + 1).test(text.slice(at)) || (+spec > 1 && item(+spec - 1).test(text.slice(0, at)));
}
function findReferences(text) {
  const out = [];
  for (const m of text.matchAll(REF_RE)) {
    let [full, pre, stem, spec, ver] = m;
    const bookText = (pre || '') + stem;
    if (!/^[A-Z0-9]/.test(bookText)) continue;               // "job 3" in prose
    const num = pre ? NUMWORD[pre.toLowerCase()] : 0;
    let idx = stemKey.get((num || '') + '|' + stem.toLowerCase().replace(/\s+/g, ' '));
    let usedPrefix = !!pre;
    if (idx === undefined && pre) {                           // "2 Ruth"?? treat prefix as unrelated
      idx = stemKey.get('|' + stem.toLowerCase().replace(/\s+/g, ' '));
      usedPrefix = false;
    }
    if (idx === undefined) continue;
    if (!/^[A-Z]/.test(stem)) continue;                       // stems must be capitalized
    const hasColon = spec.includes(':');
    if ((stem.length <= 2 || /^(is|am)$/i.test(stem)) && !hasColon) continue; // too ambiguous without a verse
    if (/^song$/i.test(stem) && !/^\d+:\d/.test(spec)) continue; // "Song 3" in an order of service is the third song
    const specAt = m.index + full.indexOf(spec, (pre || '').length + full.slice((pre || '').length).indexOf(stem) + stem.length);
    if (isListNumber(text, text.slice(0, specAt).match(/\s*$/)[0], specAt, spec.trim())) continue;
    if (ver && ver !== ver.toUpperCase() && ver !== canonVersion(ver)) ver = null; // "net" in prose, but "NIrV" is fine
    ver = canonVersion(ver);
    spec = spec.trim().replace(/[,;]\s*$/, '');
    out.push({ book: idx, spec, version: ver || null, index: m.index + (usedPrefix || !pre ? 0 : full.indexOf(stem)), raw: full.trim() });
  }
  return out;
}

// spec -> list of ranges {c1,v1,c2,v2} (v null => whole chapter)
function parseSpec(spec) {
  spec = spec.replace(/\s+(?:and|&)\s+(?=\d)/gi, ', '); // "38, 41 and 47"
  const parts = spec.split(/\s*([,;])\s*/);
  const ranges = [];
  let verseMode = false, cur = null;
  const pt = s => { s = s.replace(/[ab]$/, ''); const m = s.split(/\s*:\s*/); return m.length > 1 ? { c: +m[0], v: +m[1] } : { n: +m[0] }; };
  for (let i = 0; i < parts.length; i += 2) {
    let p = parts[i].replace(/^(and\s+|&\s*)/i, '').trim();
    if (!p) continue;
    const [a, b] = p.split(/\s*[-–—]\s*/);
    const A = pt(a), B = b !== undefined ? pt(b) : null;
    let r;
    if (A.c !== undefined) { verseMode = true; cur = A.c; r = { c1: A.c, v1: A.v, c2: A.c, v2: A.v }; }
    else if (verseMode && i > 0) { r = { c1: cur, v1: A.n, c2: cur, v2: A.n }; }
    else { verseMode = false; cur = A.n; r = { c1: A.n, v1: null, c2: A.n, v2: null }; }
    if (B) {
      if (B.c !== undefined) { r.c2 = B.c; r.v2 = B.v; if (r.v1 === null) r.v1 = 1; cur = B.c; }
      else if (r.v1 !== null) r.v2 = B.n;
      else { r.c2 = B.n; }
    }
    ranges.push(r);
  }
  return ranges;
}

function bookLabel(idx, single) {
  const n = BOOKS[idx][0];
  return n === 'Psalms' && single ? 'Psalm' : n;
}
function prettySpec(spec) {
  return spec.replace(/\s*[-–—]\s*/g, '–').replace(/\s*:\s*/g, ':').replace(/\s*([,;])\s*/g, '$1 ').replace(/[ab](?=$|[,;–])/g, '').replace(/^(and|&)\s*/i, '');
}

// "11:12-13:30" where chapter 13 has no verse 30 but chapter 11 has a verse 13: the ":30" was
// trailing text ("13:30 pieces of silver"), so read it as 11:12-13.
function fixImpossibleEnds(chs, spec) {
  return spec.replace(/(\d+)\s*:\s*(\d+)([ab]?\s*[-–—]\s*)(\d+)\s*:\s*(\d+)[ab]?/g, (m, c1, v1, dash, c2, v2) => {
    const start = chs[c1 - 1], end = chs[c2 - 1];
    if (end && +v2 <= end.length) return m;
    if (start && +c2 > +v1 && +c2 <= start.length) return `${c1}:${v1}${dash}${c2}`;
    return m;
  });
}

// bible: [book][chapter][verse] strings
function resolve(bible, ref) {
  const chs = bible[ref.book], verses = [], problems = [];
  ref.spec = fixImpossibleEnds(chs, ref.spec);
  let spec = ref.spec;
  if (chs.length === 1 && !spec.includes(':')) spec = '1:' + spec; // Jude 24-25, 3 John 2
  for (const r of parseSpec(spec)) {
    for (let c = r.c1; c <= r.c2; c++) {
      const ch = chs[c - 1];
      if (!ch) { problems.push(`${BOOKS[ref.book][0]} has no chapter ${c}`); break; }
      let from = (c === r.c1 && r.v1) ? r.v1 : 1;
      let to = (c === r.c2 && r.v2) ? r.v2 : ch.length;
      if (r.v1 && !r.v2) to = from;
      if (c === r.c1 && r.v1 && c === r.c2 && r.v2 === null) to = from;
      if (from > ch.length) { problems.push(`${BOOKS[ref.book][0]} ${c} has only ${ch.length} verses`); continue; }
      if (to > ch.length) { problems.push(`${BOOKS[ref.book][0]} ${c} ends at verse ${ch.length}`); to = ch.length; }
      if (to < from) [from, to] = [to, from];
      for (let v = from; v <= to; v++) if (ch[v - 1]) verses.push({ c, v, t: ch[v - 1] });
    }
  }
  return { verses, problems };
}

function splitLong(text, max) {
  if (text.length <= max) return [text];
  const pack = (pieces, joiner) => {
    const out = []; let cur = '';
    for (const p of pieces) {
      const next = cur ? cur + joiner + p : p;
      if (next.length <= max || !cur) cur = next; else { out.push(cur); cur = p; }
    }
    if (cur) out.push(cur);
    return out;
  };
  let chunks = pack(text.split(/(?<=[.!?;:][”’"')]*)\s+/), ' ');
  chunks = chunks.flatMap(c => c.length <= max ? [c] : pack(c.split(/(?<=[,—])\s*/), ' '));
  chunks = chunks.flatMap(c => c.length <= max ? [c] : pack(c.split(/\s+/), ' '));
  // avoid a tiny orphan at the end
  if (chunks.length > 1 && chunks[chunks.length - 1].length < max * 0.25) {
    const last = chunks.pop(), prev = chunks.pop();
    const words = (prev + ' ' + last).split(/\s+/), half = Math.ceil(words.length / 2);
    chunks.push(words.slice(0, half).join(' '), words.slice(half).join(' '));
  }
  return chunks;
}

const SINGLE = new Set(['Obadiah','Philemon','2 John','3 John','Jude']);
function refFor(book, vs) {
  const a = vs[0], b = vs[vs.length - 1], end = b.v2 || b.v; // The Message numbers some verses together, "1-3"
  const name = bookLabel(book, true);
  if (BOOKS[book] && SINGLE.has(BOOKS[book][0])) return `${name} ${a.v}${end !== a.v ? '–' + end : ''}`;
  if (a.c === b.c) return `${name} ${a.c}:${a.v}${end !== a.v ? '–' + end : ''}`;
  return `${name} ${a.c}:${a.v}–${b.c}:${end}`;
}

// opts: {mode:'one'|'fill', max, split, refPos:'bottom'|'top'|'none', refVersion, verseNums}
function buildSlides(passage, opts) {
  const { book, verses, version } = passage;
  const slides = [];
  const units = [];
  verses.forEach(x => {
    const parts = opts.split ? splitLong(x.t, opts.max) : [x.t];
    parts.forEach((t, i) => units.push({ c: x.c, v: x.v, v2: x.v2 || x.v, t, first: i === 0, partial: parts.length > 1 }));
  });
  const groups = [];
  if (opts.mode === 'fill') {
    let cur = [];
    const len = g => g.reduce((s, u) => s + u.t.length + (opts.verseNums ? 4 : 1), 0);
    for (const u of units) {
      if (cur.length && (len(cur) + u.t.length > opts.max || u.partial || cur[cur.length - 1].partial)) { groups.push(cur); cur = []; }
      cur.push(u);
    }
    if (cur.length) groups.push(cur);
  } else units.forEach(u => groups.push([u]));
  for (const g of groups) {
    const body = g.map(u => (opts.verseNums && u.first ? u.v + (u.v2 > u.v ? '–' + u.v2 : '') + ' ' : '') + u.t).join(' ');
    let ref = refFor(book, g);
    if (opts.refVersion) ref += ` ${version}`;
    slides.push({ body, ref });
  }
  return slides;
}

function slideText(s, refPos) {
  if (refPos === 'top') return s.ref + '\n' + s.body;
  if (refPos === 'bottom') return s.body + '\n' + s.ref;
  return s.body;
}

if (typeof module !== 'undefined') module.exports = { findReferences, parseSpec, resolve, splitLong, buildSlides, slideText, prettySpec, bookLabel, BOOKS };

// ===== Licensed versions: link out to Bible.com, parse what the user pastes back =====
const USFM = ['GEN','EXO','LEV','NUM','DEU','JOS','JDG','RUT','1SA','2SA','1KI','2KI','1CH','2CH','EZR','NEH','EST','JOB','PSA','PRO','ECC','SNG','ISA','JER','LAM','EZK','DAN','HOS','JOL','AMO','OBA','JON','MIC','NAM','HAB','ZEP','HAG','ZEC','MAL','MAT','MRK','LUK','JHN','ACT','ROM','1CO','2CO','GAL','EPH','PHP','COL','1TH','2TH','1TI','2TI','TIT','PHM','HEB','JAS','1PE','2PE','1JN','2JN','3JN','JUD','REV'];

// contiguous runs per chapter -> one link each
// Bible.com's page for a few verses ("GEN.12.1-3") shows no verse numbers, but its chapter page
// ("GEN.12") does and they survive a copy, so link there; parsePasted picks out the verses wanted.
function passageLinks(book, expected, version, label) {
  const yv = BIBLE_COM[String(version).toUpperCase()], name = bookLabel(book, true);
  const single = SINGLE.has(BOOKS[book][0]);
  const links = yv ? [...new Set(expected.map(x => x.c))].map(c => ({
    text: single ? name : `${name} ${c}`,
    url: `https://www.bible.com/bible/${yv.id}/${USFM[book]}.${c}.${yv.url}`
  })) : [];
  const bg = `https://www.biblegateway.com/passage/?search=${encodeURIComponent(label.replace(/–/g, '-'))}&version=${encodeURIComponent(version)}`;
  return { yv: links, bg };
}
// drops links, footnote marks and "John 3:16-18 NIV" lines; keeps the line breaks
function cleanLines(text) {
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  return text.replace(/https?:\/\/\S+/g, ' ')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => ' ' + [...m].map(c => SUP.indexOf(c)).join('') + ' ')
    .split(/\r?\n/).filter(l =>
      !/^\s*(?:[1-3]\s*)?[A-Z][A-Za-z.]*(?:\s+(?:of\s+)?[A-Z][A-Za-z.]*){0,2}\s+\d+(?!\d)(?::\d+)?(?:\s*[-–—]\s*\d+(?::\d+)?)?(?:\s*,\s*\d+(?:\s*[-–—]\s*\d+)?)*\s*\(?[A-Z0-9]{2,9}\)?\s*$/.test(l)
    ).join('\n').replace(/[#†‡¶]/g, '');
}
function cleanPaste(text) {
  const s = cleanLines(text).replace(/\s+/g, ' ').trim();
  // trailing inline reference, e.g. "... eternal life. John 3:16 NIV"
  return s.replace(/\s*(?:[1-3]\s*)?[A-Z][A-Za-z]+\.?\s+\d+:\d+(?:\s*[-–—]\s*\d+)?\s*\(?[A-Z0-9]{2,9}\)?\s*$/, '').trim();
}
const SMALL = /^(of|and|the|in|to|for|a|an|on|by|with|at|from|as|is|over|o)$/i;
function stripTrailingHeading(t) {
  const m = t.match(/^(.*[.!?;:,”"’)])\s+([A-Z][A-Za-z’'\-]*(?:\s+[A-Za-z’'\-]+){1,7})$/);
  if (!m) return t;
  const words = m[2].split(/\s+/);
  if (words.every((w, i) => /^[A-Z]/.test(w) || (i > 0 && SMALL.test(w)))) return m[1];
  return t;
}

// expected: [{c,v}] in order. Returns {verses:[{c,v,t}], numbered:boolean}
// Section headings sit on lines of their own between verses: "Teaching about Anger", "(Luke 6:20–23)"
const HEAD_SMALL = /^(?:[a-z]{1,3}|about|into|with|from|over|before|after|against|through|without|their|that|among|upon|under|between|your|when|will)$/;
function cutHeadingLines(t) {
  const lines = t.trimEnd().split('\n');
  while (lines.length > 1) {
    const l = lines[lines.length - 1].trim(), words = l.split(/\s+/);
    const isRef = /^[(\[]?(?:[1-3] )?[A-Z][a-z]+\.? \d+[\d:.,;–\-\sA-Za-z]*[)\]]?$/.test(l);
    const isTitle = /^[A-Z“‘\u0590-\u05FF]/.test(l) && !/[.!;:,”"’)—]$/.test(l) && !/^(?:Selah|O)\b/.test(l) && words.length <= 12
      && (words.every((w, i) => (i > 0 && HEAD_SMALL.test(w)) || !/^[a-z]/.test(w))
        || (words.length > 1 && lines[lines.length - 2].length > 75)); // "Announcement to shepherds" after a paragraph, not a line of poetry
    if (l && !isRef && !(isTitle && /(?:[.!?”"’)—]|Selah)\s*$/.test(lines.slice(0, -1).join('\n')))) break;
    lines.pop();
  }
  return lines.join('\n');
}
// what follows the last verse when a whole page is copied: copyright, menus, footnotes
const PAGE_END = /©|®|\bcopyright\b|all rights reserved|used by permission|public domain|holy bible|^\s*rights in the|crown’?'?s? patentee|bible society|scripture (?:quotations|taken|text)|^\s*(?:learn more about|read full chapter|footnotes?\b|cross references|english \/|popular verses in|blog$|bible versions$)/i;
const PUBLISHER = /\b(?:1[6-9]|20)\d\d\b|\bFoundation$|\bDivision of Christian\b|\bLLC\b|\bInc\.|\bPress\b|\bPublish(?:ing|ers)\b|\bregistered\b/;
function cutPageEnd(t) {
  const lines = t.split('\n'), end = lines.findIndex((l, i) => i > 0 && (PAGE_END.test(l) || PUBLISHER.test(l)));
  return end < 0 ? t : lines.slice(0, end).join('\n');
}

// Finds the verse numbers in pasted text and splits it on them. The paste can be just the passage or
// the whole chapter page, so every verse of each chapter is looked for and only `expected` is returned.
// chapterLen: { chapter: number of verses }. Stray numbers (page titles, "4 men") are avoided by taking
// the run of numbers that best follows verse order.
function parsePasted(text, expected, chapterLen = {}) {
  const s = cleanLines(text);
  if (!s.trim()) return { verses: [], numbered: false };
  const wanted = new Set(expected.map(e => e.c + ':' + e.v));
  const refs = [], at = new Map();
  for (const c of new Set(expected.map(e => e.c))) {
    const last = Math.max(chapterLen[c] || 0, ...expected.filter(e => e.c === c).map(e => e.v)) + 1; // some versions have one more
    for (let v = 1; v <= last; v++) { at.set(c + ':' + v, refs.length); refs.push({ c, v }); }
  }
  const chapters = [...new Set(refs.map(r => r.c))];
  const heads = [...s.matchAll(/^[ \t]*(?:[1-3] )?[A-Z][A-Za-z ]+ (\d+)[ \t]*$/gm)].map(m => ({ at: m.index, end: m.index + m[0].length, c: +m[1] }));

  // best[i]: the best run of marks ending on refs[i]; a Fenwick tree gives the best one before refs[i]
  const best = new Array(refs.length).fill(null), tree = new Array(refs.length + 1).fill(null);
  const better = (a, b) => !b || (a && a.score >= b.score) ? a : b; // on a tie, the later (closer) number
  const before = i => { let b = null; for (; i > 0; i -= i & -i) if (tree[i] && (!b || tree[i].score > b.score)) b = tree[i]; return b; };
  let top = null, h = -1;
  for (const m of s.matchAll(/(?<![\d:])[\[(]?(\d{1,3})(b(?=[-–]))?(?:[-–](\d{1,3})(?:[ab](?=\s*[A-Z“‘\"]))?)?[\])]?(?=\s*["“”‘’'(\[—–-]*\s*[A-Za-z])/g)) {
    while (h + 1 < heads.length && heads[h + 1].at < m.index) h++;
    if (h >= 0 && m.index < heads[h].end) continue; // the number in the page title
    const to = m[3] ? +m[3] : +m[1], n = m[2] ? Math.min(+m[1] + 1, to) : +m[1]; // The Message: "27-29a", then "29b-30"
    const start = m.index, end = m.index + m[0].length;
    if (to < n) continue;
    const placed = /[A-Za-z“"‘'(\[]/.test(s[end] || '') || !s.slice(s.lastIndexOf('\n', start - 1) + 1, start).trim();
    const states = [];
    for (const c of chapters) for (const v of n === c && c !== 1 ? [n, 1] : [n]) { // Bible Gateway shows the chapter number at verse 1
      const i = at.get(c + ':' + v), i2 = at.get(c + ':' + (v === n ? to : v));
      if (i === undefined || i2 === undefined) continue;
      const worth = (wanted.has(c + ':' + v) ? 10 : 6) + (placed ? 1 : 0) - (v !== n ? 1 : 0) - (h >= 0 && chapters.includes(heads[h].c) && heads[h].c !== c ? 5 : 0);
      let prev = before(i), score = prev ? prev.score : 0;
      if (i > 0 && best[i - 1] && best[i - 1].score + 2 >= score) { prev = best[i - 1]; score = prev.score + 2; } // next verse in order
      states.push({ i2, st: { score: score + worth, prev, len: prev ? prev.len + 1 : 1, c, v, v2: v === n ? to : v, start, end, placed } });
    }
    for (const { i2, st } of states) {
      best[i2] = better(st, best[i2]);
      for (let k = i2 + 1; k <= refs.length; k += k & -k) tree[k] = better(st, tree[k]);
      if (!top || st.score > top.score) top = st;
    }
  }
  const marks = []; for (let x = top; x; x = x.prev) marks.unshift(x);
  const lead = marks.length ? s.slice(0, marks[0].start).trim() : '';
  // one number alone counts only if the text starts with it; otherwise it's just a number in the verse
  if (!marks.length || (marks.length === 1 && !(marks[0].placed && (!lead || looksLikeHeading(lead))))) {
    const whole = cleanPaste(cutPageEnd(s));
    if (expected.length === 1) return { verses: [{ ...expected[0], t: whole.replace(/^\[?\d+\]?\s*/, '') }], numbered: true };
    return { verses: [], numbered: false, whole };
  }
  const verses = [], first = expected[0];
  const next = refs[at.get(first.c + ':' + first.v) + 1];
  if (lead && next && marks[0].c === next.c && marks[0].v === next.v) { // the first verse was copied without its number
    const t = cleanPaste(lead);
    if (!looksLikeHeading(t)) verses.push({ ...first, t });
  }
  marks.forEach((mk, i) => {
    let want = false;
    for (let v = mk.v; v <= mk.v2; v++) want = want || wanted.has(mk.c + ':' + v);
    if (!want) return;
    const nx = marks[i + 1];
    let t = s.slice(mk.end, nx ? nx.start : s.length);
    if (!nx || nx.c !== mk.c) t = cutPageEnd(t);
    t = cutHeadingLines(t);
    t = stripTrailingHeading(cleanPaste(t));
    if (t) verses.push({ c: mk.c, v: mk.v, ...(mk.v2 > mk.v ? { v2: mk.v2 } : {}), t });
  });
  return { verses, numbered: true };
}
const looksLikeHeading = t => t.length < 70 && !/[.!?;:,”"]$/.test(t);

if (typeof module !== 'undefined') Object.assign(module.exports, { passageLinks, parsePasted, cleanPaste, BIBLE_COM, MENU_VERSIONS, canonVersion, addVersionTags });
