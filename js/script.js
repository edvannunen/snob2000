/* ============ SNOB 2000 DASHBOARD ============ */
const DATA = SNOB_DATA;
const YEARS = DATA.years;
const SONGS = DATA.songs;
const CUR_YEAR = YEARS[YEARS.length-1]; // 2025
// icon of the "Wat gebeurde er" cards
const YEAR_ICON = `<img class="card-icon" src="assets/icon-terugblik.png" alt="">`;
const yearBefore = (y)=> YEARS[YEARS.indexOf(y)-1];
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
  {style:'rectRounded', rot:0, svg:'<rect x="1.5" y="1.5" width="9" height="9" rx="3"/>'},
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
    tabZoeken:'Zoek & vergelijk', tabArtiesten:'Hofleveranciers', tabDecennia:'Jaartallen', grpLijst:'De lijst', grpAchtergrond:'Achtergrond', grpZoekenShort:'Zoeken', tabGenres:'Genres', tabZang:'Man/Vrouw', tabHerkomst:'Herkomst & taal', tabJaaroverzicht:'Alle jaarlijsten', tabVerlaters:'Lijstverlaters',

    // genres
    gnKicker:'Genres door de jaren',
    gnTitle:'Genreverdeling',
    gnIntro:'De Snob 2000 wordt gedomineerd door rock. Blader door de ‘Wat gebeurde er’ om te zien hoe dat in de afgelopen jaren was. Daaronder zie je hoe dat rock-genre is opgebouwd, en welke genres er daarnaast nog in de lijst staan. Klik in de genretabel onderaan om te zien wat de hoogst genoteerde nummers per genre zijn.',
    gnPp:'%-punt',
    gnKpiLargest:(y)=> `grootste genre in ${y}`,
    gnKpiRiser:(y)=> `grootste stijger in aandeel sinds ${y}`,
    gnKpiFaller:(y)=> `grootste daler in aandeel sinds ${y}`,
    gnRock:'Rock',
    gnRockTitle:(y)=> `van de lijst is rock in ${y}`,
    gnRockSub:(p,y)=> `${p}% in ${y} · rock = alle rock-subgenres samen`,
    gnRockWhole:'De hele lijst',
    gnRockInside:'Binnen rock',
    gnChartTitle:'Aandeel per genre',
    gnAxis:'Aandeel in de lijst',
    gnTableTitle:(y)=> `Genres in ${y}`,
    gnThGenre:'Genre', gnThSongs:(y)=> `Nummers ${y}`, gnThShare:'Aandeel', gnThChange:(y)=> `Sinds ${y}`,
    gnTopSongs:(y)=> `Hoogst genoteerd in ${y}`,
    gnUnknown:'Onbekend',
    gnUnknownNote:(n,y)=> `${n} nummers in ${y} hebben geen genre: de artiest is niet gevonden in MusicBrainz of heeft geen genre-tags. Die tellen niet mee in de percentages.`,
    gnNoData:'Er zijn nog geen genregegevens beschikbaar.',
    ghTitle:(y)=> `Wat gebeurde er ${y? `in ${y}` : 'het afgelopen jaar'} per genre?`,
    ghIntro:(a,b,y0,y)=> `Het aandeel rock ging van <strong>${a}%</strong> in ${y0} naar <strong>${b}%</strong> in ${y}. Dit viel verder op.`,
    ghWin:'Grootste winnaar', ghLose:'Grootste verliezer', ghRecord:(old)=> old? 'Meer nummers dan in eerdere lijsten' : 'Meer nummers dan ooit', ghTopUp:'Meer in de top 500', ghTopDown:'Minder in de top 500', ghClimb:'Vooral omhoog', ghNew:'Hoogste nieuwe nummer per genre',
    ghSongs:(a,b)=> `${a} → ${b} nummers`, ghFlow:(n,b,o)=> `${n} nieuw, ${b} terug en ${o} eruit.`, ghRecordSub:(n,m)=> `${n} nummers, eerder hooguit ${m}`,
    ghClimbSub:(p)=> `${p}% van de blijvers steeg`, ghClimbSong:'Grootste stijger:', ghLeft:'Hoogste die verdween:',

    // wie zingt
    zgKicker:'Wie zingt', zgTitle:'Wie zingt er?',
    zgIntro:'Hoe vaak hoor je een vrouw zingen in de Snob 2000? Hieronder zie je hoeveel nummers door mannen, door vrouwen of door beiden samen gezongen worden, en hoe dat verschilt tussen de top en de rest van de lijst. In de ‘Wat gebeurde er’ kan je bladeren om te zien welke dames dat jaar domineerden, of juist niet meer. Onderaan staan de hoogst genoteerde nummers per groep.',
    zgKpiFemale:(y)=> `nummers met vrouwelijke zang in ${y}`,
    zgKpiChange:(up,y)=> up? `meer vrouwelijke zangers dan in ${y}` : `minder vrouwelijke zangers dan in ${y}`,
    zgKpiChangeSub:(a,b)=> `van ${a}% naar ${b}% van de nummers`,
    zgKpiTop:(y)=> `vrouwelijke zang in de top 100 van ${y}`,
    zgWhole:(y)=> `De hele lijst in ${y}`,
    fhTitle:(y)=> `Wat gebeurde er ${y? `in ${y}` : 'het afgelopen jaar'} met de zangeressen?`, fhTag:(a,b)=> `${b} t.o.v. ${a}`,
    fhIntro:(n,d,y0,rec,old)=> `<strong>${n}</strong> nummers met vrouwelijke zang, ${d===0? `evenveel als in ${y0}` : `${Math.abs(d)} ${d>0?'meer':'minder'} dan in ${y0}`}${rec? ` en het hoogste aantal ${old? 'tot dan toe' : 'ooit'}` : ''}. Nummers met gemengde zang en duetten tellen hier niet mee.`,
    fhTop100:'Grootste sprong naar de top 100', fhUp:'Grootste stijger', fhDown:'Grootste daler', fhNew:'Hoogste nieuwe nummers', fhBack:'Hoogste terugkeer',
    fhT2k:(y)=> `Eruit: stonden in de Top 2000 van ${y}`, fhMost:'Meeste nummers', fhPlaces:(n)=> `${n} ${n===1?'plaats':'plaatsen'}`, fhNewTag:'nieuw', fhLast:(y,p)=> `laatst in ${y} op #${p}`,
    fhBackArtist:(a,y,n,old)=> `${a} stond in ${y} niet in de lijst, ${old? `in ${old}` : 'nu'} met ${n} nummers.`, fhWas:(p,y)=> `#${p} in ${y}`,
    fhMostNow:(n,o,y)=> `${n} nummers, ${n===o? `evenveel als in ${y}` : `in ${y} ${o}`}`, fhMostPrev:(a,o,n)=> `${a} gaat van ${o} naar ${n}.`,
    zgBands:(y)=> `Per deel van de lijst in ${y}`,
    zgChartTitle:'Vrouwen, gemengd en instrumentaal per editie',
    zgTableTitle:(y)=> `Hoogst genoteerd in ${y}`,
    zgPrelim:(n,y)=> `Voorlopig: van ${n} nummers in ${y} is de zang nog onbekend; die tellen niet mee in de percentages.`,

    // herkomst & taal
    hhTitle:(y)=> `Wat gebeurde er ${y? `in ${y}` : 'het afgelopen jaar'} per land en taal?`,
    hhIntro:(a,b,c,d,y0,y)=> `De VS en het VK samen gingen van <strong>${a}%</strong> van de lijst in ${y0} naar <strong>${b}%</strong> in ${y}. Niet-Engelstalige nummers gingen van <strong>${c}%</strong> naar <strong>${d}%</strong>.`,
    hhWin:'Landen met de meeste winst', hhLose:'Landen met het meeste verlies', hhRecord:(old)=> old? 'Meer nummers dan in eerdere lijsten' : 'Meer nummers dan ooit', hhTop:'In de top 500', hhLang:'Andere talen dan Engels', hhNew:'Hoogste nieuwe nummer per land', hhLangName:(l)=> `${l} (taal)`,
    hkKicker:'Herkomst & taal', hkTitle:'Waar komt de muziek vandaan?',
    hkIntro:'De Snob 2000 is vooral Amerikaans en Brits, en bijna helemaal Engelstalig. Hieronder zie je uit welke landen de muziek verder komt en in welke talen er gezongen wordt. In de grafieken kan je de VS en VK of het Engels uitschakelen om duidelijker te kunnen zien wat erachter schuilgaat.',
    hkKpiUsUk:(y)=> `uit de VS of het VK in ${y}`,
    hkKpiNlBe:(y)=> `uit Nederland of België in ${y}`,
    hkKpiCountries:(y)=> `landen in de lijst van ${y}`,
    hkKpiNonEn:(y)=> `niet in het Engels gezongen in ${y}`,
    hkCountriesTitle:(y)=> `Landen in ${y}`,
    hkHideUsUk:'Verberg VS en VK',
    hkCountryTrend:'Aandeel per land per editie',
    hkOther:'Overig',
    hkLangTitle:(y)=> `Talen in ${y}`,
    hkHideEn:'Verberg Engels',
    hkLangTrend:'Niet-Engelstalige nummers per editie',
    zgCoverage:(n,tot)=> `op basis van ${n} van ${tot} nummers`,
    hkNlSongs:(y)=> `Hoogst genoteerde Nederlandstalige nummers in ${y}`,
    hkPrelimCountry:(n,y)=> `Van ${n} nummers in ${y} is het land nog onbekend.`,
    hkPrelimLang:(n,y)=> `Van ${n} nummers in ${y} is de taal nog onbekend; instrumentale nummers tellen niet mee.`,
    nSongsShort:(n)=> `${n} nrs.`,

    thArtist:'Artiest', thTitle:'Titel', thYear:'Jaar', thEdition:'Jaargang', thPosition:'Positie', thTrend:'Verloop',
    labelEdition:'JAARGANG',
    was:(p)=> `was #${p}`,
    addTitle:"Toevoegen aan de 'Zoek & Vergelijk' pagina",

    // overzicht
    ovKicker:'Snapshot', ovTitle:'Overzicht',
    ovIntro:(y0,y)=> `Van de allereerste SNOB 2000 in ${y0} tot de lijst van ${y}: zo heeft de lijst zich door de jaren heen ontwikkeld. Welke nummers kwamen er nieuw bij, welke staan trots in de Hall of Fame, en wie maakten de mooiste entree of de grootste sprong omhoog? Blader door de ‘Wat gebeurde er’ om de opvallende gebeurtenissen van dat jaar te zien.`,
    kpiUnique:'Unieke nummers ooit genoteerd',
    kpiAllYears:(n)=> `Nummers alle ${n} jaar genoteerd`,
    kpiArtists:'Unieke artiesten',
    kpiOneHit:'Artiesten met precies 1 nummer',
    yrsShort:'jr',
    kpiRecord:'Record: meeste jaren genoteerd',
    andMore:(n)=> ` + nog ${n}`,
    kpiNew:(y)=> `Nieuwe binnenkomers in ${y}`,
    kpiTopNew:(y)=> `Hoogste nieuwe binnenkomer in ${y}`,
    ovThisYear:(y)=> `<em>${y}</em>`,
    ovAllYears:(n)=> `<em>${n}</em> jaar <em>SNOB</em>`,
    kpiRock:(y)=> `van de lijst is rock in ${y}`,
    kpiFemale:(y)=> `van de nummers heeft een zangeres in ${y}`,
    kpiNotUsUk:(y)=> `van de nummers komt niet uit de VS of het VK in ${y}`,
    kpiRockSub:(p,y)=> `${p}% in ${y}`,
    kpiGoto:(tab)=> `Ga naar ${tab}`,
    kpiTopRelease:'Het jaartal met de meeste nummers over alle jaren',
    nSongs:(n)=> `${n} nummers`,
    turnoverTitle:'Verloop per jaargang', turnoverTag:'nieuw en terug',
    hofHomeTag:(n,y)=> `${n} nummers stonden alle ${y} jaar in de lijst`,
    hofHomeAll:(n)=> `Bekijk alle ${n} →`,
    nwHomeAll:'Bekijk alle nieuwkomers →',
    top5Title:'Top 10 van dit moment',
    top10All:'Bekijk de hele lijst →',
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
    zkTop5:(y)=> `Top 5 van ${y}`,
    toastAdded:(t)=> `${t} is toegevoegd aan de 'Zoek & Vergelijk' pagina.`,
    axisPosition:'Positie (1 = hoogst)',

    // hall of fame
    hofKicker:'De legendes',
    hofIntro:(n)=> `De lijstwinnaars en de nummers die door hun plaats in alle ${n} jaren van de Snob 2000 tot de Hall of Fame behoren.`,
    hofWinTitle:(a,b)=> `Alle Snob 2000 lijstwinnaars van ${a} tot ${b}`,
    hofCardTitle:(n)=> `Alle ${n} jaar genoteerd`,
    hofNone:'Geen nummers voldoen (nog) aan dit criterium.',

    // stijgers
    stKicker:'Op & neer', stTitle:'Stijgers & dalers',
    stIntro:'Wat zijn de grootste stijgers ten opzichte van het jaar ervoor en welke nummers lijken hard op weg naar de uitgang?',
    stRisers:'Grootste stijgers', stFallers:'Grootste dalers',
    stNoData:(a,b)=> `Geen data voor ${a}→${b}`,

    // nieuw
    nwKicker:'Vers binnen', nwTitle:'Nieuwkomers',
    nwIntro:'Nummers die voor het eerst in de lijst verschenen — per jaargang, en de beste binnenkomers aller tijden.',
    nwCardTitle:'Nieuwe binnenkomers',
    nwTopTitle:'Hoogste ooit binnengekomen', nwTopTag:'top 15, alle jaargangen',
    nwCount:(n,y)=> `${n} nieuw in ${y}`,
    nwLegNew:'Nieuw', nwLegBack:'Terug na afwezigheid', nwInTotal:'Totaal binnen',
    nwSummary:(y,n,b)=> `In ${y} kwamen <b>${n+b}</b> nummers de lijst in: <b>${n}</b> voor het eerst en <b>${b}</b> die er eerder al eens in stonden. Evenveel nummers verdwenen (zie Lijstverlaters).`,
    nwNone:'Geen nieuwkomers gevonden',
    nwMore:(n)=> `+ ${n} meer (top 100 getoond)`,

    // lijstverlaters
    vlKicker:'Uit de lijst', vlTitle:'Lijstverlaters',
    vlIntro:'Nummers die het jaar ervoor nog in de lijst stonden en in de gekozen jaargang verdwenen. Lijstwinnaars mogen vanaf 2019 sowieso niet meer meedoen. Ook een nummer dat het jaar ervoor in de Top 2000 stond, valt af; sommige komen later gelukkig weer terug.',
    vlChartTitle:'Verloop per jaargang', vlChartTag:'lijstverlaters',
    vlCardTitle:'Uit de lijst verdwenen', vlCount:(n,y)=> `${n} weg in ${y}`,
    vlTopTitle:'Hoogste lijstverlaters ooit', vlTopTag:'top 15, alle jaargangen', vlTopNote:'Lijstwinnaars mogen niet meer meedoen en staan hier niet bij.',
    vwTitle:'Van Snob-winnaar naar de Top 2000', vwTag:(n,m)=> `${n} van de ${m} winnaars`,
    vwNote:()=> 'Vanaf 2019 mogen Snob 2000 lijstwinnaars niet meer meedoen. Sommigen weten de Top 2000 te bereiken.',
    vwThWon:'Snob-winnaar', vwThT2k:'Top 2000',
    vwEvery:(f)=> `elk jaar sinds ${f}`, vwSpan:(f,l)=> `${f}–${l}`, vwTimes:(n,f,l)=> `${n}× tussen ${f} en ${l}`,
    vwBest:(p,y)=> `hoogste <b>#${p}</b> (${y})`, vwClimb:(p,y)=> `gestegen naar <b>#${p}</b> (${y})`,
    vlThLast:'Laatste positie', vlThNote:'',
    vlToT:(y)=> `In Top 2000 van ${y}`, vlToK:'Op de keuzelijst Top 2000', vlBack:(y)=> `Terug in ${y}`,
    vlNone:'Geen lijstverlaters gevonden', vlMore:(n)=> `+ ${n} meer (top 100 getoond)`,

    // artiesten
    arKicker:'Chart-koningen', arTitle:'Hofleveranciers',
    arIntro:'Welke artiesten domineren de SNOB 2000 — in aantal nummers en in jaren aanwezigheid.',
    arSortSongs:'Meeste nummers (totaal)', arSortYears:'Meeste jaargangen actief', arSortCur:(y)=> `Meeste nummers in ${y}`,
    arThSongs:'Nummers (totaal)', arThYears:'Jaargangen actief', arThCur:(y)=> `In ${y}`,

    // decennia
    ysTitle:(y)=> `Wat gebeurde er in de Snob 2000 ${y? `van ${y}` : 'in het afgelopen jaar'}?`, ysRecords:(old)=> old? 'Meer dan in eerdere lijsten' : 'Meer dan ooit',
    ysFemale:'nummers met vrouwelijke zang', ysGenre:(g)=> `nummers in het genre ${g}`, ysLang:(l)=> `nummers in het ${l}`, ysLand:(l)=> `nummers uit ${l==='Verenigd Koninkrijk'? 'het ' : l==='Verenigde Staten'? 'de ' : ''}${l}`, ysDecade:(d)=> `nummers uit de jaren ${d}`, ysBefore:(m)=> `eerder hooguit ${m}`,
    ysGone:'Niet meer in de lijst:', ysGoneWin:(a,tt)=> `de vorige lijstwinnaar <strong>${tt}</strong> van ${a}, want vanaf 2019 mogen winnaars niet meer meedoen`,
    ysGoneT:(n,a,tt)=> n===1? `<strong>${tt}</strong> van ${a}, dat in de Top 2000 stond` : `${n} nummers die in de Top 2000 stonden, waaronder <strong>${tt}</strong> van ${a}`, ysAnd:', en ',
    dhTitle:(y)=> `Wat gebeurde er ${y? `in ${y}` : 'het afgelopen jaar'} per decennium?`,
    ycPrev:'Vorig jaar', ycNext:'Volgend jaar', dhMissing:(a,y0,b,y)=> `Let op: van ${a} nummers uit ${y0} en ${b} uit ${y} is het releasejaar niet bekend. Die tellen hier niet mee.`,
    dhIntro:(a,b,y0,y)=> `Een nummer in de lijst van ${y} is gemiddeld <strong>${b} jaar</strong> oud, in ${y0} was dat <strong>${a} jaar</strong>.`,
    dhTop:'In de top 100', dhYears:'Jaartallen', dhMost:(y,n)=> `Meeste nummers: ${y} (${n}).`, dhOwn:(y)=> `Muziek uit ${y} zelf`, dhOwnSub:(n,m,y0)=> `${n} ${n===1?'nummer':'nummers'}, in ${y0} waren dat er ${m}`, dhNew:'Hoogste nieuwe nummer per decennium',
    dcKicker:'Muziekgeschiedenis', dcTitle:'Decennium &amp; jaartallen verdeling',
    dcIntro:'Uit welk decennium of jaartal komen de nummers in de SNOB 2000, gebaseerd op releasejaar? Blader door de ‘Wat gebeurde er’ om de opvallende gebeurtenissen m.b.t. de jaartallen te zien. Klik in de grafiek op een decennium voor een uitsplitsing naar de jaartallen.',
    dcGroupBy:'VERDELING PER', dcDecade:'Decennium', dcYear:'Jaartal',
    dcAllEditions:(n)=> `Alle jaargangen (${n})`,
    dcUnknown:(u,pct,n)=> `${u} nummer(s) zonder bekend releasejaar niet meegeteld (${pct}% van ${n}).`,
    dcBack:(d)=> `← Terug naar decennia (jaren ${d}s)`,
    dcSongs:'Nummers',

    // jaaroverzicht
    joKicker:'Terug in de tijd', joTitle:'Alle jaarlijsten',
    joIntro:'Blader door de volledige lijst van elke jaargang, met vergelijking ten opzichte van het jaar ervoor.',
    joShow:'TOON', joFull:'Volledig',
    joFilter:'ZOEK', joFilterPh:'Artiest of titel…', joFilterCount:(n,y)=> `${n} ${n===1?'nummer':'nummers'} in ${y}`, joNoMatch:(y)=> `Geen nummers gevonden in ${y}.`,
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
    tabZoeken:'Search & compare', tabArtiesten:'Mainstays', tabDecennia:'Release years', grpLijst:'The list', grpAchtergrond:'Background', grpZoekenShort:'Search', tabGenres:'Genres', tabZang:'Male/Female', tabHerkomst:'Origin & language', tabJaaroverzicht:'All yearly lists', tabVerlaters:'Drop-outs',

    // genres
    gnKicker:'Genres over the years',
    gnTitle:'Genre breakdown',
    gnIntro:'The Snob 2000 is dominated by rock. Browse through ‘What happened’ to see how that went in past years. Below it you can see how that rock genre is made up, and which other genres appear in the list. Click in the genre table at the bottom to see the highest-ranked songs per genre.',
    gnPp:'pts',
    gnKpiLargest:(y)=> `largest genre in ${y}`,
    gnKpiRiser:(y)=> `biggest share gain since ${y}`,
    gnKpiFaller:(y)=> `biggest share loss since ${y}`,
    gnRock:'Rock',
    gnRockTitle:(y)=> `of the list is rock in ${y}`,
    gnRockSub:(p,y)=> `${p}% in ${y} · rock = all rock subgenres combined`,
    gnRockWhole:'The whole list',
    gnRockInside:'Within rock',
    gnChartTitle:'Share per genre',
    gnAxis:'Share of the list',
    gnTableTitle:(y)=> `Genres in ${y}`,
    gnThGenre:'Genre', gnThSongs:(y)=> `Songs ${y}`, gnThShare:'Share', gnThChange:(y)=> `Since ${y}`,
    gnTopSongs:(y)=> `Highest ranked in ${y}`,
    gnUnknown:'Unknown',
    gnUnknownNote:(n,y)=> `${n} songs in ${y} have no genre: the artist wasn't found in MusicBrainz or has no genre tags. They are left out of the percentages.`,
    gnNoData:'No genre data available yet.',
    ghTitle:(y)=> `What happened per genre in ${y || 'the past year'}?`,
    ghIntro:(a,b,y0,y)=> `The share of rock went from <strong>${a}%</strong> in ${y0} to <strong>${b}%</strong> in ${y}. This also stood out.`,
    ghWin:'Biggest winner', ghLose:'Biggest loser', ghRecord:(old)=> old? 'More songs than in earlier lists' : 'More songs than ever', ghTopUp:'More in the top 500', ghTopDown:'Fewer in the top 500', ghClimb:'Mostly up', ghNew:'Highest new song per genre',
    ghSongs:(a,b)=> `${a} → ${b} songs`, ghFlow:(n,b,o)=> `${n} new, ${b} returned and ${o} left.`, ghRecordSub:(n,m)=> `${n} songs, never more than ${m} before`,
    ghClimbSub:(p)=> `${p}% of the songs that stayed went up`, ghClimbSong:'Biggest climber:', ghLeft:'Highest that left:',

    // vocals
    zgKicker:'Vocals', zgTitle:'Who is singing?',
    zgIntro:'How often do you hear a woman sing in the Snob 2000? Below you can see how many songs are sung by men, by women or by both together, and how that differs between the top and the rest of the list. You can browse through ‘What happened’ to see which women dominated that year, or no longer did. At the bottom are the highest-ranked songs per group.',
    zgKpiFemale:(y)=> `songs with female vocals in ${y}`,
    zgKpiChange:(up,y)=> up? `more female singers than in ${y}` : `fewer female singers than in ${y}`,
    zgKpiChangeSub:(a,b)=> `from ${a}% to ${b}% of the songs`,
    zgKpiTop:(y)=> `female vocals in the ${y} top 100`,
    zgWhole:(y)=> `The whole list in ${y}`,
    fhTitle:(y)=> `What happened with the female singers in ${y || 'the past year'}?`, fhTag:(a,b)=> `${b} vs ${a}`,
    fhIntro:(n,d,y0,rec,old)=> `<strong>${n}</strong> songs with female vocals, ${d===0? `the same as in ${y0}` : `${Math.abs(d)} ${d>0?'more':'fewer'} than in ${y0}`}${rec? ` and the highest number ${old? 'up to then' : 'ever'}` : ''}. Songs with mixed vocals and duets are not included here.`,
    fhTop100:'Biggest jump into the top 100', fhUp:'Biggest climber', fhDown:'Biggest faller', fhNew:'Highest new songs', fhBack:'Highest return',
    fhT2k:(y)=> `Out: they were in the ${y} Top 2000`, fhMost:'Most songs', fhPlaces:(n)=> `${n} ${n===1?'place':'places'}`, fhNewTag:'new', fhLast:(y,p)=> `last in ${y} at #${p}`,
    fhBackArtist:(a,y,n,old)=> `${a} was not in the ${y} list and ${old? `had ${n} songs in ${old}` : `now has ${n} songs`}.`, fhWas:(p,y)=> `#${p} in ${y}`,
    fhMostNow:(n,o,y)=> `${n} songs, ${n===o? `the same as in ${y}` : `${o} in ${y}`}`, fhMostPrev:(a,o,n)=> `${a} goes from ${o} to ${n}.`,
    zgBands:(y)=> `By part of the list in ${y}`,
    zgChartTitle:'Female, mixed and instrumental per edition',
    zgTableTitle:(y)=> `Highest ranked in ${y}`,
    zgPrelim:(n,y)=> `Provisional: for ${n} songs in ${y} the vocals are still unknown; they are left out of the percentages.`,

    // origin & language
    hhTitle:(y)=> `What happened per country and language in ${y || 'the past year'}?`,
    hhIntro:(a,b,c,d,y0,y)=> `The US and the UK together went from <strong>${a}%</strong> of the list in ${y0} to <strong>${b}%</strong> in ${y}. Songs not sung in English went from <strong>${c}%</strong> to <strong>${d}%</strong>.`,
    hhWin:'Countries that gained most', hhLose:'Countries that lost most', hhRecord:(old)=> old? 'More songs than in earlier lists' : 'More songs than ever', hhTop:'In the top 500', hhLang:'Languages other than English', hhNew:'Highest new song per country', hhLangName:(l)=> `${l} (language)`,
    hkKicker:'Origin & language', hkTitle:'Where does the music come from?',
    hkIntro:'The Snob 2000 is mostly American and British, and almost entirely in English. Below you can see which other countries the music comes from and in which languages it is sung. In the charts you can switch off the US and UK, or English, to see more clearly what lies behind them.',
    hkKpiUsUk:(y)=> `from the US or UK in ${y}`,
    hkKpiNlBe:(y)=> `from the Netherlands or Belgium in ${y}`,
    hkKpiCountries:(y)=> `countries in the ${y} list`,
    hkKpiNonEn:(y)=> `not sung in English in ${y}`,
    hkCountriesTitle:(y)=> `Countries in ${y}`,
    hkHideUsUk:'Hide US and UK',
    hkCountryTrend:'Share per country per edition',
    hkOther:'Other',
    hkLangTitle:(y)=> `Languages in ${y}`,
    hkHideEn:'Hide English',
    hkLangTrend:'Non-English songs per edition',
    zgCoverage:(n,tot)=> `based on ${n} of ${tot} songs`,
    hkNlSongs:(y)=> `Highest ranked Dutch-language songs in ${y}`,
    hkPrelimCountry:(n,y)=> `For ${n} songs in ${y} the country is still unknown.`,
    hkPrelimLang:(n,y)=> `For ${n} songs in ${y} the language is still unknown; instrumentals are left out.`,
    nSongsShort:(n)=> `${n} songs`,

    thArtist:'Artist', thTitle:'Title', thYear:'Year', thEdition:'Edition', thPosition:'Position', thTrend:'Trend',
    labelEdition:'EDITION',
    was:(p)=> `was #${p}`,
    addTitle:"Add to the 'Search & Compare' page",

    // overzicht
    ovKicker:'Snapshot', ovTitle:'Overview',
    ovIntro:(y0,y)=> `From the very first SNOB 2000 in ${y0} to the ${y} list: this is how the countdown has grown over the years. Which songs are new, which proudly made the Hall of Fame, and which made the best debut or the biggest leap up? Browse through ‘What happened’ to see the notable events of that year.`,
    kpiUnique:'Unique songs ever listed',
    kpiAllYears:(n)=> `Songs listed in all ${n} years`,
    kpiArtists:'Unique artists',
    kpiOneHit:'Artists with exactly 1 song',
    yrsShort:'yrs',
    kpiRecord:'Record: most years listed',
    andMore:(n)=> ` + ${n} more`,
    kpiNew:(y)=> `New entries in ${y}`,
    kpiTopNew:(y)=> `Highest new entry in ${y}`,
    ovThisYear:(y)=> `<em>${y}</em>`,
    ovAllYears:(n)=> `<em>${n}</em> years of <em>SNOB</em>`,
    kpiRock:(y)=> `of the list is rock in ${y}`,
    kpiFemale:(y)=> `of the songs have a female singer in ${y}`,
    kpiNotUsUk:(y)=> `of the songs are not from the US or UK in ${y}`,
    kpiRockSub:(p,y)=> `${p}% in ${y}`,
    kpiGoto:(tab)=> `Go to ${tab}`,
    kpiTopRelease:'Release year with the most songs across all editions',
    nSongs:(n)=> `${n} songs`,
    turnoverTitle:'Turnover per edition', turnoverTag:'new and returning',
    hofHomeTag:(n,y)=> `${n} songs were in all ${y} editions`,
    hofHomeAll:(n)=> `See all ${n} →`,
    nwHomeAll:'See all newcomers →',
    top5Title:'Current top 10',
    top10All:'See the whole list →',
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
    zkTop5:(y)=> `Top 5 of ${y}`,
    toastAdded:(t)=> `${t} has been added to the 'Search & Compare' page.`,
    axisPosition:'Position (1 = highest)',

    // hall of fame
    hofKicker:'The legends',
    hofIntro:(n)=> `The list winners, and the songs that earned their place in the Hall of Fame by making all ${n} editions of the Snob 2000.`,
    hofWinTitle:(a,b)=> `All Snob 2000 winners from ${a} to ${b}`,
    hofCardTitle:(n)=> `Listed in all ${n} years`,
    hofNone:'No songs meet this criterion (yet).',

    // stijgers
    stKicker:'Up & down', stTitle:'Risers & fallers',
    stIntro:'Which songs climbed the most since last year, and which seem to be heading for the exit?',
    stRisers:'Biggest risers', stFallers:'Biggest fallers',
    stNoData:(a,b)=> `No data for ${a}→${b}`,

    // nieuw
    nwKicker:'Fresh in', nwTitle:'New entries',
    nwIntro:'Songs that appeared in the list for the first time — per edition, plus the best entries of all time.',
    nwCardTitle:'New entries',
    nwTopTitle:'Highest-ever new entries', nwTopTag:'top 15, all editions',
    nwCount:(n,y)=> `${n} new in ${y}`,
    nwLegNew:'New', nwLegBack:'Back after a gap', nwInTotal:'Total in',
    nwSummary:(y,n,b)=> `In ${y}, <b>${n+b}</b> songs entered the list: <b>${n}</b> for the first time and <b>${b}</b> that had been in it before. The same number dropped out (see Drop-outs).`,
    nwNone:'No new entries found',
    nwMore:(n)=> `+ ${n} more (top 100 shown)`,

    // lijstverlaters
    vlKicker:'Out of the list', vlTitle:'Drop-outs',
    vlIntro:'Songs that were in the list the year before and disappeared in the chosen edition. From 2019 on, list winners can\'t take part again anyway. A song that was in the previous year\'s Top 2000 is also excluded; luckily, some come back later.',
    vlChartTitle:'Turnover per edition', vlChartTag:'drop-outs',
    vlCardTitle:'Dropped out of the list', vlCount:(n,y)=> `${n} gone in ${y}`,
    vlTopTitle:'Highest-ever drop-outs', vlTopTag:'top 15, all editions', vlTopNote:'List winners can\'t take part again and are not shown here.',
    vwTitle:'From Snob winner to the Top 2000', vwTag:(n,m)=> `${n} of the ${m} winners`,
    vwNote:()=> 'From 2019 on, Snob 2000 list winners can\'t take part again. Some go on to reach the Top 2000.',
    vwThWon:'Snob winner', vwThT2k:'Top 2000',
    vwEvery:(f)=> `every year since ${f}`, vwSpan:(f,l)=> `${f}–${l}`, vwTimes:(n,f,l)=> `${n}× between ${f} and ${l}`,
    vwBest:(p,y)=> `highest <b>#${p}</b> (${y})`, vwClimb:(p,y)=> `climbing to <b>#${p}</b> (${y})`,
    vlThLast:'Last position', vlThNote:'',
    vlToT:(y)=> `In the ${y} Top 2000`, vlToK:'On the Top 2000 shortlist', vlBack:(y)=> `Back in ${y}`,
    vlNone:'No drop-outs found', vlMore:(n)=> `+ ${n} more (top 100 shown)`,

    // artiesten
    arKicker:'Chart royalty', arTitle:'Mainstays',
    arIntro:'Which artists dominate the SNOB 2000 — by number of songs and by years present.',
    arSortSongs:'Most songs (total)', arSortYears:'Most editions active', arSortCur:(y)=> `Most songs in ${y}`,
    arThSongs:'Songs (total)', arThYears:'Editions active', arThCur:(y)=> `In ${y}`,

    // decennia
    ysTitle:(y)=> `What happened in the Snob 2000 ${y? `of ${y}` : 'in the past year'}?`, ysRecords:(old)=> old? 'More than in earlier lists' : 'More than ever',
    ysFemale:'songs with female vocals', ysGenre:(g)=> `songs in the genre ${g}`, ysLang:(l)=> `songs in ${l}`, ysLand:(l)=> `songs from ${/^(United|Netherlands)/.test(l)? 'the ' : ''}${l}`, ysDecade:(d)=> `songs from the ${d}s`, ysBefore:(m)=> `never more than ${m} before`,
    ysGone:'No longer in the list:', ysGoneWin:(a,tt)=> `last winner <strong>${tt}</strong> by ${a}, because from 2019 on winners can't take part again`,
    ysGoneT:(n,a,tt)=> n===1? `<strong>${tt}</strong> by ${a}, which was in the Top 2000` : `${n} songs that were in the Top 2000, including <strong>${tt}</strong> by ${a}`, ysAnd:', and ',
    dhTitle:(y)=> `What happened per decade in ${y || 'the past year'}?`,
    ycPrev:'Previous year', ycNext:'Next year', dhMissing:(a,y0,b,y)=> `Note: the release year is unknown for ${a} songs from ${y0} and ${b} from ${y}. Those are not counted here.`,
    dhIntro:(a,b,y0,y)=> `A song in the ${y} list is <strong>${b} years</strong> old on average; in ${y0} that was <strong>${a} years</strong>.`,
    dhTop:'In the top 100', dhYears:'Release years', dhMost:(y,n)=> `Most songs: ${y} (${n}).`, dhOwn:(y)=> `Music from ${y} itself`, dhOwnSub:(n,m,y0)=> `${n} ${n===1?'song':'songs'}, in ${y0} it was ${m}`, dhNew:'Highest new song per decade',
    dcKicker:'Music history', dcTitle:'Decade &amp; release year breakdown',
    dcIntro:'Which decade or year do the SNOB 2000 songs come from, based on release year? Browse through ‘What happened’ to see the notable changes regarding the release years. Click a decade in the chart for a breakdown by year.',
    dcGroupBy:'GROUP BY', dcDecade:'Decade', dcYear:'Year',
    dcAllEditions:(n)=> `All editions (${n})`,
    dcUnknown:(u,pct,n)=> `${u} song(s) without a known release year not counted (${pct}% of ${n}).`,
    dcBack:(d)=> `← Back to decades (the ${d}s)`,
    dcSongs:'Songs',

    // jaaroverzicht
    joKicker:'Back in time', joTitle:'All yearly lists',
    joIntro:'Browse the full list of every edition, compared with the year before.',
    joShow:'SHOW', joFull:'Full list',
    joFilter:'SEARCH', joFilterPh:'Artist or title…', joFilterCount:(n,y)=> `${n} ${n===1?'song':'songs'} in ${y}`, joNoMatch:(y)=> `No songs found in ${y}.`,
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
  {id:'verlaters', key:'tabVerlaters'},
  {id:'zoeken', key:'tabZoeken'},
  {id:'artiesten', key:'tabArtiesten'},
  {id:'decennia', key:'tabDecennia'},
  {id:'genres', key:'tabGenres'},
  {id:'zang', key:'tabZang'},
  {id:'herkomst', key:'tabHerkomst'},
  {id:'jaaroverzicht', key:'tabJaaroverzicht'},
];
// Main navigation: groups with more than one tab get a second row of sub-tabs.
const TAB_GROUPS = [
  {id:'overzicht', tabs:['overzicht']},
  {id:'achtergrond', key:'grpAchtergrond', tabs:['genres','zang','herkomst','decennia']},
  {id:'lijst', key:'grpLijst', tabs:['halloffame','stijgers','nieuw','verlaters','jaaroverzicht']},
  {id:'zoeken', tabs:['zoeken'], shortKey:'grpZoekenShort'},
  {id:'artiesten', tabs:['artiesten']},
];
const groupOf = (tabId)=> TAB_GROUPS.find(g=> g.tabs.includes(tabId));
const groupLabel = (g)=> g.key? t(g.key) : t(TABS.find(x=> x.id===g.tabs[0]).key);
const tabLabel = (id)=> t(TABS.find(x=> x.id===id).key);

