/* ============ SNOB 2000 DASHBOARD ============ */
const DATA = SNOB_DATA;
const YEARS = DATA.years;
const SONGS = DATA.songs;
const CUR_YEAR = YEARS[YEARS.length-1]; // 2025
const PALETTE = ['#c80000','#0c0c0d','#1e7d3c','#5b7fa6','#a9762c','#7b3fa0','#e07b00','#0e8a8a','#d4569b','#9b958a'];
// Compare chart: Paul Tol's "muted" scheme (built to stay distinguishable with colour blindness),
// plus a different point shape per song so colour is never the only clue.
const CMP_COLORS = ['#332288','#CC6677','#117733','#882255','#44AA99','#DDCC77','#AA4499','#999933','#88CCEE','#6b6b6b'];
const CMP_SHAPES = [
  {style:'circle',    rot:0,   svg:'<circle cx="6" cy="6" r="4.5"/>'},
  {style:'triangle',  rot:0,   svg:'<polygon points="6,1 11,10.5 1,10.5"/>'},
  {style:'rect',      rot:0,   svg:'<rect x="1.8" y="1.8" width="8.4" height="8.4"/>'},
  {style:'rectRot',   rot:0,   svg:'<polygon points="6,0.5 11.5,6 6,11.5 0.5,6"/>'},
  {style:'crossRot',  rot:0,   svg:'<path d="M2 2L10 10M10 2L2 10" stroke-width="2.4" fill="none"/>'},
  {style:'triangle',  rot:180, svg:'<polygon points="6,11 11,1.5 1,1.5"/>'},
  {style:'star',      rot:0,   svg:'<path d="M6 0.5V11.5M0.5 6H11.5M2.1 2.1L9.9 9.9M9.9 2.1L2.1 9.9" stroke-width="1.8" fill="none"/>'},
  {style:'cross',     rot:0,   svg:'<path d="M6 0.5V11.5M0.5 6H11.5" stroke-width="2.6" fill="none"/>'},
  {style:'triangle',  rot:90,  svg:'<polygon points="11,6 1.5,1 1.5,11"/>'},
  {style:'triangle',  rot:270, svg:'<polygon points="1,6 10.5,1 10.5,11"/>'},
];
const cmpColor = (i)=> CMP_COLORS[i % CMP_COLORS.length];
const cmpShape = (i)=> CMP_SHAPES[i % CMP_SHAPES.length];
const shapeSvg = (i)=> `<svg viewBox="0 0 12 12" width="12" height="12" fill="${cmpColor(i)}" stroke="${cmpColor(i)}">${cmpShape(i).svg}</svg>`;
const MAX_COMPARE = 10;

