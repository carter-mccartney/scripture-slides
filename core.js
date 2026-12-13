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
  const a = vs[0], b = vs[vs.length - 1];
  const name = bookLabel(book, true);
  if (BOOKS[book] && SINGLE.has(BOOKS[book][0])) return `${name} ${a.v}${b.v !== a.v ? '–' + b.v : ''}`;
  if (a.c === b.c) return `${name} ${a.c}:${a.v}${b.v !== a.v ? '–' + b.v : ''}`;
  return `${name} ${a.c}:${a.v}–${b.c}:${b.v}`;
}

// opts: {mode:'one'|'fill', max, split, refPos:'bottom'|'top'|'none', refVersion, verseNums}
function buildSlides(passage, opts) {
  const { book, verses, version } = passage;
  const slides = [];
  const units = [];
  verses.forEach(x => {
    const parts = opts.split ? splitLong(x.t, opts.max) : [x.t];
    parts.forEach((t, i) => units.push({ c: x.c, v: x.v, t, first: i === 0, partial: parts.length > 1 }));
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
    const body = g.map(u => (opts.verseNums && u.first ? u.v + ' ' : '') + u.t).join(' ');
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
function passageLinks(book, expected, version, label) {
  const runs = [];
  for (const x of expected) {
    const r = runs[runs.length - 1];
    if (r && r.c === x.c && x.v === r.v2 + 1) r.v2 = x.v; else runs.push({ c: x.c, v1: x.v, v2: x.v });
  }
  const yv = BIBLE_COM[String(version).toUpperCase()], name = bookLabel(book, true);
  const id = yv && yv.id, code = yv && yv.url;
  const single = SINGLE.has(BOOKS[book][0]);
  const links = id ? runs.map(r => ({
    text: single ? `${name} ${r.v1}${r.v2 > r.v1 ? '–' + r.v2 : ''}` : `${name} ${r.c}:${r.v1}${r.v2 > r.v1 ? '–' + r.v2 : ''}`,
    url: `https://www.bible.com/bible/${id}/${USFM[book]}.${r.c}.${r.v1}${r.v2 > r.v1 ? '-' + r.v2 : ''}.${code}`
  })) : [];
  const bg = `https://www.biblegateway.com/passage/?search=${encodeURIComponent(label.replace(/–/g, '-'))}&version=${encodeURIComponent(version)}`;
  return { yv: links, bg };
}

function cleanPaste(text) {
  const SUP = '⁰¹²³⁴⁵⁶⁷⁸⁹';
  let s = text.replace(/https?:\/\/\S+/g, ' ')
    .replace(/[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, m => ' ' + [...m].map(c => SUP.indexOf(c)).join('') + ' ');
  s = s.split(/\r?\n/).filter(l =>
    !/^\s*(?:[1-3]\s*)?[A-Z][A-Za-z.]*(?:\s+(?:of\s+)?[A-Z][A-Za-z.]*){0,2}\s+\d+(?::\d+)?(?:\s*[-–—]\s*\d+(?::\d+)?)?(?:\s*,\s*\d+(?:\s*[-–—]\s*\d+)?)*\s*\(?[A-Z0-9]{2,9}\)?\s*$/.test(l) // "John 3:16-18 NIV"
  ).join('\n');
  s = s.replace(/[#†‡]/g, '').replace(/\s+/g, ' ').trim();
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
function parsePasted(text, expected) {
  const s = cleanPaste(text);
  if (!s) return { verses: [], numbered: false };
  const marks = [];
  let pos = 0;
  for (const e of expected) {
    const alts = e.v === 1 && e.c !== 1 ? `${e.v}|${e.c}` : `${e.v}`;
    const re = new RegExp(String.raw`(?<![\d:])[\[(]?(?:${alts})[\])]?(?=\s*["“‘'(]?[A-Za-z])`, 'g');
    re.lastIndex = pos;
    const m = re.exec(s);
    if (!m) continue;
    marks.push({ e, start: m.index, end: m.index + m[0].length });
    pos = m.index + m[0].length;
  }
  if (!marks.length || (expected.length > 1 && marks.length < 2)) {
    // single verse, or no verse numbers in the paste
    if (expected.length === 1) return { verses: [{ ...expected[0], t: s.replace(/^\[?\d+\]?\s*/, '') }], numbered: true };
    return { verses: [], numbered: false, whole: s };
  }
  const verses = [];
  const lead = s.slice(0, marks[0].start).trim();
  if (lead) {
    const looksLikeHeading = lead.length < 70 && !/[.!?;:,”"]$/.test(lead);
    if (!looksLikeHeading && marks[0].e !== expected[0]) verses.push({ ...expected[0], t: lead });
  }
  marks.forEach((mk, i) => {
    const t = s.slice(mk.end, i + 1 < marks.length ? marks[i + 1].start : s.length).trim();
    if (t) verses.push({ c: mk.e.c, v: mk.e.v, t: stripTrailingHeading(t) });
  });
  return { verses, numbered: true };
}

if (typeof module !== 'undefined') Object.assign(module.exports, { passageLinks, parsePasted, cleanPaste, BIBLE_COM, MENU_VERSIONS, canonVersion, addVersionTags });