const nav = document.getElementById('nav');
const main = document.getElementById('main');
let rendered = {};
let activeTab = null;

const navMain = document.createElement('div'); navMain.className = 'nav-main';
const navSub = document.createElement('div'); navSub.className = 'nav-sub';
nav.append(navMain, navSub);
const lastInGroup = {};   // remember the sub-tab last opened per group
TAB_GROUPS.forEach(g=>{
  const btn = document.createElement('button');
  btn.dataset.group = g.id;
  btn.addEventListener('click', ()=> activate(lastInGroup[g.id] || g.tabs[0]));
  navMain.appendChild(btn);
});
function drawSubNav(){
  const g = groupOf(activeTab);
  navSub.hidden = !g || g.tabs.length < 2;
  if(navSub.hidden){ navSub.innerHTML = ''; return; }
  navSub.innerHTML = g.tabs.map(id=> `<button type="button" data-tab="${id}" class="${id===activeTab?'active':''}">${esc(tabLabel(id))}</button>`).join('');
}
navSub.addEventListener('click', (e)=>{ const b = e.target.closest('[data-tab]'); if(b) activate(b.dataset.tab); });
TABS.forEach(t=>{
  const panel = document.createElement('section');
  panel.className = 'panel';
  panel.id = 'panel-'+t.id;
  main.appendChild(panel);
});

function activate(id){
  activeTab = id;
  const g = groupOf(id); lastInGroup[g.id] = id;
  navMain.querySelectorAll('button').forEach(b=> b.classList.toggle('active', b.dataset.group===g.id));
  drawSubNav();
  navSub.querySelector('.active')?.scrollIntoView({block:'nearest', inline:'nearest'});
  document.querySelectorAll('section.panel').forEach(p=> p.classList.toggle('active', p.id==='panel-'+id));
  if(!rendered[id]){ RENDERERS[id](); rendered[id]=true; }
  window.scrollTo({top:0, behavior:'instant'});
  // keep the address bar shareable: ?tab=<id> (overview is the default, so no param)
  const u = new URL(location.href);
  if(id==='overzicht') u.searchParams.delete('tab'); else u.searchParams.set('tab', id);
  u.searchParams.delete('t');
  history.replaceState(null, '', u);
}