/* ============ I18N ============ */
// Artist names and song titles come straight from the data and are never translated.
const STRINGS = {
  nl: {
    locale:'nl-NL',
    pageTitle:'SNOB 2000 — Dashboard',
    heroEyebrow:(a,b,n)=> `${a} — ${b} · ${n} jaargangen`,
    heroSub:(n)=> `De volledige geschiedenis van de lijst: <span class="mono">${n}</span> nummers ooit genoteerd.`,
    footerData:(a,b)=> `SNOB 2000 dashboard · data ${a}–${b}`,
    footerDisclaimer:'De getoonde data is afkomstig van derden en blijft eigendom van de oorspronkelijke bronnen. Dit dashboard is een persoonlijk, niet-commercieel project.',
    logoAlt:'Snob 2000 logo',
    langLabel:'Taal',

    tabOverzicht:'Overzicht', tabHallOfFame:'Hall of Fame', tabStijgers:'Stijgers & dalers', tabNieuw:'Nieuwkomers',
    tabZoeken:'Zoek & vergelijk', tabArtiesten:'Artiesten', tabDecennia:'Jaartallen', tabJaaroverzicht:'Jaaroverzicht',

    thArtist:'Artiest', thTitle:'Titel', thYear:'Jaar', thEdition:'Jaargang', thPosition:'Positie', thTrend:'Verloop',
    labelEdition:'JAARGANG',
    was:(p)=> `was #${p}`,
    addTitle:"Toevoegen aan de 'Zoek & Vergelijk' pagina",

    // overzicht
    ovKicker:'Snapshot', ovTitle:'Overzicht',
    ovIntro:(n,y)=> `De lijst in cijfers: van alle ${n} nummers die ooit in de SNOB 2000 stonden tot de nieuwste ontwikkelingen in editie ${y}.`,
    kpiUnique:'Unieke nummers ooit genoteerd',
    kpiAllYears:(n)=> `Nummers alle ${n} jaar genoteerd`,
    kpiArtists:'Unieke artiesten',
    kpiOneHit:'Artiesten met precies 1 nummer',
    yrsShort:'jr',
    kpiRecord:'Record: meeste jaren genoteerd',
    andMore:(n)=> ` + nog ${n}`,
    kpiNew:(y)=> `Nieuwe binnenkomers in ${y}`,
    kpiTopRelease:'Het jaartal met de meeste nummers over alle jaren',
    nSongs:(n)=> `${n} nummers`,
    turnoverTitle:'Verloop per jaargang', turnoverTag:'nieuwe binnenkomers',
    top5Title:'Top 5 van dit moment',
    bestDebutTitle:'Beste ooit-debuut',
    enteredIn:(y)=> `binnengekomen in ${y}`,
    bestDebutNote:(y)=> `Hoogste ooit binnengekomen nieuwkomer sinds start van de meting (${y}). Meer debuten onder Nieuwkomers.`,
    biggestRiserTitle:(y)=> `Grootste stijger van ${y}`,
    fromTo:(p1,y1,p2,y2)=> `van #${p1} (${y1}) naar #${p2} (${y2})`,
    biggestRiserNote:'Meer stijgers en dalers, ook van eerdere jaargangen, onder Stijgers &amp; dalers.',
    newEntries:'Nieuwe binnenkomers',

    // zoeken
    zkKicker:'Zoek & vergelijk', zkTitle:'Zoek & vergelijk',
    zkIntro:'Zoek een nummer of artiest op en volg het noteringsverloop door de jaren heen. Voeg tot 10 nummers toe om te vergelijken, of kies een artiest om in één keer zijn nummers toe te voegen.',
    zkPlaceholder:'Zoek op artiest of titel…',
    zkEmpty:'Nog niets geselecteerd — typ hierboven om te zoeken.',
    zkCurrent:(p,y)=> `huidig: #${p} (${y})`,
    zkNotRecent:'niet in recente lijst',
    zkNoResults:'Geen resultaten',
    toastAlready:(t)=> `${t} staat al in de 'Zoek & Vergelijk' vergelijking.`,
    toastFull:(t)=> `${t} niet toegevoegd. De 'Zoek & Vergelijk' pagina heeft al het maximaal aantal van tien nummers.`,
    zkArtistRow:(n)=> n===1? 'alle nummers (1 nummer)' : `alle nummers (${n} nummers)`,
    zkArtistRowCapped:(n,m)=> `beste ${m} van ${n} nummers`,
    toastArtistAdded:(a,n)=> `${n} nummer${n===1?'':'s'} van ${a} toegevoegd.`,
    toastArtistPartial:(a,n,skipped)=> `${n} nummer${n===1?'':'s'} van ${a} toegevoegd; ${skipped} niet, want het maximum is tien.`,
    toastArtistNone:(a)=> `Geen nummers van ${a} toegevoegd: ze staan er al, of het maximum van tien is bereikt.`,
    zkClear:'Alles wissen',
    toastAdded:(t)=> `${t} is toegevoegd aan de 'Zoek & Vergelijk' pagina.`,
    axisPosition:'Positie (1 = hoogst)',

    // hall of fame
    hofKicker:'De legendes',
    hofIntro:(n)=> `Nummers die zich al ${n} jaar op rij weten te handhaven.`,
    hofCardTitle:(n)=> `Alle ${n} jaar genoteerd`,
    hofNone:'Geen nummers voldoen (nog) aan dit criterium.',

    // stijgers
    stKicker:'Op & neer', stTitle:'Stijgers & dalers',
    stIntro:'De grootste positieverbeteringen en -verslechteringen ten opzichte van het jaar ervoor.',
    stRisers:'Grootste stijgers', stFallers:'Grootste dalers',
    stNoData:(a,b)=> `Geen data voor ${a}→${b}`,

    // nieuw
    nwKicker:'Vers binnen', nwTitle:'Nieuwkomers',
    nwIntro:'Nummers die voor het eerst in de lijst verschenen — per jaargang, en de beste binnenkomers aller tijden.',
    nwCardTitle:'Nieuwe binnenkomers',
    nwTopTitle:'Hoogste ooit binnengekomen', nwTopTag:'top 15, alle jaargangen',
    nwCount:(n,y)=> `${n} nieuw in ${y}`,
    nwNone:'Geen nieuwkomers gevonden',
    nwMore:(n)=> `+ ${n} meer (top 100 getoond)`,

    // artiesten
    arKicker:'Chart-koningen', arTitle:'Artiesten',
    arIntro:'Welke artiesten domineren de SNOB 2000 — in aantal nummers en in jaren aanwezigheid.',
    arSortSongs:'Meeste nummers (totaal)', arSortYears:'Meeste jaargangen actief', arSortCur:(y)=> `Meeste nummers in ${y}`,
    arThSongs:'Nummers (totaal)', arThYears:'Jaargangen actief', arThCur:(y)=> `In ${y}`,

    // decennia
    dcKicker:'Muziekgeschiedenis', dcTitle:'Decennium &amp; jaartallen verdeling',
    dcIntro:'Uit welk decennium of jaartal komen de nummers in de SNOB 2000, gebaseerd op releasejaar. Klik op een decennium voor een uitsplitsing naar de jaartallen.',
    dcGroupBy:'VERDELING PER', dcDecade:'Decennium', dcYear:'Jaartal',
    dcAllEditions:(n)=> `Alle jaargangen (${n})`,
    dcUnknown:(u,pct,n)=> `${u} nummer(s) zonder bekend releasejaar niet meegeteld (${pct}% van ${n}).`,
    dcBack:(d)=> `← Terug naar decennia (jaren ${d}s)`,
    dcSongs:'Nummers',

    // jaaroverzicht
    joKicker:'Terug in de tijd', joTitle:'Jaar-voor-jaar',
    joIntro:'Blader door de volledige lijst van elke jaargang, met vergelijking ten opzichte van het jaar ervoor.',
    joShow:'TOON', joFull:'Volledig',
    joExTTitle:'Verwijderd wegens Top 2000',
    joShortlist:'KEUZELIJST', joShortlistTitle:'Stond dat jaar in de Keuzelijst voor de Top 2000',
    joNew:'NIEUW',
  },
  en: {
    locale:'en-GB',
    pageTitle:'SNOB 2000 — Dashboard',
    heroEyebrow:(a,b,n)=> `${a} — ${b} · ${n} editions`,
    heroSub:(n)=> `The complete history of the countdown: <span class="mono">${n}</span> songs ever listed.`,
    footerData:(a,b)=> `SNOB 2000 dashboard · data ${a}–${b}`,
    footerDisclaimer:'The data shown comes from third parties and remains the property of the original sources. This dashboard is a personal, non-commercial project.',
    logoAlt:'Snob 2000 logo',
    langLabel:'Language',

    tabOverzicht:'Overview', tabHallOfFame:'Hall of Fame', tabStijgers:'Risers & fallers', tabNieuw:'New entries',
    tabZoeken:'Search & compare', tabArtiesten:'Artists', tabDecennia:'Release years', tabJaaroverzicht:'Year by year',

    thArtist:'Artist', thTitle:'Title', thYear:'Year', thEdition:'Edition', thPosition:'Position', thTrend:'Trend',
    labelEdition:'EDITION',
    was:(p)=> `was #${p}`,
    addTitle:"Add to the 'Search & Compare' page",

    // overzicht
    ovKicker:'Snapshot', ovTitle:'Overview',
    ovIntro:(n,y)=> `The countdown in numbers: from all ${n} songs that ever made the SNOB 2000 to the latest developments in the ${y} edition.`,
    kpiUnique:'Unique songs ever listed',
    kpiAllYears:(n)=> `Songs listed in all ${n} years`,
    kpiArtists:'Unique artists',
    kpiOneHit:'Artists with exactly 1 song',
    yrsShort:'yrs',
    kpiRecord:'Record: most years listed',
    andMore:(n)=> ` + ${n} more`,
    kpiNew:(y)=> `New entries in ${y}`,
    kpiTopRelease:'Release year with the most songs across all editions',
    nSongs:(n)=> `${n} songs`,
    turnoverTitle:'Turnover per edition', turnoverTag:'new entries',
    top5Title:'Current top 5',
    bestDebutTitle:'Best debut ever',
    enteredIn:(y)=> `entered in ${y}`,
    bestDebutNote:(y)=> `Highest-ever new entry since records began (${y}). More debuts under New entries.`,
    biggestRiserTitle:(y)=> `Biggest riser of ${y}`,
    fromTo:(p1,y1,p2,y2)=> `from #${p1} (${y1}) to #${p2} (${y2})`,
    biggestRiserNote:'More risers and fallers, including earlier editions, under Risers &amp; fallers.',
    newEntries:'New entries',

    // zoeken
    zkKicker:'Search & compare', zkTitle:'Search & compare',
    zkIntro:'Look up a song or artist and follow its chart history over the years. Add up to 10 songs to compare, or pick an artist to add their songs in one go.',
    zkPlaceholder:'Search by artist or title…',
    zkEmpty:'Nothing selected yet — type above to search.',
    zkCurrent:(p,y)=> `current: #${p} (${y})`,
    zkNotRecent:'not in a recent list',
    zkNoResults:'No results',
    toastAlready:(t)=> `${t} is already in the 'Search & Compare' comparison.`,
    toastFull:(t)=> `${t} not added. The 'Search & Compare' page already holds the maximum of ten songs.`,
    zkArtistRow:(n)=> n===1? 'all songs (1 song)' : `all songs (${n} songs)`,
    zkArtistRowCapped:(n,m)=> `best ${m} of ${n} songs`,
    toastArtistAdded:(a,n)=> `Added ${n} song${n===1?'':'s'} by ${a}.`,
    toastArtistPartial:(a,n,skipped)=> `Added ${n} song${n===1?'':'s'} by ${a}; ${skipped} left out because the maximum is ten.`,
    toastArtistNone:(a)=> `No songs by ${a} added: they're already in, or the maximum of ten is reached.`,
    zkClear:'Clear all',
    toastAdded:(t)=> `${t} has been added to the 'Search & Compare' page.`,
    axisPosition:'Position (1 = highest)',

    // hall of fame
    hofKicker:'The legends',
    hofIntro:(n)=> `Songs that have held their place for ${n} years in a row.`,
    hofCardTitle:(n)=> `Listed in all ${n} years`,
    hofNone:'No songs meet this criterion (yet).',

    // stijgers
    stKicker:'Up & down', stTitle:'Risers & fallers',
    stIntro:'The biggest climbs and drops in position compared with the previous year.',
    stRisers:'Biggest risers', stFallers:'Biggest fallers',
    stNoData:(a,b)=> `No data for ${a}→${b}`,

    // nieuw
    nwKicker:'Fresh in', nwTitle:'New entries',
    nwIntro:'Songs that appeared in the list for the first time — per edition, plus the best entries of all time.',
    nwCardTitle:'New entries',
    nwTopTitle:'Highest-ever new entries', nwTopTag:'top 15, all editions',
    nwCount:(n,y)=> `${n} new in ${y}`,
    nwNone:'No new entries found',
    nwMore:(n)=> `+ ${n} more (top 100 shown)`,

    // artiesten
    arKicker:'Chart royalty', arTitle:'Artists',
    arIntro:'Which artists dominate the SNOB 2000 — by number of songs and by years present.',
    arSortSongs:'Most songs (total)', arSortYears:'Most editions active', arSortCur:(y)=> `Most songs in ${y}`,
    arThSongs:'Songs (total)', arThYears:'Editions active', arThCur:(y)=> `In ${y}`,

    // decennia
    dcKicker:'Music history', dcTitle:'Decade &amp; release year breakdown',
    dcIntro:'Which decade or year do the SNOB 2000 songs come from, based on release year. Click a decade for a breakdown by year.',
    dcGroupBy:'GROUP BY', dcDecade:'Decade', dcYear:'Year',
    dcAllEditions:(n)=> `All editions (${n})`,
    dcUnknown:(u,pct,n)=> `${u} song(s) without a known release year not counted (${pct}% of ${n}).`,
    dcBack:(d)=> `← Back to decades (the ${d}s)`,
    dcSongs:'Songs',

    // jaaroverzicht
    joKicker:'Back in time', joTitle:'Year by year',
    joIntro:'Browse the full list of every edition, compared with the year before.',
    joShow:'SHOW', joFull:'Full list',
    joExTTitle:'Removed because of the Top 2000',
    joShortlist:'SHORTLIST', joShortlistTitle:'Was on the Top 2000 shortlist that year',
    joNew:'NEW',
  },
};
const LANGS = Object.keys(STRINGS);

