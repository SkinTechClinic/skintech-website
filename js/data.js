/* =========================================================================
 * SkinTech Laser Clinic — Data & Translations
 * ========================================================================= */

/* Signature "S" glyph — lifted from the Skintech logo.
   Two stacked spiral chambers with wavy skin-ridge lines threading between them. */
const fingerprintSVG = `
<svg viewBox="0 0 400 400" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
  <g opacity="0.95">
    <!-- Upper chamber (outer spiral) -->
    <path d="M250 90 Q 270 115 255 145 Q 235 175 195 175 Q 155 175 140 150 Q 128 125 145 105 Q 165 82 200 82 Q 232 82 245 100"/>
    <!-- Upper chamber (inner ridge) -->
    <path d="M235 110 Q 245 130 230 148 Q 212 164 188 160 Q 165 154 160 138 Q 158 122 172 112 Q 190 102 212 108"/>
    <!-- Upper chamber (innermost curl) -->
    <path d="M210 128 Q 220 138 208 148 Q 192 154 182 142 Q 178 132 190 126"/>

    <!-- Lower chamber (outer spiral) -->
    <path d="M150 310 Q 130 285 145 255 Q 165 225 205 225 Q 245 225 260 250 Q 272 275 255 295 Q 235 318 200 318 Q 168 318 155 300"/>
    <!-- Lower chamber (inner ridge) -->
    <path d="M165 290 Q 155 270 170 252 Q 188 236 212 240 Q 235 246 240 262 Q 242 278 228 288 Q 210 298 188 292"/>
    <!-- Lower chamber (innermost curl) -->
    <path d="M190 272 Q 180 262 192 252 Q 208 246 218 258 Q 222 268 210 274"/>

    <!-- Connecting S-stroke between chambers -->
    <path d="M215 178 Q 240 190 225 205 Q 205 218 185 218 Q 168 218 175 210"/>

    <!-- Left skin-ridge waves (water lines) -->
    <path d="M30 195 Q 55 182 75 195 Q 95 208 115 195 Q 130 186 148 194"/>
    <path d="M40 210 Q 62 200 82 210 Q 102 220 120 210"/>

    <!-- Right skin-ridge waves (water lines) -->
    <path d="M252 195 Q 272 186 290 194 Q 310 204 330 194 Q 350 184 370 196"/>
    <path d="M275 210 Q 295 220 315 210 Q 335 200 358 210"/>
  </g>
</svg>`;