/* ---------- direct links: ?tab=genres (also ?t=genre, and English or Dutch names) ---------- */
const TAB_ALIASES = {
  overview:'overzicht', hof:'halloffame', 'hall-of-fame':'halloffame', fame:'halloffame',
  risers:'stijgers', 'stijgers-dalers':'stijgers', new:'nieuw', nieuwkomers:'nieuw', newcomers:'nieuw',
  zoek:'zoeken', search:'zoeken', compare:'zoeken', vergelijk:'zoeken', artists:'artiesten', hofleveranciers:'artiesten', mainstays:'artiesten',
  jaartallen:'decennia', years:'decennia', 'release-years':'decennia', genre:'genres', vocals:'zang', gender:'zang', 'wie-zingt':'zang', origin:'herkomst', country:'herkomst', countries:'herkomst', language:'herkomst', taal:'herkomst', land:'herkomst',
  year:'jaaroverzicht', 'year-by-year':'jaaroverzicht', jaarlijsten:'jaaroverzicht', lists:'jaaroverzicht',
  lijstverlaters:'verlaters', dropouts:'verlaters', 'drop-outs':'verlaters', leavers:'verlaters',
};
function tabFromUrl(){
  const p = new URLSearchParams(location.search);
  const raw = (p.get('tab') || p.get('t') || '').toLowerCase().trim();
  const id = TAB_ALIASES[raw] || raw;
  return TABS.some(x=> x.id===id) ? id : 'overzicht';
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
  navMain.querySelectorAll('button').forEach(b=>{
    const g = TAB_GROUPS.find(g=> g.id===b.dataset.group);
    b.innerHTML = g.shortKey? `<span class="lbl-long">${esc(groupLabel(g))}</span><span class="lbl-short">${esc(t(g.shortKey))}</span>` : esc(groupLabel(g));
  });
  if(activeTab) drawSubNav();
}

function setLang(lang){
  if(lang===LANG || !LANGS.includes(lang)) return;
  LANG = lang;
  try { localStorage.setItem('snob-lang', lang); } catch(e){}
  // throw away every rendered panel (and its charts) so it is rebuilt in the new language on next view
  document.querySelectorAll('section.panel canvas').forEach(c=> Chart.getChart(c)?.destroy());
  compareChartObj = null; decadeChartObj = null; genreChartObj = null;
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
  if(!btn) return;
  if(top5On) setTop5(false);   // first own pick replaces the default top 5
  addCompare(parseInt(btn.dataset.add));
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
// The story of an edition, written by hand. The card on the home page can browse through every year that has one.
const YEAR_STORY = {
  2013: {
    nl: [
      '<strong>De tweede lijst kreeg meteen een nieuwe winnaar.</strong> No One Knows van Queens Of The Stone Age ging van #6 naar #1. Jungleland van Bruce Springsteen, de allereerste winnaar, zakte naar #2. The Number Of The Beast van Iron Maiden kwam nieuw binnen op #4.',
      '<strong>Een sterk jaar voor nieuwe muziek.</strong> 63 nummers kwamen uit 2013 zelf, en dat is nog altijd een record. Get Lucky van Daft Punk stond op #18, Reflektor van Arcade Fire op #70 en Royals van Lorde op #84.',
      '<strong>Muse maakte de grootste sprong.</strong> New Born ging van #1884 naar #28, en de band van vijf naar twaalf nummers. Sugar Man van Rodriguez kwam binnen op #129, in het jaar dat de documentaire over hem een Oscar won.',
    ],
    en: [
      '<strong>The second list had a new winner straight away.</strong> No One Knows by Queens Of The Stone Age went from #6 to #1. Jungleland by Bruce Springsteen, the very first winner, dropped to #2. The Number Of The Beast by Iron Maiden came in at #4.',
      '<strong>A strong year for new music.</strong> 63 songs came from 2013 itself, which is still a record. Get Lucky by Daft Punk was at #18, Reflektor by Arcade Fire at #70 and Royals by Lorde at #84.',
      '<strong>Muse made the biggest jump.</strong> New Born went from #1884 to #28, and the band from five songs to twelve. Sugar Man by Rodriguez came in at #129, in the year the documentary about him won an Oscar.',
    ],
  },
  2014: {
    nl: [
      '<strong>De top ging op de schop.</strong> Vijf nummers uit de top 10 van 2013 verdwenen helemaal uit de lijst, ook de hele top 2: No One Knows en Jungleland. Ze waren verhuisd naar de Top 2000: alle vijf stonden daar in 2014 wel in, en het jaar ervoor nog niet. Rebellion (Lies) van Arcade Fire ging van #12 naar #1.',
      '<strong>The War On Drugs meldde zich.</strong> De band kwam nieuw in de lijst met Red Eyes (#45) en Under The Pressure (#82). Het hoogste nieuwe nummer was Raining Blood van Slayer (#13). Iron Sky van Paolo Nutini volgde op #55.',
      '<strong>Klassiekers schoten omhoog.</strong> This Charming Man van The Smiths ging van #1851 naar #25, Let There Be Rock van AC/DC van #1797 naar #11 en War Pigs van Black Sabbath van #1613 naar #48.',
    ],
    en: [
      '<strong>The top was turned upside down.</strong> Five songs from the 2013 top 10 left the list altogether, including the whole top 2: No One Knows and Jungleland. They had moved to the Top 2000: all five were in it in 2014, and not the year before. Rebellion (Lies) by Arcade Fire went from #12 to #1.',
      '<strong>The War On Drugs arrived.</strong> The band entered the list with Red Eyes (#45) and Under The Pressure (#82). The highest new song was Raining Blood by Slayer (#13). Iron Sky by Paolo Nutini followed at #55.',
      '<strong>Classics shot up.</strong> This Charming Man by The Smiths went from #1851 to #25, Let There Be Rock by AC/DC from #1797 to #11 and War Pigs by Black Sabbath from #1613 to #48.',
    ],
  },
  2015: {
    nl: [
      '<strong>Arcade Fire won opnieuw.</strong> Rebellion (Lies) was het eerste nummer dat twee keer op #1 stond. Neighborhood #1 (Tunnels), ook van Arcade Fire, steeg van #1791 naar #27. Radiohead kwam dichterbij: Exit Music (For A Film) ging van #3 naar #2.',
      '<strong>Nooit veranderde de lijst zo sterk.</strong> Maar 1.222 nummers stonden er het jaar ervoor ook al in, het laagste aantal ooit. Het hoogste nieuwe nummer was An Ocean In Between The Waves van The War On Drugs (#11). Vijf jaar later zou het winnen.',
      '<strong>Eagles Of Death Metal kreeg steun.</strong> In november was de aanslag in de Bataclan in Parijs, tijdens een concert van de band. Wannabe In L.A. ging van #1914 naar #155. De grootste stijger was Stockholm Syndrome van Muse, van #1834 naar #20.',
    ],
    en: [
      '<strong>Arcade Fire won again.</strong> Rebellion (Lies) was the first song to reach #1 twice. Neighborhood #1 (Tunnels), also by Arcade Fire, climbed from #1791 to #27. Radiohead came closer: Exit Music (For A Film) went from #3 to #2.',
      '<strong>The list never changed this much.</strong> Only 1,222 songs were also in the list the year before, the lowest number ever. The highest new song was An Ocean In Between The Waves by The War On Drugs (#11). Five years later it would win.',
      '<strong>Support for Eagles Of Death Metal.</strong> In November, the Bataclan in Paris was attacked during a concert by the band. Wannabe In L.A. went from #1914 to #155. The biggest climber was Stockholm Syndrome by Muse, from #1834 to #20.',
    ],
  },
  2016: {
    nl: [
      '<strong>Het jaar van het afscheid.</strong> David Bowie, Prince en Leonard Cohen overleden allemaal in 2016, en dat is te zien. Lazarus van Bowie kwam nieuw binnen op #3. Zo hoog kwam een nieuw nummer nooit eerder binnen, en ook daarna niet meer. De single Blackstar was al uit in 2015 en ging nu van #593 naar #7, en Bowie van zes naar twaalf nummers. You Want It Darker van Cohen volgde op #30. Van Prince steeg Mountains van #1642 naar #149 en Condition Of The Heart van #1167 naar #230.',
      '<strong>Bovenaan wisselden twee nummers van plaats.</strong> Exit Music (For A Film) van Radiohead ging van #2 naar #1. Rebellion (Lies) van Arcade Fire, dat twee keer op rij had gewonnen, zakte naar #2. Door een gerichte stemactie van Heidevolk en hun achterban steeg Saksenland van #1817 naar #9.',
      '<strong>Primeur op de radio.</strong> 2016 was het allereerste jaar dat de Snob 2000 volledig op een landelijk radiostation (KX Radio) werd uitgezonden. Vanaf 2017 is Pinguin Radio de vaste zender van de lijst.',
    ],
    en: [
      '<strong>The year of goodbyes.</strong> David Bowie, Prince and Leonard Cohen all died in 2016, and it shows. Bowie\'s Lazarus came in at #3. No new song had ever entered that high, and none has since. The single Blackstar was already out in 2015 and now went from #593 to #7, and Bowie from six songs to twelve. Cohen\'s You Want It Darker followed at #30. By Prince, Mountains climbed from #1642 to #149 and Condition Of The Heart from #1167 to #230.',
      '<strong>At the top, two songs swapped places.</strong> Exit Music (For A Film) by Radiohead went from #2 to #1. Rebellion (Lies) by Arcade Fire, which had won twice in a row, dropped to #2. Thanks to a voting campaign by Heidevolk and their fans, Saksenland climbed from #1817 to #9.',
      '<strong>A radio first.</strong> 2016 was the very first year in which the whole Snob 2000 was broadcast on a national radio station (KX Radio). Since 2017, Pinguin Radio has been the list\'s regular station.',
    ],
  },
  2017: {
    nl: [
      '<strong>Bovenaan bleef alles hetzelfde, daaronder niet.</strong> Radiohead won weer, voor Arcade Fire. The War On Drugs pakte twee plekken in de top 10: An Ocean In Between The Waves ging van #22 naar #3 en Thinking Of A Place kwam nieuw binnen op #6.',
      '<strong>Bowie verhuisde naar de Top 2000.</strong> Lazarus, Blackstar en Wild Is The Wind stonden daar in en vielen dus af. Toch ging hij van twaalf naar achttien nummers, met Rock ‘n’ Roll Suicide als hoogste nieuwe (#121).',
      '<strong>Saksenland stortte in.</strong> Een jaar na de verrassende plek in de top 10 zakte het nummer van Heidevolk van #9 naar #1536. Numb van Linkin Park keerde terug op #122, in het jaar dat zanger Chester Bennington overleed.',
    ],
    en: [
      '<strong>Nothing changed at the very top, but plenty did below it.</strong> Radiohead won again, ahead of Arcade Fire. The War On Drugs took two places in the top 10: An Ocean In Between The Waves went from #22 to #3 and Thinking Of A Place came in at #6.',
      '<strong>Bowie moved to the Top 2000.</strong> Lazarus, Blackstar and Wild Is The Wind were in that list, so they dropped out here. Even so, he went from twelve songs to eighteen, with Rock ‘n’ Roll Suicide as the highest new one (#121).',
      '<strong>Saksenland collapsed.</strong> A year after its surprising place in the top 10, the Heidevolk song fell from #9 to #1536. Numb by Linkin Park returned at #122, in the year singer Chester Bennington died.',
    ],
  },
  2018: {
    nl: [
      '<strong>Drie keer is genoeg.</strong> Radiohead won voor de derde keer op rij met Exit Music (For A Film), en Arcade Fire stond voor de derde keer op rij op #2 met Rebellion (Lies). Daarom kwam er een nieuwe regel: vanaf 2019 mogen winnaars niet meer meedoen. Zo wordt een eeuwige winnaar zoals in ‘de andere lijst’ voorkomen.',
      '<strong>Veel meer vrouwen in de lijst.</strong> Het aantal nummers met vrouwelijke zang ging van 189 naar 270. Strange Machines van The Gathering, met zangeres Anneke van Giersbergen, sprong van #111 naar #7. Florence + The Machine ging van drie naar zeven nummers.',
      '<strong>De langste adem had Sleep.</strong> Dopesmoker, een nummer van ruim een uur, was de grootste stijger: van #1972 naar #399. Het hoogste nieuwe nummer was Time To Give van White Lies (#26). En met 227 nummers stond er meer Nederlandse muziek in de lijst dan in alle jaren ervoor.',
    ],
    en: [
      '<strong>Three times is enough.</strong> Radiohead won for the third time in a row with Exit Music (For A Film), and Arcade Fire was at #2 for the third time in a row with Rebellion (Lies). That led to a new rule: from 2019 on, winners can\'t take part again. That prevents an eternal winner like the one in ‘the other list’.',
      '<strong>Many more women in the list.</strong> The number of songs with female vocals went from 189 to 270. Strange Machines by The Gathering, with singer Anneke van Giersbergen, jumped from #111 to #7. Florence + The Machine went from three songs to seven.',
      '<strong>Sleep had the longest breath.</strong> Dopesmoker, a song of over an hour, was the biggest climber: from #1972 to #399. The highest new song was Time To Give by White Lies (#26). And with 227 songs, there was more Dutch music in the list than in any year before.',
    ],
  },
  2019: {
    nl: [
      '<strong>Eindelijk een nieuwe nummer 1.</strong> Voor het eerst mochten oude winnaars niet meer meedoen, en dus verdwenen Exit Music (For A Film) en Rebellion (Lies). Porcupine Tree profiteerde: Arriving Somewhere But Not Here ging van #3 naar #1. In 2012 stond het nog op #1357.',
      '<strong>Nieuw werk van grote namen.</strong> Deutschland van Rammstein kwam binnen op #23 en Fear Inoculum van Tool op #25. Nieuw was ook Fontaines D.C., met Boys In The Better Land op #49. Van die band zouden we nog veel horen.',
      '<strong>Meer Talk Talk.</strong> Zanger Mark Hollis overleed in februari, en de band ging van twee naar zes nummers. After The Flood was de hoogste, op #440. De grootste stijger was Northern Sky van Nick Drake, van #1961 naar #183.',
    ],
    en: [
      '<strong>A new number 1 at last.</strong> For the first time, past winners couldn’t take part, so Exit Music (For A Film) and Rebellion (Lies) were gone. Porcupine Tree benefited: Arriving Somewhere But Not Here went from #3 to #1. In 2012 it was still at #1357.',
      '<strong>New work from big names.</strong> Deutschland by Rammstein came in at #23 and Fear Inoculum by Tool at #25. Fontaines D.C. were new too, with Boys In The Better Land at #49. We would hear a lot more from that band.',
      '<strong>More Talk Talk.</strong> Singer Mark Hollis died in February, and the band went from two songs to six. After The Flood was the highest, at #440. The biggest climber was Northern Sky by Nick Drake, from #1961 to #183.',
    ],
  },
  2020: {
    nl: [
      '<strong>The War On Drugs won.</strong> An Ocean In Between The Waves ging van #4 naar #1, vijf jaar na zijn debuut. dEUS en Nick Cave bleven net als in 2019 op #2 en #3 staan.',
      '<strong>Kozen stemmers in het coronajaar voor wat ze kenden?</strong> Geen enkel nieuw nummer haalde de top 100, en dat was nog nooit gebeurd. Hero van Michael Kiwanuka kwam het hoogst, op #109. Palomine van Bettie Serveert keerde na vijf jaar terug, op #26.',
      '<strong>Oude platen deden het goed.</strong> Beep Beep Love van het Nederlandse Gruppo Sportivo was de grootste stijger, van #1909 naar #166. Send Me A Postcard van Shocking Blue ging van #1797 naar #551. Eddie Van Halen overleed in oktober, en Eruption/You Really Got Me kwam nieuw binnen op #204.',
    ],
    en: [
      '<strong>The War On Drugs won.</strong> An Ocean In Between The Waves went from #4 to #1, five years after its debut. dEUS and Nick Cave stayed at #2 and #3, just like in 2019.',
      '<strong>Did voters choose what they knew in the year of Covid?</strong> Not a single new song made the top 100, which had never happened before. Hero by Michael Kiwanuka came closest, at #109. Palomine by Bettie Serveert returned after five years, at #26.',
      '<strong>Old records did well.</strong> Beep Beep Love by the Dutch band Gruppo Sportivo was the biggest climber, from #1909 to #166. Send Me A Postcard by Shocking Blue went from #1797 to #551. Eddie Van Halen died in October, and Eruption/You Really Got Me came in at #204.',
    ],
  },
  2021: {
    nl: [
      '<strong>De eerste Belgische winnaar.</strong> Instant Street van dEUS was twee jaar op rij tweede en pakte nu de eerste plaats. Het is nog altijd het enige Belgische nummer dat de lijst won. Anesthetize van Porcupine Tree kwam eraan, van #15 naar #3.',
      '<strong>Eefje de Visser brak door.</strong> Bitterzoet ging van #200 naar #44 en De Parade kwam nieuw binnen op #239. Johan was terug met Day Is Done (#52) en Oceans (#62), die allebei sinds 2014 niet meer in de lijst stonden.',
      '<strong>Oude bekenden, nieuwe nummers.</strong> I Don’t Live Here Anymore van The War On Drugs was het hoogste nieuwe nummer (#56). Ook ABBA was terug: Don’t Shut Me Down kwam binnen op #441. The Rolling Stones gingen van zes naar negen nummers, in het jaar dat drummer Charlie Watts overleed.',
    ],
    en: [
      '<strong>The first Belgian winner.</strong> Instant Street by dEUS came second two years in a row and now took first place. It is still the only Belgian song to have won the list. Anesthetize by Porcupine Tree was on its way, from #15 to #3.',
      '<strong>Eefje de Visser broke through.</strong> Bitterzoet went from #200 to #44 and De Parade came in at #239. Johan were back with Day Is Done (#52) and Oceans (#62), which had both been missing from the list since 2014.',
      '<strong>Familiar names, new songs.</strong> I Don’t Live Here Anymore by The War On Drugs was the highest new song (#56). ABBA were back too: Don’t Shut Me Down came in at #441. The Rolling Stones went from six songs to nine, in the year drummer Charlie Watts died.',
    ],
  },
  2022: {
    nl: [
      '<strong>Porcupine Tree won voor de tweede keer.</strong> Anesthetize, dat ruim zeventien minuten duurt, ging van #3 naar #1. In 2013 stond het nog op #1409. Geen andere band won met twee verschillende nummers.',
      '<strong>Kate Bush was overal.</strong> Running Up That Hill werd dat jaar opnieuw een hit door de serie Stranger Things. In deze lijst ging ze van vier naar negen nummers, met Army Dreamers als hoogste nieuwe (#110).',
      '<strong>Afscheid van De Dijk.</strong> De band stopte in 2022. Lovesong 100,001 steeg van #1734 naar #446 en een live-versie van Laat Het Vanavond Gebeuren kwam binnen op #190. In totaal stonden er 256 Nederlandse nummers in de lijst, nog altijd het hoogste aantal.',
    ],
    en: [
      '<strong>Porcupine Tree won for the second time.</strong> Anesthetize, which lasts more than seventeen minutes, went from #3 to #1. In 2013 it was still at #1409. No other band has won with two different songs.',
      '<strong>Kate Bush was everywhere.</strong> Running Up That Hill became a hit again that year thanks to the series Stranger Things. In this list she went from four songs to nine, with Army Dreamers as the highest new one (#110).',
      '<strong>Goodbye to De Dijk.</strong> The Dutch band split up in 2022. Lovesong 100,001 climbed from #1734 to #446 and a live version of Laat Het Vanavond Gebeuren came in at #190. In total there were 256 Dutch songs in the list, still the highest number.',
    ],
  },
  2023: {
    nl: [
      '<strong>Een eerbetoon aan Sinéad O’Connor.</strong> Ze overleed in juli, en Mandinka maakte de grootste sprong van het jaar: van #1859 naar #40. Ook The Pogues stegen, in het jaar dat zanger Shane MacGowan overleed: Rainy Night In Soho ging van #1946 naar #549. In totaal ging Ierland van 37 naar 46 nummers.',
      '<strong>Nick Cave won eindelijk.</strong> Jubilee Street stond al sinds 2018 in de top 5 en was twee jaar op rij tweede. Nu was het raak. Taillights Fade van Buffalo Tom steeg van #7 naar #2 en Winning van The Sound van #8 naar #3.',
      '<strong>Het hoogste nieuwe nummer kwam uit België.</strong> Broken van The Haunted Youth kwam binnen op #38. The Beatles hadden tientallen jaren na hun einde weer een nieuwe single: Now And Then (#295). De hardste val was voor Ambient Ambulance van The Reuters, van #48 naar #1905.',
    ],
    en: [
      '<strong>A tribute to Sinéad O’Connor.</strong> She died in July, and Mandinka made the biggest jump of the year: from #1859 to #40. The Pogues climbed too, in the year their singer Shane MacGowan died: Rainy Night In Soho went from #1946 to #549. In total, Ireland went from 37 songs to 46.',
      '<strong>Nick Cave finally won.</strong> Jubilee Street had been in the top 5 since 2018 and came second two years in a row. This time it won. Taillights Fade by Buffalo Tom climbed from #7 to #2, and Winning by The Sound from #8 to #3.',
      '<strong>The highest new song came from Belgium.</strong> Broken by The Haunted Youth came in at #38. The Beatles had a new single, Now And Then (#295), decades after they split up. The hardest fall was for Ambient Ambulance by The Reuters, from #48 to #1905.',
    ],
  },
  2024: {
    nl: [
      '<strong>Winning van The Sound maakt zijn naam waar.</strong> Het klom jarenlang gestaag en ging nu van #3 naar #1. In 2012 stond het nog op #240.',
      '<strong>Fontaines D.C. rukte op.</strong> Boys In The Better Land ging van #13 naar #2 en In The Modern World kwam nieuw binnen op #7. In totaal ging de band van acht naar twaalf nummers. Starburster begon op #186, maar dat zou niet lang duren.',
      '<strong>Ruimte voor nieuw werk en voor vrouwen.</strong> Vijftig nummers kwamen uit 2024 zelf, het hoogste aantal sinds 2018. Nothing Matters van The Last Dinner Party kwam binnen op #80. Het aantal nummers met vrouwelijke zang ging van 250 naar 294.',
    ],
    en: [
      '<strong>Winning by The Sound lives up to its name.</strong> It had been climbing steadily for years and now went from #3 to #1. In 2012 it was still at #240.',
      '<strong>Fontaines D.C. moved up.</strong> Boys In The Better Land went from #13 to #2 and In The Modern World came in at #7. In total, the band went from eight songs to twelve. Starburster started at #186, but that wouldn’t last long.',
      '<strong>Room for new work and for women.</strong> Fifty songs came from 2024 itself, the highest number since 2018. Nothing Matters by The Last Dinner Party came in at #80. The number of songs with female vocals went from 250 to 294.',
    ],
  },
  2025: {
    nl: [
      '<strong>De eerste Nederlandse winnaar.</strong> Palomine van Bettie Serveert ging van #3 naar #1, ruim dertig jaar nadat het nummer uitkwam. Taillights Fade van Buffalo Tom werd tweede en Pictures Of You van The Cure steeg van #13 naar #3.',
      '<strong>Starburster kwam eraan.</strong> Het nummer van Fontaines D.C. sprong van #186 naar #4. Ook A Solitary Reign van het Belgische Amenra klom hard, van #82 naar #6. Het hoogste nieuwe nummer was Berghain van Rosalía (#35).',
      '<strong>Afscheid van D’Angelo en Ozzy Osbourne.</strong> D’Angelo overleed in oktober, en Untitled (How Does It Feel) werd de grootste stijger: van #1936 naar #233. Ozzy Osbourne overleed in juli. Crazy Train keerde terug op #273 en War Pigs van Black Sabbath ging van #49 naar #24.',
    ],
    en: [
      '<strong>The first Dutch winner.</strong> Palomine by Bettie Serveert went from #3 to #1, more than thirty years after the song came out. Taillights Fade by Buffalo Tom came second and Pictures Of You by The Cure climbed from #13 to #3.',
      '<strong>Starburster was on its way.</strong> The Fontaines D.C. song jumped from #186 to #4. A Solitary Reign by the Belgian band Amenra climbed fast too, from #82 to #6. The highest new song was Berghain by Rosalía (#35).',
      '<strong>Goodbye to D’Angelo and Ozzy Osbourne.</strong> D’Angelo died in October, and Untitled (How Does It Feel) became the biggest climber: from #1936 to #233. Ozzy Osbourne died in July. Crazy Train returned at #273 and War Pigs by Black Sabbath went from #49 to #24.',
    ],
  },
  2026: {
    nl: [
      '<strong>Het werd het jaar van Fontaines D.C.</strong> Starburster kwam in 2024 binnen op #186, klom naar #4 en is nu de nieuwe nummer 1. Boys In The Better Land staat op #2. Niet eerder stond één artiest op de eerste twee plaatsen. Met I Love You op #7 heeft de band er drie in de top 10.',
      '<strong>Ierland deed het sowieso goed.</strong> Met 50 nummers staan er meer Ierse nummers in de lijst dan ooit. De grootste stijger is ook Iers: Falling Slowly van The Swell Season, van #1782 naar #178. Onder de hoogste nieuwe nummers staan Madra Salach (#143) en Bleech 9:3 (#163).',
      '<strong>Verder is de lijst trouwer dan ooit.</strong> 1.586 nummers stonden er vorig jaar ook al in, het hoogste aantal tot nu toe. Er kwamen maar 112 nieuwe nummers bij, het laagste aantal ooit. De hoogste daarvan is Fabienk van Angine de Poitrine (#36).',
    ],
    en: [
      '<strong>It was the year of Fontaines D.C.</strong> Starburster entered at #186 in 2024, climbed to #4 and is now the new number 1. Boys In The Better Land is at #2. Never before did one artist hold the first two places. With I Love You at #7, the band has three songs in the top 10.',
      '<strong>Ireland did well all round.</strong> With 50 songs, there are more Irish songs in the list than ever. The biggest climber is Irish too: Falling Slowly by The Swell Season, from #1782 to #178. Madra Salach (#143) and Bleech 9:3 (#163) are among the highest new songs.',
      '<strong>Apart from that, the list is more loyal than ever.</strong> 1,586 songs were also in last year\'s list, the highest number so far. Only 112 new songs came in, the lowest number ever. The highest of those is Fabienk by Angine de Poitrine (#36).',
    ],
  },
};
// Home page card: the written story, plus records and drop-outs taken from the data.
const STORY_YEARS = YEARS.filter(y=> YEAR_STORY[y] && yearBefore(y));
function yearStoryCard(y){
  const story = YEAR_STORY[y][LANG], y0 = yearBefore(y);
  const uniq = (f)=> [...new Set(SONGS.map(f))].filter(Boolean);
  // largest group that has more songs than in any earlier edition
  const record = (keys, f)=> yearStats(keys, f, 500, y).filter(x=> hasRecords(y) && x.n>x.max && x.n>=10).sort((a,b)=> b.n-a.n)[0];
  const tile = (tab, x, label)=> x? kpiTile(tab, `<div class="num">${fmtNum(x.n)}</div><div class="label">${esc(label(x.g))}</div><div class="sub">${t('ysBefore', fmtNum(x.max))}</div>`, y) : '';
  let records = '';
  if(typeof SNOB_GENRES!=='undefined') records += tile('genres', record(Object.keys(GENRE_NAMES), s=> artistGenre(s.a)), g=> t('ysGenre', genreName(g)));
  if(hasMeta()){
    const lang = record(uniq(songLang).filter(l=> l!=='en'), songLang);
    records = tile('zang', record(['f'], songVoice), ()=> t('ysFemale')) + records
      + (lang? tile('herkomst', lang, l=> t('ysLang', langName(l))) : tile('herkomst', record(uniq(s=> metaOf(s.a).c), s=> metaOf(s.a).c), c=> t('ysLand', regionName(c))));
  }
  const decadeOf = (s)=> s.y? Math.floor(s.y/10)*10 : null;
  records += tile('decennia', record(uniq(decadeOf), decadeOf), d=> t('ysDecade', d));
  const out = SONGS.filter(s=> posIn(s,y0)!==null && posIn(s,y)===null).sort((a,b)=> posIn(a,y0)-posIn(b,y0));
  const toTop2000 = out.filter(s=> codeIn(s,y)==='T');
  const gone = [];
  if(y>=2019 && out[0] && posIn(out[0],y0)===1) gone.push(t('ysGoneWin', esc(out[0].a), esc(out[0].t)));
  if(toTop2000.length) gone.push(t('ysGoneT', toTop2000.length, esc(toTop2000[0].a), esc(toTop2000[0].t)));
  return `<div class="card has-icon year-card year-story">${YEAR_ICON}
      ${yearHead(t('ysTitle', oldYear(y)), y, STORY_YEARS)}
      <div class="year-story-text">${story.map(x=> `<p>${x}</p>`).join('')}</div>
      ${records? `<div class="fh-label mono">${t('ysRecords', oldYear(y))}</div><div class="kpi-grid">${records}</div>` : ''}
      ${gone.length? `<p class="year-story-gone">${t('ysGone')} ${gone.join(t('ysAnd'))}.</p>` : ''}
    </div>`;
}
function renderOverzicht(){
  const panel = document.getElementById('panel-overzicht');

  const totalSongs = SONGS.length;
  const all14 = SONGS.filter(s=> chartedYearsList(s).length === YEARS.length);
  const artistCounts = new Map();
  SONGS.forEach(s=>{ const k=s.a.trim().toLowerCase(); artistCounts.set(k, (artistCounts.get(k)||0)+1); });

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

  const newThisYear = newcomersPerYear().at(-1);

  // highest new entry: best-placed song in the current list that never charted before
  const topNew = SONGS.filter(s=> isNum(posIn(s,CUR_YEAR)) && !YEARS.some(yy=> yy < CUR_YEAR && isNum(posIn(s,yy))))
    .sort((a,b)=> posIn(a,CUR_YEAR)-posIn(b,CUR_YEAR))[0];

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
  const top10 = SONGS.filter(s=> isNum(posIn(s,CUR_YEAR))).sort((a,b)=> posIn(a,CUR_YEAR)-posIn(b,CUR_YEAR)).slice(0,10);

  // release year with the most songs
  const releaseYearCounts = new Map();
  SONGS.forEach(s=>{ if(s.y){ releaseYearCounts.set(s.y, (releaseYearCounts.get(s.y)||0)+1); } });
  let topReleaseYear = null;
  releaseYearCounts.forEach((count, year)=>{ if(!topReleaseYear || count > topReleaseYear.count){ topReleaseYear = {year, count}; } });

  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('ovKicker')}</span>
      <h2>${t('ovTitle')}</h2>
      <p>${t('ovIntro', YEARS[0], CUR_YEAR)}</p>
    </div>
    <h3 class="kpi-group-title"><span>${t('ovThisYear', CUR_YEAR)}</span></h3>
    <div class="kpi-grid kpi-grid-5">
      ${kpiTile('nieuw', `<div class="num">${fmtNum(newThisYear)}</div><div class="label">${t('kpiNew', CUR_YEAR)}</div>`)}
      ${topNew ? kpiTile('nieuw', `<div class="num"><small>#</small>${posIn(topNew,CUR_YEAR)}</div><div class="label">${t('kpiTopNew', CUR_YEAR)}</div><div class="sub">${esc(songLabel(topNew))}</div>`) : ''}
      ${rockTile()}
      ${metaTiles()}
    </div>
    <h3 class="kpi-group-title"><span>${t('ovAllYears', YEARS.length)}</span></h3>
    <div class="kpi-grid kpi-grid-5">
      ${kpiTile('zoeken', `<div class="num">${fmtNum(totalSongs)}</div><div class="label">${t('kpiUnique')}</div><div class="sub">${YEARS[0]} &ndash; ${CUR_YEAR}</div>`)}
      ${kpiTile('artiesten', `<div class="num">${fmtNum(artistCounts.size)}</div><div class="label">${t('kpiArtists')}</div>`)}
      ${kpiTile('halloffame', `<div class="num">${fmtNum(all14.length)}</div><div class="label">${t('kpiAllYears', YEARS.length)}</div>`)}
      ${kpiTile('halloffame', `<div class="num">${recordCount}<small> ${t('yrsShort')}</small></div><div class="label">${t('kpiRecord')}</div><div class="sub">${esc(songLabel(recordHolder))}${all14.length>1 ? t('andMore', all14.length-1) : ''}</div>`)}
      ${topReleaseYear ? kpiTile('decennia', `<div class="num">${topReleaseYear.year}</div><div class="label">${t('kpiTopRelease')}</div><div class="sub">${t('nSongs', fmtNum(topReleaseYear.count))}</div>`) : ''}
    </div>

    ${STORY_YEARS.length? yearCard('overzicht', yearStoryCard, STORY_YEARS) : ''}

    <div class="card has-icon"><img class="card-icon" src="assets/icon-verloop.png" alt="">
      <h3>${t('turnoverTitle')} <span class="tag">${t('turnoverTag')}</span></h3>
      <div style="position:relative;height:clamp(240px,30vw,340px);"><canvas id="turnoverChart"></canvas></div>
      <p class="card-note" style="margin:12px 0 0;">${t('nwSummary', CUR_YEAR, newThisYear, returnersPerYear().at(-1))}</p>
      <button type="button" class="card-more" data-goto="nieuw">${t('nwHomeAll')}</button>
    </div>

    <div class="grid-2">
      <div class="card has-icon"><img class="card-icon" src="assets/icon-hof.png" alt="">
        <h3>${t('tabHallOfFame')} <span class="tag">${t('hofHomeTag', all14.length, YEARS.length)}</span></h3>
        <table class="hof-home">
          <tbody>
          ${[...all14].sort((a,b)=> (currentRank(a)?.pos ?? 9999) - (currentRank(b)?.pos ?? 9999)).slice(0,10).map(s=>
            `<tr><td class="rank">${posIn(s,CUR_YEAR) ?? '—'}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td><td class="mono">${s.y ?? '—'}</td>${addBtnHtml(s.id)}</tr>`).join('')}
          </tbody>
        </table>
        <button type="button" class="card-more" data-goto="halloffame">${t('hofHomeAll', all14.length)}</button>
      </div>
      <div class="card has-icon"><img class="card-icon" src="assets/icon-top10.png" alt="">
        <h3>${t('top5Title')} <span class="tag">${CUR_YEAR}</span></h3>
        <table>
          <tbody>
          ${top10.map(s=> `<tr><td class="rank">${posIn(s,CUR_YEAR)}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td><td class="mono">${s.y ?? '—'}</td>${addBtnHtml(s.id)}</tr>`).join('')}
          </tbody>
        </table>
        <button type="button" class="card-more" data-goto="jaaroverzicht">${t('top10All')}</button>
      </div>
    </div>

    <div class="grid-2">
      <div class="card has-icon"><img class="card-icon" src="assets/icon-debuut.png" alt="">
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
      <div class="card has-icon"><img class="card-icon" src="assets/icon-stijger.png" alt="">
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
  drawTurnoverChart();
}