function initialLang(){
  const fromUrl = new URLSearchParams(location.search).get('lang');
  if(LANGS.includes(fromUrl)) return fromUrl;
  try { const saved = localStorage.getItem('snob-lang'); if(LANGS.includes(saved)) return saved; } catch(e){}
  return (navigator.language||'').toLowerCase().startsWith('nl') ? 'nl' : 'en';
}
let LANG = initialLang();

function t(key, ...args){
  const v = STRINGS[LANG][key] ?? STRINGS.nl[key];
  return typeof v === 'function' ? v(...args) : v;
}

/* ---------- helpers ---------- */
function isNum(v){ return typeof v === 'number'; }
function posIn(song, year){ const v = song.p[String(year)]; return isNum(v) ? v : null; }
function codeIn(song, year){ const v = song.p[String(year)]; return (typeof v === 'string') ? v : null; }
function chartedYearsList(song){ return YEARS.filter(y => isNum(posIn(song,y))); }
function currentRank(song){
  for(let i=YEARS.length-1;i>=0;i--){ const y=YEARS[i]; const p=posIn(song,y); if(p!==null) return {year:y, pos:p}; }
  return null;
}
function fmtNum(n){ return n.toLocaleString(t('locale')); }
function esc(s){ return (s+'').replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m])); }
function songLabel(song){ return `${song.a} — ${song.t}`; }

/* ============ TAB FRAMEWORK ============ */
const TABS = [
  {id:'overzicht', key:'tabOverzicht'},
  {id:'halloffame', key:'tabHallOfFame'},
  {id:'stijgers', key:'tabStijgers'},
  {id:'nieuw', key:'tabNieuw'},
  {id:'zoeken', key:'tabZoeken'},
  {id:'artiesten', key:'tabArtiesten'},
  {id:'decennia', key:'tabDecennia'},
  {id:'jaaroverzicht', key:'tabJaaroverzicht'},
];

const nav = document.getElementById('nav');
const main = document.getElementById('main');
let rendered = {};
let activeTab = null;

TABS.forEach(t=>{
  const btn = document.createElement('button');
  btn.dataset.tab = t.id;
  btn.addEventListener('click', ()=> activate(t.id));
  nav.appendChild(btn);

  const panel = document.createElement('section');
  panel.className = 'panel';
  panel.id = 'panel-'+t.id;
  main.appendChild(panel);
});

function activate(id){
  activeTab = id;
  document.querySelectorAll('nav button').forEach(b=> b.classList.toggle('active', b.dataset.tab===id));
  document.querySelectorAll('section.panel').forEach(p=> p.classList.toggle('active', p.id==='panel-'+id));
  if(!rendered[id]){ RENDERERS[id](); rendered[id]=true; }
  window.scrollTo({top:0, behavior:'instant'});
}

/* ---------- static page text + language switch ---------- */
function applyStaticText(){
  document.documentElement.lang = LANG;
  document.title = t('pageTitle');
  document.getElementById('heroEyebrow').textContent = t('heroEyebrow', YEARS[0], CUR_YEAR, YEARS.length);
  document.getElementById('heroSub').innerHTML = t('heroSub', fmtNum(SONGS.length));
  document.getElementById('footerData').textContent = t('footerData', YEARS[0], CUR_YEAR);
  document.getElementById('footerDisclaimer').textContent = t('footerDisclaimer');
  document.getElementById('footerLogo').alt = t('logoAlt');
  document.getElementById('langSwitch').setAttribute('aria-label', t('langLabel'));
  document.querySelectorAll('#langSwitch button').forEach(b=>{
    const on = b.dataset.lang===LANG;
    b.classList.toggle('active', on);
    b.setAttribute('aria-pressed', on);
  });
  nav.querySelectorAll('button').forEach(b=> b.textContent = t(TABS.find(x=>x.id===b.dataset.tab).key));
}