/* ===================== App data ===================== */
const SERVICES = [
  { id:'laser', num:'01', name:'Laserontharing', italic:'ontharing', nav:'Laserontharing', duration:'30–60 min', sessions:'6–8 sessies',
    img:'/assets/service-laser.webp',
    blurb:'Laserontharing voor langdurige haarreductie, met instellingen die we afstemmen op jouw huidtype.',
    desc:'We werken met de GentleMax Pro Plus van Candela, een laser met twee golflengten. Laserontharing vermindert de haargroei over een reeks sessies; hoeveel, verschilt per persoon.',
    forWho:'Voor iedereen die langdurige haarreductie wil, zonder de onderhoudsroutine. Volgens Candela is de GentleMax Pro Plus te gebruiken bij huidtypes I t/m VI. Of het bij jouw huid en haar past, bekijken we tijdens het consult.',
    benefits:['Langdurige haarreductie over een reeks sessies','Comfortabel dankzij geïntegreerde koeling','Twee lasers in één apparaat, voor een lichtere en een donkerdere huid','Elke sessie opnieuw gekalibreerd'],
    expect:'Een kort consult, een patchtest en een behandeling die voelt als een warme puls tegen koele lucht.',
    pricing:[
      {label:'Bovenlip / kin / oksels', value:'Vanaf €35'},
      {label:'Bikinilijn', value:'Vanaf €69'},
      {label:'Onderbenen of bovenbenen', value:'Vanaf €129'},
      {label:'Volledige benen', value:'Vanaf €189'},
      {label:'Full body', value:'Vanaf €279'},
      {label:'Pakket 5+1', value:'6 sessies voor de prijs van 5'},
      {label:'Pakket 10+3', value:'13 sessies voor de prijs van 10'},
    ],
    laserPricing:{
      women:{
        face:[
          {area:'Bovenlip',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Kin',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Bovenlip + kin',single:'€55',pkg6:'€275',pkg13:'€550'},
          {area:'Bakkebaarden',single:'€45',pkg6:'€225',pkg13:'€450'},
          {area:'Wangen',single:'€45',pkg6:'€225',pkg13:'€450'},
          {area:'Nek',single:'€50',pkg6:'€250',pkg13:'€500'},
          {area:'Volledig gezicht',single:'€89',pkg6:'€445',pkg13:'€890'},
        ],
        upperBody:[
          {area:'Oksels',single:'€39',pkg6:'€195',pkg13:'€390'},
          {area:'Halve armen',single:'€85',pkg6:'€425',pkg13:'€850'},
          {area:'Volledige armen',single:'€145',pkg6:'€725',pkg13:'€1.450'},
          {area:'Handen / vingers',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Tepels',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Buiklijn',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Volledige buik',single:'€75',pkg6:'€375',pkg13:'€750'},
          {area:'Onderrug',single:'€80',pkg6:'€400',pkg13:'€800'},
          {area:'Volledige rug',single:'€145',pkg6:'€725',pkg13:'€1.450'},
        ],
        bikini:[
          {area:'Bikinilijn klein',single:'€69',pkg6:'€345',pkg13:'€690'},
          {area:'Bikinilijn uitgebreid',single:'€89',pkg6:'€445',pkg13:'€890'},
          {area:'Brazilian / Hollywood',single:'€95',pkg6:'€475',pkg13:'€950'},
          {area:'Bilnaad',single:'€45',pkg6:'€225',pkg13:'€450'},
          {area:'Volledige billen',single:'€85',pkg6:'€425',pkg13:'€850'},
        ],
        legs:[
          {area:'Onderbenen',single:'€129',pkg6:'€645',pkg13:'€1.290'},
          {area:'Bovenbenen',single:'€129',pkg6:'€645',pkg13:'€1.290'},
          {area:'Volledige benen',single:'€189',pkg6:'€945',pkg13:'€1.890'},
          {area:'Voeten / tenen',single:'€35',pkg6:'€175',pkg13:'€350'},
        ],
        combos:[
          {area:'Oksels + bikinilijn klein',single:'€90',pkg6:'€450',pkg13:'€900'},
          {area:'Oksels + bikini uitgebreid',single:'€110',pkg6:'€550',pkg13:'€1.100'},
          {area:'Oksels + Brazilian/Hollywood',single:'€130',pkg6:'€650',pkg13:'€1.300'},
          {area:'Onderbenen + oksels',single:'€155',pkg6:'€775',pkg13:'€1.550'},
          {area:'Volledige benen + oksels',single:'€209',pkg6:'€1.045',pkg13:'€2.090'},
          {area:'Full body basis',single:'€279',pkg6:'€1.395',pkg13:'€2.790'},
          {area:'Full body premium',single:'€465',pkg6:'€2.325',pkg13:'€4.650'},
        ],
      },
      men:{
        face:[
          {area:'Baardlijn shaping',single:'€65',pkg6:'€325',pkg13:'€650'},
          {area:'Nek voor/achter',single:'€65',pkg6:'€325',pkg13:'€650'},
          {area:'Oren',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Neus',single:'€30',pkg6:'€150',pkg13:'€300'},
          {area:'Volledig gezicht / baardreductie',single:'€99',pkg6:'€495',pkg13:'€990'},
        ],
        upperBody:[
          {area:'Oksels',single:'€45',pkg6:'€225',pkg13:'€450'},
          {area:'Schouders',single:'€95',pkg6:'€475',pkg13:'€950'},
          {area:'Borst',single:'€109',pkg6:'€545',pkg13:'€1.090'},
          {area:'Buik',single:'€120',pkg6:'€600',pkg13:'€1.200'},
          {area:'Borst + buik',single:'€220',pkg6:'€1.100',pkg13:'€2.200'},
          {area:'Bovenrug',single:'€125',pkg6:'€625',pkg13:'€1.250'},
          {area:'Onderrug',single:'€110',pkg6:'€550',pkg13:'€1.100'},
          {area:'Volledige rug',single:'€149',pkg6:'€745',pkg13:'€1.490'},
          {area:'Volledige armen',single:'€165',pkg6:'€825',pkg13:'€1.650'},
        ],
        lowerBody:[
          {area:'Onderbenen',single:'€145',pkg6:'€725',pkg13:'€1.450'},
          {area:'Bovenbenen',single:'€160',pkg6:'€800',pkg13:'€1.600'},
          {area:'Volledige benen',single:'€219',pkg6:'€1.095',pkg13:'€2.190'},
          {area:'Billen',single:'€125',pkg6:'€625',pkg13:'€1.250'},
        ],
        combos:[
          {area:'Rug + schouders',single:'€225',pkg6:'€1.125',pkg13:'€2.250'},
          {area:'Borst + buik',single:'€220',pkg6:'€1.100',pkg13:'€2.200'},
          {area:'Rug + borst + buik',single:'€299',pkg6:'€1.495',pkg13:'€2.990'},
          {area:'Volledige armen + oksels',single:'€195',pkg6:'€975',pkg13:'€1.950'},
          {area:'Volledige benen + oksels',single:'€245',pkg6:'€1.225',pkg13:'€2.450'},
          {area:'Full body',single:'€329',pkg6:'€1.645',pkg13:'€3.290'},
        ],
      },
    },
    priceNote:'Alle prijzen zijn inclusief 21% btw. De 13 sessies van het pakket 10+3 kun je over meerdere zones verdelen. Hoe dat er voor jou uitziet en de exacte tarieven bespreken we tijdens de gratis huidscan.'
  },
  { id:'deep', num:'02', name:'Deep Cleansing Facial', italic:'Cleansing', nav:'Deep Cleansing Facial', duration:'60 min', sessions:'Maandelijks ritueel',
    img:'/assets/service-deep.webp',
    blurb:'Een verhelderend ritueel dat verstopte, gevoelige of vermoeide huid reset.',
    desc:'Een herstellende, clinical-grade gezichtsbehandeling die de huid grondig reinigt zonder haar uit balans te brengen. Opgebouwd rond de actuele staat van jouw huid — nooit volgens een vast script.',
    forWho:'Verstopte, vette, doffe of reactieve huid die toe is aan een professionele reset.',
    benefits:['Diepgaande poriënreiniging','Zachtere textuur en verfijnde huidtoon','Kalmerend, niet-reactief eindresultaat','Gepersonaliseerd op basis van een huidscan'],
    expect:'Dubbele reiniging, huidanalyse, extracties, masker en een afsluitende massage. Zestig minuten rust.',
    pricing:[
      {label:'Enkele behandeling', value:'€95'},
      {label:'Kuur van 3 behandelingen', value:'€255'},
      {label:'Add-on: LED / kalmerend masker', value:'€25–€35'},
    ],
    priceNote:'Inclusief huidanalyse en een persoonlijk verzorgingsadvies voor thuis. Alle prijzen incl. 21% btw.'
  },
  { id:'glace', num:'03', name:'Glacē Glow Facial', italic:'Glow', nav:'Glacē Glow Facial', duration:'45–60 min', sessions:'Seizoensgebonden',
    img:'/assets/service-glace.webp',
    blurb:'Hydrodermabrasie met de Glacē: reinigen, exfoliëren en hydrateren in één behandeling.',
    desc:'Onze Glow Facial is gebouwd rond de Glacē van Candela. Het apparaat exfolieert de huid terwijl serums eroverheen stromen, gevolgd door een cupping-massage en ledlicht. We sluiten koel af met de Cryo 7.',
    forWho:'Voor iedereen die zich voorbereidt op een moment — of gewoon een betere spiegel wenst op een doordeweekse dag.',
    benefits:['Reinigt en exfolieert de huid','Hydrateert met serums op maat','Cupping-massage en ledlicht','Weinig tot geen hersteltijd, volgens de fabrikant'],
    expect:'Een rustige behandeling in stappen: reinigen en exfoliëren, serums, een cupping-massage en een koele afsluiting met ledlicht en de Cryo 7.',
    pricing:[
      {label:'Enkele behandeling', value:'€125'},
      {label:'Kuur van 3 behandelingen', value:'€330'},
      {label:'SkinTech Signature Glow (Deep Cleansing + Glacē)', value:'€165'},
      {label:'Add-on: Glacē finish na laser/facial', value:'€45'},
    ],
    priceNote:'Aanrader in aanloop naar een event, seizoenswissel of een fotoshoot. Alle prijzen incl. 21% btw.'
  },
  { id:'scan', num:'04', name:'Gratis huidscan & consult', italic:'huidscan', nav:'Gratis huidscan', duration:'45 min', sessions:'Jaarlijks',
    img:'/assets/service-scan.webp',
    blurb:'Een technologie-gedreven lezing van je huid, van oppervlak tot diepere lagen.',
    desc:'Een sessie met onze Sylton Observ 520x, die je gezicht in verschillende soorten licht fotografeert en pigmentatie, roodheid en textuur zichtbaar maakt. Je verlaat de kliniek met een geschreven verzorgingsplan — geen verkoopgesprek.',
    forWho:'Voor iedereen die een behandeltraject start, of gewoon helderheid wil over wat de huid werkelijk nodig heeft.',
    benefits:['Multi-spectrum beeldvorming','Persoonlijk, geschreven behandelplan','Vrijblijvend consult','Nulmeting voor voortgangscontrole'],
    expect:'Een rustig gesprek, een korte scan en een volwassen advies waar je op kunt bouwen.',
    pricing:[
      {label:'Laserconsult + patchtest', value:'Gratis'},
      {label:'Huidanalyse / facial-consult', value:'Gratis'},
      {label:'Uitgebreid consult met behandelplan', value:'€35'},
      {label:'No-show / late annulering', value:'€25'},
    ],
    priceNote:'Onze standaard huidscan en laserconsult zijn altijd gratis en vrijblijvend. Alle prijzen incl. 21% btw.'
  },
  { id:'combo', num:'05', name:'Op maat — behandelplan', italic:'op maat', nav:'Behandelplan op maat', duration:'Op maat', sessions:'Traject',
    img:'/assets/service-combo.webp',
    blurb:'Multidisciplinaire trajecten, afgestemd op jouw huid en agenda.',
    desc:'Voor cliënten die streven naar duurzaam resultaat in plaats van losse sessies. We combineren laser, facials en analyse in een kwartaalritme dat bij je leven past.',
    forWho:'Cliënten die zich committeren aan een gezonde huid en zichtbare verfijning op de lange termijn.',
    benefits:['Geïntegreerde multi-device-protocollen','Kwartaalritme met jaarlijkse evaluatie','Voorrang bij boekingen','Eén vaste specialist'],
    expect:'Een uitgebreid startconsult, gevolgd door een plan dat volledig rond jouw doelen is opgebouwd.',
    pricing:[
      {label:'Startconsult & behandelplan', value:'Gratis'},
      {label:'Trajectprijs per kwartaal', value:'Vanaf €495'},
      {label:'Signature Glow (Deep Cleansing + Glacē)', value:'€165 / 3x €450'},
      {label:'Jaarprogramma', value:'Op aanvraag'},
    ],
    priceNote:'Prijs wordt samengesteld op basis van de gekozen behandelingen; altijd transparant en zonder verrassingen. Alle prijzen incl. 21% btw.'
  },
];

const TECH = [
  { id:'gentlemax', name:'GentleMax Pro Plus', sub:'Laser met twee golflengten, van Candela', type:'Laserontharing', region:'Gezicht & lichaam', tones:'Huidtypes I–VI',
    p1:'De laser achter onze laserontharing. De GentleMax Pro Plus is volgens Candela het topmodel van de Gentle Pro-serie en heeft twee lasers in één apparaat: een alexandrietlaser (755 nm) en een Nd:YAG-laser (1064 nm). Het licht wordt opgenomen door het pigment in de haarzakjes en daar omgezet in warmte.',
    p2:'Candela beschrijft de alexandrietlaser als geschikt voor een lichtere huid en fijner haar, en de Nd:YAG-laser voor een donkerdere huid en grover haar. Bij elke puls koelt het ingebouwde Dynamic Cooling Device de huid met een korte koelspray. Welke laser en welke instelling bij jou passen, bepalen we per behandeling.'
  },
  { id:'cryo7', name:'Cryo 7', sub:'Koude-luchtapparaat van Zimmer', type:'Huidkoeling', region:'Gezicht & lichaam', tones:'',
    p1:'De Cryo 7 van Zimmer MedizinSysteme koelt de huid met koude lucht (tot −30 °C), zonder de huid aan te raken. Zimmer noemt onder meer het gebruik bij dermatologische behandelingen, zoals lasertherapie.',
    p2:'Bij SkinTech gebruiken we de Cryo 7 voor het comfort: tijdens laserontharing, zodat de behandeling prettiger aanvoelt, en als koele afsluiting van een facial, zoals bij de Glacē Glow Facial. De luchtstroom is in negen standen in te stellen.'
  },
  { id:'glace', name:'Glacē', sub:'Hydrodermabrasie-systeem van Candela', type:'Signature facial', region:'Gezicht, hals, décolleté', tones:'Veel huidtypes',
    p1:'De kern van onze Glow Facial. Volgens Candela combineert de Glacē hydrodermabrasie met een cupping-massage en ledlicht: een opzetstuk exfolieert de huid terwijl serums eroverheen stromen, waarna een massage en een kalmerende afsluiting volgen.',
    p2:'Candela noemt de behandeling geschikt voor veel huidtypen, met weinig tot geen hersteltijd. Het is verzorging: de Glacē is niet bedoeld om huidaandoeningen te behandelen.'
  },
  { id:'ionto', name:'IONTO Beauty Tower + Peel Sono', sub:'Professioneel multi-modaliteit station', type:'Facial support', region:'Gezicht', tones:'',
    p1:'Ons behandeltorencomplex bundelt vapor, galvanische en hoogfrequente stromen, Peel Sono-ultrasoon en microdermabrasie in één clinical-grade unit. Het vormt de ruggengraat van elke facial die we leveren — van diepe reiniging tot verfijnde afwerking.',
    p2:'Het is, kortweg, het stille werkpaard van de behandelruimte. De huid krijgt er precies wat ze nodig heeft, zonder overbehandeling.'
  },
  { id:'scanner', name:'Sylton Observ 520x', sub:'Multi-spectrum huidanalyse', type:'Consult', region:'Gezicht', tones:'',
    p1:'Onze huidscanner fotografeert je gezicht in verschillende soorten licht en maakt pigmentatie, roodheid en textuur zichtbaar. Het is het startpunt van elk doordacht behandelplan — en een nulmeting waar we op lange termijn steeds naar terugkeren.',
    p2:'Jouw huid, gefotografeerd in verschillende soorten licht.'
  },
];

const FAQS = [
  { q:'Hoeveel laserontharing-sessies heb ik nodig?', a:'De meeste mensen hebben 6 tot 8 sessies nodig, met een tussenpauze van 4–6 weken voor het gezicht en 6–8 weken voor het lichaam. Haar groeit in cycli en de laser werkt alleen in op haar in de actieve groeifase — geduld is onderdeel van het protocol. Eén of twee onderhoudsbehandelingen per jaar houden het resultaat in stand.' },
  { q:'Is de behandeling geschikt voor mijn huidtype?', a:'Volgens Candela is de GentleMax Pro Plus te gebruiken bij huidtypes I t/m VI. Of het bij jouw huid en haar past, bekijken we tijdens het consult, en de instellingen kiezen we per sessie.' },
  { q:'Voel ik veel tijdens de behandeling?', a:'De laser voelt voor de meeste mensen als een warme elastische knip, verzacht door de geïntegreerde koeling. Facials zijn kalmerend of verfrissend-koel. Verdoving is in de regel niet nodig, en we pauzeren op elk moment dat jij dat wilt.' },
  { q:'Hoe bereid ik me voor op mijn eerste sessie?', a:'Blijf vanaf zes weken van tevoren uit de zon en gebruik de laatste twee weken geen zelfbruiner. Laat de behandelzone vier weken met rust (niet harsen of epileren). Scheer de zone 24 uur voor je afspraak. Kom met een schone huid — geen crème of deodorant in de zone. Zodra je kunt boeken, ontvang je bij je afspraak een volledig voorbereidings­advies.' },
  { q:'Hoe ziet de nazorg eruit?', a:'Reken op milde warmte of roodheid gedurende enkele uren. Gebruik de eerste week SPF 50, vermijd sauna, intensief sporten en hete douches de eerste 24 uur, en laat actieve ingrediënten (retinol, zuren) 3 tot 5 dagen achterwege. Drink goed en wees zacht voor de huid — van binnen en van buiten.' },
  { q:'Wat is het verschil tussen de Deep Cleansing en de Glacē Glow?', a:'De Deep Cleansing Facial is een verhelderende reset, opgebouwd rond extracties en het herstellen van de balans — ideaal wanneer de huid verstopt of reactief aanvoelt. De Glacē Glow is een behandeling met de Glacē van Candela: reinigen, exfoliëren en hydrateren, met een cupping-massage en ledlicht. Je kunt beide behandelingen ook afwisselen, bijvoorbeeld per seizoen.' },
  { q:'Heb ik een consult nodig vóór de behandeling?', a:'Ja — elke nieuwe cliënt begint met een huidscan en consult. Zo kunnen we je huid lezen, je doelen begrijpen en een onderbouwd plan schrijven. De huidscan is altijd gratis en volledig vrijblijvend.' },
  { q:'Wat kost een behandeling?', a:'Onze tarieven liggen in lijn met wat je van een boutique laserkliniek mag verwachten. Exacte prijzen verschillen per zone, huidtype en behandeldoel en bespreken we transparant tijdens de gratis huidscan. Kuren zijn altijd voordeliger dan losse sessies.' },
  { q:'Kan ik al een afspraak maken?', a:'Nog niet. SkinTech Laser Clinic opent naar verwachting in het tweede kwartaal van 2027. Via de wachtlijst op deze site kies je de behandeling waarin je geïnteresseerd bent en laat je je gegevens achter. Zodra de agenda opengaat, krijg je van ons één persoonlijk bericht.' },
  { q:'Waar bevindt de kliniek zich?', a:'We openen in Amsterdam. Het adres maken we later bekend.' },
];


let currentRoute = 'home';
let bookingOpen = false;
let currentArticle = null;
/* The address decides the language: English lives under /en. */
let currentLang = (()=>{ try { return /^\/en(\/|$|\.html$)/.test(window.location.pathname) ? 'en' : 'nl'; } catch(e){ return 'nl'; } })();

/* ---- Addresses: every page and article has its own path ---- */
const SITE_ORIGIN = 'https://skintechclinic.nl';
const ROUTE_LIST = ['home','about','services','technology','results','faq','journal','contact','privacy','terms'];
function pathFor(route, lang, article) {
  var base = (lang || currentLang) === 'en' ? '/en' : '';
  if (article) return base + '/journal/' + article;
  if (!route || route === 'home') return base || '/';
  return base + '/' + route;
}
function parsePath(pathname) {
  var clean = String(pathname || '/').replace(/\.html$/, '').replace(/\/index$/, '').replace(/\/+$/, '');
  var parts = clean.split('/').filter(Boolean);
  var lang = 'nl';
  if (parts[0] === 'en') { lang = 'en'; parts.shift(); }
  var route = parts[0] || 'home';
  if (route === 'index') route = 'home';
  var article = (route === 'journal' && parts[1]) ? parts[1] : null;
  if (ROUTE_LIST.indexOf(route) === -1 || parts.length > (article ? 2 : 1)) route = null;
  return { lang: lang, route: route, article: article };
}
/* Heading levels for screen readers: the designs pick heading tags by size, which skips levels
   (a main heading followed by a level 3 or 4). This keeps the tags and styles, and tells assistive
   technology the real depth with aria-level. base = level of the heading the block sits under. */
function outlineHeadings(html, base) {
  var stack = base ? [{ tag: 0, level: base }] : [];
  return String(html).replace(/<h([1-6])(\s[^>]*)?>/g, function(m, tag, attrs) {
    var t = +tag;
    while (stack.length && stack[stack.length - 1].tag >= t) stack.pop();
    var level = stack.length ? stack[stack.length - 1].level + 1 : 1;
    stack.push({ tag: t, level: level });
    if (level === t || /aria-level=/.test(attrs || '')) return m;
    return '<h' + tag + ' aria-level="' + level + '"' + (attrs || '') + '>';
  });
}
const PAGE_TITLES = {
  home:       { nl:'Laserontharing Amsterdam | SkinTech Laser Clinic', en:'Laser hair removal Amsterdam | SkinTech Laser Clinic' },
  about:      { nl:'Over ons | SkinTech Laser Clinic Amsterdam', en:'About us | SkinTech Laser Clinic Amsterdam' },
  services:   { nl:'Behandelingen en tarieven | SkinTech Laser Clinic Amsterdam', en:'Treatments and prices | SkinTech Laser Clinic Amsterdam' },
  technology: { nl:'Technologie | SkinTech Laser Clinic Amsterdam', en:'Technology | SkinTech Laser Clinic Amsterdam' },
  results:    { nl:'Resultaten | SkinTech Laser Clinic Amsterdam', en:'Results | SkinTech Laser Clinic Amsterdam' },
  faq:        { nl:'Veelgestelde vragen | SkinTech Laser Clinic Amsterdam', en:'Frequently asked questions | SkinTech Laser Clinic Amsterdam' },
  journal:    { nl:'Journal: artikelen over laser en huid | SkinTech Laser Clinic', en:'Journal: articles on laser and skin | SkinTech Laser Clinic' },
  contact:    { nl:'Contact en wachtlijst | SkinTech Laser Clinic Amsterdam', en:'Contact and waiting list | SkinTech Laser Clinic Amsterdam' },
  privacy:    { nl:'Privacybeleid | SkinTech Laser Clinic', en:'Privacy policy | SkinTech Laser Clinic' },
  terms:      { nl:'Algemene voorwaarden | SkinTech Laser Clinic', en:'Terms and conditions | SkinTech Laser Clinic' },
};

/* ---- Title length ----
   Search engines cut a page title at about 580 pixels (Arial, 20 px), not at a number of letters.
   titleWidth() adds up the letter widths so a title keeps as much of the clinic name as fits:
   "... | SkinTech Laser Clinic", else "... | SkinTech", else the title alone.
   An article whose headline is too long for that gets a shorter title for search results in
   seoNl / seoEn (see ARTICLES); the headline on the page itself stays as it is.
   The table holds Arial's letter widths in 1/2048 of the font size; letters not listed are 1139.
   tools/prerender.mjs stops the build when a title is still wider than TITLE_MAX. */
const TITLE_MAX = 570;
const TITLE_WIDTHS = {391: "'", 455: "ijl’‘", 532: "|", 569: " !,./:;I[\\]ftíìïîÍÌÏÎīĪ", 682: "()-`r“”·²³", 684: "{}", 717: "•", 727: "\"", 797: "*", 819: "°", 961: "^", 1024: "Jcksvxyzçýÿ", 1196: "+<=>~×", 1251: "FTZß", 1366: "&ABEKPSVXYÉÈËÊÁÀÄÂĒĀ", 1479: "CDHNRUwÚÙÜÛÇÑŪ", 1509: "©®", 1593: "GOQÓÒÖÔŌ", 1706: "Mm", 1708: "½", 1821: "%", 1933: "W", 2048: "—…™", 2079: "@"};
const TITLE_LETTER = {};
Object.keys(TITLE_WIDTHS).forEach(function(w) {
  TITLE_WIDTHS[w].split('').forEach(function(ch) { TITLE_LETTER[ch] = +w; });
});
function titleWidth(text) {
  var units = 0;
  for (var i = 0; i < text.length; i++) units += TITLE_LETTER[text.charAt(i)] || 1139;
  return units / 2048 * 20 * 1.0054;
}
function withClinicName(title) {
  var full = title + ' | SkinTech Laser Clinic';
  if (titleWidth(full) <= TITLE_MAX) return full;
  var short = title + ' | SkinTech';
  return titleWidth(short) <= TITLE_MAX ? short : title;
}
function pageTitle(route, lang, article) {
  var l = lang || currentLang;
  if (article) {
    var a = ARTICLES.find(function(x) { return x.id === article; });
    if (a) return withClinicName(l === 'nl' ? (a.seoNl || a.titleNl) : (a.seoEn || a.titleEn));
  }
  return (PAGE_TITLES[route] || PAGE_TITLES.home)[l];
}

/* ---- Translation helper ---- */
const T = {
  nl: {
    navHome:'Home', navAbout:'Over ons', navServices:'Behandelingen', navTech:'Technologie', navFaq:'FAQ', navContact:'Contact',
    navScan:'Gratis huidscan', navBook:'Wachtlijst',
    heroEyebrow:'Amsterdam · Opening tweede kwartaal 2027',
    heroH1:'Premium laser- en<br/>huidbehandelingen<br/>in <i>Amsterdam.</i>',
    heroIntro:'Voor een gladdere huid, meer comfort en zichtbaar verzorgde resultaten — met geavanceerde technologie, persoonlijke aandacht en een rustige clinic experience.',
    heroBook:'Op de wachtlijst', heroScan:'Gratis huidscan',
    heroSub:'Geavanceerde technologie · Persoonlijke huidanalyse · Rustige clinic-ervaring',
    stat1:'Behandelingen', stat2:'Huidtypes', stat3:'Specialist per cliënt',
    footerCta:'Opening in het <i>tweede kwartaal van 2027</i> — <a href="#" data-book>kom op de wachtlijst →</a>',
    footerColTreat:'Behandelingen', footerColClinic:'Kliniek', footerColFollow:'Volg ons',
    footerJournal:'Journal — binnenkort', footerLegal:'© 2027 SkinTech Laser Clinic · Amsterdam', footerLegal2:'Privacybeleid · Algemene voorwaarden · KvK 42039525',
    bookStep1Title:'Kies een <i>behandeling.</i>', bookStep1Sub:'Eerste bezoek? We raden een gratis huidscan aan.',
    bookStep2Title:'Kies een <i>datum.</i>', bookStep2Sub:'Eerstvolgende beschikbaarheid in onze Amsterdamse clinic.',
    bookStep3Title:'Jouw <i>gegevens.</i>', bookStep3Sub:'We sturen een bevestiging en verzorgingsadvies naar je e-mail.',
    bookStep4Title:'Aanvraag <i>ontvangen.</i>',
    bookDateNext:'Datum kiezen →', bookBack:'← Terug', bookDetailsNext:'Jouw gegevens →', bookConfirm:'Boeking bevestigen →', bookClose:'Sluiten',
    bookNameLabel:'Volledige naam', bookEmailLabel:'E-mail', bookPhoneLabel:'Telefoon (optioneel)', bookNoteLabel:'Iets wat we moeten weten? (optioneel)',
    bookNamePh:'Jouw naam', bookNotePh:'Eerdere behandelingen, huidgevoeligheid, doelen...',
    bookServiceLabel:'Behandeling', bookDateLabel:'Datum', bookTimeLabel:'Tijd',
    days:['Di','Wo','Do','Vr','Za','Ma','Di'],
    timeLabel:'— Tijdstip',
  },
  en: {
    navHome:'Home', navAbout:'About', navServices:'Treatments', navTech:'Technology', navFaq:'FAQ', navContact:'Contact',
    navScan:'Free skin scan', navBook:'Waiting list',
    heroEyebrow:'Amsterdam · Opening second quarter of 2027',
    heroH1:'Premium laser and<br/>skin treatments<br/>in <i>Amsterdam.</i>',
    heroIntro:'For smoother skin, lasting comfort and visibly refined results — with advanced technology, personal attention and a calm clinic experience.',
    heroBook:'Join the waiting list', heroScan:'Free skin scan',
    heroSub:'Advanced technology · Personal skin analysis · Premium clinic experience',
    stat1:'Treatments', stat2:'Skin types', stat3:'Specialist per client',
    footerCta:'Opening in the <i>second quarter of 2027</i> — <a href="#" data-book>join the waiting list →</a>',
    footerColTreat:'Treatments', footerColClinic:'Clinic', footerColFollow:'Follow',
    footerJournal:'Journal — coming soon', footerLegal:'© 2027 SkinTech Laser Clinic · Amsterdam', footerLegal2:'Privacy policy · Terms · KvK 42039525',
    bookStep1Title:'Choose a <i>treatment.</i>', bookStep1Sub:'First visit? We recommend starting with a free skin scan.',
    bookStep2Title:'Pick a <i>date.</i>', bookStep2Sub:'Next available openings at our Amsterdam clinic.',
    bookStep3Title:'Your <i>details.</i>', bookStep3Sub:'We\'ll send confirmation and pre-care notes to your email.',
    bookStep4Title:'Request <i>received.</i>',
    bookDateNext:'Choose date →', bookBack:'← Back', bookDetailsNext:'Your details →', bookConfirm:'Confirm booking →', bookClose:'Close',
    bookNameLabel:'Full name', bookEmailLabel:'Email', bookPhoneLabel:'Phone (optional)', bookNoteLabel:'Anything we should know? (optional)',
    bookNamePh:'Your name', bookNotePh:'Prior treatments, skin sensitivity, goals...',
    bookServiceLabel:'Treatment', bookDateLabel:'Date', bookTimeLabel:'Time',
    days:['Tue','Wed','Thu','Fri','Sat','Mon','Tue'],
    timeLabel:'— Time',
  }
};
function t(key) { return (T[currentLang] || T.nl)[key] || key; }


const SERVICES_EN = [
  { id:'laser', num:'01', name:'Laser Hair Removal', italic:'Removal', nav:'Laser Hair Removal', duration:'30–60 min', sessions:'6–8 sessions',
    img:'/assets/service-laser.webp',
    blurb:'Laser hair removal for long-term hair reduction, with settings matched to your skin type.',
    desc:'We work with the GentleMax Pro Plus by Candela, a laser with two wavelengths. Laser hair removal reduces hair growth over a course of sessions; how much differs from person to person.',
    forWho:'Anyone seeking long-term hair reduction with little upkeep. According to Candela, the GentleMax Pro Plus can be used on skin types I to VI. Whether it suits your skin and hair is assessed in the consultation.',
    benefits:['Long-term hair reduction over a course of sessions','Comfortable thanks to integrated cooling','Two lasers in one device, for lighter and darker skin','Re-calibrated at every session'],
    expect:'A brief consultation and patch test, followed by a treatment that feels like a warm pulse against cool air.',
    pricing:[
      {label:'Upper lip / chin / underarms', value:'From €35'},
      {label:'Bikini line', value:'From €69'},
      {label:'Lower or upper legs', value:'From €129'},
      {label:'Full legs', value:'From €189'},
      {label:'Full body', value:'From €279'},
      {label:'Package 5+1', value:'6 sessions for the price of 5'},
      {label:'Package 10+3', value:'13 sessions for the price of 10'},
    ],
    laserPricing:{
      women:{
        face:[
          {area:'Upper lip',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Chin',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Upper lip + chin',single:'€55',pkg6:'€275',pkg13:'€550'},
          {area:'Sideburns',single:'€45',pkg6:'€225',pkg13:'€450'},
          {area:'Cheeks',single:'€45',pkg6:'€225',pkg13:'€450'},
          {area:'Neck',single:'€50',pkg6:'€250',pkg13:'€500'},
          {area:'Full face',single:'€89',pkg6:'€445',pkg13:'€890'},
        ],
        upperBody:[
          {area:'Underarms',single:'€39',pkg6:'€195',pkg13:'€390'},
          {area:'Half arms',single:'€85',pkg6:'€425',pkg13:'€850'},
          {area:'Full arms',single:'€145',pkg6:'€725',pkg13:'€1,450'},
          {area:'Hands / fingers',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Nipples',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Abdomen line',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Full abdomen',single:'€75',pkg6:'€375',pkg13:'€750'},
          {area:'Lower back',single:'€80',pkg6:'€400',pkg13:'€800'},
          {area:'Full back',single:'€145',pkg6:'€725',pkg13:'€1,450'},
        ],
        bikini:[
          {area:'Bikini line small',single:'€69',pkg6:'€345',pkg13:'€690'},
          {area:'Bikini line extended',single:'€89',pkg6:'€445',pkg13:'€890'},
          {area:'Brazilian / Hollywood',single:'€95',pkg6:'€475',pkg13:'€950'},
          {area:'Buttock line',single:'€45',pkg6:'€225',pkg13:'€450'},
          {area:'Full buttocks',single:'€85',pkg6:'€425',pkg13:'€850'},
        ],
        legs:[
          {area:'Lower legs',single:'€129',pkg6:'€645',pkg13:'€1,290'},
          {area:'Upper legs',single:'€129',pkg6:'€645',pkg13:'€1,290'},
          {area:'Full legs',single:'€189',pkg6:'€945',pkg13:'€1,890'},
          {area:'Feet / toes',single:'€35',pkg6:'€175',pkg13:'€350'},
        ],
        combos:[
          {area:'Underarms + bikini small',single:'€90',pkg6:'€450',pkg13:'€900'},
          {area:'Underarms + bikini extended',single:'€110',pkg6:'€550',pkg13:'€1,100'},
          {area:'Underarms + Brazilian/Hollywood',single:'€130',pkg6:'€650',pkg13:'€1,300'},
          {area:'Lower legs + underarms',single:'€155',pkg6:'€775',pkg13:'€1,550'},
          {area:'Full legs + underarms',single:'€209',pkg6:'€1,045',pkg13:'€2,090'},
          {area:'Full body basic',single:'€279',pkg6:'€1,395',pkg13:'€2,790'},
          {area:'Full body premium',single:'€465',pkg6:'€2,325',pkg13:'€4,650'},
        ],
      },
      men:{
        face:[
          {area:'Beard line shaping',single:'€65',pkg6:'€325',pkg13:'€650'},
          {area:'Neck front/back',single:'€65',pkg6:'€325',pkg13:'€650'},
          {area:'Ears',single:'€35',pkg6:'€175',pkg13:'€350'},
          {area:'Nose',single:'€30',pkg6:'€150',pkg13:'€300'},
          {area:'Full face / beard reduction',single:'€99',pkg6:'€495',pkg13:'€990'},
        ],
        upperBody:[
          {area:'Underarms',single:'€45',pkg6:'€225',pkg13:'€450'},
          {area:'Shoulders',single:'€95',pkg6:'€475',pkg13:'€950'},
          {area:'Chest',single:'€109',pkg6:'€545',pkg13:'€1,090'},
          {area:'Abdomen',single:'€120',pkg6:'€600',pkg13:'€1,200'},
          {area:'Chest + abdomen',single:'€220',pkg6:'€1,100',pkg13:'€2,200'},
          {area:'Upper back',single:'€125',pkg6:'€625',pkg13:'€1,250'},
          {area:'Lower back',single:'€110',pkg6:'€550',pkg13:'€1,100'},
          {area:'Full back',single:'€149',pkg6:'€745',pkg13:'€1,490'},
          {area:'Full arms',single:'€165',pkg6:'€825',pkg13:'€1,650'},
        ],
        lowerBody:[
          {area:'Lower legs',single:'€145',pkg6:'€725',pkg13:'€1,450'},
          {area:'Upper legs',single:'€160',pkg6:'€800',pkg13:'€1,600'},
          {area:'Full legs',single:'€219',pkg6:'€1,095',pkg13:'€2,190'},
          {area:'Buttocks',single:'€125',pkg6:'€625',pkg13:'€1,250'},
        ],
        combos:[
          {area:'Back + shoulders',single:'€225',pkg6:'€1,125',pkg13:'€2,250'},
          {area:'Chest + abdomen',single:'€220',pkg6:'€1,100',pkg13:'€2,200'},
          {area:'Back + chest + abdomen',single:'€299',pkg6:'€1,495',pkg13:'€2,990'},
          {area:'Full arms + underarms',single:'€195',pkg6:'€975',pkg13:'€1,950'},
          {area:'Full legs + underarms',single:'€245',pkg6:'€1,225',pkg13:'€2,450'},
          {area:'Full body',single:'€329',pkg6:'€1,645',pkg13:'€3,290'},
        ],
      },
    },
    priceNote:'All prices include 21% VAT. The 13 sessions of the 10+3 package can be spread over several areas. How that works for you and the exact pricing are discussed during your free skin scan.'
  },
  { id:'deep', num:'02', name:'Deep Cleansing Facial', italic:'Cleansing', nav:'Deep Cleansing Facial', duration:'60 min', sessions:'Monthly ritual',
    img:'/assets/service-deep.webp',
    blurb:'A clarifying ritual that resets congested, reactive, or tired skin.',
    desc:"A restorative, clinical-grade facial that removes impurities without stripping. Built around your skin's current state — never a fixed script.",
    forWho:'Congested, oily, dull or reactive skin in need of a professional reset.',
    benefits:['Deep pore purification','Smoother texture and refined tone','Calming, non-reactive finish','Personalised via skin scan'],
    expect:'Double cleanse, skin analysis, extractions, mask and a closing massage. Sixty minutes of calm.',
    pricing:[
      {label:'Single treatment', value:'€95'},
      {label:'Course of 3 treatments', value:'€255'},
      {label:'Add-on: LED / calming mask', value:'€25–€35'},
    ],
    priceNote:'Includes skin analysis and a personalised at-home care recommendation. All prices include 21% VAT.'
  },
  { id:'glace', num:'03', name:'Glacē Glow Facial', italic:'Glow', nav:'Glacē Glow Facial', duration:'45–60 min', sessions:'Seasonal',
    img:'/assets/service-glace.webp',
    blurb:'Hydrodermabrasion with the Glacē: cleansing, exfoliating and hydrating in one treatment.',
    desc:'Our Glow Facial is built around the Glacē by Candela. The device exfoliates the skin while serums flow over it, followed by a cupping massage and LED light. We finish cool with the Cryo 7.',
    forWho:'Anyone preparing for a moment — or simply wanting a better mirror on an ordinary day.',
    benefits:['Cleanses and exfoliates the skin','Hydrates with serums chosen for your skin','Cupping massage and LED light','Little to no downtime, according to the manufacturer'],
    expect:'A calm treatment in steps: cleansing and exfoliating, serums, a cupping massage and a cool finish with LED light and the Cryo 7.',
    pricing:[
      {label:'Single treatment', value:'€125'},
      {label:'Course of 3 treatments', value:'€330'},
      {label:'SkinTech Signature Glow (Deep Cleansing + Glacē)', value:'€165'},
      {label:'Add-on: Glacē finish after laser/facial', value:'€45'},
    ],
    priceNote:'Ideal before an event, seasonal change or photoshoot. All prices include 21% VAT.'
  },
  { id:'scan', num:'04', name:'Free Skin Scan & Consultation', italic:'Skin Scan', nav:'Free skin scan', duration:'45 min', sessions:'Annual',
    img:'/assets/service-scan.webp',
    blurb:'A technology-led reading of your skin, from surface to deeper layers.',
    desc:'A session with our Sylton Observ 520x, which photographs your face in different kinds of light and shows pigmentation, redness and texture. You leave with a written care plan — not a sales pitch.',
    forWho:'Anyone starting a treatment journey or wanting clarity on what their skin actually needs.',
    benefits:['Multi-spectrum imaging','Personal written treatment plan','No-obligation consultation','Baseline for progress tracking'],
    expect:'A calm conversation, a quick scan and a considered recommendation you can build on.',
    pricing:[
      {label:'Laser consultation + patch test', value:'Free'},
      {label:'Skin analysis / facial consultation', value:'Free'},
      {label:'Extended consultation with treatment plan', value:'€35'},
      {label:'No-show / late cancellation fee', value:'€25'},
    ],
    priceNote:'Our standard skin scan and laser consultation are always free and no-obligation. All prices include 21% VAT.'
  },
  { id:'combo', num:'05', name:'Tailored Treatment Plans', italic:'Tailored', nav:'Tailored Treatment Plan', duration:'Bespoke', sessions:'Programme',
    img:'/assets/service-combo.webp',
    blurb:'Multi-modality programmes shaped to your skin and your calendar.',
    desc:'For clients who want lasting results rather than one-off sessions. We combine laser, facials and analysis in a quarterly rhythm that suits your life.',
    forWho:'Clients committed to long-term skin health and visible, sustained improvement.',
    benefits:['Integrated multi-device protocols','Quarterly rhythm with annual review','Priority booking','Dedicated specialist'],
    expect:'An extended opening consultation, then a programme built entirely around your goals.',
    pricing:[
      {label:'Opening consultation & plan', value:'Free'},
      {label:'Quarterly programme price', value:'From €495'},
      {label:'Signature Glow (Deep Cleansing + Glacē)', value:'€165 / 3x €450'},
      {label:'Annual programme', value:'On request'},
    ],
    priceNote:'Price is composed from your chosen treatments — always transparent, no surprises. All prices include 21% VAT.'
  },
];

const TECH_EN = [
  { id:'gentlemax', name:'GentleMax Pro Plus', sub:'Dual-wavelength laser by Candela', type:'Laser Hair Removal', region:'Face & body', tones:'Skin types I–VI',
    p1:'The laser behind our laser hair removal. According to Candela, the GentleMax Pro Plus is the top model of its Gentle Pro Series and holds two lasers in one device: an Alexandrite laser (755 nm) and an Nd:YAG laser (1064 nm). The light is absorbed by the pigment in the hair follicles and turned into heat there.',
    p2:'Candela describes the Alexandrite laser as suited to lighter skin and finer hair, and the Nd:YAG laser to darker skin and coarser hair. With each pulse, the built-in Dynamic Cooling Device cools the skin with a short burst of cooling spray. Which laser and which settings suit you is decided per treatment.'
  },
  { id:'cryo7', name:'Cryo 7', sub:'Cold-air device by Zimmer', type:'Skin cooling', region:'Face & body', tones:'',
    p1:'The Cryo 7 by Zimmer MedizinSysteme cools the skin with cold air (down to −30 °C), without touching the skin. Among its uses, Zimmer lists dermatology procedures such as laser therapy.',
    p2:'At SkinTech we use the Cryo 7 for comfort: during laser hair removal, so the treatment feels more pleasant, and as the cool finish of a facial, as in the Glacē Glow Facial. The air flow can be set in nine levels.'
  },
  { id:'glace', name:'Glacē', sub:'Hydrodermabrasion system by Candela', type:'Signature facial', region:'Face, neck, décolleté', tones:'Many skin types',
    p1:'The core of our Glow Facial. According to Candela, the Glacē combines hydrodermabrasion with a cupping massage and LED light: a tip exfoliates the skin while serums flow over it, followed by a massage and a calming finish.',
    p2:'Candela describes the treatment as suitable for many skin types, with little to no downtime. It is care: the Glacē is not intended to treat skin conditions.'
  },
  { id:'ionto', name:'IONTO Beauty Tower + Peel Sono', sub:'Professional multi-modality station', type:'Facial support', region:'Face', tones:'',
    p1:'Our treatment tower combines vapour, galvanic and high-frequency currents, Peel Sono ultrasound and microdermabrasion in one clinical-grade unit. It forms the backbone of every facial we deliver.',
    p2:'It is, simply put, the quiet workhorse of the treatment room. The skin receives exactly what it needs, without over-treatment.'
  },
  { id:'scanner', name:'Sylton Observ 520x', sub:'Multi-spectrum skin analysis', type:'Consultation', region:'Face', tones:'',
    p1:"Our skin scanner photographs your face in different kinds of light and shows pigmentation, redness and texture. It's the starting point of every considered treatment plan — and a baseline we return to over time.",
    p2:'Your skin, photographed in different kinds of light.'
  },
];

const FAQS_EN = [
  { q:'How many laser hair removal sessions will I need?', a:'Most people need 6 to 8 sessions, spaced 4–6 weeks apart for the face and 6–8 weeks for the body. Hair grows in cycles and the laser only targets hair in the active growth phase — patience is part of the protocol. One or two maintenance sessions per year sustain results.' },
  { q:'Is the treatment suitable for my skin type?', a:'According to Candela, the GentleMax Pro Plus can be used on skin types I to VI. Whether it suits your skin and hair is assessed in the consultation, and the settings are chosen per session.' },
  { q:'Will I feel much during treatment?', a:'Laser is typically described as a warm elastic snap, softened by integrated cooling. Facials are calming or refreshingly cool. Numbing cream is not usually needed, and we pause at any point you ask.' },
  { q:'How do I prepare for my first session?', a:"Stay out of the sun for six weeks beforehand and do not use self-tanner in the last two weeks. Do not wax or epilate for four weeks, and shave the zone 24 hours before your appointment. Come with clean skin — no cream or deodorant on the area. Once booking opens, you receive a full pre-care guide with your appointment." },
  { q:'What does aftercare look like?', a:'Expect mild warmth or redness for a few hours. Use SPF 50 for the first week, avoid sauna, intense exercise and hot showers for 24 hours, and leave active ingredients (retinol, acids) aside for 3–5 days. Hydrate generously, inside and out.' },
  { q:"What's the difference between Deep Cleansing and Glacē Glow?", a:'Deep Cleansing is a clarifying reset built around extractions and rebalancing — ideal when skin feels congested or reactive. Glacē Glow is a treatment with the Glacē by Candela: cleansing, exfoliating and hydrating, with a cupping massage and LED light. You can also alternate between the two, for example each season.' },
  { q:'Do I need a consultation before treatment?', a:'Yes — every new client begins with a skin scan and consultation. We read your skin, understand your goals and write a plan. The skin scan is always free and completely no-obligation.' },
  { q:'What does a treatment cost?', a:"Our pricing is in line with what you'd expect from a boutique laser clinic. Exact prices vary by zone, skin type and treatment goal and are discussed transparently during the free skin scan. Courses are always more affordable than individual sessions." },
  { q:'Can I book an appointment yet?', a:'Not yet. SkinTech Laser Clinic is expected to open in the second quarter of 2027. Through the waiting list on this site you choose the treatment you are interested in and leave your details. As soon as booking opens, you will receive one personal message from us.' },
  { q:'Where is the clinic?', a:'We are opening in Amsterdam. We will announce the address later.' },
];

/* ===================== Technology ===================== */
const TECH_IMG = {
  gentlemax: '/assets/gentlemax-v2.webp',
  cryo7: '/assets/cryo7.webp',
  glace: '/assets/glace-v2.webp',
  ionto: '/assets/ionto.avif',
  scanner: '/assets/scanner-v2.webp',
};
function attrText(s) {
  return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
}
function techIllus(id, name) {
  const src = TECH_IMG[id];
  if (!src) return '';
  return `<img class="tech-photo" src="${src}" alt="${attrText(name)}" loading="lazy"/>`;
}



const ARTICLES = [
  { id:'beste-tijd-laserontharing', cat:'Tips', catEn:'Tips', date:'2026-12-31',
    titleNl:'Is de winter de beste tijd om te beginnen met laserontharing?',
    titleEn:'Is winter the best time to start laser hair removal?',
    seoNl:'Laserontharing: is de winter de beste tijd?', seoEn:'Laser hair removal: is winter the best time?',
    excerptNl:'De winter is handig om met laseren te beginnen, maar een hele reeks past nooit in één winter. Waarom de zon meer telt dan de maand, en hoe je je moment kiest.',
    excerptEn:'Winter is a handy time to start laser hair removal, but a series never fits into one winter. Why the sun matters more than the month, and how to choose.',
    img:'/assets/journal-beste-tijd-laserontharing.webp',
  },
  { id:'scheren-harsen-of-laseren', cat:'Behandelingen', catEn:'Treatments', date:'2026-12-27',
    titleNl:'Scheren, harsen of laseren: wat past bij jou?',
    titleEn:'Shaving, waxing or laser: which suits you?',
    seoNl:'Scheren, harsen of laseren? De verschillen', seoEn:'Shaving, waxing or laser? The differences',
    excerptNl:'Hoe lang blijft je huid glad, wat voel je en bij welk haar werkt het? Scheren, harsen en laseren naast elkaar, met wat er bij jou past.',
    excerptEn:'How long your skin stays smooth, what you feel and which hair it works on: shaving, waxing and laser side by side, and which one suits you.',
    img:'/assets/journal-scheren-harsen-of-laseren.webp',
  },
  { id:'hoeveel-sessies-laserontharing', cat:'Behandelingen', catEn:'Treatments', date:'2026-12-10',
    titleNl:'Hoeveel sessies laserontharing heb je nodig, en waarom zit er tijd tussen?',
    titleEn:'How many laser hair removal sessions do you need, and why the gaps?',
    seoNl:'Hoeveel sessies laserontharing heb je nodig?', seoEn:'How many laser hair removal sessions?',
    excerptNl:'De bronnen noemen twee tot acht behandelingen, met vier tot acht weken ertussen. Waarom het een reeks is, waarom je moet wachten en wat je in die weken doet.',
    excerptEn:'The sources name two to eight treatments, four to eight weeks apart. Why it is a series, why you have to wait and what to do in those weeks.',
    img:'/assets/journal-hoeveel-sessies-laserontharing.webp',
  },
  { id:'is-laserontharing-blijvend', cat:'Behandelingen', catEn:'Treatments', date:'2026-12-03',
    titleNl:'Is laserontharing blijvend? Het eerlijke antwoord',
    titleEn:'Is laser hair removal permanent? The honest answer',
    seoNl:'Is laserontharing blijvend?', seoEn:'Is laser hair removal permanent?',
    excerptNl:'Laser kan haargroei voor lange tijd duidelijk verminderen. Dat elk haartje voorgoed wegblijft, kan niemand beloven. Wat de bronnen erover zeggen.',
    excerptEn:'Laser can clearly reduce hair growth for a long time. Nobody can promise that every hair stays away for good. What the sources say.',
    img:'/assets/journal-is-laserontharing-blijvend.webp',
  },
  { id:'laser-guide', cat:'Behandelingen', catEn:'Treatments', date:'2026-05-01', updated:'2026-11-23',
    titleNl:'Laserontharing: alles wat je moet weten voor je eerste sessie',
    titleEn:'Laser hair removal: everything you need to know before your first session',
    seoNl:'Laserontharing: wat je vooraf moet weten', seoEn:'Laser hair removal: what to know beforehand',
    excerptNl:'Van voorbereiding tot nazorg — een compleet overzicht van wat je kunt verwachten bij laserontharing met de GentleMax Pro Plus.',
    excerptEn:'From preparation to aftercare — a complete overview of what to expect from laser hair removal with the GentleMax Pro Plus.',
    img:'/assets/service-laser.webp',
  },
  { id:'skin-types', cat:'Huidverzorging', catEn:'Skin Care', date:'2026-04-28', updated:'2026-11-24',
    titleNl:'Huidtype I t/m VI: waarom het uitmaakt voor jouw behandeling',
    titleEn:'Skin type I to VI: why it matters for your treatment',
    seoNl:'Huidtype I t/m VI: waarom het uitmaakt',
    excerptNl:'Niet elke huid reageert hetzelfde. We leggen uit waarom je huidtype bepaalt hoe een laser wordt ingesteld.',
    excerptEn:'Not every skin responds the same way. We explain why your skin type decides how a laser is set.',
    img:'/assets/service-scan.webp',
  },
  { id:'glace-glow', cat:'Behandelingen', catEn:'Treatments', date:'2026-04-20', updated:'2026-11-24',
    titleNl:'Glacē Glow Facial: hoe de behandeling werkt',
    titleEn:'Glacē Glow Facial: how the treatment works',
    excerptNl:'Hydrodermabrasie, een cupping-massage en ledlicht: wat de Candela Glacē doet en wat je ervan mag verwachten.',
    excerptEn:'Hydrodermabrasion, a cupping massage and LED light: what the Candela Glacē does and what you can expect.',
    img:'/assets/service-glace.webp',
  },
  { id:'prep-aftercare', cat:'Tips', catEn:'Tips', date:'2026-04-15', updated:'2026-11-23',
    titleNl:'Voorbereiding en nazorg: zo haal je het meeste uit je behandeling',
    titleEn:'Preparation and aftercare: how to get the most from your treatment',
    seoNl:'Voorbereiding en nazorg: onze checklist', seoEn:'Preparation and aftercare: our checklist',
    excerptNl:'De juiste voorbereiding en nazorg maken het verschil. Onze checklist voor voor en na elke sessie.',
    excerptEn:'The right preparation and aftercare make all the difference. Our checklist for before and after every session.',
    img:'/assets/service-deep.webp',
  },
  { id:'deep-vs-glace', cat:'Vergelijking', catEn:'Comparison', date:'2026-04-10', updated:'2026-11-24',
    titleNl:'Deep Cleansing vs. Glacē Glow: welke facial past bij jou?',
    titleEn:'Deep Cleansing vs. Glacē Glow: which facial suits you?',
    seoNl:'Deep Cleansing vs. Glacē Glow: welke facial?', seoEn:'Deep Cleansing vs. Glacē Glow: which facial?',
    excerptNl:'Twee gezichtsbehandelingen, elk met een eigen doel. De verschillen op een rij, zodat je kunt kiezen.',
    excerptEn:'Two facials, each with its own purpose. The differences side by side, so you can choose.',
    img:'/assets/article-deep-vs-glace.webp',
  },
  { id:'sylton-scan', cat:'Technologie', catEn:'Technology', date:'2026-04-05', updated:'2026-11-24',
    titleNl:'De Sylton Observ 520x: jouw huid in beeld',
    titleEn:'The Sylton Observ 520x: your skin in focus',
    excerptNl:'Wat een huidscan laat zien, wat niet, en waarom elk traject bij ons ermee begint.',
    excerptEn:'What a skin scan shows, what it does not, and why every course with us starts with one.',
    img:'/assets/sylton-scan-v2.webp',
  },
  { id:'ipl-vs-laser', cat:'Vergelijking', catEn:'Comparison', date:'2026-05-01', updated:'2026-11-23',
    titleNl:'IPL vs. laser: wat is het verschil en wat werkt beter?',
    titleEn:'IPL vs. laser: what\'s the difference and which works better?',
    seoEn:'IPL vs. laser hair removal: which works better?',
    excerptNl:'Intense Pulsed Light en echte laser worden vaak door elkaar gehaald. We leggen de wetenschappelijke verschillen uit.',
    excerptEn:'In a trial, laser left fewer hairs than IPL after a year, but it hurt more. What the difference is, and what a home device can do.',
    img:'/assets/article-ipl-vs-laser.webp',
  },
  { id:'laser-donkere-huid', cat:'Huidverzorging', catEn:'Skin Care', date:'2026-04-30', updated:'2026-11-23',
    titleNl:'Laserontharing bij een donkere huid: waar je op let',
    titleEn:'Laser hair removal for dark skin: what to look out for',
    seoNl:'Laserontharing bij donkere huid', seoEn:'Laser hair removal for dark skin',
    excerptNl:'Een donkere huid vraagt om een andere laser. Hoe de Nd:YAG-golflengte dat verschil maakt.',
    excerptEn:'Darker skin calls for a different laser. How the Nd:YAG wavelength makes the difference.',
    img:'/assets/article-laser-dark-skin.webp',
  },
  { id:'huidverbetering-amsterdam', cat:'Huidverzorging', catEn:'Skin Care', date:'2026-04-25', updated:'2026-11-24',
    titleNl:'Huidverbetering in Amsterdam: waar begin je?',
    titleEn:'Skin improvement in Amsterdam: where do you start?',
    seoEn:'Skin improvement in Amsterdam: where to start',
    excerptNl:'Van huidscan tot verzorgingsplan: wat een huidkliniek voor je kan doen, en wanneer je beter naar de huisarts gaat.',
    excerptEn:'From skin scan to care plan: what a skin clinic can do for you, and when it is better to see your GP.',
    img:'/assets/article-skin-amsterdam.webp',
  },
];

// Article content is lazy-loaded from articles-content.js
let ARTICLE_CONTENT = {};
let _articlesLoaded = false;
function loadArticleContent() {
  if (_articlesLoaded) return Promise.resolve();
  return new Promise(function(resolve) {
    var s = document.createElement('script');
    s.src = '/js/articles-content.min.js?v=345ffe09';
    s.onload = function() { _articlesLoaded = true; resolve(); };
    s.onerror = function() { _articlesLoaded = true; resolve(); };
    document.head.appendChild(s);
  });
}