/* ============ 2. ZOEKEN & VERGELIJK ============ */
// The compare page opens with the current top 5 (checkbox "Top 5 van <jaar>"). A "+" elsewhere
// replaces that default selection, so there is room for the songs you pick yourself.
const top5Ids = ()=> SONGS.filter(s=> isNum(posIn(s,CUR_YEAR))).sort((a,b)=> posIn(a,CUR_YEAR)-posIn(b,CUR_YEAR)).slice(0,5).map(s=> s.id);
let top5On = true;
let compareList = top5Ids();
function setTop5(on){
  top5On = on;
  const ids = top5Ids();
  if(on){
    const add = ids.filter(id=> !compareList.includes(id)).slice(0, MAX_COMPARE - compareList.length);
    compareList = [...add, ...compareList];
  } else {
    compareList = compareList.filter(id=> !ids.includes(id));
  }
  const cb = document.getElementById('top5Toggle');
  if(cb) cb.checked = on;
  renderChips(); renderCompareChart();
}
function renderZoeken(){
  const panel = document.getElementById('panel-zoeken');
  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('zkKicker')}</span>
      <h2 class="h2-icon">${t('zkTitle')} ${headIcon('zoeken','')}</h2>
      <p>${t('zkIntro')}</p>
    </div>
    <div class="card">
      <div class="controls">
        <div class="search-box">
          <input type="text" id="searchInput" placeholder="${esc(t('zkPlaceholder'))}" autocomplete="off">
          <div class="search-results" id="searchResults"></div>
        </div>
        <label class="top5-toggle"><input type="checkbox" id="top5Toggle" ${top5On?'checked':''}><span>${t('zkTop5', CUR_YEAR)}</span></label>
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

  document.getElementById('top5Toggle').addEventListener('change', (e)=> setTop5(e.target.checked));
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
  if(clear) clear.addEventListener('click', ()=>{ compareList=[]; setTop5(false); });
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
// Small line chart of a song's position over all editions: higher = better, log scale so that
// 861 → 17 and 20 → 3 both read clearly. Gaps for years it was not listed; exact positions on hover.
function rankSparkSvg(song, w=150, h=30){
  const pos = YEARS.map(y=> posIn(song,y));
  const known = pos.filter(p=> p!==null);
  if(!known.length) return '';
  const lg = (p)=> Math.log10(p);
  const lo = lg(Math.min(...known)), hi = lg(Math.max(...known)), span = (hi-lo) || 1;
  const x = (i)=> (3 + i/(YEARS.length-1)*(w-6)).toFixed(1);
  const y = (p)=> (3 + (lg(p)-lo)/span*(h-6)).toFixed(1);
  const segs = []; let cur = [];
  pos.forEach((p,i)=>{ if(p===null){ if(cur.length) segs.push(cur); cur=[]; } else cur.push(`${x(i)},${y(p)}`); });
  if(cur.length) segs.push(cur);
  const li = pos.length-1, lastP = pos[li];
  const tip = YEARS.map((yr,i)=> `${yr}: ${pos[i] ?? '–'}`).join('\n');
  return `<svg class="rank-spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}" role="img" aria-label="${esc(tip.replace(/\n/g,', '))}"><title>${esc(tip)}</title>`
    + segs.map(sg=> sg.length>1? `<polyline points="${sg.join(' ')}" fill="none" stroke="#c80000" stroke-width="1.8" stroke-linejoin="round" stroke-linecap="round"/>` : `<circle cx="${sg[0].split(',')[0]}" cy="${sg[0].split(',')[1]}" r="1.6" fill="#c80000"/>`).join('')
    + (lastP!==null? `<circle cx="${x(li)}" cy="${y(lastP)}" r="3" fill="#c80000"/>` : '')
    + `</svg>`;
}
// One tile per edition with that year's #1 (Hall of Fame tab).
const CROWN_SVG = `<svg class="win-crown" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 18h18l-1.6-10-4.6 4.2L12 5l-2.8 7.2L4.6 8z" fill="currentColor"/><rect x="3" y="19.5" width="18" height="2" rx="1" fill="currentColor"/></svg>`;
function winnersCard(){
  const wins = YEARS.map(y=> ({y, s: SONGS.find(s=> posIn(s,y)===1)})).filter(w=> w.s);
  if(!wins.length) return '';
  return `
    <div class="card has-icon"><img class="card-icon" src="assets/icon-top10.png" alt="">
      <h3>${t('hofWinTitle', YEARS[0], CUR_YEAR)}</h3>
      <div class="win-grid">${wins.map(({y,s})=> `
        <div class="win-tile${y===CUR_YEAR?' win-cur':''}">
          <div class="win-head">${CROWN_SVG}<span class="win-year">${y}</span></div>
          <div class="artist-name">${esc(s.a)}</div>
          <div class="title-name">${esc(s.t)}</div>
        </div>`).join('')}
      </div>
    </div>`;
}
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
    ${winnersCard()}
    <div class="card has-icon"><img class="card-icon" src="assets/icon-hof.png" alt="">
      <h3>${t('hofCardTitle', YEARS.length)} <span class="tag">${t('nSongs', all14.length)}</span></h3>
      <div class="table-wrap hof-wrap">
        <table>
          <thead><tr><th>#${CUR_YEAR}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${t('thYear')}</th><th>${t('thTrend')}</th><th></th></tr></thead>
          <tbody>
          ${all14.map(s=>{
            const cr = currentRank(s);
            return `<tr><td class="rank">${cr?cr.pos:'—'}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td><td class="mono">${s.y??'—'}</td><td class="spark-col">${rankSparkSvg(s)}</td>${addBtnHtml(s.id)}</tr>`;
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
      <div class="card has-icon"><img class="card-icon" src="assets/icon-stijger.png" alt=""><h3>${t('stRisers')}</h3><div class="table-wrap" id="risersWrap"></div></div>
      <div class="card has-icon"><img class="card-icon" src="assets/icon-daler.png" alt=""><h3>${t('stFallers')}</h3><div class="table-wrap" id="fallersWrap"></div></div>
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
// Number of songs per edition that had never been listed before (from the 2nd edition on).
function newcomersPerYear(){
  return YEARS.slice(1).map(y=> SONGS.filter(s=> posIn(s,y)!==null && !YEARS.some(yy=> yy<y && isNum(posIn(s,yy)))).length);
}
// Songs back in the list after at least one edition away (charted before, not the year before).
function returnersPerYear(){
  return YEARS.slice(1).map(y=> SONGS.filter(s=> posIn(s,y)!==null && posIn(s,y-1)===null && YEARS.some(yy=> yy<y-1 && isNum(posIn(s,yy)))).length);
}
// Stacked bar: new vs returning songs per edition (home page).
function drawTurnoverChart(){
  const el = document.getElementById('turnoverChart'); if(!el) return;
  new Chart(el, {
    type:'bar',
    data:{ labels:YEARS.slice(1), datasets:[
      { label:t('nwLegNew'), data:newcomersPerYear(), backgroundColor:'#c80000', maxBarThickness:38 },
      { label:t('nwLegBack'), data:returnersPerYear(), backgroundColor:'#d8cfc0', maxBarThickness:38 }
    ]},
    options:{ maintainAspectRatio:false, locale:t('locale'),
      plugins:{ legend:{display:true, position:'bottom', labels:{boxWidth:12, font:{size:12}}},
        tooltip:{ mode:'index', intersect:false, callbacks:{ footer:(items)=> `${t('nwInTotal')}: ${items.reduce((a,i)=> a+i.raw, 0)}` } } },
      scales:{ y:{ stacked:true, grid:{color:'#eee6da'} }, x:{ stacked:true, grid:{display:false} } } }
  });
}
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
    <div class="card has-icon"><img class="card-icon" src="assets/icon-debuut.png" alt="">
      <h3>${t('nwCardTitle')} <span class="tag" id="newCount"></span></h3>
      <p class="card-note" id="turnoverSummary"></p>
      <div class="table-wrap" id="newcomersWrap"></div>
    </div>
    <div class="card has-icon"><img class="card-icon" src="assets/icon-debuut.png" alt="">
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
  const i = YEARS.slice(1).indexOf(y);
  document.getElementById('turnoverSummary').innerHTML = t('nwSummary', y, newcomersPerYear()[i], returnersPerYear()[i]);
  document.getElementById('newcomersWrap').innerHTML = `
    <table><thead><tr><th>#${y}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${t('thYear')}</th><th></th></tr></thead>
      <tbody>${newcomers.slice(0,100).map(({s,pos})=> `<tr><td class="rank">${pos}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td><td class="mono">${s.y??'—'}</td>${addBtnHtml(s.id)}</tr>`).join('') || `<tr><td colspan="5" style="color:#a19c8e;">${t('nwNone')}</td></tr>`}</tbody>
    </table>
    ${newcomers.length>100? `<p style="font-size:12px;color:#a19c8e;padding:8px;">${t('nwMore', newcomers.length-100)}</p>`:''}
  `;
}

/* ============ 5b. LIJSTVERLATERS ============ */
// Songs with a position in year y-1 and none in year y (codes T/K explain why some left).
// Songs that were ever #1 are left out (a winner can't return).
function leaversIn(y){
  const out = [];
  SONGS.forEach(s=>{
    const prev = posIn(s, y-1);
    if(prev===null || posIn(s,y)!==null) return;
    if(YEARS.some(yy=> yy<y && posIn(s,yy)===1)) return;   // ever a winner
    const back = YEARS.find(yy=> yy>y && posIn(s,yy)!==null) ?? null;
    out.push({s, prev, code: codeIn(s,y), back, year:y});
  });
  return out.sort((a,b)=> a.prev-b.prev);
}
function leaverNote(l){
  const parts = [];
  if(l.code==='T') parts.push(`<span class="move-new" title="${esc(t('joExTTitle'))}">${t('vlToT', l.year-1)}</span>`);
  else if(l.code==='K') parts.push(`<span class="move-new">${t('vlToK')}</span>`);
  if(l.back) parts.push(`<span class="mono" style="color:#a19c8e;">${t('vlBack', l.back)}</span>`);
  return parts.join(' ');
}
// One line per song: "every year since 2014, highest #560 (2016)" / "since 2020, climbing to #324 (2025)".
function top2000Summary(t2, lastList){
  const f = t2[0][0], l = t2.at(-1)[0], n = t2.length;
  const best = t2.reduce((a,b)=> b[1] < a[1] ? b : a);
  const span = (l-f+1===n) ? (l===lastList ? t('vwEvery', f) : t('vwSpan', f, l)) : t('vwTimes', n, f, l);
  const climbing = n>=3 && best[0]===l && t2.every((x,i)=> i===0 || x[1] < t2[i-1][1]);
  return `${span}, ${climbing ? t('vwClimb', best[1], best[0]) : t('vwBest', best[1], best[0])}`;
}
// Snob 2000 winners that later made the Top 2000 (positions from js/top2000.js).
function winnersTop2000Card(){
  if(typeof SNOB_TOP2000==='undefined') return '';
  const winners = SONGS.map(s=> ({s, won: YEARS.filter(y=> posIn(s,y)===1)})).filter(w=> w.won.length);
  const rows = winners.filter(w=> SNOB_TOP2000[w.s.id]).sort((a,b)=> a.won[0]-b.won[0]);
  if(!rows.length) return '';
  const ty = SNOB_TOP2000_YEARS;
  return `
    <div class="card has-icon"><img class="card-icon" src="assets/icon-hof.png" alt="">
      <h3>${t('vwTitle')} <span class="tag">${t('vwTag', rows.length, winners.length)}</span></h3>
      <p class="card-note">${t('vwNote')}</p>
      <div class="table-wrap" style="max-height:none;">
        <table><thead><tr><th>${t('vwThWon')}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${t('vwThT2k')}</th><th></th></tr></thead>
          <tbody>${rows.map(({s,won})=>{
            const t2 = Object.entries(SNOB_TOP2000[s.id]).map(([y,p])=> [+y,p]);
            return `<tr><td class="mono">${won.join(', ')}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td>
              <td title="${t2.map(([y,p])=> `${y}: #${p}`).join(' · ')}">${top2000Summary(t2, ty.at(-1))}</td>${addBtnHtml(s.id)}</tr>`;
          }).join('')}</tbody>
        </table>
      </div>
    </div>`;
}
function renderVerlaters(){
  const panel = document.getElementById('panel-verlaters');
  const years = YEARS.slice(1);
  const all = years.flatMap(y=> leaversIn(y).map(l=> ({...l, year:y})));
  const top = [...all].sort((a,b)=> a.prev-b.prev).slice(0,15);
  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('vlKicker')}</span>
      <h2>${t('vlTitle')}</h2>
      <p>${t('vlIntro')}</p>
    </div>
    <div class="card has-icon"><img class="card-icon" src="assets/icon-verloop.png" alt="">
      <h3>${t('vlChartTitle')} <span class="tag">${t('vlChartTag')}</span></h3>
      <div style="position:relative;height:clamp(240px,30vw,340px);"><canvas id="leaversChart"></canvas></div>
    </div>
    ${winnersTop2000Card()}
    <div class="controls">
      <label class="mono" style="font-size:12px;color:#8a8578;">${t('labelEdition')}</label>
      <select id="yearSelectLeave">${[...years].reverse().map(y=> `<option value="${y}" ${y===CUR_YEAR?'selected':''}>${y}</option>`).join('')}</select>
    </div>
    <div class="card has-icon"><img class="card-icon" src="assets/icon-verlater.png" alt="">
      <h3>${t('vlCardTitle')} <span class="tag" id="leaveCount"></span></h3>
      <p class="card-note">${t('vlTopNote')}</p>
      <div class="table-wrap" id="leaversWrap"></div>
    </div>
    <div class="card has-icon"><img class="card-icon" src="assets/icon-verlater.png" alt="">
      <h3>${t('vlTopTitle')} <span class="tag">${t('vlTopTag')}</span></h3>
      <p class="card-note">${t('vlTopNote')}</p>
      <div class="table-wrap">
        <table><thead><tr><th>${t('vlThLast')}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${t('thEdition')}</th><th></th><th></th></tr></thead>
          <tbody>${top.map(l=> `<tr><td class="rank">#${l.prev}</td><td class="artist-name">${esc(l.s.a)}</td><td class="title-name">${esc(l.s.t)}</td><td class="mono">${l.year-1}</td><td class="move-col">${leaverNote(l)}</td>${addBtnHtml(l.s.id)}</tr>`).join('')}</tbody>
        </table>
      </div>
    </div>
  `;
  new Chart(document.getElementById('leaversChart'), {
    type:'bar',
    data:{ labels:years, datasets:[{ label:t('tabVerlaters'), data:years.map(y=> leaversIn(y).length), backgroundColor:'#c80000', borderRadius:4, maxBarThickness:38 }]},
    options:{ maintainAspectRatio:false, locale:t('locale'), plugins:{legend:{display:false}}, scales:{ y:{ grid:{color:'#eee6da'} }, x:{grid:{display:false}} } }
  });
  document.getElementById('yearSelectLeave').addEventListener('change', drawLeavers);
  drawLeavers();
}
function drawLeavers(){
  const y = parseInt(document.getElementById('yearSelectLeave').value);
  const list = leaversIn(y);
  document.getElementById('leaveCount').textContent = t('vlCount', list.length, y);
  document.getElementById('leaversWrap').innerHTML = `
    <table><thead><tr><th>#${y-1}</th><th>${t('thArtist')}</th><th>${t('thTitle')}</th><th>${t('thYear')}</th><th></th><th></th></tr></thead>
      <tbody>${list.slice(0,100).map(l=> `<tr><td class="rank">${l.prev}</td><td class="artist-name">${esc(l.s.a)}</td><td class="title-name">${esc(l.s.t)}</td><td class="mono">${l.s.y??'—'}</td><td class="move-col">${leaverNote(l)}</td>${addBtnHtml(l.s.id)}</tr>`).join('') || `<tr><td colspan="6" style="color:#a19c8e;">${t('vlNone')}</td></tr>`}</tbody>
    </table>
    ${list.length>100? `<p style="font-size:12px;color:#a19c8e;padding:8px;">${t('vlMore', list.length-100)}</p>`:''}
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
      <h2 class="h2-icon">${t('arTitle')} ${headIcon('artiesten','')}</h2>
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
  // ties: the other two columns (songs, years, current year), then name
  const keys = [sortKey, ...['songCount','yearCount','curSongs'].filter(k=> k!==sortKey)];
  const sorted = [...arr].sort((a,b)=>{
    for(const k of keys){ if(b[k]!==a[k]) return b[k]-a[k]; }
    return a.name.localeCompare(b.name, t('locale'));
  }).slice(0,40);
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
// "What happened per decade" card: this edition compared with the one before.
function decadeHighlightsCard(y){
  const y0 = yearBefore(y);
  if(!y0) return '';
  const decadeOf = (s)=> s.y? Math.floor(s.y/10)*10 : null;
  const uniq = (f)=> [...new Set(SONGS.map(f))].filter(Boolean);
  const decades = yearStats(uniq(decadeOf), decadeOf, 100, y);
  const years = yearStats(uniq(s=> s.y), s=> s.y, 100, y);
  const noYear = (yr)=> SONGS.filter(s=> !s.y && posIn(s,yr)!==null).length;
  const inYear = (yr)=> SONGS.filter(s=> s.y && posIn(s,yr)!==null);
  const age = (yr)=>{ const l = inYear(yr); return l.reduce((n,s)=> n + yr-s.y, 0)/l.length; };
  const own = (yr)=> inYear(yr).filter(s=> s.y===yr).sort((a,b)=> posIn(a,yr)-posIn(b,yr));
  const by = (list, f)=> [...list].sort((a,b)=> f(b)-f(a));
  const gain = (x)=> x.n-x.n0, gainTop = (x)=> x.top-x.top0;
  const row = (x, sub, note)=> hlRow(x.g%10===0 && decades.includes(x)? x.g+'s' : String(x.g), null, sub, note);
  const change = (x)=> `${t('ghSongs', x.n0, x.n)} ${hlMove(gain(x), Math.abs(gain(x)))}`;
  const changeTop = (x)=> `${t('ghSongs', x.top0, x.top)} ${hlMove(gainTop(x), Math.abs(gainTop(x)))}`;
  const ends = (list, f)=>{ const r = by(list, f); return [...r.slice(0,1).filter(x=> f(x)>0), ...r.slice(-1).filter(x=> f(x)<0)]; };
  const flow = (x)=> esc(t('ghFlow', x.fresh.length, x.back, x.left.length));
  const win = by(decades, gain)[0], lose = by(decades, gain).at(-1);
  const most = by(years, x=> x.n)[0], ownNow = own(y);
  // the edition's own year always starts from zero, so it would always win
  const yearEnds = ends(years.filter(x=> x.g<y), gain);
  return `<div class="card has-icon year-card">${YEAR_ICON}
      ${yearHead(t('dhTitle', oldYear(y)), y)}
      <p class="fh-intro">${t('dhIntro', fmtPct(age(y0)), fmtPct(age(y)), y0, y)}</p>
      <div class="fh-grid">
        ${hlTile(t('ghWin'), gain(win)>0? row(win, change(win), flow(win)) : '')}
        ${hlTile(t('ghLose'), gain(lose)<0? row(lose, change(lose), `${flow(lose)}<br>${hlSongLine(t('ghLeft'), lose.left[0], lose.left[0]? t('fhWas', posIn(lose.left[0],y0), y0) : '')}`) : '')}
        ${hlTile(t('ghRecord', oldYear(y)), by(decades, x=> x.n).filter(x=> hasRecords(y) && x.n>x.max && x.n>=10).slice(0,2).map(x=> row(x, t('ghRecordSub', x.n, x.max))).join(''))}
        ${hlTile(t('dhTop'), ends(decades, gainTop).map(x=> row(x, changeTop(x))).join(''))}
        ${hlTile(t('dhYears'), yearEnds.map(x=> row(x, change(x))).join('') + `<p>${esc(t('dhMost', most.g, most.n))}</p>`)}
        ${hlTile(t('dhOwn', y), ownNow.length? `<div class="fh-song"><small class="mono">${t('dhOwnSub', ownNow.length, own(y0).length, y0)}</small></div>${ownNow.slice(0,2).map(s=> hlSong(s, `#${posIn(s,y)}`)).join('')}` : '')}
        ${hlTile(t('dhNew'), `<div class="fh-row">${decades.filter(x=> x.fresh.length).sort((a,b)=> posIn(a.fresh[0],y)-posIn(b.fresh[0],y)).slice(0,5).map(x=> hlSong(x.fresh[0], `#${posIn(x.fresh[0],y)} · ${x.g}s`)).join('')}</div>`, true)}
      </div>
      ${Math.max(noYear(y0), noYear(y))>=20? `<p class="genre-note">${t('dhMissing', noYear(y0), y0, noYear(y), y)}</p>` : ''}
    </div>`;
}
function renderDecennia(){
  const panel = document.getElementById('panel-decennia');
  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('dcKicker')}</span>
      <h2 class="h2-icon">${t('dcTitle')} ${headIcon('jaartallen','')}</h2>
      <p>${t('dcIntro')}</p>
    </div>
    ${yearCard('decennia', decadeHighlightsCard)}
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

  document.getElementById('unknownNote').textContent = unknown? t('dcUnknown', unknown, (unknown/pool.length*100).toFixed(0), pool.length) : '';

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
        <option value="10">Top 10</option>
        <option value="25">Top 25</option>
        <option value="50">Top 50</option>
        <option value="100" selected>Top 100</option>
        <option value="2000">${t('joFull')}</option>
      </select>
      <label class="mono" for="yFilter" style="font-size:12px;color:#8a8578;margin-left:14px;">${t('joFilter')}</label>
      <input type="text" id="yFilter" placeholder="${esc(t('joFilterPh'))}" autocomplete="off" style="flex:1 1 220px;max-width:340px;">
      <span class="mono" id="yFilterCount" style="font-size:12px;color:#8a8578;"></span>
    </div>
    <div class="card">
      <div class="table-wrap" id="yearWrap"></div>
    </div>
  `;
  document.getElementById('ySel').addEventListener('change', drawYearOverview);
  document.getElementById('nSel').addEventListener('change', drawYearOverview);
  document.getElementById('yFilter').addEventListener('input', drawYearOverview);
  drawYearOverview();
}
// Case-, accent- and apostrophe-insensitive text for filtering ("Sinead" finds "Sinéad O’Connor").
const foldText = (s)=> String(s).normalize('NFD').replace(/[\u0300-\u036f]/g,'').replace(/[’‘`´]/g,"'").toLowerCase();
function drawYearOverview(){
  const y = parseInt(document.getElementById('ySel').value);
  const n = parseInt(document.getElementById('nSel').value);
  const q = foldText(document.getElementById('yFilter').value.trim());
  const hasPrev = YEARS.includes(y-1);
  let ranked = SONGS.filter(s=> isNum(posIn(s,y))).sort((a,b)=> posIn(a,y)-posIn(b,y));
  // A search looks through the whole list of that year; without one, show the chosen top N.
  ranked = q ? ranked.filter(s=> foldText(s.a+' '+s.t).includes(q)) : ranked.slice(0,n);
  document.getElementById('nSel').disabled = !!q;
  document.getElementById('yFilterCount').textContent = q ? t('joFilterCount', ranked.length, y) : '';
  if(q && !ranked.length){
    document.getElementById('yearWrap').innerHTML = `<div class="empty-hint">${esc(t('joNoMatch', y))}</div>`;
    return;
  }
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
            moveHtml = `<span class="${cls}">${arrow} ${Math.abs(d)}</span> <span class="mono move-was" title="${esc(t('was', prevPos))}">#${prevPos}</span>`;
          } else if(prevCode==='T'){ moveHtml = `<span class="move-new" title="${esc(t('joExTTitle'))}">EX-T</span>`; }
          else if(prevCode==='K'){ moveHtml = `<span class="move-new" title="${esc(t('joShortlistTitle'))}">${t('joShortlist')}</span>`; }
          else { moveHtml = `<span class="move-new">${t('joNew')}</span>`; }
        }
        return `<tr><td class="rank">${pos}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td><td class="mono">${s.y??'—'}</td><td class="move-col">${moveHtml}</td>${addBtnHtml(s.id)}</tr>`;
      }).join('')}</tbody>
    </table>`;
}

/* ============ GENRES ============ */
// Raw MusicBrainz tags per artist (js/genres.js, from scripts/enrich_genres.py) are bucketed
// into main genres. Each artist gets ONE main genre, so every edition's counts add up to its
// list size. Rules are [keyword, genre] pairs checked in this order — specific before generic,
// so "post-punk revival" is Post-punk (not Punk) and "blues rock" is Classic rock (not Blues).
const GENRE_NAMES = {
  indie:   {nl:'Indie & alternative', en:'Indie & alternative'},
  classic: {nl:'Classic rock',        en:'Classic rock'},
  postpunk:{nl:'Post-punk & new wave',en:'Post-punk & new wave'},
  prog:    {nl:'Prog & art rock',     en:'Prog & art rock'},
  folk:    {nl:'Singer-songwriter & folk', en:'Singer-songwriter & folk'},
  grunge:  {nl:'Grunge',              en:'Grunge'},
  metal:   {nl:'Metal',               en:'Metal'},
  punk:    {nl:'Punk & garage',       en:'Punk & garage'},
  electronic:{nl:'Elektronisch',      en:'Electronic'},
  pop:     {nl:'Pop',                 en:'Pop'},
  soul:    {nl:'Soul, blues & jazz',  en:'Soul, blues & jazz'},
  hiphop:  {nl:'Hiphop',              en:'Hip-hop'},
};
const GENRE_RULES = [
  // checked first: compound tags that would otherwise hit a broader rule below
  ['hip hop','hiphop'], ['hip-hop','hiphop'], ['hiphop','hiphop'], ['nederhop','hiphop'], ['nederrap','hiphop'],
  ['dance-punk','indie'], ['post-punk revival','indie'], ['alternative dance','indie'], ['power pop','indie'],
  ['psychedelic pop','classic'], ['merseybeat','classic'], ['british invasion','classic'],
  ['metal','metal'], ['neue deutsche h','metal'], ['stoner','metal'], ['sludge','metal'],
  ['grunge','grunge'],
  ['post-punk','postpunk'], ['new wave','postpunk'], ['gothic','postpunk'], ['darkwave','postpunk'], ['coldwave','postpunk'],
  ['synth-pop','postpunk'], ['synthpop','postpunk'], ['new romantic','postpunk'],
  ['blues rock','classic'], ['heartland','classic'], ['glam','classic'], ['hard rock','classic'], ['southern rock','classic'],
  ['classic rock','classic'], ['rock and roll','classic'], ['rock & roll','classic'], ['roots rock','classic'],
  ['punk','punk'], ['hardcore','punk'], ['garage','punk'], ['emo','punk'],
  ['progressive','prog'], ['art rock','prog'], ['psychedelic','prog'], ['space rock','prog'], ['krautrock','prog'],
  ['post-rock','prog'], ['symphonic rock','prog'], ['experimental','prog'], ['avant-garde','prog'],
  ['singer-songwriter','folk'], ['singer/songwriter','folk'], ['folk','folk'], ['americana','folk'], ['country','folk'], ['bluegrass','folk'],
  ['trip hop','electronic'], ['electronic','electronic'], ['electronica','electronic'], ['industrial','electronic'], ['downtempo','electronic'],
  ['ambient','electronic'], ['techno','electronic'], ['house','electronic'], ['idm','electronic'], ['dance','electronic'], ['big beat','electronic'],
  ['soul','soul'], ['r&b','soul'], ['rhythm and blues','soul'], ['funk','soul'], ['blues','soul'], ['jazz','soul'], ['reggae','soul'], ['gospel','soul'],
  ['indie','indie'], ['alternative','indie'], ['britpop','indie'], ['shoegaze','indie'], ['dream pop','indie'], ['jangle','indie'], ['college rock','indie'], ['noise pop','indie'], ['noise rock','indie'],
  ['pop','pop'],
  ['rock','classic'],
];
// Tags so generic they only decide when nothing more specific is among an artist's top tags.
const GENERIC_TAGS = new Set(['rock','pop rock','alternative rock','pop']);
const genreOfTag = (tag)=>{ const tg = tag.toLowerCase(); if(/\brap\b/.test(tg)) return 'hiphop'; const r = GENRE_RULES.find(([kw])=> tg.includes(kw)); return r? r[1] : null; };
const artistGenreCache = new Map();
function artistGenre(artist){
  if(artistGenreCache.has(artist)) return artistGenreCache.get(artist);
  const fix = typeof SNOB_GENRE_FIX!=='undefined' && SNOB_GENRE_FIX[artist];
  if(fix && GENRE_NAMES[fix]){ artistGenreCache.set(artist, fix); return fix; }
  const tags = (typeof SNOB_GENRES!=='undefined' && SNOB_GENRES[artist]) || [];
  const top = tags.slice(0, 6);
  const pickFrom = (list)=>{ for(const tg of list){ const g = genreOfTag(tg); if(g) return g; } return null; };
  const g = pickFrom(top.filter(tg=> !GENERIC_TAGS.has(tg.toLowerCase()))) ?? pickFrom(top);
  artistGenreCache.set(artist, g);
  return g;
}
const genreName = (g)=> g? GENRE_NAMES[g][LANG] : t('gnUnknown');
// Main genres that together make up "rock" (the rest — folk, electronic, pop, soul — is non-rock).
const ROCK_FAMILY = new Set(['indie','classic','postpunk','prog','grunge','metal','punk']);
const ROCK_COLOR = '#c80000';
// Rock share (%) of the songs with a known genre, per edition — used by the Genres tab and the Overview tile.
// Overview tile that opens another tab when clicked.
function kpiTile(tab, inner, year){
  const name = t(TABS.find(x=> x.id===tab).key);
  return `<button type="button" class="kpi kpi-link" data-goto="${tab}" ${year? `data-goto-year="${year}"` : ''} title="${esc(t('kpiGoto', name))}" aria-label="${esc(t('kpiGoto', name))}">${inner}</button>`;
}
function rockTile(){
  if(typeof SNOB_GENRES==='undefined') return '';
  const r = rockShareByYear();
  return kpiTile('genres', `<div class="num">${Math.round(r.at(-1))}<small>%</small></div>
    <div class="label">${t('kpiRock', CUR_YEAR)}</div><div class="sub">${t('kpiRockSub', Math.round(r[0]), YEARS[0])}</div>`);
}
// Overview tiles from js/artists.js: female vocals and music from outside the US/UK.
// Same counting as the Wie zingt / Herkomst tabs: share of the songs where it is known.
function metaTiles(){
  if(!hasMeta()) return '';
  const female = countByYear(s=> songVoice(s)).share.f ?? YEARS.map(()=>0);
  const C = countByYear(s=> metaOf(s.a).c ?? null);
  const notUsUk = YEARS.map((_,yi)=> 100 - (C.share.US?.[yi] ?? 0) - (C.share.GB?.[yi] ?? 0));
  const tile = (tab, arr, key)=> kpiTile(tab, `<div class="num">${Math.round(arr.at(-1))}<small>%</small></div>
    <div class="label">${t(key, CUR_YEAR)}</div><div class="sub">${t('kpiRockSub', Math.round(arr[0]), YEARS[0])}</div>`);
  return tile('zang', female, 'kpiFemale') + tile('herkomst', notUsUk, 'kpiNotUsUk');
}
document.addEventListener('click', (e)=>{ const b = e.target.closest('[data-goto]'); if(!b) return;
  const id = b.dataset.goto, year = Number(b.dataset.gotoYear), card = yearCards[id];
  if(year && card){ card.year = year; document.querySelector(`[data-year-card="${id}"]`).innerHTML = card.draw(year); }
  else if(year) yearCards[id] = { year };
  activate(id); });
function rockShareByYear(){
  return YEARS.map(y=>{
    let rock = 0, known = 0;
    SONGS.forEach(s=>{ if(!isNum(posIn(s,y))) return; const g = artistGenre(s.a); if(!g) return; known++; if(ROCK_FAMILY.has(g)) rock++; });
    return known? rock/known*100 : 0;
  });
}
function textOn(hex){ const n = parseInt(hex.slice(1),16); const l = (0.299*(n>>16) + 0.587*(n>>8&255) + 0.114*(n&255)); return l > 150 ? '#0c0c0d' : '#fff'; }
// Narrow screens (phones): no labels beside the line chart (legend below instead), fewer table columns.
const NARROW_MQ = window.matchMedia('(max-width: 640px)');
NARROW_MQ.addEventListener('change', ()=>{ if(rendered.genres){ renderGenres(); } });
let segLabelMin = 7; // % of bar width below which a segment is too narrow for its own label (set per render)
function shareBar(parts){ // parts: [{key, label, pct, color}]
  const SEG_LABEL_MIN = segLabelMin;
  const small = parts.filter(p=> p.pct < SEG_LABEL_MIN && p.pct > 0);
  return `<div class="share-bar">${parts.map(p=> `<div class="share-seg" ${p.key? `data-g="${p.key}"` : ''} data-tip="${esc(p.label)} ${fmtPct(p.pct)}%" style="flex-basis:${p.pct}%;background:${p.color};color:${textOn(p.color)}">
    ${p.pct >= SEG_LABEL_MIN ? `<span>${esc(p.label)}</span><b>${fmtPct(p.pct,0)}%</b>` : ''}</div>`).join('')}</div>
    ${small.length? `<div class="share-legend">${small.map(p=> `<span ${p.key? `data-g="${p.key}"` : ''}><i style="background:${p.color}"></i>${esc(p.label)} <b class="mono">${fmtPct(p.pct,0)}%</b></span>`).join('')}</div>` : ''}`;
}

let genreChartObj = null;
let genreOpen = null; // genre whose top songs are expanded in the table
// Fixed colour per genre, assigned by size so neighbouring bands differ (Tol muted + two extra).
const GENRE_PALETTE = ['#332288','#CC6677','#117733','#882255','#44AA99','#DDCC77','#AA4499','#999933','#88CCEE','#6b6b6b','#b07a4f','#e07b00'];
function genreCountsByYear(){
  const counts = {}; // genre key (or '_unknown') -> per-year array
  YEARS.forEach((y,yi)=>{
    SONGS.forEach(s=>{
      if(!isNum(posIn(s,y))) return;
      const g = artistGenre(s.a) ?? '_unknown';
      (counts[g] ??= YEARS.map(()=>0))[yi]++;
    });
  });
  return counts;
}
const genreShapeSvg = (i, c)=> `<svg class="genre-swatch" viewBox="0 0 12 12" width="12" height="12" fill="${c}" stroke="${c}">${CMP_SHAPES[i % CMP_SHAPES.length].svg}</svg>`;
// d=0 is the short form: whole numbers from 10% up, one decimal below (0,2% is not 0%).
const fmtPct = (v, d=1)=>{ if(d===0 && v!==0 && Math.abs(v)<9.95) d = 1;
  return v.toLocaleString(t('locale'), {minimumFractionDigits:d, maximumFractionDigits:d}); };
function sparkSvg(values, color){
  const w=110, h=26, max=Math.max(...values), min=Math.min(...values), span=(max-min)||1;
  const pts = values.map((v,i)=> `${(i/(values.length-1)*w).toFixed(1)},${(h-2-(v-min)/span*(h-4)).toFixed(1)}`).join(' ');
  return `<svg class="spark" viewBox="0 0 ${w} ${h}" width="${w}" height="${h}"><polyline points="${pts}" fill="none" stroke="${color}" stroke-width="2" stroke-linejoin="round"/></svg>`;
}
// Heading pictograms (assets/icon-*.png, red on transparent).
const headIcon = (name, alt)=> `<img class="head-icon" src="assets/icon-${name}.png" alt="${alt}">`;
// "Devil horns" hand, flat in the dashboard red; white lines separate the folded fingers and thumb.
const ROCK_HORNS_SVG = `<svg class="head-icon" viewBox="0 0 64 64" role="img" aria-label="rock"><g fill="currentColor" stroke="var(--paper)" stroke-width="2.2" stroke-linejoin="round">
  <rect x="15" y="4" width="10" height="34" rx="5" transform="rotate(-10 20 38)"/>
  <rect x="39" y="8" width="9" height="30" rx="4.5" transform="rotate(10 43.5 38)"/>
  <rect x="16" y="28" width="32" height="26" rx="9"/>
  <rect x="24" y="24" width="9" height="13" rx="4.5"/>
  <rect x="32" y="25" width="8.5" height="12" rx="4.25"/>
  <rect x="9" y="35" width="28" height="10" rx="5" transform="rotate(-12 23 40)"/>
  <rect x="21" y="52" width="22" height="10" rx="3"/></g></svg>`;
// "What happened per genre" card: this edition compared with the one before.
function genreHighlightsCard(y, keys, color, rockShare){
  const y0 = yearBefore(y), last = YEARS.indexOf(y);
  if(!y0) return '';
  const G = yearStats(keys, s=> artistGenre(s.a), 500, y);
  const row = (x, sub, note)=> hlRow(genreName(x.g), color[x.g], sub, note);
  const by = (f)=> [...G].sort((a,b)=> f(b)-f(a));
  const gain = (x)=> x.n-x.n0, gainTop = (x)=> x.top-x.top0;
  const flow = (x)=> esc(t('ghFlow', x.fresh.length, x.back, x.left.length));
  const win = by(gain)[0], lose = by(gain).at(-1);
  // small genres swing too easily: only those with at least 50 songs in both lists
  const climb = by(x=> x.upShare).find(x=> x.stay.length>=50);
  return `<div class="card has-icon year-card">${YEAR_ICON}
      ${yearHead(t('ghTitle', oldYear(y)), y)}
      <p class="fh-intro">${t('ghIntro', fmtPct(rockShare[last-1]), fmtPct(rockShare[last]), y0, y)}</p>
      <div class="fh-grid">
        ${hlTile(t('ghWin'), gain(win)>0? row(win, `${t('ghSongs', win.n0, win.n)} ${hlMove(1, gain(win))}`, flow(win)) : '')}
        ${hlTile(t('ghLose'), gain(lose)<0? row(lose, `${t('ghSongs', lose.n0, lose.n)} ${hlMove(-1, -gain(lose))}`, `${flow(lose)}<br>${hlSongLine(t('ghLeft'), lose.left[0], lose.left[0]? t('fhWas', posIn(lose.left[0],y0), y0) : '')}`) : '')}
        ${hlTile(t('ghRecord', oldYear(y)), by(x=> x.n).filter(x=> hasRecords(y) && x.n>x.max).slice(0,2).map(x=> row(x, t('ghRecordSub', x.n, x.max))).join(''))}
        ${hlTile(t('ghTopUp'), by(gainTop).filter(x=> gainTop(x)>0).slice(0,2).map(x=> row(x, `${t('ghSongs', x.top0, x.top)} ${hlMove(1, gainTop(x))}`)).join(''))}
        ${hlTile(t('ghTopDown'), by(gainTop).reverse().filter(x=> gainTop(x)<0).slice(0,2).map(x=> row(x, `${t('ghSongs', x.top0, x.top)} ${hlMove(-1, -gainTop(x))}`)).join(''))}
        ${hlTile(t('ghClimb'), climb && climb.upShare>50? row(climb, t('ghClimbSub', fmtPct(climb.upShare,0)), hlSongLine(t('ghClimbSong'), climb.best, `#${posIn(climb.best,y0)} → #${posIn(climb.best,y)}`)) : '')}
        ${hlTile(t('ghNew'), `<div class="fh-row">${G.filter(x=> x.fresh.length).sort((a,b)=> posIn(a.fresh[0],y)-posIn(b.fresh[0],y)).slice(0,4).map(x=> hlSong(x.fresh[0], `#${posIn(x.fresh[0],y)} · ${hlName(genreName(x.g), color[x.g])}`)).join('')}</div>`, true)}
      </div>
    </div>`;
}
function renderGenres(){
  const panel = document.getElementById('panel-genres');
  if(typeof SNOB_GENRES==='undefined'){ panel.innerHTML = `<div class="card empty-hint">${t('gnNoData')}</div>`; return; }
  const counts = genreCountsByYear();
  const last = YEARS.length-1;
  const keys = Object.keys(GENRE_NAMES).filter(g=> counts[g]).sort((a,b)=> counts[b][last] - counts[a][last]);
  const known = YEARS.map((_,yi)=> keys.reduce((n,g)=> n + counts[g][yi], 0));
  const share = Object.fromEntries(keys.map(g=> [g, counts[g].map((c,yi)=> known[yi]? c/known[yi]*100 : 0)]));
  const color = Object.fromEntries(keys.map((g,i)=> [g, GENRE_PALETTE[i % GENRE_PALETTE.length]]));
  const delta = (g)=> share[g][last] - share[g][0];
  const riser = keys.reduce((a,b)=> delta(b) > delta(a) ? b : a);
  const faller = keys.reduce((a,b)=> delta(b) < delta(a) ? b : a);
  const sign = (v)=> (v>0?'+':v<0?'−':'') + fmtPct(Math.abs(v));
  const unknown = counts._unknown?.[last] ?? 0;
  const narrow = NARROW_MQ.matches;
  // a segment needs ~90px for "name + %"; bar width ≈ panel width minus card padding
  segLabelMin = Math.max(7, 90 / Math.max(240, (panel.clientWidth || 1000) - 40) * 100);
  const rockKeys = keys.filter(g=> ROCK_FAMILY.has(g)), otherKeys = keys.filter(g=> !ROCK_FAMILY.has(g));
  const rockCount = YEARS.map((_,yi)=> rockKeys.reduce((n,g)=> n + counts[g][yi], 0));
  const rockShare = rockCount.map((c,yi)=> known[yi]? c/known[yi]*100 : 0);
  const rockCard = `
    <div class="card rock-card">
      <div class="rock-head">
        <div class="rock-num">${fmtPct(rockShare[last],0)}<small>%</small></div>
        <div><div class="rock-title">${t('gnRockTitle', CUR_YEAR)}</div><div class="rock-sub mono">${t('gnRockSub', fmtPct(rockShare[0],0), YEARS[0])}</div></div>
      </div>
      <div class="share-label mono">${t('gnRockWhole')}</div>
      ${shareBar([{key:null, label:t('gnRock'), pct:rockShare[last], color:ROCK_COLOR},
                  ...otherKeys.map(g=> ({key:g, label:genreName(g), pct:share[g][last], color:color[g]}))])}
      <div class="share-label mono">${t('gnRockInside')}</div>
      ${shareBar(rockKeys.map(g=> ({key:g, label:genreName(g), pct: rockCount[last]? counts[g][last]/rockCount[last]*100 : 0, color:color[g]})))}
    </div>`;

  panel.innerHTML = `
    <div class="section-head">
      <span class="kicker">${t('gnKicker')}</span>
      <h2 class="h2-icon">${t('gnTitle')} ${ROCK_HORNS_SVG}</h2>
      <p>${t('gnIntro')}</p>
    </div>
    <div class="kpi-grid">
      <div class="kpi"><div class="num">${fmtPct(share[keys[0]][last],0)}<small>%</small></div><div class="label">${esc(genreName(keys[0]))}</div><div class="sub">${t('gnKpiLargest', CUR_YEAR)}</div></div>
      <div class="kpi"><div class="num">${sign(delta(riser))}<small> ${t('gnPp')}</small></div><div class="label">${esc(genreName(riser))}</div><div class="sub">${t('gnKpiRiser', YEARS[0])}</div></div>
      <div class="kpi"><div class="num">${sign(delta(faller))}<small> ${t('gnPp')}</small></div><div class="label">${esc(genreName(faller))}</div><div class="sub">${t('gnKpiFaller', YEARS[0])}</div></div>
    </div>
    ${yearCard('genres', y=> genreHighlightsCard(y, keys, color, rockShare))}
    ${rockCard}
    <div class="card">
      <h3>${t('gnChartTitle')} <span class="tag">${YEARS[0]}–${CUR_YEAR}</span></h3>
      <canvas id="genreChart" height="150"></canvas>
      ${narrow? `<div class="genre-legend" id="genreLegend">${keys.map((g,i)=> `<button type="button" data-g="${g}">${genreShapeSvg(i, color[g])}${esc(genreName(g))} <b class="mono">${fmtPct(share[g][last],0)}%</b></button>`).join('')}</div>` : ''}
      ${unknown? `<p class="genre-note">${t('gnUnknownNote', unknown, CUR_YEAR)}</p>` : ''}
    </div>
    <div class="card">
      <h3>${t('gnTableTitle', CUR_YEAR)}</h3>
      <div class="table-wrap genre-table-wrap">
        <table class="genre-table">
          <thead><tr><th>${t('gnThGenre')}</th><th class="num-col">${t('gnThSongs', CUR_YEAR)}</th><th class="num-col">${t('gnThShare')}</th><th class="num-col">${t('gnThChange', YEARS[0])}</th><th>${t('thTrend')}</th></tr></thead>
          <tbody id="genreTbody"></tbody>
        </table>
      </div>
    </div>`;

  const tbody = document.getElementById('genreTbody');
  const drawTable = ()=>{
    const rockDelta = rockShare[last] - rockShare[0];
    const rockRow = `<tr class="genre-group"><td><span class="genre-swatch genre-swatch-rock"></span>${t('gnRock')}</td>
      <td class="num-col mono">${fmtNum(rockCount[last])}</td><td class="num-col mono">${fmtPct(rockShare[last])}%</td>
      <td class="num-col mono ${rockDelta>0?'up':rockDelta<0?'down':''}">${sign(rockDelta)}</td><td>${sparkSvg(rockShare, ROCK_COLOR)}</td></tr>`;
    tbody.innerHTML = rockRow + [...rockKeys, ...otherKeys].map(g=>{
      const open = genreOpen===g;
      let detail = '';
      if(open){
        const top = SONGS.filter(s=> isNum(posIn(s,CUR_YEAR)) && artistGenre(s.a)===g).sort((a,b)=> posIn(a,CUR_YEAR)-posIn(b,CUR_YEAR)).slice(0,10);
        detail = `<tr class="genre-detail"><td colspan="5">
          <div class="genre-detail-title mono">${t('gnTopSongs', CUR_YEAR)}</div>
          <table><tbody>${top.map(s=> `<tr><td class="rank">${posIn(s,CUR_YEAR)}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td>${addBtnHtml(s.id)}</tr>`).join('')}</tbody></table>
        </td></tr>`;
      }
      return `<tr class="genre-row-t${open?' open':''}${ROCK_FAMILY.has(g)?' sub':''}" data-g="${g}">
        <td>${genreShapeSvg(keys.indexOf(g), color[g])}<span class="genre-caret">${open?'▾':'▸'}</span>${esc(genreName(g))}</td>
        <td class="num-col mono">${fmtNum(counts[g][last])}</td>
        <td class="num-col mono">${fmtPct(share[g][last])}%</td>
        <td class="num-col mono ${delta(g)>0?'up':delta(g)<0?'down':''}">${sign(delta(g))}</td>
        <td>${sparkSvg(share[g], color[g])}</td></tr>${detail}`;
    }).join('');
    tbody.querySelectorAll('tr[data-g]').forEach(r=>{
      r.addEventListener('click', ()=>{ genreOpen = genreOpen===r.dataset.g? null : r.dataset.g; drawTable(); });
      r.addEventListener('mouseenter', ()=> highlightGenre(r.dataset.g));
      r.addEventListener('mouseleave', ()=> highlightGenre(null));
    });
  };
  drawTable();
  // phone: tap a legend entry to highlight that line (tap again to clear)
  panel.querySelectorAll('#genreLegend [data-g]').forEach(b=> b.addEventListener('click', ()=>{
    const g = b.dataset.g, next = genreChartObj?.$hl === g ? null : g;
    highlightGenre(next);
    panel.querySelectorAll('#genreLegend [data-g]').forEach(x=> x.classList.toggle('on', x.dataset.g===next));
  }));
  panel.querySelectorAll('.share-seg[data-g], .share-legend [data-g]').forEach(seg=>{
    seg.addEventListener('mouseenter', ()=> highlightGenre(seg.dataset.g));
    seg.addEventListener('mouseleave', ()=> highlightGenre(null));
  });

  // Share of the (genre-known) list per edition, one line per genre; colour + point shape per genre.
  if(genreChartObj){ genreChartObj.destroy(); genreChartObj = null; }
  const col = (g)=> (ctx)=>{ const hl = ctx.chart.$hl ?? null; return (hl===null || hl===g)? color[g] : color[g]+'2e'; };
  genreChartObj = new Chart(document.getElementById('genreChart'), {
    type:'line',
    plugins: narrow? [] : [genreEndLabels],
    data:{ labels: YEARS, datasets: keys.map((g,i)=>{
      const sh = CMP_SHAPES[i % CMP_SHAPES.length];
      return { label: genreName(g), key: g, data: share[g], labelColor: readableOnWhite(color[g]),
        borderColor:col(g), backgroundColor:col(g), pointBackgroundColor:col(g), pointBorderColor:col(g),
        pointStyle:sh.style, pointRotation:sh.rot, pointBorderWidth:1.5, pointRadius: narrow? 2.5 : 3.5, pointHoverRadius:6,
        borderWidth:(ctx)=> ctx.chart.$hl===g? 3.5 : 2, tension:.25 };
    })},
    options:{
      locale:t('locale'),
      interaction:{ mode:'nearest', intersect:false },
      layout:{ padding:{ right: narrow? 4 : 190 } },
      aspectRatio: narrow? 1.05 : 2,
      onHover:(e, els)=> highlightGenre(els.length? keys[els[0].datasetIndex] : null),
      scales:{
        y:{ beginAtZero:true, ticks:{ callback:(v)=> v+'%' }, title:{display:true, text:t('gnAxis')}, grid:{color:'#eee6da'} },
        x:{ grid:{display:false} }
      },
      plugins:{
        legend:{ display:false },
        tooltip:{ callbacks:{ label:(ctx)=> ` ${ctx.dataset.label}: ${fmtPct(ctx.raw)}% (${counts[ctx.dataset.key][ctx.dataIndex]})` } }
      }
    }
  });
}
// Label at the end of every genre line (name + latest share), nudged apart where lines end close together.
function readableOnWhite(hex){ // darken light colours (sand, sky blue) so label text stays legible
  const n = parseInt(hex.slice(1),16), r=n>>16, g=n>>8&255, b=n&255;
  const k = (0.299*r + 0.587*g + 0.114*b) > 150 ? 0.62 : 1;
  return `rgb(${Math.round(r*k)},${Math.round(g*k)},${Math.round(b*k)})`;
}
const genreEndLabels = {
  id:'genreEndLabels',
  afterDatasetsDraw(chart){
    const {ctx, chartArea} = chart;
    const hl = chart.$hl ?? null;
    const items = chart.data.datasets.map((ds,i)=>{
      const pt = chart.getDatasetMeta(i).data.at(-1);
      return { key: ds.key, py: pt.y, y: pt.y, x: pt.x, text: `${ds.label} ${fmtPct(ds.data.at(-1),0)}%`, color: ds.labelColor };
    }).sort((a,b)=> a.py - b.py);
    const GAP = 14;
    for(let k=1;k<items.length;k++) items[k].y = Math.max(items[k].y, items[k-1].y + GAP);
    const over = items.length? items.at(-1).y - (chartArea.bottom + 4) : 0;
    if(over>0){ items.forEach(it=> it.y -= over); for(let k=items.length-2;k>=0;k--) items[k].y = Math.min(items[k].y, items[k+1].y - GAP); }
    ctx.save();
    ctx.textBaseline = 'middle';
    items.forEach(it=>{
      const on = hl===it.key;
      ctx.globalAlpha = (hl===null || on)? 1 : .25;
      const x = it.x + 14;
      if(Math.abs(it.y - it.py) > 2){
        ctx.strokeStyle = it.color; ctx.lineWidth = 1;
        ctx.beginPath(); ctx.moveTo(it.x + 7, it.py); ctx.lineTo(x - 3, it.y); ctx.stroke();
      }
      ctx.fillStyle = it.color;
      ctx.font = `${on? 700 : 500} 12px ${Chart.defaults.font.family}`;
      ctx.fillText(it.text, x, it.y);
    });
    ctx.restore();
  }
};
function highlightGenre(g){
  if(!genreChartObj || genreChartObj.$hl === g) return;
  genreChartObj.$hl = g;
  genreChartObj.update('none');
  document.querySelectorAll('#genreTbody tr[data-g]').forEach(r=> r.classList.toggle('hl', r.dataset.g===g));
}

/* ============ SHARED: per-artist meta (js/artists.js) ============ */
const hasMeta = ()=> typeof SNOB_ARTISTS !== 'undefined';
const metaOf = (artist)=> (hasMeta() && SNOB_ARTISTS[artist]) || {};
// sung language of one song: checked per song where available, else the artist default ('en' for US/UK/…)
const songVoice = (s)=> (typeof SNOB_SONG_VOICE !== 'undefined' && SNOB_SONG_VOICE[s.id]) || metaOf(s.a).v || null;
const songLang = (s)=>{ const l = (typeof SNOB_SONG_LANG !== 'undefined' && SNOB_SONG_LANG[s.id]) || metaOf(s.a).l || null; return l==='zxx'? false : l; };
// counts[key][yearIndex] for songs in each edition, grouped by keyOf(song) (null = unknown)
function countByYear(keyOf){
  const counts = {}, unknown = YEARS.map(()=>0);
  YEARS.forEach((y,yi)=> SONGS.forEach(s=>{
    if(!isNum(posIn(s,y))) return;
    const k = keyOf(s);
    if(k===false) return;   // not applicable (e.g. instrumental, for language)
    if(k==null){ unknown[yi]++; return; }
    (counts[k] ??= YEARS.map(()=>0))[yi]++;
  }));
  const known = YEARS.map((_,yi)=> Object.values(counts).reduce((n,c)=> n + c[yi], 0));
  const share = Object.fromEntries(Object.entries(counts).map(([k,c])=> [k, c.map((v,yi)=> known[yi]? v/known[yi]*100 : 0)]));
  return { counts, unknown, known, share };
}
// Line chart of shares with labels beside the line ends (desktop) — same look as the Genres chart.
function shareLineChart(canvas, keys, share, colorOf, nameOf){
  const narrow = NARROW_MQ.matches;
  const col = (k)=> (ctx)=>{ const hl = ctx.chart.$hl ?? null; return (hl===null || hl===k)? colorOf(k) : colorOf(k)+'2e'; };
  const chart = new Chart(canvas, {
    type:'line',
    plugins: narrow? [] : [genreEndLabels],
    data:{ labels: YEARS, datasets: keys.map((k,i)=>{
      const sh = CMP_SHAPES[i % CMP_SHAPES.length];
      return { label: nameOf(k), key:k, data: share[k], labelColor: readableOnWhite(colorOf(k)),
        borderColor:col(k), backgroundColor:col(k), pointBackgroundColor:col(k), pointBorderColor:col(k),
        pointStyle:sh.style, pointRotation:sh.rot, pointBorderWidth:1.5, pointRadius: narrow? 2.5 : 3.5, pointHoverRadius:6,
        borderWidth:(ctx)=> ctx.chart.$hl===k? 3.5 : 2, tension:.25 };
    })},
    options:{
      locale:t('locale'), aspectRatio: narrow? 1.05 : 2.4,
      layout:{ padding:{ right: narrow? 4 : 190 } },
      interaction:{ mode:'nearest', intersect:false },
      onHover:(e, els)=>{ const k = els.length? keys[els[0].datasetIndex] : null; if(chart.$hl!==k){ chart.$hl = k; chart.update('none'); } },
      scales:{ y:{ beginAtZero:true, ticks:{ callback:(v)=> v+'%' }, grid:{color:'#eee6da'} }, x:{ grid:{display:false} } },
      plugins:{ legend:{display:false}, tooltip:{ callbacks:{ label:(ctx)=> ` ${ctx.dataset.label}: ${fmtPct(ctx.raw)}%` } } }
    }
  });
  canvas.addEventListener('mouseleave', ()=>{ if(chart.$hl!=null){ chart.$hl = null; chart.update('none'); } });
  return chart;
}
const lineLegend = (keys, colorOf, nameOf, last)=> NARROW_MQ.matches
  ? `<div class="share-legend">${keys.map(k=> `<span><i style="background:${colorOf(k)}"></i>${esc(nameOf(k))} <b class="mono">${fmtPct(last(k),0)}%</b></span>`).join('')}</div>` : '';
const songRowsHtml = (songs, year, extra=()=> '')=> songs.map(s=> `<tr><td class="rank">${posIn(s,year)}</td><td class="artist-name">${esc(s.a)}</td><td class="title-name">${esc(s.t)}</td>${extra(s)}${addBtnHtml(s.id)}</tr>`).join('');

/* ============ WIE ZINGT ============ */
const VOICES = {
  m: {nl:'Man', en:'Male', c:'#332288'},
  f: {nl:'Vrouw', en:'Female', c:'#CC6677'},
  x: {nl:'Gemengd', en:'Mixed', c:'#DDCC77'},
  i: {nl:'Instrumentaal', en:'Instrumental', c:'#44AA99'},
  nb:{nl:'Non-binair', en:'Non-binary', c:'#AA4499'},
};
const voiceName = (v)=> VOICES[v][LANG];
let zangFilter = 'f';
// Building blocks of the "what changed since last year" cards (Man/Vrouw and Genres).
function hlSong(s, sub){ return `<div class="fh-song"><strong>${esc(s.a)}</strong><span>${esc(s.t)}</span><small class="mono">${sub}</small></div>`; }
function hlTile(label, body, wide){ return body? `<div class="fh-tile${wide?' fh-wide':''}"><div class="fh-label mono">${label}</div>${body}</div>` : ''; }
function hlMove(d, text){ return `<span class="${d>0?'move-up':'move-down'}">${d>0?'▲':'▼'} ${text}</span>`; }
function hlName(name, color){ return `${color? `<i class="fh-dot" style="background:${color}"></i>` : ''}${esc(name)}`; }
function hlRow(name, color, sub, note){ return `<div class="fh-song"><strong>${hlName(name, color)}</strong><small class="mono">${sub}</small></div>${note? `<p>${note}</p>` : ''}`; }
function hlSongLine(label, s, pos){ return s? `${esc(label)} ${esc(s.a)} – ${esc(s.t)} (${pos})` : ''; }
// Year switcher: every card redraws on its own and remembers its year while the page is open.
const yearCards = {}; // card id (= its tab) -> { year, draw(year), years it can show }
const oldYear = (y)=> y===CUR_YEAR? undefined : y;
const hasRecords = (y)=> YEARS.indexOf(y)>=3; // a "record" needs at least three earlier lists
function yearCard(id, draw, years=YEARS.slice(1)){
  const year = yearCards[id]?.year ?? years.at(-1);
  yearCards[id] = { year, draw, years };
  return `<div data-year-card="${id}">${draw(year)}</div>`;
}
function yearHead(title, y, years=YEARS.slice(1)){
  const btn = (step, sign, label)=>{ const to = years[years.indexOf(y)+step];
    return `<button type="button" class="yc-btn" data-yc-step="${step}" aria-label="${t(label)}" title="${t(label)}" ${to? '' : 'disabled'}>${sign}</button>`; };
  return `<h3 class="yc-head"><span>${title}</span><span class="yc-nav">${btn(-1,'‹','ycPrev')}<span class="tag" aria-live="polite">${t('fhTag', yearBefore(y), y)}</span>${btn(1,'›','ycNext')}</span></h3>`;
}
document.addEventListener('click', (e)=>{
  const b = e.target.closest('[data-yc-step]'); if(!b) return;
  const box = b.closest('[data-year-card]'), card = yearCards[box.dataset.yearCard];
  card.year = card.years[card.years.indexOf(card.year) + Number(b.dataset.ycStep)];
  box.innerHTML = card.draw(card.year);
  const same = box.querySelector(`[data-yc-step="${b.dataset.ycStep}"]`);
  (same.disabled? box.querySelector('.yc-btn:not(:disabled)') : same)?.focus({ preventScroll:true });
});
// Per group (genre, country, language): what changed between edition y and the one before.
function yearStats(keys, keyOf, topN=500, y=CUR_YEAR){
  const y0 = yearBefore(y);
  return keys.map(g=>{
    const songs = SONGS.filter(s=> keyOf(s)===g);
    const inYear = (yr)=> songs.filter(s=> posIn(s,yr)!==null).sort((a,b)=> posIn(a,yr)-posIn(b,yr));
    const now = inYear(y), prev = inYear(y0);
    const stay = now.filter(s=> posIn(s,y0)!==null), came = now.filter(s=> posIn(s,y0)===null);
    const fresh = came.filter(s=> !YEARS.some(yr=> yr<y && posIn(s,yr)!==null));
    const jump = (s)=> posIn(s,y0)-posIn(s,y);
    return { g, n:now.length, n0:prev.length, max:Math.max(...YEARS.filter(yr=> yr<y).map(yr=> inYear(yr).length)),
      fresh, back:came.length-fresh.length, left:prev.filter(s=> posIn(s,y)===null), stay,
      top:now.filter(s=> posIn(s,y)<=topN).length, top0:prev.filter(s=> posIn(s,y0)<=topN).length,
      upShare: stay.length? stay.filter(s=> jump(s)>0).length/stay.length*100 : 0, best:[...stay].sort((a,b)=> jump(b)-jump(a))[0] };
  });
}
// "Most striking changes" card: songs with a female voice, this edition compared with the one before.
function femaleHighlightsCard(y){
  const y0 = yearBefore(y);
  const fem = SONGS.filter(s=> songVoice(s)==='f');
  const inYear = (yr)=> fem.filter(s=> posIn(s,yr)!==null);
  const now = inYear(y), prev = inYear(y0);
  if(!now.length || !prev.length) return '';
  const diff = (s)=> posIn(s,y0)-posIn(s,y);
  const byPos = (yr)=> (a,b)=> posIn(a,yr)-posIn(b,yr);
  const both = now.filter(s=> posIn(s,y0)!==null).sort((a,b)=> diff(b)-diff(a));
  const came = now.filter(s=> posIn(s,y0)===null).sort(byPos(y));
  const lastYear = (s)=> YEARS.filter(yr=> yr<y && posIn(s,yr)!==null).pop();
  const fresh = came.filter(s=> !lastYear(s)), back = came.filter(s=> lastYear(s))[0];
  const toTop2000 = prev.filter(s=> codeIn(s,y)==='T').sort(byPos(y0));
  const perArtist = (list)=> list.reduce((m,s)=> m.set(s.a,(m.get(s.a)||0)+1), new Map());
  const nNow = perArtist(now), nPrev = perArtist(prev);
  const leaders = (m)=>{ const max = Math.max(...m.values()); return [...m.keys()].filter(a=> m.get(a)===max); };

  const song = hlSong, tile = hlTile;
  const moved = (s)=> `#${posIn(s,y0)} → #${posIn(s,y)} ${hlMove(diff(s), t('fhPlaces', Math.abs(diff(s))))}`;
  const up = both.filter(s=> diff(s)>0), down = both.filter(s=> diff(s)<0);
  const top = leaders(nNow), topN = nNow.get(top[0]);
  const exTop = leaders(nPrev).filter(a=> !top.includes(a));

  return `<div class="card has-icon year-card">${YEAR_ICON}
      ${yearHead(t('fhTitle', oldYear(y)), y)}
      <p class="fh-intro">${t('fhIntro', now.length, now.length-prev.length, y0, hasRecords(y) && YEARS.filter(yr=> yr<y).every(yr=> inYear(yr).length<now.length), oldYear(y))}</p>
      <div class="fh-grid">
        ${tile(t('fhTop100'), up.filter(s=> posIn(s,y0)>100 && posIn(s,y)<=100).slice(0,2).map(s=> song(s, moved(s))).join(''))}
        ${tile(t('fhNew'), fresh.slice(0,2).map(s=> song(s, `#${posIn(s,y)} <span class="move-new">${t('fhNewTag')}</span>`)).join(''))}
        ${tile(t('fhUp'), up.slice(0,1).map(s=> song(s, moved(s))).join(''))}
        ${tile(t('fhDown'), down.slice(-1).map(s=> song(s, moved(s))).join(''))}
        ${tile(t('fhBack'), back? song(back, `#${posIn(back,y)} · ${t('fhLast', lastYear(back), posIn(back,lastYear(back)))}`) + (!nPrev.has(back.a) && nNow.get(back.a)>1? `<p>${esc(t('fhBackArtist', back.a, y0, nNow.get(back.a), oldYear(y)))}</p>` : '') : '')}
        ${tile(t('fhMost'), top.slice(0,3).map(a=> `<div class="fh-song"><strong>${esc(a)}</strong><small class="mono">${t('fhMostNow', topN, nPrev.get(a)||0, y0)}</small></div>`).join('') + exTop.slice(0,2).map(a=> `<p>${esc(t('fhMostPrev', a, nPrev.get(a), nNow.get(a)||0))}</p>`).join(''))}
        ${tile(t('fhT2k', y0), toTop2000.length? `<div class="fh-row">${toTop2000.slice(0,4).map(s=> song(s, t('fhWas', posIn(s,y0), y0))).join('')}</div>` : '', true)}
      </div>
    </div>`;
}
function renderZang(){
  const panel = document.getElementById('panel-zang');
  if(!hasMeta()){ panel.innerHTML = `<div class="card empty-hint">${t('gnNoData')}</div>`; return; }
  const last = YEARS.length-1;
  const {counts, unknown, known, share} = countByYear(s=> songVoice(s));
  const keys = Object.keys(VOICES).filter(v=> counts[v]);
  const sh = (v,yi=last)=> share[v]?.[yi] ?? 0;
  // female share per part of the 2025 list
  const bands = [[1,100],[101,500],[501,1000],[1001,2000]];
  const bandRows = bands.map(([a,b])=>{
    const c = {}; let known = 0;
    SONGS.forEach(s=>{ const p = posIn(s,CUR_YEAR); if(p===null || p<a || p>b) return; const v = songVoice(s); if(!v) return; known++; c[v]=(c[v]||0)+1; });
    return { label:`${a}–${b}`, known, parts: keys.map(v=> ({key:null, label:voiceName(v), pct: known? (c[v]||0)/known*100 : 0, color:VOICES[v].c})) };
  });
  const topFemale = bandRows[0].parts.find(p=> p.label===voiceName('f'))?.pct ?? 0;
  const change = sh('f') - sh('f',0);
  const sign = (v)=> (v>0?'+':v<0?'−':'') + fmtPct(Math.abs(v));
  segLabelMin = Math.max(7, 90 / Math.max(240, (panel.clientWidth || 1000) - 40) * 100);

  panel.innerHTML = `
    <div class="section-head"><span class="kicker">${t('zgKicker')}</span><h2 class="h2-icon">${t('zgTitle')} ${headIcon('zang','')}</h2><p>${t('zgIntro')}</p></div>
    <div class="kpi-grid">
      <div class="kpi"><div class="num">${fmtPct(sh('f'),0)}<small>%</small></div><div class="label">${t('zgKpiFemale', CUR_YEAR)}</div><div class="sub">${t('zgCoverage', known[last], known[last]+unknown[last])}</div></div>
      <div class="kpi"><div class="num">${sign(change)}<small>%</small></div><div class="label">${t('zgKpiChange', change>=0, YEARS[0])}</div><div class="sub">${t('zgKpiChangeSub', fmtPct(sh('f',0)), fmtPct(sh('f')))}</div></div>
      <div class="kpi"><div class="num">${fmtPct(topFemale,0)}<small>%</small></div><div class="label">${t('zgKpiTop', CUR_YEAR)}</div><div class="sub">${t('zgCoverage', bandRows[0].known, 100)}</div></div>
    </div>
    ${yearCard('zang', femaleHighlightsCard)}
    <div class="card">
      <div class="share-label mono" style="margin-top:0">${t('zgWhole', CUR_YEAR)}</div>
      ${shareBar(keys.map(v=> ({key:null, label:voiceName(v), pct:sh(v), color:VOICES[v].c})))}
      <div class="share-label mono">${t('zgBands', CUR_YEAR)}</div>
      ${bandRows.map(b=> `<div class="band-row"><span class="band-label mono">${b.label}</span><div class="band-bar">${shareBar(b.parts)}</div></div>`).join('')}
    </div>
    <div class="card">
      <h3>${t('zgChartTitle')} <span class="tag">${YEARS[0]}–${CUR_YEAR}</span></h3>
      <canvas id="zangChart"></canvas>
      ${lineLegend(keys.filter(v=> v!=='m'), v=> VOICES[v].c, voiceName, v=> sh(v))}
      ${unknown[last]? `<p class="genre-note">${t('zgPrelim', unknown[last], CUR_YEAR)}</p>` : ''}
    </div>
    <div class="card">
      <h3>${t('zgTableTitle', CUR_YEAR)}</h3>
      <div class="filter-chips" id="zangChips">${['f','x','i','nb','m'].filter(v=> counts[v]).map(v=> `<button type="button" data-v="${v}"><i style="background:${VOICES[v].c}"></i>${voiceName(v)}</button>`).join('')}</div>
      <div class="table-wrap"><table><tbody id="zangTbody"></tbody></table></div>
    </div>`;
  const lineKeys = keys.filter(v=> v!=='m');
  shareLineChart(document.getElementById('zangChart'), lineKeys, share, v=> VOICES[v].c, voiceName);
  const drawTable = ()=>{
    if(!counts[zangFilter]) zangFilter = keys.find(v=> v!=='m') ?? 'm';
    panel.querySelectorAll('#zangChips [data-v]').forEach(b=> b.classList.toggle('on', b.dataset.v===zangFilter));
    const songs = SONGS.filter(s=> isNum(posIn(s,CUR_YEAR)) && songVoice(s)===zangFilter).sort((a,b)=> posIn(a,CUR_YEAR)-posIn(b,CUR_YEAR)).slice(0,25);
    document.getElementById('zangTbody').innerHTML = songRowsHtml(songs, CUR_YEAR);
  };
  panel.querySelectorAll('#zangChips [data-v]').forEach(b=> b.addEventListener('click', ()=>{ zangFilter = b.dataset.v; drawTable(); }));
  drawTable();
}

/* ============ HERKOMST & TAAL ============ */
const COUNTRY_COLORS = { US:'#332288', GB:'#CC6677', NL:'#e07b00', BE:'#117733', CA:'#88CCEE', AU:'#999933', IE:'#44AA99', DE:'#882255', SE:'#AA4499', FR:'#DDCC77', _other:'#9b958a' };
const EXTRA_COLORS = ['#6699CC','#AA4466','#4477AA','#228833','#CCBB44'];
const countryColor = (c, keys)=> COUNTRY_COLORS[c] ?? EXTRA_COLORS[keys.indexOf(c) % EXTRA_COLORS.length];
const LANG_COLORS = { en:'#332288', nl:'#e07b00', de:'#117733', fr:'#CC6677', es:'#88CCEE', it:'#999933', tr:'#882255', ar:'#6699CC', _other:'#9b958a' };
const regionName = (code)=> code==='_other'? t('hkOther') : (()=>{ try { return new Intl.DisplayNames([LANG], {type:'region'}).of(code); } catch(e){ return code; } })();
const langName = (code)=> code==='_other'? t('hkOther') : (()=>{ try { const n = new Intl.DisplayNames([LANG], {type:'language'}).of(code); return n.charAt(0).toUpperCase()+n.slice(1); } catch(e){ return code; } })();
// "What happened per country and language" card: this edition compared with the one before.
function originHighlightsCard(y, C, L){
  const y0 = yearBefore(y), last = YEARS.indexOf(y);
  if(!y0) return '';
  const cKeys = Object.keys(C.counts).sort((a,b)=> C.counts[b].at(-1)-C.counts[a].at(-1));
  const lands = yearStats(cKeys, s=> metaOf(s.a).c, 500, y), langs = yearStats(Object.keys(L.counts).filter(l=> l!=='en'), songLang, 500, y);
  const land = (x, sub, note)=> hlRow(regionName(x.g), countryColor(x.g, cKeys), sub, note);
  const lang = (x, sub, name=langName(x.g))=> hlRow(name, LANG_COLORS[x.g] ?? '#9b958a', sub);
  const by = (list, f)=> [...list].sort((a,b)=> f(b)-f(a));
  const gain = (x)=> x.n-x.n0, gainTop = (x)=> x.top-x.top0;
  const change = (x)=> `${t('ghSongs', x.n0, x.n)} ${hlMove(gain(x), Math.abs(gain(x)))}`;
  const changeTop = (x)=> `${t('ghSongs', x.top0, x.top)} ${hlMove(gainTop(x), Math.abs(gainTop(x)))}`;
  // the best and the worst of a list, only if they really went up or down
  const ends = (list, f)=>{ const r = by(list, f); return [...r.slice(0,1).filter(x=> f(x)>0), ...r.slice(-1).filter(x=> f(x)<0)]; };
  const record = (x)=> hasRecords(y) && x.n>x.max && x.n>=10;   // a record of 2 or 3 songs says little
  const climb = by(lands, x=> x.upShare).find(x=> x.stay.length>=30);
  const usUk = (yi)=> (C.share.US?.[yi] ?? 0) + (C.share.GB?.[yi] ?? 0), nonEn = (yi)=> 100 - (L.share.en?.[yi] ?? 0);
  return `<div class="card has-icon year-card">${YEAR_ICON}
      ${yearHead(t('hhTitle', oldYear(y)), y)}
      <p class="fh-intro">${t('hhIntro', fmtPct(usUk(last-1)), fmtPct(usUk(last)), fmtPct(nonEn(last-1)), fmtPct(nonEn(last)), y0, y)}</p>
      <div class="fh-grid">
        ${hlTile(t('hhWin'), by(lands, gain).filter(x=> gain(x)>0).slice(0,2).map(x=> land(x, change(x))).join(''))}
        ${hlTile(t('hhLose'), by(lands, gain).reverse().filter(x=> gain(x)<0).slice(0,2).map(x=> land(x, change(x))).join(''))}
        ${hlTile(t('hhRecord', oldYear(y)), [...by(lands, x=> x.n).filter(record).slice(0,2).map(x=> land(x, t('ghRecordSub', x.n, x.max))), ...by(langs, x=> x.n).filter(record).slice(0,1).map(x=> lang(x, t('ghRecordSub', x.n, x.max), t('hhLangName', langName(x.g))))].join(''))}
        ${hlTile(t('hhTop'), ends(lands, gainTop).map(x=> land(x, changeTop(x))).join(''))}
        ${hlTile(t('hhLang'), ends(langs, gain).map(x=> lang(x, change(x))).join(''))}
        ${hlTile(t('ghClimb'), climb && climb.upShare>50? land(climb, t('ghClimbSub', fmtPct(climb.upShare,0)), hlSongLine(t('ghClimbSong'), climb.best, `#${posIn(climb.best,y0)} → #${posIn(climb.best,y)}`)) : '')}
        ${hlTile(t('hhNew'), `<div class="fh-row">${lands.filter(x=> x.fresh.length).sort((a,b)=> posIn(a.fresh[0],y)-posIn(b.fresh[0],y)).slice(0,5).map(x=> hlSong(x.fresh[0], `#${posIn(x.fresh[0],y)} · ${hlName(regionName(x.g), countryColor(x.g, cKeys))}`)).join('')}</div>`, true)}
      </div>
    </div>`;
}
let hkHideUsUk = false, hkHideEn = false, hkCountryChart = null, hkTrendChart = null;
function renderHerkomst(){
  const panel = document.getElementById('panel-herkomst');
  if(!hasMeta()){ panel.innerHTML = `<div class="card empty-hint">${t('gnNoData')}</div>`; return; }
  const last = YEARS.length-1;
  const C = countByYear(s=> metaOf(s.a).c ?? null);
  const L = countByYear(songLang);
  const pc = (codes)=> codes.reduce((n,c)=> n + (C.share[c]?.[last] ?? 0), 0);
  const nCountries = Object.keys(C.counts).filter(c=> C.counts[c][last]).length;
  const nonEn = 100 - (L.share.en?.[last] ?? 0);
  segLabelMin = Math.max(7, 90 / Math.max(240, (panel.clientWidth || 1000) - 40) * 100);

  panel.innerHTML = `
    <div class="section-head"><span class="kicker">${t('hkKicker')}</span><h2 class="h2-icon">${t('hkTitle')} ${headIcon('herkomst','')}</h2><p>${t('hkIntro')}</p></div>
    <div class="kpi-grid">
      <div class="kpi"><div class="num">${fmtPct(pc(['US','GB']),0)}<small>%</small></div><div class="label">${t('hkKpiUsUk', CUR_YEAR)}</div></div>
      <div class="kpi"><div class="num">${fmtPct(pc(['NL','BE']),0)}<small>%</small></div><div class="label">${t('hkKpiNlBe', CUR_YEAR)}</div></div>
      <div class="kpi"><div class="num">${nCountries}</div><div class="label">${t('hkKpiCountries', CUR_YEAR)}</div></div>
      <div class="kpi"><div class="num">${fmtPct(nonEn,0)}<small>%</small></div><div class="label">${t('hkKpiNonEn', CUR_YEAR)}</div></div>
    </div>
    ${yearCard('herkomst', y=> originHighlightsCard(y, C, L))}
    <div class="grid-2">
      <div class="card">
        <h3>${t('hkCountriesTitle', CUR_YEAR)}</h3>
        <div class="controls"><label class="toggle-label"><input type="checkbox" id="hkUsUk" ${hkHideUsUk?'checked':''}> ${t('hkHideUsUk')}</label></div>
        <div class="country-chart-wrap"><canvas id="hkCountryChart"></canvas></div>
        ${C.unknown[last]? `<p class="genre-note">${t('hkPrelimCountry', C.unknown[last], CUR_YEAR)}</p>` : ''}
      </div>
      <div class="card">
        <h3>${t('hkLangTitle', CUR_YEAR)}</h3>
        <div class="controls"><label class="toggle-label"><input type="checkbox" id="hkEn" ${hkHideEn?'checked':''}> ${t('hkHideEn')}</label></div>
        <div id="hkLangBar"></div>
        <h3 style="margin-top:26px">${t('hkNlSongs', CUR_YEAR)}</h3>
        <div class="table-wrap" style="max-height:320px"><table><tbody>${songRowsHtml(SONGS.filter(s=> isNum(posIn(s,CUR_YEAR)) && songLang(s)==='nl').sort((a,b)=> posIn(a,CUR_YEAR)-posIn(b,CUR_YEAR)).slice(0,15), CUR_YEAR)}</tbody></table></div>
        ${L.unknown[last]? `<p class="genre-note">${t('hkPrelimLang', L.unknown[last], CUR_YEAR)}</p>` : ''}
      </div>
    </div>
    <div class="card"><h3>${t('hkCountryTrend')} <span class="tag">${YEARS[0]}–${CUR_YEAR}</span></h3><canvas id="hkCountryTrend"></canvas><div id="hkCountryLegend"></div></div>
    <div class="card"><h3>${t('hkLangTrend')} <span class="tag">${YEARS[0]}–${CUR_YEAR}</span></h3><canvas id="hkLangTrend"></canvas><div id="hkLangLegend"></div></div>`;

  // countries bar chart (top 15, optionally without US/UK)
  const drawCountries = ()=>{
    const rows = Object.keys(C.counts).filter(c=> C.counts[c][last] && !(hkHideUsUk && (c==='US'||c==='GB')))
      .sort((a,b)=> C.counts[b][last]-C.counts[a][last]).slice(0,15);
    if(hkCountryChart){ hkCountryChart.destroy(); }
    const canvas = document.getElementById('hkCountryChart');
    canvas.parentElement.style.height = (rows.length*26 + 30) + 'px';
    hkCountryChart = new Chart(canvas, {
      type:'bar',
      data:{ labels: rows.map(regionName), datasets:[{ data: rows.map(c=> C.counts[c][last]), backgroundColor: rows.map(c=> (c==='NL'||c==='BE')? '#e07b00' : '#c80000'), borderRadius:3, maxBarThickness:20 }] },
      options:{ indexAxis:'y', maintainAspectRatio:false, locale:t('locale'),
        plugins:{ legend:{display:false}, tooltip:{ callbacks:{ label:(ctx)=> ` ${t('nSongsShort', ctx.raw)} (${fmtPct(C.share[rows[ctx.dataIndex]][last])}%)` } } },
        scales:{ x:{ grid:{color:'#eee6da'} }, y:{ grid:{display:false}, ticks:{ autoSkip:false } } } }
    });
  };
  // language share bar (optionally without English)
  const drawLang = ()=>{
    const keys = Object.keys(L.counts).filter(l=> L.counts[l][last] && !(hkHideEn && l==='en')).sort((a,b)=> L.counts[b][last]-L.counts[a][last]);
    const total = keys.reduce((n,l)=> n + L.counts[l][last], 0);
    document.getElementById('hkLangBar').innerHTML = shareBar(keys.map(l=> ({key:null, label:langName(l), pct: total? L.counts[l][last]/total*100 : 0, color: LANG_COLORS[l] ?? '#9b958a'})));
  };
  document.getElementById('hkUsUk').addEventListener('change', (e)=>{ hkHideUsUk = e.target.checked; drawCountries(); drawCountryTrend(); });
  document.getElementById('hkEn').addEventListener('change', (e)=>{ hkHideEn = e.target.checked; drawLang(); });
  drawCountries(); drawLang();

  // trends: US, UK, NL, BE + everything else; with US/UK hidden: the five largest other countries + the rest
  const drawCountryTrend = ()=>{
    const big = hkHideUsUk
      ? Object.keys(C.counts).filter(c=> c!=='US' && c!=='GB').sort((a,b)=> C.counts[b][last]-C.counts[a][last]).slice(0,5)
      : ['US','GB','NL','BE'];
    const shown = hkHideUsUk? [...big,'US','GB'] : big;   // 'Overig' never includes the hidden countries
    const cShare = Object.fromEntries(big.map(c=> [c, C.share[c] ?? YEARS.map(()=>0)]));
    cShare._other = YEARS.map((_,yi)=> 100 - shown.reduce((n,c)=> n + (C.share[c]?.[yi] ?? 0), 0));
    const cKeys = [...big, '_other'];
    const col = (c)=> countryColor(c, cKeys);
    hkTrendChart?.destroy();
    const old = document.getElementById('hkCountryTrend'), canvas = document.createElement('canvas');
    canvas.id = 'hkCountryTrend'; old.replaceWith(canvas);   // fresh canvas: no stale hover listeners
    hkTrendChart = shareLineChart(canvas, cKeys, cShare, col, regionName);
    document.getElementById('hkCountryLegend').innerHTML = lineLegend(cKeys, col, regionName, c=> cShare[c][last]);
  };
  drawCountryTrend();
  const lKeys = Object.keys(L.counts).filter(l=> l!=='en' && L.counts[l].some(v=> v>0))
    .sort((a,b)=> L.counts[b][last]-L.counts[a][last]).slice(0,5);
  const lShare = Object.fromEntries(lKeys.map(l=> [l, L.share[l]]));
  shareLineChart(document.getElementById('hkLangTrend'), lKeys, lShare, l=> LANG_COLORS[l] ?? '#9b958a', langName);
  document.getElementById('hkLangLegend').innerHTML = lineLegend(lKeys, l=> LANG_COLORS[l] ?? '#9b958a', langName, l=> lShare[l][last]);
}

/* ============ INIT ============ */
const RENDERERS = {
  overzicht: renderOverzicht,
  zoeken: renderZoeken,
  halloffame: renderHallOfFame,
  stijgers: renderStijgers,
  nieuw: renderNieuw,
  verlaters: renderVerlaters,
  artiesten: renderArtiesten,
  decennia: renderDecennia,
  genres: renderGenres,
  zang: renderZang,
  herkomst: renderHerkomst,
  jaaroverzicht: renderJaaroverzicht,
};
applyStaticText();
activate(tabFromUrl());