function setLang(lang){
  if(lang===LANG || !LANGS.includes(lang)) return;
  LANG = lang;
  try { localStorage.setItem('snob-lang', lang); } catch(e){}
  // throw away every rendered panel (and its charts) so it is rebuilt in the new language on next view
  document.querySelectorAll('section.panel canvas').forEach(c=> Chart.getChart(c)?.destroy());
  compareChartObj = null; decadeChartObj = null;
  document.querySelectorAll('section.panel').forEach(p=> p.innerHTML='');
  rendered = {};
  applyStaticText();
  const keepScroll = window.scrollY;
  activate(activeTab);
  window.scrollTo({top:keepScroll, behavior:'instant'});
}
document.querySelectorAll('#langSwitch button').forEach(b=> b.addEventListener('click', ()=> setLang(b.dataset.lang)));

/* ---------- add-to-compare button (used across every song table) ---------- */
function addBtnHtml(id){
  return `<td class="add-col"><button class="add-compare-btn" data-add="${id}" title="${esc(t('addTitle'))}">+</button></td>`;
}
document.addEventListener('click', (e)=>{
  const btn = e.target.closest('[data-add]');
  if(btn) addCompare(parseInt(btn.dataset.add));
});

let toastTimer = null;
function showToast(message){
  let toast = document.getElementById('toast');
  if(!toast){
    toast = document.createElement('div');
    toast.id = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(()=> toast.classList.remove('show'), 3000);
}

/* ============ 1. OVERZICHT ============ */
function renderOverzicht(){
  const panel = document.getElementById('panel-overzicht');

  const totalSongs = SONGS.length;
  const all14 = SONGS.filter(s=> chartedYearsList(s).length === YEARS.length);
  const artistCounts = new Map();
  SONGS.forEach(s=>{ const k=s.a.trim().toLowerCase(); artistCounts.set(k, (artistCounts.get(k)||0)+1); });
  const oneHitArtists = Array.from(artistCounts.values()).filter(c=>c===1).length;

  let recordHolder = SONGS[0], recordCount = 0;
  SONGS.forEach(s=>{ const c = chartedYearsList(s).length; if(c>recordCount){recordCount=c; recordHolder=s;} });

  // best-ever debut (first appearance in a year > first dataset year, lowest position)
  let bestDebut = null;
  SONGS.forEach(s=>{
    const cy = chartedYearsList(s);
    if(cy.length===0) return;
    const firstYear = cy[0];
    if(firstYear === YEARS[0]) return; // no prior data to call it a "debut"
    const pos = posIn(s, firstYear);
    if(!bestDebut || pos < bestDebut.pos){ bestDebut = {song:s, year:firstYear, pos}; }
  });

  // newcomers per year (turnover)
  const turnoverYears = YEARS.slice(1);
  const turnover = turnoverYears.map(y=>{
    let count=0;
    SONGS.forEach(s=>{
      if(posIn(s,y)===null) return;
      const earlierCharted = YEARS.filter(yy=> yy<y).some(yy=> isNum(posIn(s,yy)));
      if(!earlierCharted) count++;
    });
    return count;
  });
  const newThisYear = turnover[turnover.length-1];

  // biggest riser of current year
  const prevY = CUR_YEAR - 1;
  let biggestRiser = null;
  SONGS.forEach(s=>{
    const p1 = posIn(s,prevY), p2 = posIn(s,CUR_YEAR);
    if(p1!==null && p2!==null){
      const delta = p1-p2;
      if(!biggestRiser || delta > biggestRiser.delta) biggestRiser = {song:s, p1, p2, delta};
    }
  });

  // current top 5
  const top5 = SONGS.filter(s=> isNum(posIn(s,CUR_YEAR))).sort((a,b)=> posIn(a,CUR_YEAR)-posIn(b,CUR_YEAR)).slice(0,5);

  // release year with the most songs
  const releaseYearCounts = new Map();
  SONGS.forEach(s=>{ if(s.y){ releaseYearCounts.set(s.y, (releaseYearCounts.get(s.y)||0)+1); } });
  let topReleaseYear = null;
  releaseYearCounts.forEach((count, year)=>{ if(!topReleaseYear || count > topReleaseYear.count){ topReleaseYear = {year, count}; } });

  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('ovKicker')}</span>
      <h2>${t('ovTitle')}</h2>
      <p>${t('ovIntro', fmtNum(totalSongs), CUR_YEAR)}</p>
    </div>
    <div class="kpi-grid">
      <div class="kpi"><div class="num">${fmtNum(totalSongs)}</div><div class="label">${t('kpiUnique')}</div><div class="sub">${YEARS[0]} &ndash; ${CUR_YEAR}</div></div>
      <div class="kpi"><div class="num">${fmtNum(all14.length)}</div><div class="label">${t('kpiAllYears', YEARS.length)}</div></div>
      <div class="kpi"><div class="num">${fmtNum(artistCounts.size)}</div><div class="label">${t('kpiArtists')}</div></div>
      <div class="kpi"><div class="num">${fmtNum(oneHitArtists)}</div><div class="label">${t('kpiOneHit')}</div></div>
      <div class="kpi"><div class="num">${recordCount}<small> ${t('yrsShort')}</small></div><div class="label">${t('kpiRecord')}</div><div class="sub">${esc(songLabel(recordHolder))}${all14.length>1 ? t('andMore', all14.length-1) : ''}</div></div>
      <div class="kpi"><div class="num">${fmtNum(newThisYear)}</div><div class="label">${t('kpiNew', CUR_YEAR)}</div></div>
      ${topReleaseYear ? `<div class="kpi"><div class="num">${topReleaseYear.year}</div><div class="label">${t('kpiTopRelease')}</div><div class="sub">${t('nSongs', fmtNum(topReleaseYear.count))}</div></div>` : ''}
    </div>

    <div class="grid-2">
      <div class="card">
        <h3>${t('turnoverTitle')} <span class="tag">${t('turnoverTag')}</span></h3>
        <canvas id="turnoverChart" height="220"></canvas>
      </div>
      <div class="card">
        <h3>${t('top5Title')} <span class="tag">${CUR_YEAR}</span></h3>
        <table>
          <tbody>
          ${top5.map(s=> `<tr><td class="rank">${posIn(s,CUR_YEAR)}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td>${addBtnHtml(s.id)}</tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>

    <div class="grid-2">
      <div class="card">
        <h3>${t('bestDebutTitle')}</h3>
        ${bestDebut ? `
          <div style="padding:10px 0;">
            <div class="mono" style="font-size:42px;color:var(--red);line-height:1;">#${bestDebut.pos}</div>
            <div class="artist-name" style="margin-top:10px;font-size:16px;">${esc(bestDebut.song.a)}</div>
            <div class="title-name">${esc(bestDebut.song.t)}</div>
            <div class="sub mono" style="margin-top:8px;color:#a19c8e;">${t('enteredIn', bestDebut.year)}</div>
          </div>
          <p style="font-size:12.5px;color:#8a8578;margin-top:8px;">${t('bestDebutNote', YEARS[0])}</p>
        ` : ''}
      </div>
      <div class="card">
        <h3>${t('biggestRiserTitle', CUR_YEAR)}</h3>
        ${biggestRiser ? `
          <div style="padding:10px 0;">
            <div class="mono" style="font-size:42px;color:var(--up);line-height:1;">&#9650; ${biggestRiser.delta}</div>
            <div class="artist-name" style="margin-top:10px;font-size:16px;">${esc(biggestRiser.song.a)}</div>
            <div class="title-name">${esc(biggestRiser.song.t)}</div>
            <div class="sub mono" style="margin-top:8px;color:#a19c8e;">${t('fromTo', biggestRiser.p1, prevY, biggestRiser.p2, CUR_YEAR)}</div>
          </div>
          <p style="font-size:12.5px;color:#8a8578;margin-top:8px;">${t('biggestRiserNote')}</p>
        ` : ''}
      </div>
    </div>
  `;

  new Chart(document.getElementById('turnoverChart'), {
    type:'bar',
    data:{ labels:turnoverYears, datasets:[{
      label:t('newEntries'), data:turnover, backgroundColor:'#c80000', borderRadius:4, maxBarThickness:38
    }]},
    options:{ locale:t('locale'), plugins:{legend:{display:false}}, scales:{ y:{ grid:{color:'#eee6da'} }, x:{grid:{display:false}} } }
  });
}

/* ============ 2. ZOEKEN & VERGELIJK ============ */
let compareList = [];
function renderZoeken(){
  const panel = document.getElementById('panel-zoeken');
  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('zkKicker')}</span>
      <h2>${t('zkTitle')}</h2>
      <p>${t('zkIntro')}</p>
    </div>
    <div class="card">
      <div class="controls">
        <div class="search-box">
          <input type="text" id="searchInput" placeholder="${esc(t('zkPlaceholder'))}" autocomplete="off">
          <div class="search-results" id="searchResults"></div>
        </div>
      </div>
      <div class="chips" id="chips"></div>
      <canvas id="compareChart" height="110"></canvas>
      <div id="compareEmpty" class="empty-hint">${t('zkEmpty')}</div>
    </div>
  `;

  const input = document.getElementById('searchInput');
  const results = document.getElementById('searchResults');

  input.addEventListener('input', ()=>{
    const q = input.value.trim().toLowerCase();
    if(q.length < 2){ results.classList.remove('show'); return; }
    const matches = SONGS.filter(s=> (s.a+' '+s.t).toLowerCase().includes(q)).slice(0,30);
    const artists = [...new Set(SONGS.filter(s=> s.a.toLowerCase().includes(q)).map(s=> s.a))].slice(0,3);
    const artistRows = artists.map(a=>{
      const n = songsByArtist(a).length;
      return `<div class="artist-row" data-artist="${esc(a)}"><strong>${esc(a)}</strong><small>${n>MAX_COMPARE? t('zkArtistRowCapped', n, MAX_COMPARE) : t('zkArtistRow', n)}</small></div>`;
    }).join('');
    const songRows = matches.map(s=>{
      const cr = currentRank(s);
      return `<div data-id="${s.id}"><strong>${esc(s.a)}</strong> — ${esc(s.t)}<small>${cr? t('zkCurrent', cr.pos, cr.year) : t('zkNotRecent')}</small></div>`;
    }).join('');
    results.innerHTML = (artistRows + songRows) || `<div style="color:#a19c8e;">${t('zkNoResults')}</div>`;
    results.classList.add('show');
  });
  document.addEventListener('click', (e)=>{
    if(!results.contains(e.target) && e.target!==input) results.classList.remove('show');
  });
  results.addEventListener('click', (e)=>{
    const row = e.target.closest('[data-id],[data-artist]');
    if(!row) return;
    if(row.dataset.artist) addArtistCompare(row.dataset.artist);
    else addCompare(parseInt(row.dataset.id));
    input.value=''; results.classList.remove('show');
  });

  renderChips(); renderCompareChart();
}
function addCompare(id){
  const s = SONGS.find(x=>x.id===id);
  if(compareList.includes(id)){
    showToast(t('toastAlready', s.t));
    return;
  }
  if(compareList.length>=MAX_COMPARE){
    showToast(t('toastFull', s.t));
    return;
  }
  compareList.push(id);
  renderChips(); renderCompareChart();
  showToast(t('toastAdded', s.t));
}
// Songs by one artist, best first: songs in the latest list by position, then the rest by best-ever position.
function songsByArtist(a){
  const key = (s)=> posIn(s, CUR_YEAR) ?? 100000 + Math.min(...YEARS.map(y=> posIn(s,y) ?? 99999));
  return SONGS.filter(s=> s.a===a).sort((x,y)=> key(x) - key(y));
}
function addArtistCompare(a){
  const fresh = songsByArtist(a).filter(s=> !compareList.includes(s.id));
  const room = Math.max(0, MAX_COMPARE - compareList.length);
  const added = fresh.slice(0, room);
  if(added.length===0){ showToast(t('toastArtistNone', a)); return; }
  added.forEach(s=> compareList.push(s.id));
  renderChips(); renderCompareChart();
  const skipped = fresh.length - added.length;
  showToast(skipped? t('toastArtistPartial', a, added.length, skipped) : t('toastArtistAdded', a, added.length));
}
function removeCompare(id){
  compareList = compareList.filter(x=>x!==id);
  renderChips(); renderCompareChart();
}
function renderChips(){
  const chips = document.getElementById('chips');
  if(!chips) return;
  chips.innerHTML = compareList.map((id,i)=>{
    const s = SONGS.find(x=>x.id===id);
    return `<div class="chip" data-idx="${i}"><span class="swatch">${shapeSvg(i)}</span>${esc(s.a)} — ${esc(s.t)}<button data-id="${id}">✕</button></div>`;
  }).join('') + (compareList.length>1? `<button class="chip-clear" type="button">${t('zkClear')}</button>` : '');
  chips.querySelectorAll('.chip button').forEach(b=> b.addEventListener('click', ()=> removeCompare(parseInt(b.dataset.id))));
  chips.querySelectorAll('.chip').forEach(c=>{
    c.addEventListener('mouseenter', ()=> highlightCompare(parseInt(c.dataset.idx)));
    c.addEventListener('mouseleave', ()=> highlightCompare(null));
  });
  const clear = chips.querySelector('.chip-clear');
  if(clear) clear.addEventListener('click', ()=>{ compareList=[]; renderChips(); renderCompareChart(); });
}
let compareChartObj = null;
// Fade every line except the hovered one, so 10 lines stay readable.
function highlightCompare(idx){
  if(!compareChartObj) return;
  // Colours are scriptable (see renderCompareChart) and read $highlight, so lines and dots both fade.
  compareChartObj.$highlight = idx;
  compareChartObj.update('none');
  document.querySelectorAll('#chips .chip').forEach(ch=>
    ch.classList.toggle('dim', idx!==null && parseInt(ch.dataset.idx)!==idx));
}
function renderCompareChart(){
  const canvas = document.getElementById('compareChart');
  const empty = document.getElementById('compareEmpty');
  if(!canvas) return;
  if(compareChartObj){ compareChartObj.destroy(); compareChartObj=null; }
  if(compareList.length===0){ canvas.style.display='none'; empty.style.display='block'; return; }
  canvas.style.display='block'; empty.style.display='none';

  const datasets = compareList.map((id,i)=>{
    const s = SONGS.find(x=>x.id===id);
    const data = YEARS.map(y=>{ const p = posIn(s,y); return p===null? null : p; });
    const sh = cmpShape(i);
    // Functions, not fixed values: Chart.js caches fixed point colours, so dots would not fade on highlight.
    const col = (ctx)=>{ const hl = ctx.chart.$highlight ?? null; return (hl===null || hl===i)? cmpColor(i) : cmpColor(i)+'26'; };
    return { label: `${s.a} — ${s.t}`, data,
      borderColor:col, backgroundColor:col, pointBackgroundColor:col, pointBorderColor:col, pointHoverBackgroundColor:col, pointHoverBorderColor:col,
      borderWidth:(ctx)=> ctx.chart.$highlight===i? 3.5 : 2.5,
      pointStyle:sh.style, pointRotation:sh.rot, pointBorderWidth:2,
      spanGaps:false, tension:.25, pointRadius:5, pointHoverRadius:7 };
  });
  compareChartObj = new Chart(canvas, {
    type:'line',
    data:{ labels:YEARS, datasets },
    options:{
      locale:t('locale'),
      scales:{ y:{ reverse:true, title:{display:true,text:t('axisPosition')}, grid:{color:'#eee6da'} }, x:{grid:{display:false}} },
      onHover:(e, els)=> highlightCompare(els.length? els[0].datasetIndex : null),
      plugins:{ legend:{ display:false },
        tooltip:{ callbacks:{ label:(ctx)=> ctx.dataset.label + ': #' + (ctx.raw ?? '—') } } }
    }
  });
}

/* ============ 3. HALL OF FAME ============ */
function renderHallOfFame(){
  const panel = document.getElementById('panel-halloffame');
  const all14 = SONGS.filter(s=> chartedYearsList(s).length === YEARS.length)
    .sort((a,b)=> (currentRank(a)?.pos ?? 9999) - (currentRank(b)?.pos ?? 9999));

  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('hofKicker')}</span>
      <h2>${t('tabHallOfFame')}</h2>
      <p>${t('hofIntro', YEARS.length)}</p>
    </div>
    <div class="card">
      <h3>${t('hofCardTitle', YEARS.length)} <span class="tag">${t('nSongs', all14.length)}</span></h3>
      <div class="table-wrap hof-wrap">
        <table>
          <thead><tr><th>#${CUR_YEAR}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${t('thYear')}</th><th>${t('thTrend')}</th><th></th></tr></thead>
          <tbody>
          ${all14.map(s=>{
            const cr = currentRank(s);
            const spark = YEARS.map(y=> posIn(s,y) ?? '--').join(',');
            return `<tr><td class="rank">${cr?cr.pos:'—'}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name title-narrow">${esc(s.t)}</td><td class="mono">${s.y??'—'}</td><td class="mono verloop-col">${spark}</td>${addBtnHtml(s.id)}</tr>`;
          }).join('') || `<tr><td colspan="6" style="color:#a19c8e;">${t('hofNone')}</td></tr>`}
          </tbody>
        </table>
      </div>
    </div>
  `;
}

/* ============ 4. STIJGERS & DALERS ============ */
function renderStijgers(){
  const panel = document.getElementById('panel-stijgers');
  const selectableYears = YEARS.slice(1); // need a previous year
  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('stKicker')}</span>
      <h2>${t('stTitle')}</h2>
      <p>${t('stIntro')}</p>
    </div>
    <div class="controls">
      <label class="mono" style="font-size:12px;color:#8a8578;">${t('labelEdition')}</label>
      <select id="yearSelect">${[...selectableYears].reverse().map(y=> `<option value="${y}" ${y===CUR_YEAR?'selected':''}>${y}</option>`).join('')}</select>
    </div>
    <div class="grid-2">
      <div class="card"><h3>${t('stRisers')}</h3><div class="table-wrap" id="risersWrap"></div></div>
      <div class="card"><h3>${t('stFallers')}</h3><div class="table-wrap" id="fallersWrap"></div></div>
    </div>
  `;
  document.getElementById('yearSelect').addEventListener('change', drawStijgers);
  drawStijgers();
}
function drawStijgers(){
  const y = parseInt(document.getElementById('yearSelect').value);
  const prev = y-1;
  const deltas = [];
  SONGS.forEach(s=>{
    const p1 = posIn(s, prev), p2 = posIn(s, y);
    if(p1!==null && p2!==null){ deltas.push({s, p1, p2, delta:p1-p2}); }
  });
  const risers = [...deltas].sort((a,b)=> b.delta-a.delta).slice(0,15);
  const fallers = [...deltas].sort((a,b)=> a.delta-b.delta).slice(0,15);
  function rows(list, dir){
    return list.map(({s,p1,p2,delta})=>{
      const cls = delta>0?'move-up':(delta<0?'move-down':'move-flat');
      const arrow = delta>0? '▲':(delta<0?'▼':'—');
      return `<tr><td class="rank">${p2}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td><td class="mono" style="color:#a19c8e;">${t('was', p1)}</td><td class="${cls}">${arrow} ${Math.abs(delta)}</td>${addBtnHtml(s.id)}</tr>`;
    }).join('') || `<tr><td colspan="6" style="color:#a19c8e;">${t('stNoData', prev, y)}</td></tr>`;
  }
  const head = `<thead><tr><th>#${y}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${prev}</th><th>Δ</th><th></th></tr></thead>`;
  document.getElementById('risersWrap').innerHTML = `<table>${head}<tbody>${rows(risers)}</tbody></table>`;
  document.getElementById('fallersWrap').innerHTML = `<table>${head}<tbody>${rows(fallers)}</tbody></table>`;
}

/* ============ 5. NIEUWKOMERS ============ */
function renderNieuw(){
  const panel = document.getElementById('panel-nieuw');
  const selectableYears = YEARS.slice(1);

  // global best debuts (precompute once)
  const debuts = [];
  SONGS.forEach(s=>{
    const cy = chartedYearsList(s);
    if(!cy.length) return;
    const firstYear = cy[0];
    if(firstYear === YEARS[0]) return;
    debuts.push({s, year:firstYear, pos: posIn(s,firstYear)});
  });
  const topDebuts = [...debuts].sort((a,b)=> a.pos-b.pos).slice(0,15);

  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('nwKicker')}</span>
      <h2>${t('nwTitle')}</h2>
      <p>${t('nwIntro')}</p>
    </div>
    <div class="controls">
      <label class="mono" style="font-size:12px;color:#8a8578;">${t('labelEdition')}</label>
      <select id="yearSelectNew">${[...selectableYears].reverse().map(y=> `<option value="${y}" ${y===CUR_YEAR?'selected':''}>${y}</option>`).join('')}</select>
    </div>
    <div class="card">
      <h3>${t('nwCardTitle')} <span class="tag" id="newCount"></span></h3>
      <div class="table-wrap" id="newcomersWrap"></div>
    </div>
    <div class="card">
      <h3>${t('nwTopTitle')} <span class="tag">${t('nwTopTag')}</span></h3>
      <div class="table-wrap">
        <table><thead><tr><th>${t('thPosition')}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${t('thEdition')}</th><th></th></tr></thead>
          <tbody>${topDebuts.map(d=> `<tr><td class="rank">#${d.pos}</td><td class="artist-name">${esc(d.s.a)}</td><td class="title-name">${esc(d.s.t)}</td><td class="mono">${d.year}</td>${addBtnHtml(d.s.id)}</tr>`).join('')}</tbody>
        </table>
      </div>
    </div>
  `;
  document.getElementById('yearSelectNew').addEventListener('change', drawNewcomers);
  drawNewcomers();
}
function drawNewcomers(){
  const y = parseInt(document.getElementById('yearSelectNew').value);
  const newcomers = [];
  SONGS.forEach(s=>{
    const p = posIn(s,y);
    if(p===null) return;
    const earlierCharted = YEARS.filter(yy=> yy<y).some(yy=> isNum(posIn(s,yy)));
    if(!earlierCharted) newcomers.push({s,pos:p});
  });
  newcomers.sort((a,b)=> a.pos-b.pos);
  document.getElementById('newCount').textContent = t('nwCount', newcomers.length, y);
  document.getElementById('newcomersWrap').innerHTML = `
    <table><thead><tr><th>#${y}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${t('thYear')}</th><th></th></tr></thead>
      <tbody>${newcomers.slice(0,100).map(({s,pos})=> `<tr><td class="rank">${pos}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td><td class="mono">${s.y??'—'}</td>${addBtnHtml(s.id)}</tr>`).join('') || `<tr><td colspan="5" style="color:#a19c8e;">${t('nwNone')}</td></tr>`}</tbody>
    </table>
    ${newcomers.length>100? `<p style="font-size:12px;color:#a19c8e;padding:8px;">${t('nwMore', newcomers.length-100)}</p>`:''}
  `;
}

/* ============ 6. ARTIESTEN ============ */
function renderArtiesten(){
  const panel = document.getElementById('panel-artiesten');
  const byArtist = new Map();
  SONGS.forEach(s=>{
    const key = s.a.trim();
    if(!byArtist.has(key)) byArtist.set(key, {name:key, songs:[], years:new Set()});
    const rec = byArtist.get(key);
    rec.songs.push(s);
    chartedYearsList(s).forEach(y=> rec.years.add(y));
  });
  const artistArr = Array.from(byArtist.values()).map(r=> ({...r, songCount:r.songs.length, yearCount:r.years.size,
    curSongs: r.songs.filter(s=> isNum(posIn(s,CUR_YEAR))).length }));

  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('arKicker')}</span>
      <h2>${t('arTitle')}</h2>
      <p>${t('arIntro')}</p>
    </div>
    <div class="card">
      <div class="btnrow" style="margin-bottom:14px;">
        <button class="pill-btn active" data-sort="songCount">${t('arSortSongs')}</button>
        <button class="pill-btn" data-sort="yearCount">${t('arSortYears')}</button>
        <button class="pill-btn" data-sort="curSongs">${t('arSortCur', CUR_YEAR)}</button>
      </div>
      <div class="table-wrap" id="artistWrap"></div>
    </div>
  `;
  const btns = panel.querySelectorAll('.pill-btn');
  btns.forEach(b=> b.addEventListener('click', ()=>{
    btns.forEach(x=>x.classList.remove('active')); b.classList.add('active');
    drawArtists(artistArr, b.dataset.sort);
  }));
  drawArtists(artistArr, 'songCount');
}
function drawArtists(arr, sortKey){
  const sorted = [...arr].sort((a,b)=> b[sortKey]-a[sortKey]).slice(0,40);
  const cellStyle = (key)=> key===sortKey ? 'font-weight:700;color:var(--red);' : '';
  document.getElementById('artistWrap').innerHTML = `
    <table><thead><tr><th>#</th><th>${t('thArtist')}</th><th>${t('arThSongs')}</th><th>${t('arThYears')}</th><th>${t('arThCur', CUR_YEAR)}</th></tr></thead>
      <tbody>${sorted.map((r,i)=> `<tr><td class="rank">${i+1}</td><td class="artist-name">${esc(r.name)}</td><td class="mono" style="${cellStyle('songCount')}">${r.songCount}</td><td class="mono" style="${cellStyle('yearCount')}">${r.yearCount}</td><td class="mono" style="${cellStyle('curSongs')}">${r.curSongs}</td></tr>`).join('')}</tbody>
    </table>`;
}

/* ============ 7. DECENNIA & JAARTALLEN ============ */
let decadeChartObj = null;
let decadeGranularity = 'decade'; // 'decade' | 'year'
let decadeYearFilter = 'all'; // 'all' or a jaargang (number)
let decadeDrill = null; // e.g. 1990 -> drilled into the years 1990-1999 (decade mode only)
function renderDecennia(){
  const panel = document.getElementById('panel-decennia');
  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('dcKicker')}</span>
      <h2>${t('dcTitle')}</h2>
      <p>${t('dcIntro')}</p>
    </div>
    <div class="card">
      <div class="controls">
        <label class="mono" style="font-size:12px;color:#8a8578;">${t('dcGroupBy')}</label>
        <select id="decadeGranularitySelect">
          <option value="decade">${t('dcDecade')}</option>
          <option value="year">${t('dcYear')}</option>
        </select>
        <label class="mono" style="font-size:12px;color:#8a8578;margin-left:14px;">${t('labelEdition')}</label>
        <select id="decadeYearSelect">
          <option value="all">${t('dcAllEditions', SONGS.length)}</option>
          ${[...YEARS].reverse().map(y=> `<option value="${y}">${y}</option>`).join('')}
        </select>
      </div>
      <div id="decadeBreadcrumb"></div>
      <canvas id="decadeChart" height="200"></canvas>
      <p id="unknownNote" style="font-size:12px;color:#a19c8e;margin-top:10px;"></p>
    </div>
  `;
  document.getElementById('decadeGranularitySelect').addEventListener('change', (e)=>{
    decadeGranularity = e.target.value;
    decadeDrill = null;
    drawDecades();
  });
  document.getElementById('decadeYearSelect').addEventListener('change', (e)=>{
    decadeYearFilter = e.target.value === 'all' ? 'all' : parseInt(e.target.value);
    decadeDrill = null;
    drawDecades();
  });
  decadeGranularity = 'decade';
  decadeYearFilter = 'all';
  decadeDrill = null;
  drawDecades();
}
function drawDecades(){
  const pool = decadeYearFilter==='all' ? SONGS : SONGS.filter(s=> isNum(posIn(s,decadeYearFilter)));
  const drillable = decadeGranularity==='decade';
  let unknown = 0;
  let labels, counts;

  if(decadeGranularity==='year'){
    const buckets = new Map();
    pool.forEach(s=>{ if(!s.y){ unknown++; return; } buckets.set(s.y,(buckets.get(s.y)||0)+1); });
    const yrs = Array.from(buckets.keys()).sort((a,b)=>a-b);
    labels = yrs.map(String);
    counts = yrs.map(y=> buckets.get(y));
  } else if(decadeDrill!==null){
    const buckets = new Map();
    pool.forEach(s=>{
      if(!s.y){ unknown++; return; }
      if(Math.floor(s.y/10)*10 !== decadeDrill) return;
      buckets.set(s.y,(buckets.get(s.y)||0)+1);
    });
    const yrs = Array.from(buckets.keys()).sort((a,b)=>a-b);
    labels = yrs.map(String);
    counts = yrs.map(y=> buckets.get(y));
  } else {
    const buckets = new Map();
    pool.forEach(s=>{
      if(!s.y){ unknown++; return; }
      const dec = Math.floor(s.y/10)*10;
      buckets.set(dec,(buckets.get(dec)||0)+1);
    });
    const decades = Array.from(buckets.keys()).sort((a,b)=>a-b);
    labels = decades.map(d=> d+'s');
    counts = decades.map(d=> buckets.get(d));
  }

  document.getElementById('unknownNote').textContent = t('dcUnknown', unknown, (unknown/pool.length*100).toFixed(0), pool.length);

  const breadcrumb = document.getElementById('decadeBreadcrumb');
  if(drillable && decadeDrill!==null){
    breadcrumb.innerHTML = `<button class="pill-btn" id="backToDecades" style="margin-bottom:14px;">${t('dcBack', decadeDrill)}</button>`;
    document.getElementById('backToDecades').addEventListener('click', ()=>{ decadeDrill = null; drawDecades(); });
  } else {
    breadcrumb.innerHTML = '';
  }

  if(decadeChartObj) decadeChartObj.destroy();
  decadeChartObj = new Chart(document.getElementById('decadeChart'), {
    type:'bar',
    data:{ labels, datasets:[{ label:t('dcSongs'), data:counts, backgroundColor:'#c80000', borderRadius:4, maxBarThickness:46 }]},
    options:{
      locale:t('locale'),
      aspectRatio:3,
      plugins:{legend:{display:false}}, scales:{ y:{grid:{color:'#eee6da'}}, x:{grid:{display:false}} },
      onClick:(evt, elements)=>{
        if(!drillable || decadeDrill!==null || !elements.length) return;
        decadeDrill = parseInt(labels[elements[0].index]);
        setTimeout(()=> drawDecades(), 0);
      },
      onHover:(evt, elements)=>{
        evt.native.target.style.cursor = (drillable && decadeDrill===null && elements.length) ? 'pointer' : 'default';
      }
    }
  });
}

/* ============ 8. JAAROVERZICHT ============ */
function renderJaaroverzicht(){
  const panel = document.getElementById('panel-jaaroverzicht');
  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('joKicker')}</span>
      <h2>${t('joTitle')}</h2>
      <p>${t('joIntro')}</p>
    </div>
    <div class="controls">
      <label class="mono" style="font-size:12px;color:#8a8578;">${t('labelEdition')}</label>
      <select id="ySel">${[...YEARS].reverse().map(y=> `<option value="${y}" ${y===CUR_YEAR?'selected':''}>${y}</option>`).join('')}</select>
      <label class="mono" style="font-size:12px;color:#8a8578;margin-left:14px;">${t('joShow')}</label>
      <select id="nSel">
        <option value="10" selected>Top 10</option>
        <option value="25">Top 25</option>
        <option value="50">Top 50</option>
        <option value="100">Top 100</option>
        <option value="2000">${t('joFull')}</option>
      </select>
    </div>
    <div class="card">
      <div class="table-wrap" id="yearWrap"></div>
    </div>
  `;
  document.getElementById('ySel').addEventListener('change', drawYearOverview);
  document.getElementById('nSel').addEventListener('change', drawYearOverview);
  drawYearOverview();
}
function drawYearOverview(){
  const y = parseInt(document.getElementById('ySel').value);
  const n = parseInt(document.getElementById('nSel').value);
  const hasPrev = YEARS.includes(y-1);
  const ranked = SONGS.filter(s=> isNum(posIn(s,y))).sort((a,b)=> posIn(a,y)-posIn(b,y)).slice(0,n);
  document.getElementById('yearWrap').innerHTML = `
    <table><thead><tr><th>#${y}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${t('thYear')}</th><th>${hasPrev? y-1 : ''}</th><th></th></tr></thead>
      <tbody>${ranked.map(s=>{
        const pos = posIn(s,y);
        let moveHtml = '';
        if(hasPrev){
          const prevPos = posIn(s,y-1);
          const prevCode = codeIn(s,y-1);
          if(prevPos!==null){
            const d = prevPos-pos;
            const cls = d>0?'move-up':(d<0?'move-down':'move-flat');
            const arrow = d>0?'▲':(d<0?'▼':'—');
            moveHtml = `<span class="${cls}">${arrow} ${Math.abs(d)}</span> <span class="mono" style="color:#a19c8e;">(${t('was', prevPos)})</span>`;
          } else if(prevCode==='T'){ moveHtml = `<span class="move-new" title="${esc(t('joExTTitle'))}">EX-T</span>`; }
          else if(prevCode==='K'){ moveHtml = `<span class="move-new" title="${esc(t('joShortlistTitle'))}">${t('joShortlist')}</span>`; }
          else { moveHtml = `<span class="move-new">${t('joNew')}</span>`; }
        }
        return `<tr><td class="rank">${pos}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td><td class="mono">${s.y??'—'}</td><td>${moveHtml}</td>${addBtnHtml(s.id)}</tr>`;
      }).join('')}</tbody>
    </table>`;
}

/* ============ INIT ============ */
const RENDERERS = {
  overzicht: renderOverzicht,
  zoeken: renderZoeken,
  halloffame: renderHallOfFame,
  stijgers: renderStijgers,
  nieuw: renderNieuw,
  artiesten: renderArtiesten,
  decennia: renderDecennia,
  jaaroverzicht: renderJaaroverzicht,
};
applyStaticText();
activate('overzicht');
