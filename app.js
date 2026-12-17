/* ============================================================
   INHALT
   ============================================================ */
const LOGO = '/img/logo.png';
document.documentElement.style.setProperty('--logo', `url(${LOGO})`);
const BG_FUCHS = '/img/bg-fuchs.webp';
document.querySelector('[data-site-bg]').src = BG_FUCHS;
const PHONE = '0175 / 1582733';
const TEL = 'tel:+491751582733';

const NAV = [
  ['jagdschein', 'Dein Weg zur Jagd'], ['jagdschule', 'Jagdschule'], ['hundemeute', 'Hundemeute'],
  ['hundeausbildung', 'Hundeausbildung'], ['nachsuche', 'Nachsuchengespanne'], ['weitere-kurse', 'Weitere Kurse'],
  ['https://www.sauenschutzwesten-gleissner.com', 'Sauenschutzwesten Gleißner'], ['partner', 'Partner'],
];
const SCHOOL = [
  ['jagdschule', 'Überblick'], ['jagdschule/revier', 'Das Revier'], ['team', 'Team'], ['module', 'Module'],
];
const TOPICS = ['Jagdkurs (Jagdschein)', 'Jagdaufseher-Lehrgang', 'Fallenkurs', 'Einzelunterricht', 'Hundemeute für Drückjagd', 'Drückjagdplanung', 'Maisjagd', 'Hundeausbildung', 'Falknerkurs', 'Weitschussseminar', 'Erste Hilfe am Hund', 'Sonstiges'];

const I = {
  arrow: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>`,
  right: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="square" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`,
  check: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><path d="m5 12 5 5 9-10"/></svg>`,
  plus: `<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M12 5v14M5 12h14"/></svg>`,
};

/* ---------- Bausteine ---------- */
const ph = t => `<span class="ph">[${t}]</span>`;
/* ============================================================
   DATEN – eine Grenze für alle variablen Inhalte.
   demo  = aktueller Stand mit Platzhaltern
   ============================================================ */
const IMG_JONAS = '/img/img-jonas.webp';
const IMG_MICHAEL = '/img/img-michael.webp';
const IMG_TOBIAS_BUS = '/img/img-tobias-bus.webp';
const IMG_TOBIAS = '/img/img-tobias.webp';
const TOBIAS_CAP = 'Gewinner Stefan Steinberger Gedächtnispokal 2024: Tobias Gleißner mit Uli vom Juragrund, DD';
const TOBIAS_ALT = 'Tobias Gleißner mit Urkunde und Pokal des Stefan Steinberger Gedächtnispokals 2024, neben ihm sein Deutsch-Drahthaar Uli vom Juragrund';
const capFig = (inner, cap) => `<figure class="gal-item" style="margin:0">${inner}<figcaption>${cap}</figcaption></figure>`;
const IMG_JOHANNES = '/img/img-johannes.webp';
const IMG_WOLFGANG = '/img/img-wolfgang.webp';
const IMG_SUSI = '/img/img-susi.webp';
const IMG_KATHL = '/img/img-kathl.webp';
const FRANKONIA_URL = 'https://www.frankonia.de/jagdschulen/bayern/jagdschule-oberpfalz-leuchtenberg/c88d8d0a6097754525e02c2246d8d27f';
/* Echte Bewertungen von Frankonia: Überschrift wörtlich, Initialen und Datum wie dort angezeigt.
   Volltexte nur mit Einverständnis der Verfasser einfügen (Feld text). */
const IMG_JAHRGANG_2026 = '/img/img-jahrgang-2026.webp';
const IMG_GRUPPE_2026_08 = '/img/img-gruppe-2026-08.webp';
const IMG_WAFFEN = '/img/img-waffen.webp';
const IMG_CHAM = '/img/img-cham.webp';
const KURS_IMG = {
  kitzrettung: { src: '/img/kitzrettung.webp', w: 1200, h: 1600 },
  'hzp-1': { src: '/img/hzp-1.webp', w: 1154, h: 1600 },
  'hzp-2': { src: '/img/hzp-2.webp', w: 1028, h: 1312 },
  'bestanden-1': { src: '/img/bestanden-1.webp', w: 1600, h: 1200 },
  'bestanden-2': { src: '/img/bestanden-2.webp', w: 1600, h: 900 },
  'bestanden-3': { src: '/img/bestanden-3.webp', w: 1600, h: 900 },
  'gruppe-morgen': { src: '/img/gruppe-morgen.webp', w: 1600, h: 1200 },
  'wanderung-wald': { src: '/img/wanderung-wald.webp', w: 1600, h: 900 },
  waldlehrpfad: { src: '/img/waldlehrpfad.webp', w: 1600, h: 900 },
  'meute-team': { src: '/img/meute-team.webp', w: 1024, h: 683 },
  'meute-gps-2': { src: '/img/meute-gps-2.webp', w: 1200, h: 1600 },
  'schweissfaehrte-anlegen': { src: '/img/schweissfaehrte-anlegen.webp', w: 1179, h: 1014 },
  'vorstehen-mohn': { src: '/img/vorstehen-mohn.webp', w: 1179, h: 1574 },
  feldtraining: { src: '/img/feldtraining.webp', w: 1252, h: 1600 },
  'wildkunde-praeparate': { src: '/img/wildkunde-praeparate.webp', w: 1200, h: 1600 },
  'gewaesser-teich': { src: '/img/gewaesser-teich.webp', w: 1600, h: 900 },
  'gewaesser-sonne': { src: '/img/gewaesser-sonne.webp', w: 1200, h: 1600 },
  'drahthaar-ablegen': { src: '/img/drahthaar-ablegen.webp', w: 1179, h: 1516 },
  revierarbeit: { src: '/img/revierarbeit.webp', w: 1200, h: 1600 },
  'fallenjagd-ausbilder': { src: '/img/fallenjagd-ausbilder.webp', w: 1200, h: 1600 },
  'falkner-harris': { src: '/img/falkner-harris.webp', w: 1200, h: 1600 },
  'falknerei-ausruestung': { src: '/img/falknerei-ausruestung.webp', w: 1600, h: 1200 },
  raubwildapport: { src: '/img/raubwildapport.webp', w: 1452, h: 1600 },
  'meute-gras': { src: '/img/meute-gras.webp', w: 1200, h: 1600 },
  'meute-schnee-hunde': { src: '/img/meute-schnee-hunde.webp', w: 1066, h: 1600 },
  'meute-treiben': { src: '/img/meute-treiben.webp', w: 1087, h: 1600 },
  'jagdaufseher-abschluss-2': { src: '/img/jagdaufseher-abschluss-2.webp', w: 738, h: 520 },
  'jagdaufseher-feld': { src: '/img/jagdaufseher-feld.webp', w: 1600, h: 1200 },
  'jagdaufseher-wald': { src: '/img/jagdaufseher-wald.webp', w: 1600, h: 1200 },
  'jagdaufseher-abschluss': { src: '/img/jagdaufseher-abschluss.webp', w: 1600, h: 1200 },
  'schiessausbildung': { src: '/img/schiessausbildung.webp', w: 1034, h: 1600 },
  'greifvogelpark-gruppe': { src: '/img/greifvogelpark-gruppe.webp', w: 1600, h: 900 },
  'hochsitzbau-saege': { src: '/img/hochsitzbau-saege.webp', w: 1600, h: 1200 },
  'hochsitzbau-leiter': { src: '/img/hochsitzbau-leiter.webp', w: 1200, h: 1600 },
  'hochsitzbau-gruppe': { src: '/img/hochsitzbau-gruppe.webp', w: 1600, h: 900 },
  'hochsitzbau-messen': { src: '/img/hochsitzbau-messen.webp', w: 1600, h: 900 },
  'strecke-dd': { src: '/img/strecke-dd.webp', w: 1200, h: 1600 },
  'nachsuche': { src: '/img/nachsuche.webp', w: 1200, h: 1600 },
  'meute-gps': { src: '/img/meute-gps.webp', w: 900, h: 1600 },
  'schiesskino': { src: '/img/schiesskino.webp', w: 900, h: 1600 },
  schulung: { src: '/img/schulung.webp', w: 959, h: 1200 },
  waffen: { src: '/img/waffen.webp', w: 1200, h: 1085 },
  hundewesen: { src: '/img/hundewesen.webp', w: 1200, h: 832 },
  revier: { src: '/img/revier.webp', w: 1200, h: 896 },
  bau: { src: '/img/bau.webp', w: 1600, h: 1200 },
  wildbret: { src: '/img/wildbret.webp', w: 845, h: 1200 },
  kunstbau: { src: '/img/kunstbau.webp', w: 854, h: 1200 },
  'ws-range': { src: '/img/ws-range.webp', w: 1200, h: 1600 },
  'ws-podium': { src: '/img/ws-podium.webp', w: 1290, h: 860 },
};
const IMG_JAGDAUFSEHER = '/img/img-jagdaufseher.webp';
const EH_IMG = {
  'eh-ausruestung': { src: '/img/eh-ausruestung.webp', w: 1200, h: 927 },
  'eh-trage': { src: '/img/eh-trage.webp', w: 1200, h: 1187 },
  'eh-vortrag': { src: '/img/eh-vortrag.webp', w: 1200, h: 989 },
  'eh-raum': { src: '/img/eh-raum.webp', w: 1200, h: 920 },
};
var KURS_IMG_EXTRA = { 'm-sammeln': { src: '/img/m-sammeln.webp', w: 1034, h: 1200 }, 'm-tobias': { src: '/img/m-tobias.webp', w: 900, h: 1200 }, 'm-fuehrerin': { src: '/img/m-fuehrerin.webp', w: 826, h: 1200 }, 'm-westen': { src: '/img/m-westen.webp', w: 902, h: 1200 }, 'm-schnee': { src: '/img/m-schnee.webp', w: 863, h: 1200 }, 'm-gruppe': { src: '/img/m-gruppe.webp', w: 1194, h: 1200 }, organe: { src: '/img/organe.webp', w: 938, h: 1200 }, ddoptics: { src: '/img/ddoptics.webp', w: 1200, h: 1174 }, strasser: { src: '/img/strasser.webp', w: 1200, h: 1106 } };
const DEMO_QUOTES = [
  { title: 'Modernes Ausbildungskonzept trifft auf Tradition', name: 'S. S.', date: '14.02.2025', source: 'Frankonia' },
  { title: 'Kompetenz, Praxisnähe und Engagement', name: 'J. W.', date: '20.08.2026', source: 'Frankonia' },
  { title: 'Einfach nur TOP', name: 'K. F.', date: '18.06.2025', source: 'Frankonia' },
  { title: 'Praxisnahe Ausbildung', name: 'M. H.', date: '21.08.2026', source: 'Frankonia' },
  { title: 'Sehr praxisbezogene Ausbildung!', name: 'F. V.', date: '28.07.2025', source: 'Frankonia' },
  { title: 'Sehr Praxisnah', name: 'A. L.', date: '19.08.2026', source: 'Frankonia' },
];
const DATASETS = {
  demo: {
    quotes: DEMO_QUOTES,
    team: [
      {
        name: 'Tobias Gleißner', role: ['Gründer', 'Hundeausbilder', 'Meuteführer', 'Schießausbilder', 'Bestätigter Jagdaufseher', 'Ausbilder Fallenjagd', 'Jagdliche Praxis', 'Hege', 'Hundewesen'], img: IMG_TOBIAS, imgW: 577, imgH: 763,
        imgAlt: TOBIAS_ALT, imgCap: TOBIAS_CAP,
        focus: 'Gründer & Inhaber',
        bio: [
          'Tobias Gleißner hat die Jagdschule Nordoberpfalz aus einer Überzeugung heraus gegründet: Immer mehr wertvolles Wissen über Natur, Jagdtradition und praxisnahe Ausbildung geht verloren. Deshalb will er nicht einfach Jagdscheininhaber ausbilden, sondern echte Vollblutjäger – Jägerinnen und Jäger, die Wald und Wild verstehen, achten und respektieren, und die mit überdurchschnittlich viel Erfahrung in ihr Jägerleben starten.',
          'Sein Weg dorthin: moderne Ausbildung, die sich dem Alltag anpasst – Theorie online, Praxistage individuell gebucht. Tobias ist jeden Tag im Revier und nimmt sich Zeit für seine Teilnehmer, die aus ganz Deutschland zu ihm kommen.',
          'Seine Leidenschaft für die Jagd begann schon in der Jugend, damals als Hundeführer mit seinem ersten Labrador aus Arbeitslinie auf Wettbewerben. Heute ist er passionierter Niederwildjäger, führt Deutsch-Drahthaar und eine eigene Hundemeute, die im Herbst und Winter auf Drückjagden im Einsatz ist. Für Tobias ist Jagd nicht nur Berufung, sondern Lebensphilosophie.',
        ],
        facts: ['Gründer der Jagdschule Nordoberpfalz', 'Vollblutjäger, Hundeführer und Meuteführer', 'Bestätigter Jagdaufseher', 'Schießausbilder', 'Ausbilder für Fallenjagd, jagdliche Praxis, Hege und Hundewesen', 'Sachkunde für Greifvögel', 'Gründer der Leuchtenberger Fuchswoche', 'Erlaubnis nach § 11 Tierschutzgesetz für Hundetraining, Hundezucht und Nutztiere', 'Ausbilder für die Fallenjagd', 'Führer des Deutsch-Drahthaar', 'Meuteführer auf Drückjagden'],
      },
      {
        name: 'Kathl', role: ['Organisation & Verwaltung', 'Jägerin', 'Sauenschutzwesten Gleißner'], img: IMG_KATHL, imgW: 578, imgH: 743,
        imgAlt: 'Kathl mit Hut und Büchse am Waldrand',
        focus: 'Das Herz unserer Jagdschule',
        bio: [
          'Kathl ist die starke Kraft im Hintergrund: Sie kümmert sich mit vollem Einsatz um Organisation, Planung und Verwaltung – damit bei uns alles rund läuft.',
          'Als leidenschaftliche Jägerin und erfahrene Drückjagdgängerin schlägt ihr Herz besonders für die Arbeit mit ihrer Meute. Ihre Meutehunde sind ihr ganzes Herzblut – und wer sie bei einer Jagd erlebt hat, weiß, wie viel Passion dahintersteckt.',
          'Aus dieser Leidenschaft heraus ist auch ihre Selbstständigkeit entstanden: Mit Sauenschutzwesten Gleißner fertigt sie hochwertige, funktionale und sichere Westen für Jagdhunde – von einer Jägerin, die genau weiß, worauf es ankommt.',
        ],
        facts: ['Organisation, Planung und Verwaltung', 'Jägerin und erfahrene Drückjagdgängerin', 'Arbeit mit der eigenen Meute', 'Erlaubnis nach § 11 Tierschutzgesetz für Hundezucht', 'Gründerin von Sauenschutzwesten Gleißner'],
      },
      {
        name: 'Jonas', role: ['Berufsjäger', 'Ranger im Naturpark Steinwald', 'Ausbilder Naturschutz', 'Dozent'], img: IMG_JONAS,
        imgAlt: 'Jonas im verschneiten Wald mit Dachsbracke und Wachtelhund',
        focus: 'Schwerpunkt Naturschutz',
        bio: [
          'Jonas ist gelernter Berufsjäger und arbeitet hauptberuflich als Ranger im Naturpark Steinwald. Naturschutz ist für ihn kein Prüfungsfach, sondern Alltag – genau diesen Bereich verantwortet er bei uns. Als Profi und Allrounder unterrichtet er darüber hinaus in allen Fächern des Jagdkurses.',
          'Erfahrung als Dozent bringt er mit: Neben seinem Revierdienst in einem Hochwildrevier in der Eifel hat er bereits an einer Jagdschule unterrichtet. Und im Revier ist er selten allein unterwegs – seine Dachsbracke und sein Wachtelhund sind meistens dabei.',
        ],
        facts: ['Berufsjäger, Gesellenprüfung 2014', 'Ranger im Naturpark Steinwald', 'Fachgebiet Naturschutz', 'Revierdienst in einem Hochwildrevier in der Eifel', 'Hundeführer: Dachsbracke und Wachtelhund', 'Falknerprüfung abgelegt', 'Jagdhornbläser', 'Mitglied im Netzwerk Große Beutegreifer'],
      },
      {
        name: 'Michael', role: ['Schießleiter', 'Hundeführer', 'Verbandsrichter JGHV', 'Ausbilder Waffenhandhabung'], img: IMG_MICHAEL, imgW: 507, imgH: 790,
        imgAlt: 'Michael im Revier mit Flinte und seiner Drahthaar-Hündin Frieda',
        focus: 'Schwerpunkt Waffenhandhabung & Schießen',
        bio: [
          'Michael kommt vom Schießsport: Seit 2015 ist er aktiver Sportschütze, heute ausgebildeter Schießleiter. Dieses Fachwissen bringt er in die Ausbildung ein – er begleitet unsere Kursteilnehmer in der Praxis der Waffenhandhabung und auf dem Schießstand.',
          'Zur Jagd kam er 2020 als „Spätberufener“, über seine Liebe zur Natur und zum Angeln. Und weil Jagd ohne Hund bekanntlich Schund ist, folgte 2021 Drahthaar-Hündin Frieda. Mit ihr legte er 2022 innerhalb eines Jahres Bringtreue, VJP, HZP, VGP, Brauchbarkeit und Hegewald ab. Inzwischen ist er Verbandsrichter im Jagdgebrauchshundverband (JGHV) und unterstützt so das Jagdhundewesen aktiv.',
        ],
        facts: ['Sportschütze seit 2015', 'Ausgebildeter Schießleiter', 'Jäger seit 2020', 'Hundeführer: Drahthaar-Hündin Frieda', 'Prüfungen 2022: Bringtreue, VJP, HZP, VGP, Brauchbarkeit, Hegewald', 'Verbandsrichter im JGHV'],
      },
      {
        name: 'Günther', role: ['Sportschütze', 'Prüfer Waffensachkunde (§ 7 WaffG)', 'Ausbilder Waffensachkunde'],
        img: '/img/team-guenther.webp', imgW: 900, imgH: 1200, imgAlt: 'Günther bei der Kitzrettung mit einem geretteten Rehkitz in einer Kiste mit Gras',
        focus: 'Schwerpunkt Waffensachkunde & Schießen',
        bio: [
          'Der Senior unter unseren Dozenten: Günther ist seit über 30 Jahren Sportschütze mit Feuerwaffen. Den Jagdschein hat er seit vielen Jahren, dazu eine Jagderlaubnis in zwei Revieren im östlichen Landkreis.',
          'Seit mehreren Jahren ist er staatlich anerkannter Prüfer für Waffensachkunde nach § 7 Waffengesetz. Jedes Jahr führt er mehrere Waffensachkundekurse für Gehegewildbesitzer, Sportschützen und Reservisten durch – diese Erfahrung bringt er in unsere Ausbildung ein.',
        ],
        facts: ['Sportschütze mit Feuerwaffen seit über 30 Jahren', 'Jäger seit vielen Jahren', 'Jagderlaubnis in zwei Revieren im östlichen Landkreis', 'Staatlich anerkannter Prüfer für Waffensachkunde (§ 7 WaffG)', 'Waffensachkundekurse für Gehegewildbesitzer, Sportschützen und Reservisten'],
      },
      {
        name: 'Alex', role: ['Ausbilder Waffenhandhabung', 'Sportschütze', 'Geprüfte Standaufsicht', 'Jäger'],
        img: '/img/team-alex.webp', imgW: 900, imgH: 1200, imgAlt: 'Alex in grüner Trachtenjacke mit Hirschhornknöpfen',
        focus: 'Dein Experte für Sicherheit, Präzision und Waffenhandhabung',
        bio: [
          'Wenn es um den sicheren Umgang mit der Waffe und die genauen Vorgaben der Waffenhandhabung geht, bist du bei Alex in den allerbesten Händen. Als Verwaltungsfachwirt hat er ein geschultes Auge fürs Detail. Er liest den Prüfungsleitfaden nicht nur, er kennt ihn bis ins Kleinste, und sorgt dafür, dass dich in der Prüfung keine bösen Überraschungen erwarten.',
          'Auf dem Schießstand bringt Alex einen enormen Erfahrungsschatz mit: Seit über 40 Jahren ist er Sportschütze; ebenso geprüfte Standaufsicht. Seine Leidenschaft für die Jagd begleitet ihn selbst seit längerer Zeit als aktiver Jagdscheininhaber. Seit über zehn Jahren gibt er sein Wissen als Ausbilder für die praktische Waffenhandhabung weiter.',
          'Mit viel Ruhe, Geduld und einer großen Portion Praxisnähe nimmt Alex dir jede Unsicherheit an der Waffe – damit du nicht nur die Prüfung souverän meisterst, sondern auch später im Revier verantwortungsbewusst unterwegs bist.',
        ],
        facts: ['Sportschütze seit über 40 Jahren', 'Geprüfte Standaufsicht', 'Aktiver Jagdscheininhaber', 'Seit über zehn Jahren Ausbilder für praktische Waffenhandhabung', 'Verwaltungsfachwirt'],
      },
      {
        name: 'Thomas', role: ['Zimmerermeister','Bauleiter','Fachlehrer für Bau und Holztechnik','Jäger und Hundeführer'],
        img: '/img/team-thomas.webp', imgW: 900, imgH: 1200, imgAlt: 'Thomas kniet im Wald neben einem Jagdhund in oranger Signalweste',
        focus: 'Die gute Seele der Jagdschule, wenn es um Holz geht',
        bio: [
          'Thomas ist Zimmerermeister, Bauleiter und Fachlehrer für Bau und Holztechnik – und damit genau der Richtige, wenn es bei uns ums Drumherum geht. Ob Hochsitz, Ausbildungsrevier oder alles, was aus Holz gebaut, repariert oder neu geplant werden muss: Thomas packt an und sorgt dafür, dass es solide steht.',
          'Als Jäger und Hundeführer weiß er, worauf es draußen ankommt – und warum eine sichere Reviereinrichtung kein Nebenthema ist.',
          'Für uns ist Thomas die gute Seele im Hintergrund: Er kümmert sich, ohne dass man lange fragen muss. Auf ihn ist Verlass.',
        ],
        facts: ['Zimmerermeister','Bauleiter','Fachlehrer für Bau und Holztechnik','Jäger und Hundeführer'],
      },
      {
        name: 'Johannes', role: ['Förster', 'Ausbilder Waldbau', 'Landbau', 'Haarwild', 'Federwild'], img: '/img/team-johannes.webp', imgW: 900, imgH: 1200,
        imgAlt: 'Johannes kniet nachts neben einem erlegten Rothirsch am Waldweg',
        focus: 'Schwerpunkt Waldbau, Landbau, Haar- & Federwild',
        bio: [
          'Johannes ist Förster – und damit jeden Tag dort, wo Jagd und Waldbau zusammenkommen. „Von und mit der Natur leben“: So beschreibt er selbst, was ihn antreibt. Seine Verbundenheit zur Natur und seine Liebe zur Jagd kann er in seinem Beruf voll ausleben.',
          'Bei uns unterrichtet er die Fachgebiete Waldbau, Landbau, Haarwild und Federwild. Seine jagdliche Passion reicht vom Fuchs bis zum Hirsch – und genau diese Bandbreite bringt er mit in den Unterricht.',
        ],
        facts: ['Förster', 'Fachgebiet Waldbau', 'Fachgebiet Landbau', 'Fachgebiet Haarwild', 'Fachgebiet Federwild', 'Jagdliche Passion vom Fuchs bis zum Hirsch'],
      },
      {
        name: 'Wolfgang', role: ['Polizeibeamter', 'Jäger und Hundeführer', 'Ausbilder Recht'], img: IMG_WOLFGANG, imgW: 613, imgH: 774,
        imgAlt: 'Wolfgang auf dem Hochsitz im Kiefernwald',
        focus: 'Schwerpunkt Rechtsfächer',
        bio: [
          'Wolfgang ist seit über 25 Jahren als Jäger und Hundeführer aktiv – mit ungebrochener Passion. Hauptberuflich ist er Polizeibeamter und bringt damit die besten Voraussetzungen für die Rechtsfächer mit.',
          'Recht gilt im Jagdkurs oft als trockene Materie. Bei Wolfgang nicht: Kleine Anekdoten zwischendurch lockern den Stoff auf, machen den Unterricht lebendig und sorgen dafür, dass das Wissen hängen bleibt.',
        ],
        facts: ['Jäger seit über 25 Jahren', 'Hundeführer seit über 25 Jahren', 'Polizeibeamter', 'Unterricht in den Rechtsfächern'],
      },
      {
        name: 'Susi', role: ['Jägerin', 'Wildbrethygiene', 'Wildkrankheiten & Erste Hilfe am Jagdhund', 'Physiotherapie'], img: IMG_SUSI, imgW: 594, imgH: 759,
        imgAlt: 'Susi im Wald mit Büchse, Fernglas und ihrem Jagdhund',
        focus: 'Schwerpunkt Wildbrethygiene & Wildkrankheiten',
        bio: [
          'Susi ist in einer Metzgerei aufgewachsen, arbeitet heute in einer Tierarztpraxis und ist selbst Jägerin aus Leidenschaft. Bei uns unterrichtet sie Wildbrethygiene und Wildkrankheiten – praxisnah und mit dem Anspruch, unsere Jagdscheinanwärter verantwortungsvoll auszubilden.',
          'Bei ihr wird nicht nur auf dem Papier gelernt: An einer eigens vorbereiteten Station untersuchen die Jagdscheinanwärter echte Wildorgane, ordnen sie zu und beurteilen, ob sie für den menschlichen Verzehr bedenklich oder unbedenklich sind. Außerdem leitet sie unseren Erste-Hilfe-Kurs für Jagdhunde. Für Susi gehört zur Jagd nicht nur das Handwerk, sondern vor allem Verantwortung und Wissen. Genau das gibt sie weiter.',
          'Außerdem macht Susi die Physiotherapie für unsere Hundemeute – und bietet Physiotherapie auch darüber hinaus an.',
        ],
        factsTitle: 'Was ihr besonders am Herzen liegt',
        facts: ['Sichere und hochwertige Lebensmittel aus Wildbret', 'Schutz des Menschen vor Zoonosen – Krankheiten, die vom Tier übertragen werden', 'Die Gesundheit unserer Jagdhunde, der wichtigsten Helfer im Revier', 'Wildkrankheiten früh erkennen, um Seuchen und Tierleid zu verhindern'],
      },
    ],
    statList: [['über 90 %', 'Erfolgsquote'], ['100 %', 'bestanden in der mündlichen Prüfung – erster Jagdkurs'], ['5,0 / 5', 'bei 10 Bewertungen auf Frankonia'], ['Individuell', 'Praxistage nach deinem Kalender – persönlich betreut']],
    stats: { quote: '100 %' },
    price: '2.490', seats: null, deadline: '',
    times: { days: '', hours: '', practice: 'Praxis draußen' },
    blog: [],
  },
};
const DATA_MODE = 'demo';
const D = () => DATASETS[DATA_MODE];
const txt = v => (typeof v === 'string' && v.startsWith('<span class="ph">')) ? v : String(v ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const plural = (n, one, many) => `${n} ${n === 1 ? one : many}`;
function seatsBadge() {
  const s = D().seats;
  if (s === null) return `<span class="badge">Noch ${ph('X')} Plätze frei</span>`;
  if (s === 0) return `<span class="badge">Ausgebucht – Warteliste möglich</span>`;
  return `<span class="badge">Noch ${plural(s, 'Platz', 'Plätze')} frei</span>`;
}

const checklist = items => `<ul class="checklist">${items.map(i => `<li>${I.check}<span>${i}</span></li>`).join('')}</ul>`;
const photo = label => `<div class="photo" role="img" aria-label="Fotoplatzhalter: ${label}"><span>Foto: ${label}</span></div>`;
const linkCard = (href, tag, title, text, green) => `
  <a class="card${green ? ' card-green' : ''}" href="#${href}">
    <span class="card-arrow">${I.arrow}</span>
    <span class="h3">${title}</span><p>${text}</p>
  </a>`;
const steps = (items, cols = 3) => `<div class="steps grid grid-${cols}">${items.map(([t, p, img]) => `<div class="step${img ? ' step-img' : ''}">${img ? kursFoto(img, '3 / 2') : ''}<span class="h3">${t}</span><p>${p}</p></div>`).join('')}</div>`;
const statsHtml = () => D().statList.length ? `<div class="stats">${D().statList.map(([v, l]) => `<div><strong>${txt(v)}</strong>${txt(l)}</div>`).join('')}</div>` : '';
const STARS = `<span class="stars" aria-label="5 von 5 Sternen">★★★★★</span>`;
const quotes = n => {
  const list = D().quotes.slice(0, n);
  if (!list.length) return `<p class="empty-state">Noch keine Kundenstimmen veröffentlicht.</p>`;
  return `<div class="grid grid-3">${list.map(q => `
  <figure class="quote">${q.source ? STARS : ''}<blockquote${q.title && !q.text ? ' class="quote-title"' : ''}>${q.title && !q.text ? '„' + txt(q.title) + '“' : txt(q.text)}</blockquote>
  <figcaption>${q.name ? `<b>${txt(q.name)}</b>` : ''}${q.source ? `Bewertung auf ${txt(q.source)} · ${txt(q.date)}` : `Jägerprüfung ${txt(q.year)}`}${q.source ? `<a class="text-link quote-link" href="${FRANKONIA_URL}" target="_blank" rel="noopener noreferrer">Auf Frankonia lesen ${I.right}</a>` : ''}</figcaption></figure>`).join('')}</div>`;
};
const ratingSummary = () => DATA_MODE !== 'demo' ? '' : `
  <div class="rating">
    <div class="rating-score"><strong>5,0</strong><span>von 5</span></div>
    <div class="rating-body">
      ${STARS}
      <p><b>10 Bewertungen auf Frankonia</b> – volle Punktzahl in allen sieben Kategorien.</p>
      <ul class="rating-cats">${['Preis/Leistung', 'Theorie', 'Praxis', 'Schießausbildung', 'Ausbilder', 'Ambiente', 'Weiterempfehlung'].map(c => `<li>${c}</li>`).join('')}</ul>
    </div>
    <a class="btn btn-ghost rating-link" href="${FRANKONIA_URL}" target="_blank" rel="noopener noreferrer">Alle Bewertungen lesen</a>
  </div>`;
const sectionHead = (overline, title, lead, aside = '') => `
  <div class="section-head"><div><h2 class="h2">${title}</h2>${lead ? `<p class="lead">${lead}</p>` : ''}</div>${aside}</div>`;
const PHONE_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" aria-hidden="true"><path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/></svg>`;
const callBtn = (label = `Tobias anrufen: ${PHONE}`) => `<a class="btn btn-ghost btn-call-text" href="${TEL}">${PHONE_ICON}${label}</a>`;
const inquiryBtn = (topic, label = 'Kurs anfragen', cls = 'btn-brand') => `<button class="btn ${cls}" type="button" data-inquiry="${topic}">${label}</button>`;

function pageHero({ overline, title, lead, topic, cta, secondary }) {
  return `
  <section class="page-hero">
    <span class="tri tri-tr" aria-hidden="true"></span>
    <div class="wrap">
      <h1 class="h1">${title}</h1>
      <p class="lead">${lead}</p>
      <div class="cta-row"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Mit Tobias sprechen</a>${inquiryBtn(topic, cta, 'btn-ghost')}${secondary || ''}</div>
    </div>
  </section>`;
}

function ctaFinal(topic, title = 'Sprich mit Tobias.', lead = 'Der beste Weg zu deinem Jagdschein beginnt mit einem Gespräch. Unverbindlich und ehrlich: Tobias beantwortet all deine Fragen – und sagt dir auch, ob der Jagdschein zu dir und deinem Alltag passt. Ruf direkt an oder schick eine Anfrage, er meldet sich persönlich bei dir.') {
  return `
  <section class="cta-final" aria-labelledby="cta-final-title">
    <span class="tri tri-bl" aria-hidden="true"></span>
    <div class="wrap">
      <div>
        <h2 class="h2" id="cta-final-title">${title}</h2>
        <p class="lead" style="margin-top:16px">${lead}</p>
        <div class="cta-row" style="margin-top:24px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}${PHONE} anrufen</a></div>
      </div>
      ${formCard({ topic, idPrefix: 'cta', heading: 'Rückruf anfragen', compact: true })}
    </div>
  </section>`;
}

/* ---------- Formular ---------- */
function formCard({ topic = TOPICS[0], idPrefix = 'f', heading = 'Anfrage senden', compact = false }) {
  const p = idPrefix;
  return `
  <div class="form-card" data-form-card data-prefix="${p}">
    <span class="tri tri-tr" aria-hidden="true"></span>
    ${heading ? `<h3 class="h3">${heading}</h3>` : ''}
    <p class="form-sub">Tobias Gleißner ruft Sie persönlich zurück.</p>
    <form novalidate data-inquiry-form>
      <div class="hp" aria-hidden="true"><label for="${p}-website">Website</label><input id="${p}-website" name="website" tabindex="-1" autocomplete="off"></div>
      <div class="field">
        <label for="${p}-topic">Worum geht es?</label>
        <select id="${p}-topic" name="topic">${TOPICS.map(t => `<option${t === topic ? ' selected' : ''}>${t}</option>`).join('')}</select>
      </div>
      <div class="field">
        <label for="${p}-name">Ihr Name</label>
        <input id="${p}-name" name="name" autocomplete="name" autocapitalize="words" enterkeyhint="next" maxlength="120" placeholder="Vor- und Nachname">
        <span class="err" data-err="name"></span>
      </div>
      <div class="field">
        <label for="${p}-contact">E-Mail oder Telefon</label>
        <input id="${p}-contact" name="contact" autocomplete="email" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="next" maxlength="160" placeholder="So erreichen wir Sie">
        <span class="err" data-err="contact"></span>
      </div>
      <div class="field-row" data-meute-fields hidden>
        <div class="field"><label for="${p}-date">Jagdtermin</label><input id="${p}-date" name="date" type="date"></div>
        <div class="field"><label for="${p}-place">Revier / Ort</label><input id="${p}-place" name="place" maxlength="120" placeholder="z. B. Landkreis"></div>
      </div>
      <div data-ws-fields hidden>
        <p class="form-sub" style="margin:4px 0 12px">Angaben zu Ihrer Waffe – damit Fabian die Ballistik vorab berechnen kann.</p>
        <div class="field-row">
          <div class="field"><label for="${p}-waffe">Waffe</label><input id="${p}-waffe" name="waffe" maxlength="120" placeholder="Hersteller und Modell"></div>
          <div class="field"><label for="${p}-kaliber">Kaliber</label><input id="${p}-kaliber" name="kaliber" maxlength="60" autocapitalize="none" placeholder="z. B. .308 Win"></div>
        </div>
        <div class="field-row">
          <div class="field"><label for="${p}-lauf">Lauflänge</label><input id="${p}-lauf" name="lauf" maxlength="40" inputmode="decimal" placeholder="in cm oder Zoll"></div>
          <div class="field"><label for="${p}-muni">Munition</label><input id="${p}-muni" name="muni" maxlength="120" placeholder="Hersteller, Geschoss, Gewicht"></div>
        </div>
        <div class="field"><label for="${p}-zf">Zielfernrohr</label><input id="${p}-zf" name="zf" maxlength="120" placeholder="Hersteller, Modell, Absehen"></div>
        <label class="consent" style="margin-top:0"><input type="checkbox" name="leihwaffe"><span>Ich habe keine eigene Waffe und möchte eine Leihwaffe (gegen Aufpreis).</span></label>
        <label class="consent" style="margin-top:0"><input type="checkbox" name="zusatztag"><span>Ich möchte in Italien einen Tag länger bleiben.</span></label>
        <label class="consent" style="margin-top:0"><input type="checkbox" name="einzeltraining"><span>Ich möchte Einzeltraining mit Fabian dazubuchen.</span></label>
      </div>
      ${compact ? '' : `<div class="field">
        <label for="${p}-msg">Nachricht <span class="opt">(optional)</span></label>
        <textarea id="${p}-msg" name="msg" maxlength="2000" enterkeyhint="done" placeholder="Fragen, Wunschtermin, Vorerfahrung …"></textarea>
      </div>`}
      <label class="consent"><input type="checkbox" name="consent"><span>Ich habe die <a class="text-link" href="#datenschutz">Datenschutzerklärung</a> gelesen. Meine Angaben werden nur zur Bearbeitung meiner Anfrage verwendet.</span></label>
      <span class="err field consent-err" data-err="consent" style="display:block"></span>
      <button class="btn btn-brand btn-block" type="submit">Rückruf anfragen</button>
      <p class="fine">Lieber anrufen? <a href="${TEL}">${PHONE}</a></p>
    </form>
  </div>`;
}



/* ============================================================
   SEITEN
   ============================================================ */
const PAGES = {
  start: {
    title: 'Jagdschule Nordoberpfalz – Jagdkurs und Jagdschein in Leuchtenberg', desc: 'Jagdkurs mit Theorie online und 8 Praxistagen im eigenen Revier in Leuchtenberg (Oberpfalz). Dazu Hundeausbildung, Hundemeute für Drückjagden und Jagdaufseher-Lehrgang.', topic: 'Jagdkurs (Jagdschein)',
    render: () => startStage(),
  },

  jagdschein: {
    title: 'Dein Weg zur Jagd', desc: 'Wie du in Bayern Jäger wirst: Voraussetzungen, Ausbildung, Jägerprüfung und Kosten – und wie Tobias Gleißner dich auf dem Weg begleitet.', topic: 'Jagdkurs (Jagdschein)',
    render: () => `
    ${photoHero({ img: BG_FUCHS, pos: '80% 75%', fx: 'dust', title: 'Dein Weg zur Jagd.', lead: 'Du interessierst dich für die Jagd, aber hast noch viele Fragen? Hier beantworten wir sie ehrlich: ob die Jagd zu dir passt, was du brauchst, wie die Prüfung abläuft, was es wirklich kostet – und wie es danach weitergeht.', topic: 'Jagdkurs (Jagdschein)', cta: 'Kursplatz anfragen' })}
    <section class="section" style="padding-top:var(--space-5)"><div class="wrap">
      <nav class="toc" aria-label="Inhalt">
        ${[['passt', 'Passt die Jagd zu mir?'], ['voraussetzungen', 'Voraussetzungen'], ['ablauf', 'Ausbildung & Prüfung'], ['zeit', 'Zeitaufwand'], ['kosten', 'Kosten'], ['danach', 'Nach der Prüfung']].map(([id, l]) => `<a href="#jagdschein" data-scroll="${id}">${l}</a>`).join('')}
      </nav>
    </div></section>

    <section class="section" id="passt"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      ${kursFoto('waldlehrpfad', '4 / 5')}
      <div>
        <h2 class="h2">Passt die Jagd zu mir?</h2>
        <p class="lead" style="margin-top:16px">Jäger sind keine Exoten. Heute machen Menschen aus allen Berufen und Lebenslagen den Jagdschein. Was sie verbindet, ist nicht ihre Herkunft – sondern die Lust, draußen zu sein und Verantwortung zu übernehmen.</p>
        <h3 class="h3" style="margin:28px 0 12px">Du bist hier richtig, wenn du …</h3>
        ${checklist([
          'gern draußen bist und die Natur nicht nur anschauen, sondern verstehen willst',
          'wissen willst, woher dein Fleisch kommt – und es selbst versorgen möchtest',
          'Verantwortung für Wald, Wild und Lebensräume übernehmen willst',
          'Lust auf ein Handwerk hast, für das man Wissen, Können und Respekt braucht',
        ])}
        <p class="calm-note">Vorkenntnisse? Brauchst du nicht. Eine Jägerfamilie auch nicht. Wir fangen mit dir bei null an.</p>
      </div>
    </div></section>

    <section class="section" id="kitzrettung"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">Jagd heißt auch: Leben retten.</h2>
        <p class="lead" style="margin-top:16px">Im Frühjahr legen Rehgeißen ihre Kitze ins hohe Gras. Droht Gefahr, ducken sich die Kitze und bleiben reglos liegen – vor dem Mähwerk ist das ihr Todesurteil.</p>
        <p class="lead" style="margin-top:12px">Deshalb gehen Jäger vor der Mahd gemeinsam mit den Landwirten die Wiesen ab. Gefundene Kitze werden mit Handschuhen und Gras aufgenommen, damit kein Menschengeruch an ihnen haftet, und sicher an den Rand gebracht.</p>
        <p style="margin-top:12px; color:var(--ink-muted)">Auch das ist Jagd: Verantwortung für das Wild – nicht nur im Herbst, sondern das ganze Jahr.</p>
      </div>
      ${kursFoto('kitzrettung', '4 / 5')}
    </div></section>

    <section class="section" id="voraussetzungen"><div class="wrap">
      ${sectionHead('Voraussetzungen', 'Was du brauchst.', 'Die Voraussetzungen in Bayern regelt die Jäger- und Falknerprüfungsordnung. Das meiste davon erledigt sich mit unserem Kurs von selbst.')}
      <div class="grid grid-2" style="gap:var(--space-6); align-items:start">
        <div class="card"><span class="h3">Für die Jägerprüfung</span>${checklist([
          'Mindestens 15 Jahre alt – Minderjährige brauchen die Einverständniserklärung der Eltern',
          'Nachweis der jagdlichen Ausbildung: mindestens 120 Stunden, davon mindestens 60 Stunden Praxis – bekommst du bei uns',
          'Nachweis der Schießausbildung (Flinte, Kugel, Kurzwaffe, Schießkino) – machst du bei uns',
          'Nachweis über einen Lehrgang zur Fallenjagd oder eine Verzichtserklärung – den Fallenkurs kannst du bei uns machen',
          'Anmeldung bei der Prüfungsbehörde spätestens vier Wochen vor dem Termin, Prüfungsgebühr 280 €',
        ])}</div>
        <div class="card"><span class="h3">Für den Jagdschein danach</span>${checklist([
          'Bestandene Jägerprüfung',
          'Persönliche Zuverlässigkeit und körperliche Eignung',
          'Jagdhaftpflichtversicherung (mindestens 500.000 € Personen- und 50.000 € Sachschäden)',
          'Antrag beim Landratsamt – Jahresjagdschein ab 18, davor Jugendjagdschein ab 16',
        ])}</div>
      </div>
    </div></section>

    <section class="section" id="ablauf"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:start">
      <div>
        <h2 class="h2">Wie läuft die Jägerprüfung?</h2>
        <p class="lead" style="margin-top:16px">Die Jägerprüfung ist eine staatliche Prüfung. In Bayern findet sie mindestens viermal im Jahr an mehreren Standorten statt. Du meldest dich spätestens vier Wochen vorher bei der Prüfungsbehörde an.</p>
        <p class="lead" style="margin-top:12px">Angst davor? Verständlich. Über 90 % unserer Teilnehmer bestehen – weil sie nicht nur auswendig lernen, sondern verstehen, was sie tun.</p>
        <p style="margin-top:24px"><a class="text-link" href="#jagdschule/kurs">So bereitet dich unser Jagdkurs vor ${I.right}</a></p>
      </div>
      <div class="card"><span class="h3">Drei Prüfungsteile</span>${checklist([
        'Schriftlich – Fragen aus allen Sachgebieten',
        'Mündlich – Gespräch mit dem Prüfungsausschuss',
        'Praktisch – unter anderem sicherer Umgang mit der Waffe',
      ])}<p class="calm-note">Die Schießnachweise erbringst du schon vorher in der Ausbildung: Flinte, Kugel, Kurzwaffe und Schießkino.</p></div>
    </div></section>

    <section class="section" id="zeit"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">Wie viel Zeit brauche ich?</h2>
        <p class="lead" style="margin-top:16px">Unser Kurs ist für Menschen mit Job und Familie gemacht. Die Theorie lernst du online in deinem Tempo – abends, am Wochenende oder unterwegs. Für die Praxis kommst du an 8 Praxistagen zu uns, und die Termine legst du so, wie es zu deinem Kalender passt.</p>
        <p class="lead" style="margin-top:12px">Wie viel du pro Woche einplanen solltest, hängt davon ab, wann du in die Prüfung gehen willst. Das bespricht Tobias ehrlich mit dir – bevor du dich anmeldest.</p>
        <div class="cta-row" style="margin-top:24px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Zeitplan mit Tobias besprechen</a></div>
      </div>
      ${kursFoto('hundewesen', '4 / 3')}
    </div></section>

    <section class="section" id="kosten"><div class="wrap">
      ${sectionHead('Kosten', 'Was kostet der Jagdschein – ehrlich gerechnet?', 'Keine versteckten Kosten: Hier siehst du, was auf dich zukommt.')}
      <table class="cost-table">
        <tr class="cost-main"><th>Jagdkurs bei uns</th><td><b>2.490 €</b> – Theorie online, alle Lehrmaterialien, 8 Praxistage, Schießausbildung</td></tr>
        <tr><th>Schießstand und Munition</th><td>Je nach Umfang – Tobias nennt dir im Gespräch einen realistischen Betrag</td></tr>
        <tr><th>Staatliche Prüfungsgebühr</th><td><b>280 €</b></td></tr>
        <tr><th>Jagdschein beim Landratsamt</th><td>Jahres- oder Dreijahresjagdschein, die Gebühr legt dein Landratsamt fest</td></tr>
        <tr><th>Jagdhaftpflichtversicherung</th><td>Pflicht für den Jagdschein, jährlicher Beitrag</td></tr>
      </table>
      <p class="calm-note" style="max-width:820px">Waffe und Ausrüstung brauchst du für den Kurs nicht. Was du später wirklich brauchst – und was nicht –, bespricht Tobias mit dir. So vermeidest du teure Fehlkäufe.</p>
    </div></section>

    <section class="section band" id="danach"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">Und nach der Prüfung?</h2>
        <p class="lead" style="margin-top:16px; color:rgba(255,255,255,0.85)">Mit dem Prüfungszeugnis beantragst du deinen Jagdschein beim Landratsamt. Dafür brauchst du die Jagdhaftpflichtversicherung. Dann darfst du jagen – in einem Revier, dessen Inhaber dich einlädt oder dir eine Jagderlaubnis gibt.</p>
        <p class="lead" style="margin-top:12px; color:rgba(255,255,255,0.85)">Genau hier stehen viele Jungjäger allein da. Bei uns nicht: Tobias steht seinen Jungjägern zur Seite, wenn die ersten eigenen Schritte im Revier anstehen.</p>
        <div class="cta-row" style="margin-top:32px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Mit Tobias sprechen</a></div>
      </div>
      ${kursFoto('m-tobias', '4 / 3')}
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead('Häufige Fragen', 'Was Einsteiger uns oft fragen.')}
      <div class="faq">${[
        ['Ich weiß noch gar nicht, ob ich das wirklich will.', 'Dann ist ein Gespräch mit Tobias genau richtig. Unverbindlich, ohne Verkaufsdruck – er sagt dir ehrlich, was auf dich zukommt und ob der Jagdschein zu dir passt.'],
        ['Ich hatte noch nie eine Waffe in der Hand.', 'Das geht den meisten so. Die Schießausbildung beginnt bei null – Schritt für Schritt und unter Anleitung, unter anderem von unserem Schießleiter Michael.'],
        ['Muss ich Tiere töten können?', 'Jagd heißt auch, Leben zu nehmen – das gehört ehrlich dazu. Wir zeigen dir, wie man das verantwortungsvoll, sicher und mit Respekt vor dem Tier tut. Und wir sprechen offen darüber.'],
      ].map(([q, a]) => `<details><summary>${q}${I.plus}</summary><p>${a}</p></details>`).join('')}</div>
    </div></section>
    ${ctaFinal('Jagdkurs (Jagdschein)', 'Noch Fragen? Ruf einfach an.')}`,
  },

  jagdschule: {
    title: 'Die Jagdschule', desc: 'Die Jagdschule Nordoberpfalz in Leuchtenberg: Theorie online, 8 Praxistage am Waldlehrpfad, Schießausbildung und Prüfungsvorbereitung. Jagdkurs 2.490 €.', topic: 'Jagdkurs (Jagdschein)', school: true, noSubnav: true,
    render: () => `
    ${photoHero({ img: KURS_IMG.revier.src, pos: 'center 8%', fx: 'dust', title: 'Modernes Ausbildungskonzept trifft Tradition.', lead: 'Hier siehst du alles auf einen Blick: wie wir ausbilden, wo du lernst, wer dich ausbildet – und warum unsere Absolventen nicht nur bestehen, sondern als echte Jäger starten.', topic: 'Jagdkurs (Jagdschein)', cta: 'Kursplatz anfragen' })}
    ${chapterBar()}
    <div id="warum" data-chapter="warum">
    ${philosophie({ src: IMG_TOBIAS, alt: TOBIAS_ALT, cap: TOBIAS_CAP, w: 577, h: 763 })}
    ${kursVergleich()}
    </div>
    ${revierFlug()}
    ${revierKarte()}
    <section class="section"><div class="wrap">
      <div class="grid grid-2" style="gap:var(--space-5)">
        ${[['Waffenhandhabung', 'Büchse und Flinte unter Anleitung – Handgriff für Handgriff, bis alles sitzt.', 'waffen'], ['Draußen im Revier', 'Praxis auf Feld und Wiese: Waffenhandhabung, Hundearbeit, Ansprechen.', 'revier'], ['Reviereinrichtungen', 'Selbst mit anpacken – vom Stangenholz bis zur fertigen Einrichtung.', 'bau'], ['Hundewesen', 'Hundearbeit live mit unseren Hunden und unserer Meute.', 'hundewesen'], ['Fallenjagd', 'Betonrohrfalle im Revier – Fallenjagd wird bei uns praxisnah gezeigt, Tobias ist Ausbilder für die Fallenjagd.', 'kunstbau']].map(([t, p, k]) => `
          <div>${kursFoto(k)}<div style="margin-top:16px"><span class="h3">${t}</span><p class="muted" style="margin:6px 0 0">${p}</p></div></div>`).join('')}
      </div>
    </div></section>
    <section class="section" id="erfolge" data-chapter="erfolge"><div class="wrap">
      ${sectionHead('Erfolge & Stimmen', 'Bestanden. Und dann ab ins Revier.', 'Unsere Absolventen und ihre Ergebnisse – das beste Argument für die Jagdschule Nordoberpfalz.')}
      ${statsHtml()}
      <div style="margin-top:var(--space-5)">${ratingSummary()}${quotes(6)}</div>
    </div></section>
    <section class="section"><div class="wrap">
      ${sectionHead('Jahrgänge', 'Bestandene Prüfungen.')}
      <div class="grid grid-2" style="gap:var(--space-5)">${jahrgang2026()}${cham()}${waffenhandhabung()}${gruppe2026Aug()}</div>
      <div style="margin-top:var(--space-6)">${gallery([
        ['bestanden-1', 'Jägerprüfung bestanden: das Prüfungszeugnis in der Hand'],
        ['bestanden-2', 'Geschafft – mit Zeugnis'],
        ['bestanden-3', 'Bestanden: der Weg ins Revier ist frei'],
      ])}</div>
    </div></section>
    <div id="kurs" data-chapter="kurs">
    <section class="section" style="padding-bottom:0"><div class="wrap">${sectionHead('Kurs & Preis', 'Der Jagdkurs – Start im März.', 'Theorie online im Live-Unterricht und mit allen Lehrmaterialien ab Tag eins, 8 Praxistage am Waldlehrpfad, Termine nach deinem Kalender.')}</div></section>
    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:start">
      <div>
        ${sectionHead('Das ist drin', 'Alles, was du für die Prüfung brauchst.')}
        ${checklist(['Alle Lehrmaterialien der Jägerschmiede online – sofort nach der Anmeldung', 'Regelmäßiger Live-Unterricht online', 'Lernen im eigenen Tempo – wann und wo es in deinen Alltag passt', '8 Praxistage am Waldlehrpfad und in unseren Lehrrevieren – Termine individuell nach deinem Kalender', 'Übernachtungsmöglichkeiten für Teilnehmer aus ganz Deutschland', 'Aufbrechen, Abbalgen, Revierarbeit, Wildhege und Hundearbeit – selbst gemacht', 'Schießausbildung: Kugel auf 100 m, Schrot und Kurzwaffe – dazu ein Schießkino in der Nähe', 'Sichere Waffenhandhabung', 'Prüfungsvorbereitung'])}
      </div>
      <div class="offer">
        <span class="tri tri-tr" aria-hidden="true"></span>
        <div class="price">2.490 €</div>
        <p class="muted" style="margin:0 0 4px">Jagdkurs · Start im März</p>
        <p class="muted" style="margin:0 0 4px; font-size:14px">zzgl. Schießstand, Munition und Prüfungsgebühr</p>
        ${checklist(['Theorie online – live und in deinem Tempo', '8 Praxistage am Waldlehrpfad – Termine individuell', 'Schießausbildung: 100 m, Schrot, Kurzwaffe und Schießkino', 'Übernachtung möglich', 'Leuchtenberg, Nordoberpfalz'])}
        <a class="btn btn-brand btn-block" href="${TEL}">${PHONE_ICON}Mit Tobias sprechen: ${PHONE}</a>
        <div style="height:8px"></div>${inquiryBtn('Jagdkurs (Jagdschein)', 'Rückruf anfragen', 'btn-ghost btn-block')}
      </div>
    </div></section>
    <section class="section"><div class="wrap">${jaegerschmiede()}</div></section>
    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6)">
      <div>${sectionHead('Prüfungsfächer', 'Was du lernst.')}</div>
      ${checklist(['Wildtierkunde und Wildbiologie', 'Hege, Wildschadenverhütung, Land- und Waldbau', 'Waffenrecht, Waffenkunde und sicherer Umgang', 'Jagdbetrieb und Jagdhundewesen', 'Wildbrethygiene und Versorgung', 'Jagdrecht, Tierschutz und Naturschutz'])}
    </div></section>
    <section class="section"><div class="wrap">
      ${sectionHead('Impressionen', 'So sieht der Jagdkurs aus.', 'Echte Momente aus unseren Kursen – draußen im Revier, beim Handwerk und miteinander.')}
      ${gallery([
        ['revier', 'Waffenhandhabung im Feld', 'gal-wide'],
        ['hundewesen', 'Hundewesen live mit Federwild', 'gal-wide'],
        ['waffen', 'Sicherer Umgang mit der Flinte'],
        ['kunstbau', 'Fallenjagd: Betonrohrfalle im Revier', 'gal-tall'],
        ['wildbret', 'Streifen eines Fuchses zur Balgverwertung', 'gal-tall'],
        ['schulung', 'Gemeinsam vor Ort: Austausch mit den Ausbildern'],
        ['organe', 'Wildbrethygiene: Organe erkennen und beurteilen'],
        ['hochsitzbau-leiter', 'Die Leiter wird zusammengebaut', 'gal-tall'],
        ['revierarbeit', 'Revierarbeit: Pfähle setzen am Waldrand', 'gal-tall'],
        ['schiessausbildung', 'Schießausbildung: liegend aufgelegt mit der Büchse'],
        ['hochsitzbau-messen', 'Maß nehmen nach Bauplan', 'gal-wide'],
        ['greifvogelpark-gruppe', 'Gemeinsam im Wildpark Mehlmeisel', 'gal-wide'],
        ['hochsitzbau-gruppe', 'Einweisung vor dem Bau', 'gal-fill'],
        ['falknerei-ausruestung', 'Im Greifvogelpark: Falknerausrüstung aus nächster Nähe', 'gal-wide'],
        ['schiesskino', 'Schießtraining: 100 m angestrichen, dazu die Rehbockscheibe', 'gal-fill'],
        ['waldlehrpfad', 'Am Waldlehrpfad: Bäume und Lebensräume verstehen'],
        ['wanderung-wald', 'Unterwegs im Revier'],
        ['gruppe-morgen', 'Eine Gruppe, ein Ziel: der Jagdschein'],
      ])}
    </div></section>
    <section class="section"><div class="wrap">
      ${sectionHead('Häufige Fragen', 'Bevor du anfragst.')}
      <div class="faq">${[
        ['Ich bin voll berufstätig – schaffe ich das?', 'Ja, genau dafür ist unser Konzept gemacht: Die Theorie lernst du online in deinem Tempo, die Praxistage buchst du individuell – Tobias ist jeden Tag im Revier und stimmt die Termine mit dir ab.'],
        ['Was ist im Preis nicht enthalten?', 'Schießstand und Munition sowie die staatliche Prüfungsgebühr. Alle Kosten im Überblick findest du unter <a class="text-link" href="#jagdschein">Dein Weg zur Jagd</a>.'],
        ['Ich wohne nicht in der Nähe – geht das trotzdem?', 'Ja. Die Theorie läuft online, und für die Praxistage gibt es Übernachtungsmöglichkeiten. Unsere Teilnehmer kommen aus ganz Deutschland.'],
        ['Kann ich auch Einzelunterricht bekommen?', 'Ja. Einzelunterricht bieten wir zusätzlich an – komplett individuell gestaltbar. Ruf Tobias an und sag ihm, was du lernen willst.'],
      ].map(([q, a]) => `<details><summary>${q}${I.plus}</summary><p>${a}</p></details>`).join('')}</div>
    </div></section>
    </div>
    <div id="kontakt" data-chapter="kontakt">${ctaFinal('Jagdkurs (Jagdschein)', 'Sichere dir deinen Kursplatz.')}</div>`,
  },

  team: {
    title: 'Team', desc: 'Das Ausbilderteam der Jagdschule Nordoberpfalz: Jäger, Berufsjäger, Förster, Schießleiter und Hundeführer aus der Region.', topic: 'Jagdkurs (Jagdschein)', school: true,
    render: () => `
    ${pageHero({ overline: 'Team', title: 'Ausbilder aus der Region.', lead: 'Keine anonymen Dozenten: Bei uns lernst du von Jägern, Hundeführern und Praktikern, die du im Revier wiedertriffst.', topic: 'Jagdkurs (Jagdschein)', cta: 'Kurs anfragen' })}
    <section class="section"><div class="wrap">
      ${D().team.length ? teamHtml(D().team) : `<p class="empty-state">Team-Vorstellung folgt.</p>`}
    </div></section>
    ${ctaFinal('Jagdkurs (Jagdschein)')}`,
  },

  module: {
    title: 'Module', desc: 'Alle Kurse der Jagdschule Nordoberpfalz im Überblick: Jagdkurs, Jagdaufseher-Lehrgang, Fallenkurs, Hundeausbildung, Hundemeute, Erste Hilfe am Hund und Falknerkurs.', topic: 'Jagdkurs (Jagdschein)', school: true,
    render: () => `
    ${pageHero({ title: 'Alle Angebote auf einen Blick.', lead: 'Vom Jagdschein über den Jagdaufseher bis zur Hundeausbildung: kurz und knapp, was wir anbieten. Alles weitere klärst du am besten direkt mit Tobias.', topic: 'Jagdkurs (Jagdschein)', cta: 'Anfrage senden' })}
    <section class="section"><div class="wrap">${moduleGrid()}</div></section>
    ${ctaFinal('Jagdkurs (Jagdschein)')}`,
  },

  hundemeute: {
    title: 'Hundemeute für Drückjagden', desc: 'Die Gleißner-Meute für Drückjagden und Maisjagden, dazu Drückjagdplanung: sauber ausgebildete, geprüfte Hunde, die auch Dickungen und Brombeerflächen zuverlässig durchstöbern.', topic: 'Hundemeute für Drückjagd',
    render: () => `
    ${photoHero({ img: KURS_IMG['m-schnee'].src, pos: 'center 55%', fx: 'snow', overline: 'Deutschlandweit buchbar', title: 'Die Gleißner-Meute für deine Drückjagd.', lead: 'Tobias und Kathl Gleißner stimmen ihre Meute individuell auf dein Revier ab. Sauber ausgebildete, durchgeprüfte Stöberhunde, die Schwarzwild auch in dichten Dickungen und Brombeerflächen in Bewegung bringen – selbst wenn es fest liegt.', topic: 'Hundemeute für Drückjagd', cta: 'Meute anfragen' })}
    <section class="section" style="padding-top:var(--space-5)"><div class="wrap">
      ${gallery([
        ['m-schnee', 'Die Meute stöbert im Schnee', 'gal-wide'],
        ['m-sammeln', 'Sammeln vor der Drückjagd', 'gal-tall'],
        ['m-tobias', 'Hundeführer mit Meutehund im Revier'],
        ['m-westen', 'Kurze Pause – im Einsatz immer mit Schutzweste'],
        ['meute-gps', 'GPS-Ortung: die Laufwege der Meute auf einer Drückjagd'],
        ['meute-gps-2', 'Nach dem Treiben: jede Linie ein Hund'],
        ['m-fuehrerin', 'Hundeführerin mit Meutehund im Schnee', 'gal-tall'],
        ['m-gruppe', 'Die Meute mit Schutzwesten vor dem Hundeanhänger', 'gal-wide'],
        ['meute-gras', 'Hundeführer und Meutehund – beide in Signalfarbe', 'gal-tall'],
        ['meute-schnee-hunde', 'Wiedersehen mit den Hunden im Schnee', 'gal-tall'],
        ['meute-treiben', 'Mit der Meute im Treiben', 'gal-tall'],
      ])}
    </div></section>

    <section class="section"><div class="wrap">
      <h2 class="h2">Das bieten wir dir an.</h2>
      <div class="grid grid-3" style="margin-top:var(--space-5)">
        ${[
          ['Meute für deine Drückjagd', 'Die Gleißner-Meute mit Meuteführern, abgestimmt auf dein Revier und deine Treiben. Deutschlandweit buchbar.', 'Hundemeute für Drückjagd'],
          ['Drückjagdplanung', 'Du richtest eine Drückjagd aus? Tobias und Kathl planen sie mit dir – mit der Erfahrung aus jeder Saison auf Drückjagden.', 'Drückjagdplanung'],
          ['Maisjagden', 'Auch für Maisjagden kannst du die Meute buchen – für Sauen, die sich im Mais eingeschoben haben.', 'Maisjagd'],
        ].map(([t, p, topic]) => `<div class="card"><span class="h3">${t}</span><p>${p}</p><div style="margin-top:auto; padding-top:16px">${inquiryBtn(topic, 'Anfragen', 'btn-ghost')}</div></div>`).join('')}
      </div>
    </div></section>

    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">Die Expertise der Gleißners – dein größter Vorteil.</h2>
        <p class="lead" style="margin-top:16px">Eine Meute ist nur so gut wie die Menschen, die sie führen. Tobias und Kathl sind jede Saison auf Drückjagden im Einsatz, kennen jeden ihrer Hunde bis ins Detail und wissen, wie die Meute in unterschiedlichstem Gelände arbeitet.</p>
        <p class="lead" style="margin-top:12px">Tobias ist Meuteführer, Hundeausbilder mit Erlaubnis nach § 11 Tierschutzgesetz und Jagdaufseher. Kathl ist erfahrene Drückjagdgängerin, für die ihre Meutehunde ihr ganzes Herzblut sind – und fertigt mit Sauenschutzwesten Gleißner die Schutzwesten der Hunde selbst.</p>
        <h3 class="h3" style="margin:28px 0 12px">Abgestimmt auf dein Revier</h3>
        <p style="margin:0 0 12px; color:var(--ink-muted)">Keine Meute von der Stange: Vor jeder Jagd sprechen die beiden mit dir über die Bedingungen und stellen die Meute genau darauf ein.</p>
        ${checklist([
          'Größe der Fläche und Anzahl der Treiben',
          'Gelände: dichte Dickungen, Brombeerflächen oder lichter Bestand',
          'Welches Wild steht – und wo es sich einschiebt',
          'Wie viele Hunde es braucht und in welcher Zusammenstellung',
        ])}
        <p style="margin-top:24px"><a class="text-link" href="https://www.instagram.com/reel/DfIJu-ZtMBy/" target="_blank" rel="noopener noreferrer">Die Meute im Einsatz – Video auf Instagram ansehen ${I.right}</a></p>
      </div>
      ${kursFoto('meute-team', '4 / 5')}
    </div></section>

    <section class="section band"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">Wo einzelne Hunde scheitern, schafft es die Meute.</h2>
        <p class="lead" style="margin-top:16px; color:rgba(255,255,255,0.85)">In dichten Dickungen und Brombeerflächen schaffen es einzelne Hunde heute meist nicht, Schwarzwild effektiv zu bewegen. Die Sauen bleiben fest liegen – und das Treiben läuft ins Leere.</p>
        <p class="lead" style="margin-top:12px; color:rgba(255,255,255,0.85)">Eine eingespielte Meute baut den nötigen Druck auf. Gemeinsam bringen die Hunde auch fest liegendes Schwarzwild auf die Läufe – und vor die Schützen.</p>
        <div class="cta-row" style="margin-top:32px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Meute bei Tobias anfragen</a></div>
      </div>
      <div class="ind-list">
        ${[['Druck statt Einzelkampf', 'Mehrere Hunde arbeiten zusammen und bringen fest liegende Sauen in Bewegung.'], ['Gemacht für schwieriges Gelände', 'Dichte Dickungen und Brombeerflächen, in denen einzelne Hunde meist scheitern.'], ['Bewegtes Wild', 'Die Grundlage für eine erfolgreiche Drückjagd.'], ['Sauber ausgebildet und durchgeprüft', 'Jeder Hund ist geprüft – Leistung, auf die du dich verlassen kannst.']].map(([t, p]) => `<div class="ind-item"><span class="ind-check">${I.check}</span><div><b>${t}</b><p>${p}</p></div></div>`).join('')}
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      <h2 class="h2">Darum lohnt sich die Gleißner-Meute.</h2>
      <div class="grid grid-3 meute-why">
        ${[
          ['Erfahrene Meuteführer', 'Tobias und Kathl führen die Meute selbst. Du hast feste Ansprechpartner – vom ersten Anruf bis zum letzten Treiben.'],
          ['Individuell abgestimmt', 'Die Meute wird auf dein Revier, dein Gelände und deine Treiben eingestellt – nicht umgekehrt.'],
          ['Ausgebildet und durchgeprüft', 'Sauber ausgebildete, geprüfte Hunde – von einem Hundeausbilder mit Erlaubnis nach § 11 Tierschutzgesetz.'],
          ['Schutzweste für jeden Hund', 'Jeder Hund läuft mit einer Sauenschutzweste aus eigener Herstellung.'],
          ['Erste Hilfe im eigenen Team', 'Erste Hilfe am Jagdhund unterrichten wir selbst – das Wissen haben wir im Team.'],
          ['Deutschlandweit im Einsatz', 'Egal, wo dein Revier liegt: Wir kommen mit Hunden und Hundeführern zu deiner Gesellschaftsjagd.'],
        ].map(([t, p]) => `<div class="philo-pillar"><span class="h3">${t}</span><p>${p}</p></div>`).join('')}
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead('So buchst du', 'In drei Schritten zur Meute.')}
      ${steps([['Anfrage', 'Ruf Tobias an oder schick Jagdtermin, Revier und Fläche über das Formular.'], ['Abstimmung auf dein Revier', 'Gelände, Wild, Treiben und Anreise – die Meute wird genau auf deine Jagd eingestellt.'], ['Jagdtag', 'Die Meute kommt mit Tobias und Kathl zu deiner Jagd.']])}
    </div></section>
    ${ctaFinal('Hundemeute für Drückjagd', 'Termin für deine Drückjagd anfragen.', 'Ruf Tobias an und erzähl ihm von deinem Revier – oder nenn uns Datum und Fläche, wir melden uns mit der Verfügbarkeit der Meute.')}`,
  },

  jagdaufseher: {
    title: 'Jagdaufseher-Lehrgang', desc: 'Jagdaufseher-Lehrgang: 5 Tage online, 1 Praxistag mit Prüfung, inklusive Verbissgutachten mit einem Berufsjäger. 499 €.', topic: 'Jagdaufseher-Lehrgang',
    render: () => `
    ${photoHero({ img: IMG_JAGDAUFSEHER, pos: 'center 40%', fx: 'dust', badge: 'Ausgebucht · Voranmeldung für den Herbst möglich', title: 'Ausbildung zum bestätigten Jagdaufseher.', lead: '5 Tage Theorie online, dazu ein Praxistag mit Prüfung bei uns im Revier. So erfüllst du die fachlichen Anforderungen für die Bestätigung durch die Jagdbehörde – mit nur einem Tag vor Ort. Inklusive Verbissgutachten mit einem Berufsjäger.', topic: 'Jagdaufseher-Lehrgang', cta: 'Für den Herbst voranmelden' })}

    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div class="profile-photo"><img src="${IMG_JAGDAUFSEHER}" alt="Schild „Amtlich bestätigter Jagdaufseher“ mit Hirschgeweih auf bayerischen Rauten" width="884" height="1100" loading="lazy" decoding="async"></div>
      <div>
        ${sectionHead('Die Aufgabe', 'Was macht ein bestätigter Jagdaufseher?')}
        <p class="lead" style="margin-bottom:16px">Der bestätigte Jagdaufseher übt im Revier den Jagdschutz aus. Er überwacht, dass die jagd- und naturschutzrechtlichen Vorschriften eingehalten werden – zum Schutz des Wildes und seiner Lebensgrundlagen. Verstöße gegen die Jagdregeln sind mit Strafe oder Geldbuße bedroht.</p>
        <p class="lead" style="margin-bottom:16px">Zum Jagdschutz gehört insbesondere der Schutz des Wildes vor Wilderern, vor Futternot, vor Wildseuchen und vor Beeinträchtigungen durch Tiere, die nicht dem Jagdrecht unterliegen, etwa wildernde Hunde und Katzen.</p>
        ${checklist([
          'Wird vom Revierinhaber vorgeschlagen oder angestellt und von der unteren Jagdbehörde bestätigt',
          'Weist sich mit Dienstausweis aus und trägt bei der Tätigkeit ein Dienstabzeichen',
          'Übt den Jagdschutz neben dem Revierinhaber und der Polizei aus',
          'Berufsjäger und forstlich Ausgebildete haben zusätzlich die Befugnisse der Naturschutzwacht',
        ])}
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead('Impressionen', 'So sieht der Jagdaufseherkurs aus.')}
      <div class="gallery gallery-2">
        ${[['jagdaufseher-feld', 'Praxistag im Revier: Aufgaben im Feld'], ['jagdaufseher-wald', 'Praxistag im Wald, mit den eigenen Hunden'], ['jagdaufseher-abschluss', 'Geschafft: Urkunden zum Abschluss'], ['jagdaufseher-abschluss-2', 'Ein weiterer Kurs mit bestandener Prüfung']].map(([k, cap]) => `<figure class="gal-item">${kursFoto(k, '4 / 3')}<figcaption>${cap}</figcaption></figure>`).join('')}
      </div>
    </div></section>

    <section class="section band"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">5 Tage online. 1 Tag im Revier.</h2>
        <p class="lead" style="margin-top:16px; color:rgba(255,255,255,0.85)">Wie beim Jagdkurs lernst du die Theorie online – an fünf Tagen, bequem von zu Hause und neben Beruf und Familie. Für Praxis und Prüfung kommst du nur einen Tag zu uns ins Revier.</p>
        <p class="lead" style="margin-top:12px; color:rgba(255,255,255,0.85)">Mit bestandener Prüfung hast du deine Lehrgangsbescheinigung – den Nachweis, den die Jagdbehörde für deine Bestätigung verlangt.</p>
        <p style="margin:28px 0 0; color:#fff"><span class="h2">499 €</span><span style="display:block; margin-top:6px; color:rgba(255,255,255,0.75)">Lehrgang komplett: 5 Online-Tage und Praxistag mit Prüfung</span></p>
        <div class="cta-row" style="margin-top:32px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Mit Tobias sprechen</a></div>
      </div>
      <div class="ind-list">
        ${[['5 Tage Theorie online', 'Alle Rechts- und Fachthemen bequem von zu Hause.'], ['1 Praxistag mit Prüfung', 'Im Revier – nur ein Tag vor Ort.'], ['Verbissgutachten mit Berufsjäger', 'Am Weisergatter, direkt im Gelände statt nur auf Folien.'], ['Lehrgangsbescheinigung', 'Dein Nachweis für den Antrag beim Landratsamt.']].map(([t, p]) => `<div class="ind-item"><span class="ind-check">${I.check}</span><div><b>${t}</b><p>${p}</p></div></div>`).join('')}
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead('Voraussetzungen', 'Was du für die Bestätigung brauchst.', 'Bestätigt wird in Bayern von der unteren Jagdbehörde (Landratsamt) auf Antrag des Revierinhabers. Die Bestätigung darf nur versagt werden, wenn kein gültiger Jahresjagdschein vorliegt oder Bedenken gegen die persönliche Zuverlässigkeit oder die fachliche Eignung bestehen.')}
      <div class="grid grid-2" style="gap:var(--space-6); align-items:start">
        <div>
          <h3 class="h3" style="margin-bottom:16px">Persönlich</h3>
          ${checklist([
            'Volljährig',
            'Gültiger Jahresjagdschein',
            'Persönliche Zuverlässigkeit',
            'Ein Revierinhaber, der dich als Jagdaufseher vorschlägt oder anstellt',
          ])}
        </div>
        <div>
          <h3 class="h3" style="margin-bottom:16px">Für den Antrag</h3>
          ${checklist([
            'Bescheinigung über die Teilnahme an einem Lehrgang für Jagdaufseher – die bekommst du bei uns',
            'Kopie des gültigen Jagdscheins',
            'Aktuelles Lichtbild',
            'Gegebenenfalls Nachweis über mehrjährige praktische Erfahrung',
          ])}
        </div>
      </div>
      <p class="muted" style="margin-top:var(--space-5); max-width:820px">Die Behörde berechnet für die Bestätigung in der Regel 7,50 bis 20 Euro zuzüglich der Kosten für das Dienstabzeichen. In Hochwildrevieren über 1.000 ha soll der bestätigte Jagdaufseher Berufsjäger oder forstlich ausgebildet sein.</p>
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead('Der Weg', 'In vier Schritten zur Bestätigung.')}
      ${steps([
        ['5 Tage online', 'Du lernst die Theorie an fünf Tagen online – bequem von zu Hause.'],
        ['Praxistag mit Prüfung', 'Ein Tag bei uns im Revier – Praxis, Verbissgutachten am Weisergatter und Prüfung.'],
        ['Antrag', 'Dein Revierinhaber beantragt die Bestätigung beim Landratsamt – mit Lehrgangsbescheinigung, Jagdschein-Kopie und Lichtbild.'],
        ['Bestätigung', 'Du erhältst Dienstausweis und Dienstabzeichen und übst den Jagdschutz im Revier aus.'],
      ], 4)}
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead('Inhalte', 'Was du im Lehrgang lernst.', 'Der Lehrgang vermittelt die fachliche Eignung, die die Jagdbehörde für die Bestätigung voraussetzt.')}
      <div class="grid grid-3" style="margin-bottom:var(--space-6)">
        ${[
          ['Recht & Befugnisse', ['Aufgaben und Befugnisse des bestätigten Jagdaufsehers', 'Bundesjagdgesetz, Bayerisches Jagdgesetz und Ausführungsverordnung', 'Anhalten, Personalien feststellen, Gegenstände abnehmen', 'Notwehr, Notstand und Festnahmerecht', 'Jagdwilderei erkennen und richtig handeln']],
          ['Jagdschutz in der Praxis', ['Kontrolle im Revier: richtiges Auftreten und Gesprächsführung', 'Wildernde Hunde und Katzen', 'Wildseuchen erkennen und melden', 'Wildfütterung in Notzeiten', 'Waffenrecht im Jagdschutz']],
          ['Wald, Wild & Schaden', ['Forstliches Gutachten und revierweise Aussagen', 'Verbissgutachten an Weisergattern', 'Wild- und Jagdschaden in Land- und Forstwirtschaft', 'Wildunfall', 'Naturschutz im Revier']],
        ].map(([t, items]) => `<div class="card"><span class="h3">${t}</span>${checklist(items)}</div>`).join('')}
      </div>
      <div class="js-box" style="display:block">
        <h3 class="h2">Verbissgutachten – direkt am Weisergatter.</h3>
        <p class="lead" style="margin-top:16px">Mit der Reform des Bayerischen Jagdgesetzes 2026 gehört das Verbissgutachten bei uns fest zur Jagdaufseher-Ausbildung. Dafür kommt eigens ein Berufsjäger dazu.</p>
        <p class="lead" style="margin-top:12px">Alle drei Jahre erstellt die Forstverwaltung für jede Hegegemeinschaft ein Forstliches Gutachten zur Situation der Waldverjüngung, oft ergänzt durch revierweise Aussagen. Die Ergebnisse fließen in die Abschussplanung ein – sie betreffen also jeden, der im Revier Verantwortung trägt.</p>
        <p class="lead" style="margin-top:12px">Im Lehrgang lernst du, wie diese Verbissgutachten funktionieren – und zwar nicht nur theoretisch: An verschiedenen Weisergattern siehst du im direkten Vergleich von gezäunter und ungezäunter Fläche, was Verbiss für die Waldverjüngung bedeutet.</p>
      </div>
    </div></section>
    ${ctaFinal('Jagdaufseher-Lehrgang', 'Der Lehrgang ist ausgebucht – meld dich jetzt für den Herbst vor.', 'Ruf Tobias an und kläre alle Fragen zum Lehrgang und zur Bestätigung – oder schick eine Anfrage, er meldet sich persönlich bei dir.')}`,
  },

  hundeausbildung: {
    title: 'Hundeausbildung', desc: 'Individuelle Jagdhundeausbildung bei Tobias Gleißner: Niederwild, Wasserarbeit an Fließgewässern, Schwarzwild und Schweißarbeit, mit gezielter Prüfungsvorbereitung.', topic: 'Hundeausbildung',
    render: () => `
    ${photoHero({ img: '/img/hund-tobias-urkunde.webp', pos: 'center 38%', portrait: true, cap: 'Unsere kleine Aika, Suchensieger bei der HZP mit 192 Punkten.', fx: 'dust', title: 'Aus der Praxis, für die Praxis!', lead: 'Tobias Gleißner bildet deinen Hund persönlich aus: individuell für die Jagdart, die du brauchst, auf Wunsch bis zur Prüfung. In seinem eigenen Revier hat er alles, was ein Jagdhund lernen muss – vom Niederwild über das Wasser bis zum Schwarzwild und zur Schweißarbeit. Du bekommst einen sauber ausgebildeten, fertig eingejagten Hund zurück.', topic: 'Hundeausbildung', cta: 'Ausbildung anfragen' })}

    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      ${capFig(`<div class="profile-photo"><img src="${IMG_TOBIAS}" alt="${TOBIAS_ALT}" width="577" height="763" loading="lazy" decoding="async"></div>`, TOBIAS_CAP)}
      <div>
        <h2 class="h2">Ein Ausbilder. Für jede Jagdart.</h2>
        <p class="lead" style="margin-top:16px">Dein Hund ist ein Familienmitglied und dein wichtigster Jagdhelfer. Deshalb gibst du ihn nicht irgendwem. Bei uns gibt es keine wechselnden Trainer und keine Hundeschule am Fließband: Tobias bildet jeden Hund selbst aus – von Anfang bis Ende.</p>
        <p class="lead" style="margin-top:12px">Er ist Hundeführer seit seiner Jugend, führt selbst Deutsch-Drahthaar, ist Meuteführer auf Drückjagden und besitzt die Erlaubnis nach § 11 Tierschutzgesetz für Hundetraining, Hundezucht und Nutztiere. Kurz: Er weiß, was ein Jagdhund draußen können muss – weil er es selbst jede Woche im Revier braucht.</p>
        <div style="margin-top:20px"></div>
        ${checklist([
          'Individuell nach deinem Wunsch: für bestimmte Jagdarten oder als Allrounder',
          'Auf Wunsch führt Tobias deinen Hund auch auf die Prüfung',
          'Ausbildung und Einarbeitung im eigenen Revier – unter echten Bedingungen',
          'Du bekommst einen sauber ausgebildeten, fertig eingejagten Hund zurück',
        ])}
        <div class="cta-row" style="margin-top:32px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Mit Tobias über deinen Hund sprechen</a></div>
      </div>
    </div></section>
    <section class="section" style="padding-top:0"><div class="wrap">
      ${sectionHead('Impressionen', 'Aus der Praxis.', 'Tobias und sein Deutsch-Drahthaar bei der Arbeit im Revier.')}
      ${gallery([
        ['nachsuche', 'Nachsuche: Drahthaar am Schweißriemen', 'gal-tall'],
        ['strecke-dd', 'Mit dem eigenen Hund auf der Jagd', 'gal-tall'],
        ['m-tobias', 'Tobias mit Meutehund im Revier', 'gal-tall'],
        ['raubwildapport', 'Raubwildapport: sauber gebracht und gehalten', 'gal-tall'],
      ], 'gallery-4')}
    </div></section>

    <section class="section" style="padding-top:0"><div class="wrap">
      ${sectionHead('', 'Geprüft und bestanden.', 'Hundeführerinnen mit ihren Drahthaar nach der Verbands-Herbstzuchtprüfung.')}
      <div class="gallery gallery-2">
        ${[['hzp-1', 'HZP bestanden: 182 Punkte'], ['hzp-2', 'HZP bestanden: 176 Punkte']].map(([k, cap]) => `<figure class="gal-item">${kursFoto(k, '4 / 5')}<figcaption>${cap}</figcaption></figure>`).join('')}
      </div>
    </div></section>

    <section class="section band"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">Ein Revier, in dem dein Hund alles lernen kann.</h2>
        <p class="lead" style="margin-top:16px; color:rgba(255,255,255,0.85)">Ein Jagdhund lernt nicht auf dem Hundeplatz, sondern draußen. Tobias hat in seinem Revier alle Möglichkeiten, deinen Hund einzuarbeiten – egal ob Feld, Wald oder Wasser.</p>
        <p class="lead" style="margin-top:12px; color:rgba(255,255,255,0.85)">Allein mehrere Kilometer eigene Fließgewässer stehen für die Ausbildung zur Verfügung. So trainiert dein Hund in ganz unterschiedlichen Geländetypen – und kennt später jede Situation, die ihm auf der Jagd begegnet.</p>
      </div>
      <div class="ind-list">
        ${[['Niederwild', 'Eigene Aufzucht von Rebhuhn, Fasan, Tauben und Hasen – Feldarbeit mit echtem Wild.'], ['Mehrere Kilometer Fließgewässer', 'Wasserarbeit in verschiedenen Geländetypen.'], ['Schwarzwild', 'Ausbildung am Schwarzwild für Stöberhunde und Drückjagd.'], ['Schweißarbeit', 'Fährtenarbeit bis zur sicheren Nachsuche.'], ['Wald, Feld und Wiese', 'Vielfältige Revierstrukturen wie im echten Jägerleben.']].map(([t, p]) => `<div class="ind-item"><span class="ind-check">${I.check}</span><div><b>${t}</b><p>${p}</p></div></div>`).join('')}
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead('', 'Trainiert wird draußen.', 'Am Wasser, im Feld und im Wald – dort, wo dein Hund später auch arbeitet.')}
      ${gallery([
        ['gewaesser-teich', 'Gewässer für die Wasserarbeit'],
        ['gewaesser-sonne', 'Schilf, Wasserlinsen, Deckung – wie auf der Jagd'],
        ['drahthaar-ablegen', 'Ablegen: zwei Drahthaar warten ruhig'],
        ['feldtraining', 'Drahthaar, voran!'],
        ['schweissfaehrte-anlegen', 'Vorbereitung für die Schleppenarbeit'],
        ['vorstehen-mohn', 'Vorstehen im Feld – ruhig und fest'],
      ], 'gallery-sq')}
    </div></section>

    <section class="section"><div class="wrap">
      <h2 class="h2">Was Tobias ausbildet.</h2>
      <p class="lead" style="margin-top:16px; max-width:60ch">Ob dein Hund ein Spezialist für eine Jagdart werden soll oder ein vielseitiger Begleiter für alles – die Ausbildung richtet sich nach dir und deinem Hund.</p>
      <div class="grid grid-3 meute-why">
        ${[
          ['Niederwild & Feldarbeit', 'Suche, Vorstehen, Apportieren – mit Wild aus der eigenen Niederwild-Aufzucht.'],
          ['Wasserarbeit', 'An mehreren Kilometern eigener Fließgewässer, in unterschiedlichem Gelände.'],
          ['Stöbern & Schwarzwild', 'Für Drückjagden – von dem Mann, der selbst eine Meute führt.'],
          ['Schweißarbeit', 'Fährtenarbeit Schritt für Schritt, bis dein Hund sicher nachsucht.'],
          ['Prüfungsvorbereitung', 'Gezielt auf die Prüfung, die du anstrebst – auf Wunsch führt Tobias deinen Hund selbst.'],
          ['Einjagen', 'Erfahrung im echten Jagdbetrieb. Dein Hund kommt fertig eingejagt zu dir zurück.'],
        ].map(([t, p]) => `<div class="philo-pillar"><span class="h3">${t}</span><p>${p}</p></div>`).join('')}
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead('So läuft es', 'Von der ersten Frage bis zum fertigen Jagdhund.')}
      ${steps([
        ['Kennenlernen', 'Du erzählst Tobias, welche Rasse, welches Alter und was dein Hund können soll.'],
        ['Individueller Plan', 'Tobias legt fest, wie die Ausbildung für deinen Hund und dein Ziel aussieht.'],
        ['Ausbildung im Revier', 'Dein Hund lernt draußen, unter echten Bedingungen – und wird eingejagt.'],
        ['Prüfung & Übergabe', 'Auf Wunsch führt Tobias ihn auf die Prüfung. Dann bekommst du deinen fertigen Jagdhund zurück.'],
      ], 4)}
    </div></section>

    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      ${kursFoto('hundewesen')}
      <div>
        <h2 class="h2" style="margin-bottom:20px">Dein Ausbilder: Tobias Gleißner.</h2>
        ${checklist([
          'Erlaubnis nach § 11 Tierschutzgesetz für Hundetraining, Hundezucht und Nutztiere',
          'Hundeführer seit der Jugend – damals mit seinem ersten Labrador aus Arbeitslinie auf Wettbewerben',
          'Führer des Deutsch-Drahthaar',
          'Meuteführer: Seine Meute ist im Herbst und Winter auf Drückjagden im Einsatz',
          'Bestätigter Jagdaufseher, Schießausbilder und Ausbilder in der eigenen Jagdschule',
          'Sachkunde für Greifvögel',
        ])}
        <p style="margin-top:24px"><a class="text-link" href="#team">Mehr über Tobias ${I.right}</a></p>
      </div>
    </div></section>

    <section class="section"><div class="wrap">
      ${sectionHead('Häufige Fragen', 'Bevor du anfragst.')}
      <div class="faq">${[
        ['Bildet Tobias wirklich selbst aus?', 'Ja. Jeder Hund wird von Tobias persönlich ausgebildet – keine wechselnden Trainer.'],
        ['Für welche Jagdarten bildet er aus?', 'Für alle: Niederwild, Wasser, Stöbern und Schwarzwild, Schweißarbeit. Individuell nach deinem Wunsch – als Spezialist oder als Allrounder.'],
        ['Führt Tobias meinen Hund auch auf die Prüfung?', 'Ja, wenn du das möchtest. Er bereitet deinen Hund gezielt auf die Prüfung vor und führt ihn selbst.'],
        ['Wie bekomme ich meinen Hund zurück?', 'Sauber ausgebildet und fertig eingejagt – bereit für die Jagd mit dir.'],
      ].map(([q, a]) => `<details><summary>${q}${I.plus}</summary><p>${a}</p></details>`).join('')}</div>
    </div></section>
    ${ctaFinal('Hundeausbildung', 'Ausbildung für deinen Hund anfragen.', 'Ruf Tobias an und erzähl ihm von deinem Hund – Rasse, Alter und was er können soll. Oder schick eine Anfrage, er meldet sich persönlich bei dir.')}`,
  },

  nachsuche: {
    title: 'Nachsuchengespanne', desc: 'Nachsuche ist Pflicht und gelebter Tierschutz. Die Jagdschule Nordoberpfalz unterstützt die Jäger der Region mit lokalen Nachsuchengespannen.', topic: 'Nachsuche',
    render: () => `
    ${photoHero({ img: KURS_IMG['nachsuche'].src, pos: 'center 72%', fx: 'dust', title: 'Nachsuche ist Pflicht. Und Ehrensache.', lead: 'Mit dem Schuss endet die Verantwortung des Jägers nicht – sie beginnt dort erst richtig. Deshalb unterstützt die Jagdschule Nordoberpfalz die Jäger der Region mit eigenen, lokalen Nachsuchengespannen.', topic: 'Nachsuche', actions: '<a class="btn btn-brand" href="#nachsuche/gespanne">Zu den Gespannen</a>' })}
    <section class="section"><div class="wrap" style="max-width:860px">
      <div>
        ${sectionHead('Verpflichtung', 'Waidgerechtigkeit endet nicht mit dem Schuss.')}
        <p class="lead" style="margin-bottom:16px">Jeder Schuss auf ein Lebewesen ist ein Versprechen: dass es schnell geht und dass wir Verantwortung übernehmen, wenn es einmal nicht so kommt. Liegt ein Stück nach dem Schuss nicht im Feuer, ist die Nachsuche keine Kür, sondern Pflicht – rechtlich wie moralisch. Das Bundesjagdgesetz verlangt in § 22a ausdrücklich, krankgeschossenes Wild unverzüglich zu erlegen, um vermeidbare Schmerzen und Leiden zu verhüten.</p>
        <p class="lead" style="margin-bottom:16px">Nachsuche ist gelebter Tierschutz. Ein gut eingearbeitetes Gespann aus Hundeführer und Schweißhund findet das kranke Stück auch dort, wo das menschliche Auge längst nichts mehr sieht – und erspart ihm ein langes, qualvolles Verenden.</p>
        <p class="lead">Und sie ist eine Frage der Haltung. Wie ernst ein Jäger sein Handwerk nimmt, zeigt sich nicht am Schuss, der sitzt, sondern an dem, der es nicht tut.</p>
      </div>
    </div></section>
    <section class="section band" id="gespanne"><div class="wrap">
      ${sectionHead('Aus der Region, für die Region', 'Hilfe mit kurzen Wegen.', 'Eine Nachsuche duldet keinen Aufschub. Darum setzt die Jagdschule Nordoberpfalz auf Gespanne direkt aus der Region: Hundeführer, die das Gelände kennen, schnell vor Ort sind und mit ihren Hunden regelmäßig auf der Fährte arbeiten. So bleibt kein Jäger mit einem kranken Stück allein – und kein Stück unversorgt.')}
      <div class="grid grid-2 gespann-grid" style="margin-top:var(--space-5)">
        <div class="card card-media"><img src="/img/gespann-florian-helgert.webp" width="814" height="597" alt="Florian Helgert kniet im Wald neben seinem Nachsuchenhund" loading="lazy" decoding="async" style="width:100%; height:auto; aspect-ratio:814/597; object-fit:cover; border-radius:var(--radius-sm)"><div class="card-media-body">
          <p class="overline">Nachsuchengespann</p>
          <span class="h3">Florian Helgert</span>
          <p>Mit „Aika von Wurmsgefäll“</p>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-brand" href="tel:+4915154636011">0151 / 54636011 anrufen</a></div>
        </div></div>
        <div class="card card-media"><img src="/img/gespann-simon-heiser.webp?v=2" width="814" height="626" alt="Simon Heiser kniet im Herbstwald neben einer erlegten Sau, sein Schweißhund in Signalweste daneben" loading="lazy" decoding="async" style="width:100%; height:auto; aspect-ratio:814/626; object-fit:cover; border-radius:var(--radius-sm)"><div class="card-media-body">
          <p class="overline">Nachsuchengespann</p>
          <span class="h3">Simon Heiser</span>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-brand" href="tel:+491721377419">0172 / 1377419 anrufen</a></div>
        </div></div>
      </div>
    </div></section>
`,
  },

  'weitere-kurse': {
    title: 'Weitere Kurse', desc: 'Weitere Kurse der Jagdschule Nordoberpfalz: Jagdaufseher-Lehrgang, Weitschussseminar, Erste Hilfe am Jagdhund, Falknerkurs, Einzelunterricht und Fallenkurs.', topic: 'Erste Hilfe am Hund',
    render: () => `
    ${photoHero({ img: KURS_IMG['greifvogelpark-gruppe'].src, pos: 'center 40%', fx: 'dust', overline: 'Weitere Kurse', title: 'Spezialkurse für Jäger und Hundeführer.', lead: 'Ergänzend zum Jagdkurs: Wissen, das im Revier den Unterschied macht.', topic: 'Erste Hilfe am Hund', cta: 'Kurs anfragen' })}
    <section class="section"><div class="wrap">
      ${sectionHead('Weitere Kurse', 'Alle Kurse im Überblick.')}
      <div class="grid grid-2">
          <div class="card card-wide"><span class="badge" style="align-self:flex-start">Ausgebucht · Voranmeldung für den Herbst</span><span class="h3">Jagdaufseher-Lehrgang</span><p style="margin:0; font-size:22px; font-weight:700; color:var(--jagdgruen-text)">499 €</p><p>5 Tage Theorie online, 1 Praxistag mit Prüfung im Revier – inklusive Verbissgutachten mit einem Berufsjäger.</p><div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="#jagdaufseher">Zum Lehrgang</a> ${inquiryBtn('Jagdaufseher-Lehrgang', 'Voranmelden', 'btn-ghost')}</div></div>
          <div class="card card-media card-media-rev">${kursFoto('ws-range', '4 / 3')}<div class="card-media-body"><span class="h3">Weitschussseminar</span><p style="margin:0; font-size:22px; font-weight:700; color:var(--jagdgruen-text)">1.499 €</p><p><b>Aktuell ausgebucht – Voranmeldung möglich.</b> Den nächsten Termin stimmen wir gerade ab. Long Range für Jäger mit Schießtrainer Fabian Grasser: Grundlagen, Training auf 200 bis 300 m und Final Cut in Italien auf über 1.000 m.</p><div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="#weitere-kurse/weitschussseminar">Zum Seminar</a></div></div></div>
          <div class="card card-wide"><span class="badge" style="align-self:flex-start">Termin in Abklärung</span><span class="h3">Erste Hilfe am Jagdhund</span><p>Notfallversorgung im Revier mit unserer Dozentin Susi – gemacht für den jagdlichen Einsatz. Den nächsten Termin klären wir gerade.</p><div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="#weitere-kurse/erste-hilfe">Zum Kurs</a></div></div>
          <div class="card card-media">${kursFoto('falkner-harris', '4 / 3')}<div class="card-media-body"><span class="h3">Falknerkurs</span><p>Mit Greifvögeln in der Falknerei im Greifvogelpark Katharinenberg in Wunsiedel – und mit Tobias, der die Sachkunde für Greifvögel hat, sowie Jonas, der die Falknerprüfung abgelegt hat.</p><div style="margin-top:auto; padding-top:16px">${inquiryBtn('Falknerkurs', 'Anfragen', 'btn-ghost')}</div></div></div>
          <div class="card card-wide"><span class="h3">Einzelunterricht</span><p>Du bestimmst Inhalt, Tempo und Termin – ob Aufbrechen, Revierarbeit, Hundearbeit, Schießen oder Prüfungsvorbereitung. Komplett individuell gestaltbar.</p><div style="margin-top:auto; padding-top:16px">${inquiryBtn('Einzelunterricht', 'Anfragen', 'btn-ghost')}</div></div>
          <div class="card card-media card-media-rev">${kursFoto('fallenjagd-ausbilder', '4 / 3')}<div class="card-media-body"><span class="h3">Fallenkurs</span><p style="margin:0; font-size:22px; font-weight:700; color:var(--jagdgruen-text)">150 €</p><p>Fallenjagd praxisnah mit allen gängigen Fallenarten in unseren Lehrrevieren – bei Tobias, Ausbilder für die Fallenjagd. Nur als Einzelunterricht.</p><div style="margin-top:auto; padding-top:16px">${inquiryBtn('Fallenkurs', 'Anfragen', 'btn-ghost')}</div></div></div>
      </div>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="grid grid-2" style="gap:var(--space-6); align-items:start">
        <div id="erste-hilfe">
          <span class="badge" style="margin-bottom:16px">Termin in Abklärung</span>
          ${sectionHead('Erste Hilfe am Jagdhund', 'Erste Hilfe für Jagdhunde – gemacht für den jagdlichen Einsatz.')}
          <p class="lead" style="margin-bottom:16px">Im Revier lauern andere Gefahren als beim Spaziergang: Schnitt- und Risswunden, Verletzungen durch Wild, Überhitzung, Erschöpfung oder sogar innere Verletzungen. Deshalb unterscheidet sich unser Kurs deutlich von einem klassischen Erste-Hilfe-Kurs für Haushunde.</p>
          <p class="lead" style="margin-bottom:24px">Dozentin ist <a class="text-link" href="#team">Susi</a> – passionierte Jägerin, erfahrene Hundeführerin und beruflich in einer Tierarztpraxis tätig. Jagdpraxis und Fachwissen aus einer Hand.</p>
          <p class="overline" style="margin-bottom:12px">Das lernst du</p>
          ${checklist([
            'Welche Verletzungen im Revier besonders häufig vorkommen',
            'Gefahren richtig einschätzen – und was du direkt vor Ort tun kannst',
            'Welche Ausrüstung du unterwegs unbedingt dabeihaben solltest',
            'Deinen Hund bestmöglich versorgen, bis er sicher beim Tierarzt ist',
          ])}
          <div style="height:24px"></div>
          <div class="cta-row">${inquiryBtn('Erste Hilfe am Hund', 'Interesse anmelden')}</div>
        </div>
        ${kursFoto('eh-ausruestung')}
      </div>
      <div style="margin-top:var(--space-6)">${gallery([
        ['eh-vortrag', 'Susi zeigt, welche Verletzungen im Revier häufig vorkommen'],
        ['eh-trage', 'Übungshund auf der Trage'],
        ['eh-raum', 'Verbandsmaterial an jedem Platz'],
      ])}</div>
    </div></section>
    <section class="section band" id="weitschussseminar"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <span class="badge" style="margin-bottom:16px">Ausgebucht · Voranmeldung möglich</span>
        ${sectionHead('Weitschussseminar', 'Der erste Schuss muss sitzen.', 'Aktuell ausgebucht – den nächsten Termin stimmen wir gerade ab. Long Range für Jäger – mit Schießtrainer Fabian Grasser und der Jagdschule Nordoberpfalz. In drei Terminen von der Ballistik bis zum Final Cut in Italien auf über 1.000 Meter. Nur 8 Plätze – mehr Teilnehmer nimmt Fabian nicht mit.')}
        <div class="cta-row" style="margin-top:24px">${inquiryBtn('Weitschussseminar', 'Jetzt voranmelden')}</div>
      </div>
      <div>${kursFoto('ws-range', '4 / 3')}</div>
    </div></section>

    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:start">
      <div>
        ${sectionHead('Warum', 'Wer auf 1.000 Meter trifft, trifft auf 300 sicher.')}
        <p class="lead" style="margin-bottom:16px">Bergjagd, Steinbock in Kasachstan: Viele Jäger träumen von Jagden, bei denen auf 400, 500 oder 600 Meter geschossen wird. Genau dort entscheidet sich, ob du dein Handwerk wirklich beherrschst.</p>
        <p class="lead">Beim Schuss auf ein Lebewesen zählt nur eins: Der erste Schuss muss zuverlässig tödlich sitzen. Wer auf große Distanz sicher ist, für den werden normale jagdliche Entfernungen deutlich einfacher – und er wird noch sicherer. Das Seminar bringt dich bewusst an deine Grenzen und schärft deine Fähigkeiten.</p>
      </div>
      <div>
        <p class="overline" style="margin-bottom:12px">Das lernst du</p>
        ${checklist([
          'Die richtige Ausrüstung für den weiten Schuss',
          'Ballistik deiner Patrone berechnen – inklusive Wind Drift und Spin Drift',
          'Entfernung und Ziel genau ausmessen',
          'Dein Gewehr und Zielfernrohr richtig einstellen',
          'Deine Schießfehler erkennen und abstellen',
          'Sauber und sicher schießen auf große Distanz',
        ])}
      </div>
    </div></section>

    <section class="section band"><div class="wrap">
      ${sectionHead('Ablauf', 'Drei Termine. Ein Ziel.', 'Zwischen den Terminen trainierst du selbst weiter. Ist zwischendurch etwas unklar oder hakt es noch, sprich einfach mit Fabian – eine zusätzliche Einzelstunde lässt sich jederzeit einschieben, damit jeder perfekt abgeholt wird.')}
      <div class="steps grid-3">
        <div class="step"><p class="overline">Termin 1</p><span class="h3">Grundlagen</span><p>Ein halber Tag Theorie: Ausrüstung, Ballistik, Wind Drift, Spin Drift und alle Grundthemen. Danach ein halber Tag Praxis – Fabian erkennt deine Schießfehler und zeigt dir, wie du sie ausmerzt.</p></div>
        <div class="step"><p class="overline">Termin 2</p><span class="h3">Zweite Runde</span><p>Geschossen wird auf 200 bis 300 Meter. Es geht um Sicherheit am Abzug: Fabian sucht weiter nach Fehlern und zeigt dir, was du noch verbessern kannst.</p></div>
        <div class="step step-last"><p class="overline">Termin 3 · Italien</p><span class="h3">Final Cut</span><p>Wer beide Termine mitgemacht hat und bereit ist, fährt nach Italien. Geschossen wird Open End: über 1.000 Meter und so weit, wie es nur geht.</p></div>
      </div>
    </div></section>

    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:start">
      <div>
        ${sectionHead('Schießtrainer', 'Fabian Grasser.')}
        <p class="lead" style="margin-bottom:16px">Fabian ist mehrfacher Meister im Long-Range-Schießen und hat in seiner Disziplin so ziemlich alles gewonnen, was man gewinnen kann. Er ist international unterwegs – in den USA, in Osteuropa, Italien und Frankreich – und hat sich ganz auf das Long-Range-Schießen spezialisiert.</p>
        <p class="lead">Als Büchsenmachermeister fertigt er Waffenteile für Luxuswaffen. Er kennt also nicht nur den Schuss, sondern auch die Waffe bis ins Detail.</p>
      </div>
      <div>
        ${kursFoto('ws-podium', '3 / 2')}
        <div style="height:24px"></div>
        ${checklist([
          'Mehrfacher Meister im Long-Range-Schießen',
          'International aktiv: USA, Osteuropa, Italien, Frankreich',
          'Büchsenmachermeister',
          'Fertigt Waffenteile für Luxuswaffen',
        ])}
      </div>
    </div></section>

    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:start">
      <div>
        <span class="badge" style="margin-bottom:16px">Ausgebucht · Voranmeldung möglich</span>
        ${sectionHead('Preis & Leistungen', 'Alles Wichtige auf einen Blick.')}
        <table class="cost-table"><tbody>
          <tr class="cost-main"><th>Paket: alle drei Termine</th><td><b>1.499 €</b></td></tr>
          <tr><th>Teilnehmer</th><td><b>Nur 8 Plätze</b> – extrem exklusiv</td></tr>
          <tr><th>Status</th><td><b>Aktuell ausgebucht.</b> Voranmeldung möglich.</td></tr>
          <tr><th>Enthalten</th><td>Das reine Schießtraining an allen drei Terminen</td></tr>
          <tr><th>Nicht enthalten</th><td>Anfahrt, Unterkunft und Verpflegung</td></tr>
          <tr><th>Waffe</th><td>Du schießt mit deiner eigenen Waffe. Ohne eigene Waffe: Leihwaffe gegen Aufpreis.</td></tr>
          <tr><th>Zubuchbar</th><td>Einen zusätzlichen Tag in Italien und Einzeltraining mit Fabian – einfach bei der Anfrage mit angeben, damit Fabian alles organisieren kann.</td></tr>
          <tr><th>Hinweis Italien</th><td>In Italien sind keine Schalldämpfer erlaubt.</td></tr>
        </tbody></table>
      </div>
      <div>
        ${sectionHead('Vorbereitung', 'Gib deine Waffe gleich mit an.')}
        <p class="lead" style="margin-bottom:16px">Das Seminar ist aktuell ausgebucht – es gibt nur 8 Plätze. Du kannst dich aber schon jetzt voranmelden.</p>
        <p class="lead">Wähle im Anfrageformular „Weitschussseminar“ und trag Waffe, Kaliber, Lauflänge, Munition und Zielfernrohr ein. Möchtest du in Italien einen Tag länger bleiben oder Einzeltraining dazubuchen, kreuz es gleich mit an. So kann Fabian die Ballistik schon vorab berechnen, ist optimal vorbereitet und kann dir sagen, wo die Grenzen deiner Waffe liegen.</p>
        <div class="cta-row" style="margin-top:24px">${inquiryBtn('Weitschussseminar', 'Jetzt voranmelden')}</div>
      </div>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="card" style="max-width:860px">
        <span class="h3">GF Guns &amp; Goods</span>
        <p>Das Weitschussseminar ist ein Seminar von Fabian Grasser. Mehr über Fabian, seine Custom-Langwaffen für Long Range und Jagd und seine weiteren Schießseminare findest du auf seiner Website.</p>
        <div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="https://www.gf-gunsgoods.de/" target="_blank" rel="noopener">Zu gf-gunsgoods.de</a></div>
      </div>
    </div></section>
    ${ctaFinal('Erste Hilfe am Hund', 'Fragen zu unseren Kursen?')}`,
  },

  partner: {
    title: 'Unsere Partner', desc: 'Die Partner der Jagdschule Nordoberpfalz: STRASSER Jagdwaffen, DD Optics, Heck-Pack, Schieß-Zentrum Bayern, Wildpark Waldhaus Mehlmeisel, Greifvogelpark Katharinenberg, Susi (Physiotherapie) und Lukas Ude.', topic: 'Jagdkurs (Jagdschein)',
    render: () => `
    <section class="page-hero"><span class="tri tri-tr" aria-hidden="true"></span><div class="wrap">
      <h1 class="h1">Unsere Partner.</h1>
      <p class="lead">Gute Ausbildung braucht gute Ausrüstung und Leute, auf die man sich verlassen kann. Mit diesen Partnern arbeiten wir zusammen.</p>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="grid grid-3 partner-grid">
        <div class="card partner-card"><a class="partner-logo" href="https://www.hms-strasser.com/de/modelle.htm" target="_blank" rel="noopener" aria-label="STRASSER Jagdwaffen – Website öffnen"><img src="/img/partner-strasser.webp" alt="Logo STRASSER" loading="lazy" decoding="async"></a>
          <span class="h3">STRASSER Jagdwaffen</span>
          <p>Jagd- und Sportgewehre, gefertigt in Österreich – bekannt vor allem für ihre Geradezugrepetierer.</p>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="https://www.hms-strasser.com/de/modelle.htm" target="_blank" rel="noopener">Zu den Modellen</a></div>
        </div>
        <div class="card partner-card"><a class="partner-logo" href="https://www.ddoptics.de/" target="_blank" rel="noopener" aria-label="DD Optics – Website öffnen"><img src="/img/partner-ddoptics.webp" alt="Logo DD Optics" loading="lazy" decoding="async"></a>
          <span class="h3">DD Optics</span>
          <p>Ferngläser, Zielfernrohre, Spektive und Wärmebildgeräte für Jagd und Naturbeobachtung. Ferngläser von DD Optics bekommst du auch direkt bei Tobias.</p>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="https://www.ddoptics.de/" target="_blank" rel="noopener">Zu ddoptics.de</a></div>
        </div>
        <div class="card partner-card"><a class="partner-logo" href="https://heck-pack.de/" target="_blank" rel="noopener" aria-label="Heck-Pack – Website öffnen"><img src="/img/partner-heckpack.webp" alt="Logo Heck-Pack" loading="lazy" decoding="async"></a>
          <span class="h3">Heck-Pack</span>
          <p>Hecktransportsysteme für Jagd und Freizeit – für den sauberen, hygienischen Transport von Wild und Ausrüstung am Fahrzeug. Made in Germany.</p>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="https://heck-pack.de/" target="_blank" rel="noopener">Zu heck-pack.de</a></div>
        </div>
        <div class="card partner-card"><a class="partner-logo" href="https://www.schiesszentrum-bayern.de/" target="_blank" rel="noopener" aria-label="Schieß-Zentrum Bayern – Website öffnen"><img src="/img/partner-schiesszentrum.webp" alt="Logo Schieß-Zentrum Bayern" loading="lazy" decoding="async"></a>
          <span class="h3">Schieß-Zentrum Bayern</span>
          <p>Schießkino, 100-m-Schießstand, Waffengeschäft mit Werkstatt und Schulungsraum in Luhe-Wildenau.</p>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="https://www.schiesszentrum-bayern.de/" target="_blank" rel="noopener">Zum Schieß-Zentrum</a></div>
        </div>
        <div class="card partner-card"><a class="partner-logo" href="https://www.waldhaus-mehlmeisel.de/" target="_blank" rel="noopener" aria-label="Wildpark Waldhaus Mehlmeisel – Website öffnen"><img src="/img/partner-wildpark.webp" alt="Logo Wildpark Waldhaus Mehlmeisel" loading="lazy" decoding="async"></a>
          <span class="h3">Wildpark Waldhaus Mehlmeisel</span>
          <p>Rotwild und Sauen aus nächster Nähe: Im Wildpark Mehlmeisel lernen unsere Jagdscheinanwärter, Wild sicher anzusprechen.</p>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="https://www.waldhaus-mehlmeisel.de/" target="_blank" rel="noopener">Zum Wildpark</a></div>
        </div>
        <div class="card partner-card"><a class="partner-logo" href="https://www.falknerei-katharinenberg.de/" target="_blank" rel="noopener" aria-label="Greifvogelpark Katharinenberg – Website öffnen"><img src="/img/partner-greifvogelpark.webp" alt="Logo Greifvogelpark Falknerei Katharinenberg" loading="lazy" decoding="async"></a>
          <span class="h3">Greifvogelpark Katharinenberg</span>
          <p>Im Greifvogelpark mit Falknerei Katharinenberg in Wunsiedel findet unser Falknerkurs statt – Greifvögel und Falknerei aus nächster Nähe.</p>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="https://www.falknerei-katharinenberg.de/" target="_blank" rel="noopener">Zum Greifvogelpark</a></div>
        </div>
        <div class="card partner-card"><a class="partner-logo partner-photo" href="#team" aria-label="Susi im Team ansehen"><img src="${IMG_SUSI}" alt="Susi im Wald mit ihrem Jagdhund" loading="lazy" decoding="async"></a>
          <span class="h3">Susi – Physiotherapie</span>
          <p>Susi macht die Physiotherapie für unsere Hundemeute – und bietet Physiotherapie auch darüber hinaus an. Bei uns im Team ist sie außerdem Dozentin für Wildbrethygiene und Erste Hilfe am Jagdhund.</p>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="#team">Zu Susi im Team</a></div>
        </div>
        <div class="card partner-card"><a class="partner-logo" href="https://www.marketing.lukasude.de" target="_blank" rel="noopener" aria-label="Lukas Ude – Marketing &amp; Online-Auftritt – Website öffnen"><span class="partner-lu"><img src="/img/partner-lukasude.svg" alt="" width="64" height="64"><span>Lukas Ude</span></span></a>
          <span class="h3">Lukas Ude – Marketing &amp; Online-Auftritt</span>
          <p>Lukas betreut Marketing und Online-Auftritt der Jagdschule Nordoberpfalz: von dieser Website bis zum Content auf Instagram.</p>
          <div style="margin-top:auto; padding-top:16px"><a class="btn btn-ghost" href="https://www.marketing.lukasude.de" target="_blank" rel="noopener">Zu marketing.lukasude.de</a></div>
        </div>
      </div>
    </div></section>
    ${ctaFinal('Jagdkurs (Jagdschein)', 'Fragen zur Ausbildung?')}`,
  },

  blog: {
    title: 'Blog', noindex: true, desc: 'Neuigkeiten aus der Jagdschule Nordoberpfalz.', topic: 'Jagdkurs (Jagdschein)',
    render: () => `
    <section class="page-hero"><span class="tri tri-tr" aria-hidden="true"></span><div class="wrap">
      <h1 class="h1">Aus dem Revier.</h1>
      <p class="lead">Prüfungstermine, Kursalltag, Einsätze der Meute und Neuigkeiten aus der Jagdschule.</p>
    </div></section>
    <section class="section"><div class="wrap">
      <div class="chips" role="group" aria-label="Kategorie filtern">
        ${['Alle', 'Jagdkurs', 'Meute', 'Hunde', 'Termine'].map((c, i) => `<button class="chip" type="button" aria-pressed="${i === 0}" data-filter="${c}">${c}</button>`).join('')}
      </div>
      <div class="grid grid-3" data-posts>${D().blog.map(postCard).join('')}</div>
      <p class="empty-state" data-posts-empty ${D().blog.length ? 'hidden' : ''}>Noch keine Beiträge in dieser Kategorie.</p>
    </div></section>`,
  },

  impressum: {
    title: 'Impressum', noindex: true, desc: 'Impressum der Jagdschule Nordoberpfalz, Tobias Gleißner, Leuchtenberg.', topic: 'Jagdkurs (Jagdschein)',
    render: () => `
    <section class="page-hero"><div class="wrap"><h1 class="h1">Impressum</h1></div></section>
    <section class="section"><div class="wrap legal">
      <h2>Angaben gemäß § 5 DDG</h2>
      <p>Tobias Gleißner<br>Jagdschule Nordoberpfalz<br>An der Trift 9<br>92705 Leuchtenberg</p>
      <h2>Kontakt</h2>
      <p>Telefon: <a href="${TEL}">${PHONE}</a><br>E-Mail: <a href="mailto:jagdschule-Nordoberpfalz@web.de">jagdschule-Nordoberpfalz@web.de</a></p>
      <h2>Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV</h2>
      <p>Tobias Gleißner, Anschrift wie oben</p>
    </div></section>`,
  },

  datenschutz: {
    title: 'Datenschutzerklärung', noindex: true, desc: 'Datenschutzerklärung der Jagdschule Nordoberpfalz.', topic: 'Jagdkurs (Jagdschein)',
    render: () => `
    <section class="page-hero"><div class="wrap"><h1 class="h1">Datenschutzerklärung</h1></div></section>
    <section class="section"><div class="wrap legal">
      <p class="legal-draft">Entwurf, Stand Dezember 2026. Der Text wird vor der endgültigen Veröffentlichung rechtlich geprüft.</p>
      <h2>1. Verantwortlicher</h2>
      <p>Tobias Gleißner<br>Jagdschule Nordoberpfalz<br>An der Trift 9<br>92705 Leuchtenberg<br>Telefon: <a href="${TEL}">${PHONE}</a><br>E-Mail: <a href="mailto:jagdschule-Nordoberpfalz@web.de">jagdschule-Nordoberpfalz@web.de</a></p>
      <h2>2. Das Wichtigste in Kürze</h2>
      <p>Diese Website setzt keine Cookies, nutzt keine Analyse- oder Werbedienste und bindet keine Inhalte von Drittanbietern ein. Schriften und Bilder werden vom eigenen Server geladen. Personenbezogene Daten verarbeiten wir nur, wenn Sie uns kontaktieren, und nur für die Bearbeitung Ihres Anliegens.</p>
      <h2>3. Aufruf der Website</h2>
      <p>Beim Aufruf der Website verarbeitet der Server technisch notwendige Daten, die Ihr Browser übermittelt: IP-Adresse, Datum und Uhrzeit, aufgerufene Seite, übertragene Datenmenge, Browser und Betriebssystem. Das ist nötig, um die Website auszuliefern und vor Missbrauch zu schützen. Rechtsgrundlage ist Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist der sichere und stabile Betrieb der Website.</p>
      <p>Die Website wird bei Hostinger International Ltd., 61 Lordou Vyronos Avenue, 6023 Larnaka, Zypern, gehostet. Hostinger verarbeitet die genannten Daten in unserem Auftrag auf Grundlage eines Vertrags zur Auftragsverarbeitung.</p>
      <h2>4. Kontakt per Formular, E-Mail oder Telefon</h2>
      <p>Wenn Sie uns schreiben oder anrufen, verarbeiten wir die Angaben, die Sie uns geben: Ihren Namen, Ihre E-Mail-Adresse oder Telefonnummer, das gewählte Thema und, falls angegeben, Ihre Nachricht sowie bei Meute-Anfragen Jagdtermin und Revier. Wir nutzen diese Angaben ausschließlich, um Ihre Anfrage zu beantworten und gegebenenfalls einen Kurs oder Einsatz mit Ihnen zu vereinbaren.</p>
      <p>Rechtsgrundlage ist Art. 6 Abs. 1 lit. b DSGVO, soweit Ihre Anfrage auf einen Vertrag gerichtet ist, im Übrigen Art. 6 Abs. 1 lit. f DSGVO; unser berechtigtes Interesse ist die Beantwortung Ihrer Anfrage. Wir löschen die Angaben, sobald sie dafür nicht mehr erforderlich sind und keine gesetzlichen Aufbewahrungspflichten entgegenstehen.</p>
      <p>Anfragen über das Formular werden nicht auf dem Server gespeichert, sondern direkt per E-Mail weitergeleitet. Zum Schutz vor Spam wird Ihre IP-Adresse für höchstens zwei Stunden in verschlüsselter (gehashter) Form gezählt und danach gelöscht. Die weitergeleiteten Anfragen gehen an unsere E-Mail-Adresse bei WEB.DE (siehe unten) sowie an ein Postfach beim E-Mail-Dienst Gmail (Google Ireland Limited, Gordon House, Barrow Street, Dublin 4, Irland). Dabei kann eine Übermittlung in die USA nicht ausgeschlossen werden; Google ist nach dem EU-US Data Privacy Framework zertifiziert.</p>
      <p>E-Mails an unsere Adresse werden über den E-Mail-Dienst WEB.DE (1&amp;1 Mail &amp; Media GmbH) empfangen und gespeichert.</p>
      <h2>5. Links zu anderen Websites</h2>
      <p>Wir verlinken auf Bewertungen bei Frankonia, auf ein Video bei Instagram und auf den Wildpark Waldhaus Mehlmeisel. Erst wenn Sie einen dieser Links anklicken, verlassen Sie unsere Website; ab dann gilt die Datenschutzerklärung des jeweiligen Anbieters.</p>
      <h2>6. Ihre Rechte</h2>
      <p>Sie haben das Recht auf Auskunft über Ihre gespeicherten Daten (Art. 15 DSGVO), auf Berichtigung (Art. 16), Löschung (Art. 17), Einschränkung der Verarbeitung (Art. 18) und Datenübertragbarkeit (Art. 20). Einer Verarbeitung auf Grundlage von Art. 6 Abs. 1 lit. f DSGVO können Sie widersprechen (Art. 21). Wenden Sie sich dafür einfach an die oben genannten Kontaktdaten.</p>
      <p>Sie können sich außerdem bei einer Datenschutz-Aufsichtsbehörde beschweren. Zuständig ist das Bayerische Landesamt für Datenschutzaufsicht, Promenade 18, 91522 Ansbach.</p>
      <h2>7. Keine automatisierten Entscheidungen</h2>
      <p>Wir treffen keine Entscheidungen, die ausschließlich auf automatisierter Verarbeitung beruhen.</p>
    </div></section>`,
  },

  anfrage: {
    title: 'Anfrage', desc: 'Anfrage an die Jagdschule Nordoberpfalz: Kurs, Hundemeute oder Hundeausbildung – Tobias Gleißner ruft persönlich zurück.', topic: 'Jagdkurs (Jagdschein)', noBottomBar: true,
    render: () => `
    <section class="page-hero"><span class="tri tri-tr" aria-hidden="true"></span><div class="wrap">
      <h1 class="h1">Wie können wir helfen?</h1>
      <p class="lead">Kurs, Meute, Hundeausbildung oder eine Frage – schreiben Sie uns oder rufen Sie an.</p>
    </div></section>
    <section class="section"><div class="wrap grid grid-2" style="gap:var(--space-6); align-items:start">
      ${formCard({ idPrefix: 'page', heading: 'Anfrage senden' })}
      <address style="font-style:normal; line-height:1.6">
        <p class="overline" style="margin-bottom:8px">Kontakt</p>
        <span class="h3">Tobias Gleißner</span><br>An der Trift 9<br>92705 Leuchtenberg<br>
        <a class="text-link" style="font-size:24px; margin-top:8px" href="${TEL}">${PHONE}</a><br>
        <span style="overflow-wrap:anywhere">jagdschule-Nordoberpfalz@web.de</span>
      </address>
    </div></section>`,
  },
};

/* Jahrgangsfoto 2026 */
const jahrgang2026 = (heading = true) => `
  <figure class="cohort">
    <div class="profile-photo"><img src="${IMG_JAHRGANG_2026}" alt="Prüfungsjahrgang 2026 mit ihren Prüfungszeugnissen vor der Jagdschule, zusammen mit Ausbildern" width="1328" height="900" decoding="async"></div>
    <figcaption>${heading ? '<span class="h3">Jahrgang 2026 – bestanden!</span>' : ''}<span class="muted">Unsere Absolventinnen und Absolventen mit ihren Prüfungszeugnissen · 17. September 2026</span></figcaption>
  </figure>`;

const gruppe2026Aug = () => `
  <figure class="cohort">
    <div class="profile-photo"><img src="${IMG_GRUPPE_2026_08}" alt="Kursgruppe mit Ausbildern vor der Jagdschule" width="1328" height="884" decoding="async"></div>
    <figcaption><span class="h3">Kursgruppe 2026</span><span class="muted">Teilnehmer und Ausbilder vor der Jagdschule · 26. August 2026</span></figcaption>
  </figure>`;

const waffenhandhabung = () => `
  <figure class="cohort">
    <div class="profile-photo"><img src="${IMG_WAFFEN}" alt="Acht Kursteilnehmer mit ihren Urkunden nach der bestandenen Waffenhandhabung" width="1328" height="826" decoding="async"></div>
    <figcaption><span class="h3">Jahrgang Dezember 2025: 8 von 8 bestanden</span><span class="muted">Waffenhandhabung – ruhig bleiben, jeden Handgriff sicher abrufen, kühlen Kopf bewahren: Alle Kursteilnehmer haben diesen Meilenstein auf dem Weg zur Jägerprüfung geschafft · Dezember 2025</span></figcaption>
  </figure>`;

const cham = () => `
  <figure class="cohort">
    <div class="profile-photo"><img src="${IMG_CHAM}" alt="Zwei Absolventen des ersten Jagdkurses nach der bestandenen mündlichen Prüfung" width="900" height="1260" style="object-position: center 22%" decoding="async"></div>
    <figcaption><span class="h3">Erfolg in Cham: 100&nbsp;% in der Mündlichen</span><span class="muted">Mit den letzten zwei Prüflingen hat der erste Jagdkurs die mündliche Prüfung zu 100&nbsp;% bestanden · November 2025</span></figcaption>
  </figure>`;

/* Kursfotos: einheitliches Format, Logo im grünen Dreieck */
Object.assign(KURS_IMG, EH_IMG, KURS_IMG_EXTRA);
const ALT = {
  schulung: 'Kursgruppe im Austausch mit einem Ausbilder vor Ort',
  waffen: 'Ausbilder zeigt die sichere Handhabung einer Flinte, Kursteilnehmer schauen zu',
  hundewesen: 'Hundewesen im Feld: Ausbilder mit Federwild und Kursgruppe, daneben ein Drahthaar',
  revier: 'Waffenhandhabung im Feld: Ausbilder mit geöffneter Flinte auf einem Feldweg, Hundeführer im Hintergrund',
  bau: 'Kursteilnehmer bearbeiten Rundhölzer mit der Motorsäge für Reviereinrichtungen',
  wildbret: 'Ausbilder zeigt einer Kursgruppe das Streifen eines Fuchses zur Balgverwertung',
  kunstbau: 'Betonrohrfalle für die Fallenjagd im Wald',
  ddoptics: 'Zielfernrohr von DD Optics und Schalldämpfer mit dem Logo der Jagdschule Nordoberpfalz',
  organe: 'Jagdscheinanwärterinnen untersuchen an einer Station echte Wildorgane mit Handschuhen',
  'm-sammeln': 'Luftaufnahme: Jäger in Signalorange sammeln sich im Schnee vor der Drückjagd',
  'm-tobias': 'Hundeführer mit Saufeder und Meutehund in Sauenschutzweste im Revier',
  'm-fuehrerin': 'Hundeführerin mit Meutehund im verschneiten Wald',
  'm-westen': 'Zwei Meutehunde in Sauenschutzwesten Gleißner bei einer Pause',
  'm-schnee': 'Die Meute stöbert im verschneiten Kahlschlag, dahinter ein Hundeführer',
  'm-gruppe': 'Gleißners Meute: Hunde in Sauenschutzwesten vor dem Hundeanhänger',
  'ws-range': 'Blick vom Schießstand in Italien über ein grünes Tal auf weit entfernte Ziele, vorne ein Stativ',
  'ws-podium': 'Drei Long-Range-Schützen bei einer Siegerehrung von NRL Hunter Italy vor einer Sponsorenwand',
  strasser: 'Handschlag zur Kooperation mit Strasser: Tobias und Kathl mit Strasser-Büchsen, davor zwei Übungshunde in Sauenschutzwesten Gleißner',
  'eh-ausruestung': 'Erste-Hilfe-Ausrüstung für Jagdhunde auf dem Tisch, davor ein Übungshund mit Warnweste',
  'eh-trage': 'Plüsch-Übungshund liegt auf einer Trage mit orangefarbener Decke',
  'eh-vortrag': 'Susi erklärt Verletzungen an Hundepfoten, Teilnehmer hören zu',
  'eh-raum': 'Vorbereiteter Kursraum mit Verbandsmaterial an jedem Platz',
  'greifvogelpark-gruppe': 'Gruppenfoto der Teilnehmer und Ausbilder auf der Treppe im Wildpark Mehlmeisel',
  'hochsitzbau-saege': 'Teilnehmer schneiden beim Hochsitzbau Rundhölzer mit der Motorsäge zu',
  'hochsitzbau-leiter': 'Drei Teilnehmer bauen die Leiter eines Hochsitzes zusammen',
  'hochsitzbau-gruppe': 'Einweisung vor dem Hochsitzbau, ein Ausbilder mit Motorsäge in Schutzkleidung',
  'hochsitzbau-messen': 'Teilnehmer messen die Leiter eines Hochsitzes nach Bauplan aus',
  'strecke-dd': 'Tobias Gleißner mit seinem Deutsch-Drahthaar und einem erlegten Reh vor einem Hochsitz',
  'nachsuche': 'Tobias Gleißner mit Deutsch-Drahthaar am Schweißriemen nach einer erfolgreichen Nachsuche',
  'meute-gps': 'GPS-Ortungsgerät mit den Laufwegen der Meutehunde während einer Drückjagd',
  'schiesskino': 'Schießtraining mit der Büchse: 100 m angestrichen, dazu die Rehbockscheibe',
  kitzrettung: 'Jäger hält ein gerettetes Rehkitz mit Handschuhen auf einer Wiese vor der Mahd, daneben ein Korb mit Gras',
  'hzp-1': 'Hundeführerin mit Deutsch-Drahthaar und der Urkunde der Verbands-Herbstzuchtprüfung',
  'hzp-2': 'Hundeführerin kniet mit ihrem Deutsch-Drahthaar und der HZP-Urkunde auf einer Wiese',
  'bestanden-1': 'Drei Absolventen mit ihren Prüfungszeugnissen auf einer Wiese, links und rechts Prüfer',
  'bestanden-2': 'Drei Absolventen mit Prüfungszeugnissen vor einem Haus am Feldrand, daneben Prüfer',
  'bestanden-3': 'Zwei Absolventinnen mit Prüfungszeugnissen auf einer Wiese, daneben Prüfer',
  'gruppe-morgen': 'Kursgruppe in der Abenddämmerung vor einer kleinen Hütte unter großen Bäumen',
  'wanderung-wald': 'Kursteilnehmer stehen auf einem Waldweg zwischen Felsen und hören zu',
  waldlehrpfad: 'Ausbilder erklärt einer Kursgruppe im Laubwald einen Baum',
  'meute-team': 'Hundeführerin und Hundeführer in Signalkleidung lachen Arm in Arm im Wald',
  'meute-gps-2': 'Ortungsgerät in der Hand, das Display voller Laufwege der Meutehunde',
  'schweissfaehrte-anlegen': 'Hundeführer bereitet einen jungen Drahthaar an der langen Leine auf die Schleppenarbeit vor',
  'vorstehen-mohn': 'Hundeführer legt einem vorstehenden Drahthaar zwischen Mohnblumen die Hand auf den Rücken',
  feldtraining: 'Ein Deutsch-Drahthaar startet im Feld, zwei Hundeführer gehen hinter ihm her',
  'wildkunde-praeparate': 'Wildkunde im Wald: Ausbilder erklärt an Präparaten und Fellen von Dachs, Fuchs, Mufflon und Gämse',
  'gewaesser-teich': 'Gewässer mit Schilf und Rohrkolben am Waldrand, an einem regnerischen Tag',
  'gewaesser-sonne': 'Gewässer mit Wasserlinsen und Schilf unter blauem Himmel, umgeben von Wald',
  'drahthaar-ablegen': 'Zwei Deutsch-Drahthaar liegen ruhig im Herbstlaub',
  revierarbeit: 'Drei Männer bei der Revierarbeit am Waldrand, mit frisch gesetzten Pfählen und Stangenholz',
  'fallenjagd-ausbilder': 'Zwei Ausbilder der Jagdschule hinter einer Betonrohrfalle mit Fangmeldern',
  'falkner-harris': 'Falkner mit einem Wüstenbussard auf dem Handschuh, daneben ein zweiter Falkner',
  'falknerei-ausruestung': 'Ein Falkner erklärt Kursteilnehmern Handschuhe und Ausrüstung an einem Tisch im Greifvogelpark',
  raubwildapport: 'Hundeführer kniet neben einem Deutsch-Drahthaar, der beim Raubwildapport ein Stück Raubwild im Fang hält',
  'meute-gras': 'Hundeführer in Signalkleidung mit Meutehund in Schutzweste im hohen Gras',
  'meute-schnee-hunde': 'Hundeführer begrüßt zwei Meutehunde in Schutzwesten im Schnee',
  'meute-treiben': 'Hundeführer mit Büchse und mehreren Meutehunden in Schutzwesten im Treiben',
  'jagdaufseher-abschluss-2': 'Teilnehmer eines weiteren Jagdaufseherkurses mit Urkunden und Hund an einem Weiher',
  'jagdaufseher-feld': 'Teilnehmer des Jagdaufseherkurses mit Unterlagen auf einem Feldweg, daneben Hundeführer mit Jagdhunden',
  'jagdaufseher-wald': 'Teilnehmer des Jagdaufseherkurses mit ihren Hunden im Fichtenwald',
  'jagdaufseher-abschluss': 'Teilnehmer des Jagdaufseherkurses mit ihren Urkunden und Ausbildern vor einem Waldsee',
  'schiessausbildung': 'Teilnehmer schießt liegend mit aufgelegter Büchse und Gehörschutz auf dem Schießstand',
};
/* Bildausschnitt pro Foto: Köpfe nie abschneiden */
const POS = { kitzrettung: 'center 45%', 'hzp-1': 'center 35%', 'hzp-2': 'center 40%', 'bestanden-1': 'center 35%', 'bestanden-2': 'center 40%', 'bestanden-3': 'center 40%', 'gruppe-morgen': 'center 72%', 'wanderung-wald': 'center 50%', waldlehrpfad: 'center 62%', 'meute-team': '55% 40%', 'meute-gps-2': 'center 74%', 'schweissfaehrte-anlegen': '55% 60%', 'vorstehen-mohn': 'center 60%', feldtraining: 'center 55%', 'wildkunde-praeparate': 'center 40%', 'gewaesser-teich': 'center 55%', 'gewaesser-sonne': 'center 62%', 'drahthaar-ablegen': 'center 45%', revierarbeit: 'center 40%', 'fallenjagd-ausbilder': 'center 64%', 'falkner-harris': 'center 38%', 'falknerei-ausruestung': 'center 45%', raubwildapport: 'center 45%', 'meute-gras': 'center 30%', 'meute-schnee-hunde': 'center 35%', 'meute-treiben': 'center 55%', 'jagdaufseher-feld': 'center 55%', 'jagdaufseher-wald': 'center 55%', 'jagdaufseher-abschluss': 'center 45%', schiessausbildung: 'center 40%', 'greifvogelpark-gruppe': 'center 45%', 'hochsitzbau-leiter': 'center 40%', 'strecke-dd': 'center 45%', nachsuche: 'center 40%', 'meute-gps': 'center 42%', schiesskino: 'center 30%', 'hochsitzbau-messen': 'center 30%', 'm-tobias': 'center 30%', 'm-fuehrerin': 'center 35%', 'm-gruppe': 'center 56%', strasser: 'center 30%', 'eh-trage': 'center 40%', 'eh-vortrag': 'center 35%', hundewesen: 'center top', revier: 'center 20%', waffen: 'center 30%', bau: 'center 55%', schulung: 'center 65%', wildbret: 'center 40%', kunstbau: 'center 50%' };
const kursFoto = (k, ratio = '4 / 3') => `<div class="profile-photo kurs-foto"><img src="${KURS_IMG[k].src}" alt="${ALT[k]}" width="${KURS_IMG[k].w}" height="${KURS_IMG[k].h}" style="aspect-ratio:${ratio}; object-position:${POS[k] || 'center'}" loading="lazy" decoding="async"></div>`;
const gallery = (items, extra = '') => `<div class="gallery${extra ? ' ' + extra : ''}">${items.map(([k, cap, cls]) => `
  <figure class="gal-item${cls ? ' ' + cls : ''}">${kursFoto(k, cls === 'gal-tall' ? '3 / 4' : '4 / 3')}<figcaption>${cap}</figcaption></figure>`).join('')}</div>`;

/* Lernplattform der Jägerschmiede */
const jaegerschmiede = () => `
  <div class="js-box">
    <div class="js-head">
      <h3 class="h2">Lernen mit der Jägerschmiede</h3>
      <p class="lead">Mit deiner Anmeldung bekommst du sofort Zugang zu allen Lehrmaterialien – und lernst selbstständig, in deinem eigenen Tempo.</p>
      
    </div>
    ${checklist([
      'Der komplette Prüfungsstoff in zehn Themengebieten als E-Learning',
      'Audiotrainer mit Fragen und Antworten für die mündliche Prüfung',
      'Prüfungssimulation im Video – mit erfahrenen Ausbildern und Prüfern',
      'Lernen wann und wo du willst – zum Vorbereiten oder Nacharbeiten',
      'Deinen Lernfortschritt immer im Blick',
      'Zugang 12 Monate, kostenlos verlängerbar bis zur bestandenen Prüfung',
      'Zertifikat mit deinen nachgewiesenen Lernstunden',
    ])}
  </div>`;

/* ===== Kernbotschaften: Vollblutjäger, Revier, Individualität ===== */
const SKILLS = ['Aufbrechen', 'Abbalgen', 'Wildbrethygiene', 'Revierarbeit', 'Wildhege', 'Hundearbeit', 'Fallenjagd', 'Waffenhandhabung', 'Ansprechen & Ansitz'];
const skillChips = () => `<ul class="skill-chips">${SKILLS.map(k => `<li>${k}</li>`).join('')}</ul>`;

const warumJagd = () => `
  <section class="section">
    <div class="wrap">
      <div class="grid grid-2" style="gap:var(--space-6); align-items:end">
        <h2 class="h2">Jagd ist kein Hobby.<br>Sie ist eine Lebensweise.</h2>
        <div>
          <p class="lead" style="margin:0">Es ist kurz nach fünf. Der Wald ist still, über der Wiese liegt Nebel, und du sitzt auf dem Hochsitz und wartest. Dann tritt ein Reh aus dem Waldrand – und dir wird klar, dass du gerade etwas erlebst, das die meisten Menschen nie erleben werden.</p>
          <p class="lead" style="margin:12px 0 0">Wer einmal so einen Morgen hatte, will nicht mehr zurück. Genau dafür bilden wir aus.</p>
        </div>
      </div>
      <div class="why-grid">
        ${[
          ['revier', 'Die Stille vor dem Sonnenaufgang', 'Wenn der Wald erwacht, gehört er dir. Du hörst jedes Knacken, siehst Wild, das sich sicher fühlt – und kommst so zur Ruhe wie nirgendwo sonst.'],
          ['organe', 'Fleisch, das du dir verdient hast', 'Kein Stück aus der Kühltheke, sondern Wildbret, bei dem du jeden Schritt kennst: vom Ansitz über das Aufbrechen bis auf deinen Teller. Ehrlicher geht es nicht.'],
          ['schweissfaehrte-anlegen', 'Ein Partner auf vier Pfoten', 'Wer einmal gesehen hat, wie sein Hund eine Fährte aufnimmt und ihr unbeirrt folgt, weiß: Das ist mehr als Gehorsam. Das ist Vertrauen.'],
          ['bau', 'Etwas, das bleibt', 'Du hegst, pflanzt und schützt – und siehst Jahr für Jahr, wie sich dein Revier entwickelt. Jäger reden nicht über Naturschutz. Sie machen ihn.'],
        ].map(([img, t, p]) => `<div class="why-card">${kursFoto(img, '4 / 3')}<span class="h3">${t}</span><p>${p}</p></div>`).join('')}
      </div>
      <p class="philo-close" style="margin-top:var(--space-6)">Du musst dafür nicht aus einer Jägerfamilie kommen. Du brauchst nur den Wunsch, es wirklich zu lernen – den Rest bringen wir dir bei.</p>
    </div>
  </section>`;

const wegEtappen = () => `
  <section class="section">
    <div class="wrap">
      ${sectionHead('Dein Weg ins Jägerleben', 'Vom ersten Gedanken bis zum ersten Ansitz.', 'So läuft es bei uns – Schritt für Schritt. Du bist auf keinem Abschnitt allein.', `<a class="text-link" href="#jagdschein">Alle Fragen zum Jagdschein ${I.right}</a>`)}
      <div class="steps grid grid-5">
        ${[
          ['Gespräch mit Tobias', 'Unverbindlich und ehrlich: Tobias beantwortet deine Fragen und sagt dir, ob der Jagdschein zu deinem Alltag passt.'],
          ['Theorie online', 'Kursstart im März. Live-Unterricht und alle Lehrmaterialien der Jägerschmiede – ab dem Tag deiner Anmeldung.'],
          ['8 Praxistage & Schießen', 'Am Waldlehrpfad und in unseren Lehrrevieren, Termine nach deinem Kalender. Dazu Kugel, Schrot, Kurzwaffe und Schießkino.'],
          ['Jägerprüfung', 'Die staatliche Prüfung – gezielt vorbereitet. Über 90 % unserer Teilnehmer bestehen.'],
          ['Jungjäger', 'Nach der Prüfung lassen wir dich nicht allein: Tobias steht dir zur Seite, wenn du deine ersten Schritte als Jäger machst.'],
        ].map(([t, p], i) => `<div class="step${i === 4 ? ' step-last' : ''}"><span class="h3">${t}</span><p>${p}</p></div>`).join('')}
      </div>
      <div class="cta-row" style="margin-top:var(--space-5)"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Unverbindlich mit Tobias sprechen</a><a class="btn btn-ghost" href="#jagdschein">Dein Weg zur Jagd</a></div>
    </div>
  </section>`;

const jungjaeger = () => `
  <section class="section band">
    <div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">Nach der Prüfung lassen wir dich nicht allein.</h2>
        <p class="lead" style="margin-top:16px; color:rgba(255,255,255,0.85)">Bei vielen Jagdschulen endet die Betreuung mit dem Prüfungszeugnis. Genau dann stehen die meisten Jungjäger vor den eigentlichen Fragen: Wo darf ich jagen? Was brauche ich wirklich? Wie gehe ich meinen ersten Ansitz an?</p>
        <p class="lead" style="margin-top:12px; color:rgba(255,255,255,0.85)">Bei uns endet die Ausbildung nicht mit der Prüfung. Tobias steht seinen Jungjägern zur Seite – mit Rat, Erfahrung und einem offenen Ohr, wenn du deine ersten eigenen Schritte im Revier machst.</p>
        <div class="cta-row" style="margin-top:32px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Mit Tobias sprechen</a></div>
      </div>
      ${kursFoto('m-tobias', '4 / 3')}
    </div>
  </section>`;

const anspruch = () => `
  <section class="section">
    <div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">Wir bilden keine Jagdscheininhaber aus. Wir bilden Jäger aus.</h2>
        <p class="lead" style="margin-top:16px">Bei vielen beginnt das eigentliche Lernen erst nach der Prüfung. Bei uns nicht. Unsere Absolventen starten als echte Praktiker ins Jägerleben – mit überdurchschnittlich viel Erfahrung, mit Können und mit Verstand für dieses besondere Handwerk.</p>
        <p class="lead" style="margin-top:12px">Dafür steht Tobias Gleißner: Vollblutjäger, Hundeführer, Meuteführer, Schießausbilder und bestätigter Jagdaufseher – in der Jagd ist ihm nichts fremd. Und genau dieses Wissen gibt er weiter.</p>
        <h3 class="h3" style="margin:28px 0 12px">Was du bei uns wirklich lernst</h3>
        ${skillChips()}
        <div class="cta-row" style="margin-top:32px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Mit Tobias sprechen</a><a class="btn btn-ghost" href="#team">Tobias & Team kennenlernen</a></div>
      </div>
      ${kursFoto('revier', '4 / 5')}
    </div>
  </section>`;

const modernTradition = () => `
  <div class="mt-grid">
    <div class="mt-col">
      <p class="overline">Modern</p>
      <h3 class="h3" style="margin:8px 0 16px">Lernen, so wie es in deinen Alltag passt.</h3>
      ${checklist(['Regelmäßiger Live-Unterricht online', 'Alle Lehrmaterialien der Jägerschmiede ab dem Tag deiner Anmeldung', 'Lernen im eigenen Tempo – abends, am Wochenende, unterwegs', 'Praxistage individuell nach deinem Kalender buchbar'])}
    </div>
    <div class="mt-plus" aria-hidden="true">+</div>
    <div class="mt-col mt-col-green">
      <p class="overline">Tradition</p>
      <h3 class="h3" style="margin:8px 0 16px">Handwerk, wie es sein muss</h3>
      ${checklist(['Praxis im eigenen Ausbildungsrevier statt im Klassenzimmer', 'Vom Aufbrechen bis zur Hundearbeit – alles selbst gemacht', 'Ausbilder, die selbst jeden Tag draußen sind', 'Jagd als Handwerk mit Verantwortung und Respekt vor Wald und Wild'])}
    </div>
  </div>`;

const MINUS_ICON = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" aria-hidden="true"><path d="M6 12h12"/></svg>`;
const vglList = items => `<ul class="vgl-list">${items.map(([ok, t]) => `<li class="${ok ? 'plus' : 'minus'}">${ok ? I.check : MINUS_ICON}<span>${t}</span></li>`).join('')}</ul>`;
const kursVergleich = () => `
  <section class="section"><div class="wrap">
    <h2 class="h2">Warum nicht einfach ein Kompaktkurs?</h2>
    <p class="lead vgl-intro" style="margin-top:16px">Den Jagdschein kannst du auf verschiedenen Wegen machen. Jeder hat seine Stärken – und seinen Preis. Wir haben unseren Kurs so gebaut, dass du die Vorteile bekommst, ohne die Nachteile mitzunehmen.</p>
    <div class="vgl-grid">
      <div class="vgl-col">
        <span class="h3">Kompaktkurs</span>
        <p class="muted">Der Prüfungsstoff in wenigen Wochen am Stück.</p>
        ${vglList([[true, 'Schnell durch'], [false, 'Urlaub nehmen, oft weit weg von zu Hause'], [false, 'Viel Stoff in kurzer Zeit – gelernt wird vor allem für die Prüfung'], [false, 'Wenig Zeit für Praxis: Das eigentliche Lernen beginnt oft erst nach dem Jagdschein']])}
      </div>
      <div class="vgl-col">
        <span class="h3">Kurs bei der Jägerschaft</span>
        <p class="muted">Über Monate, meist an festen Abenden und Wochenenden.</p>
        ${vglList([[true, 'Viel Zeit, um den Stoff wirklich zu verstehen'], [true, 'Mehr Praxis als im Kompaktkurs'], [false, 'Feste Termine vor Ort – schwer mit Schichtdienst, Job und Familie zu vereinbaren'], [false, 'Ausbildung meist nebenbei, im Ehrenamt']])}
      </div>
      <div class="vgl-col vgl-col-us">
        <span class="h3">Jagdschule Nordoberpfalz</span>
        <p>Das Beste aus beiden – und mehr Praxis als bei beiden.</p>
        ${vglList([[true, 'Die Zeit eines langen Kurses: Du lernst gründlich, nicht unter Zeitdruck'], [true, 'Theorie online – von überall, zu jeder Zeit, so wie es in deinen Arbeitsalltag passt'], [true, 'Praxis intensiv im eigenen Ausbildungsrevier, Praxistage nach deinem Kalender'], [true, 'Ausbilder, die Jagd jeden Tag leben – Ausbildung ist hier kein Nebenher, sondern Beruf und Berufung']])}
      </div>
    </div>
    <div class="vgl-sum">
      <h2 class="h2">Online, was online geht. Draußen, was draußen gelernt werden muss.</h2>
      <div>
        <p class="lead">Die Theorie ist der größte Teil des Stoffs – und genau den kannst du bei uns von überall lernen: im Live-Unterricht und auf der Lernplattform, abends nach der Arbeit, am Wochenende oder unterwegs. Kein Urlaub, keine festen Abendtermine, keine Anfahrt für Stoff, der aus dem Buch kommt.</p>
        <p class="lead">Die gewonnene Zeit steckst du in das, was die Jagd ausmacht: Aufbrechen, Revierarbeit, Hundearbeit, Waffenhandhabung, Wildhege. Das lernst du nicht am Bildschirm, sondern draußen – von Praktikern, die nichts anderes machen.</p>
        <p class="lead">Das Ergebnis: Du bestehst nicht nur die Prüfung. Du gehst danach sicher ins Revier.</p>
        <div class="cta-row" style="margin-top:24px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Mit Tobias sprechen</a>${inquiryBtn('Jagdkurs (Jagdschein)', 'Rückruf anfragen', 'btn-ghost')}</div>
      </div>
    </div>
  </div></section>`;
const REVIER = [
  ['Rotwildgatter', 'Rotwild aus nächster Nähe beobachten und ansprechen lernen.'],
  ['Wildpark Mehlmeisel', 'Rotwild und Sauen aus nächster Nähe erleben – im Wildpark <a class="text-link" href="https://www.waldhaus-mehlmeisel.de/" target="_blank" rel="noopener noreferrer">Waldhaus Mehlmeisel</a>.'],
  ['Falknerei Katharinenberg', 'Greifvögel und Falknerei erleben – im Greifvogelpark Katharinenberg in Wunsiedel.'],
  ['Waldlehrpfad', 'Hier finden deine Praxistage statt: Pflanzen, Lebensräume und Zusammenhänge im Revier verstehen.'],
  ['14 km Revierrundweg', 'Mit Praxisbeispielen für alles, was in der Jagd wichtig ist.'],
  ['Jagdliche Einrichtungen', 'Verschiedenste Hochsitze, Kanzeln und Reviereinrichtungen.'],
  ['Hütte mit Präparaten', 'Wildarten im Detail – zum Anfassen statt nur im Buch.'],
  ['Niederwild-Aufzucht', 'Rebhuhn, Fasan, Tauben und Hasen: Hege, wie sie gelebt wird.'],
  ['Wildschafe', 'Noch eine Wildart, die du bei uns kennenlernst.'],
  ['Vielfältige Revierstrukturen', 'Wald, Feld, Wiese und Übergänge – wie im echten Jägerleben.'],
  ['Alle Fallenarten', 'Fallenjagd praxisnah, mit allen gängigen Fallentypen.'],
  ['Nisthilfen', 'Biotop- und Artenschutz zum Mitmachen.'],
  ['Und vieles mehr', 'Alles, was es jagdlich gibt – an einem Ort.'],
];
const revierSection = (heading = true, link = true) => `
  <section class="section">
    <div class="wrap">
      ${heading ? sectionHead('Das Ausbildungsrevier', 'Ein Revier, das keine Wünsche offenlässt.', 'Bei uns lernst du nicht am Beamer, sondern draußen – in einem Ausbildungsrevier, das so ziemlich alles bietet, was die Jagd ausmacht.', link ? `<a class="text-link" href="#jagdschule">Mehr zur Jagdschule ${I.right}</a>` : '') : ''}
      <div class="revier-grid">${REVIER.map(([t, p], i) => `<div class="revier-item"><span class="h3">${t}</span><p>${p}</p></div>`).join('')}</div>
    </div>
  </section>`;

const individuell = () => `
  <section class="section band">
    <div class="wrap grid grid-2" style="gap:var(--space-6); align-items:center">
      <div>
        <h2 class="h2">Deine Ausbildung. Komplett individuell gestaltbar.</h2>
        <p class="lead" style="margin-top:16px; color:rgba(255,255,255,0.85)">Die Theorie lernst du online, die Praxis draußen bei uns – am Waldlehrpfad und in unseren Lehrrevieren. Deine Praxistage legst du so, wie es zu deinem Job, deinen Schichten und deiner Familie passt. Tobias ist jeden Tag im Revier und nimmt sich Zeit für dich.</p>
        <p class="lead" style="margin-top:12px; color:rgba(255,255,255,0.85)">Du willst etwas ganz Bestimmtes lernen oder lieber allein mit dem Ausbilder? Dann buchst du Einzelunterricht – ebenfalls komplett nach deinen Wünschen. Und wer von weiter weg kommt: Übernachtungsmöglichkeiten sind vorhanden.</p>
        <div class="cta-row" style="margin-top:32px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Termine mit Tobias abstimmen</a></div>
      </div>
      <div class="ind-list">
        ${[['Theorie online', 'Live-Unterricht und Lernplattform – von überall, zu jeder Zeit.'], ['8 Praxistage am Waldlehrpfad', 'Termine nach deinem Kalender statt starrem Stundenplan.'], ['Unsere Lehrreviere', 'Wald, Feld, Rotwildgatter und alle Fallenarten an einem Ort, dazu Rotwild und Sauen im Wildpark <a class="text-link" href="https://www.waldhaus-mehlmeisel.de/" target="_blank" rel="noopener noreferrer">Waldhaus Mehlmeisel</a> und Greifvögel im Greifvogelpark Katharinenberg in Wunsiedel.'], ['Einzelunterricht', 'Inhalt, Tempo und Termin bestimmst du.'], ['Übernachtung möglich', 'Für Teilnehmer aus ganz Deutschland – auch mehrere Tage am Stück.']].map(([t, p]) => `<div class="ind-item"><span class="ind-check">${I.check}</span><div><b>${t}</b><p>${p}</p></div></div>`).join('')}
      </div>
    </div>
  </section>`;

const philosophieKurz = () => `
  <section class="section philo">
    <div class="wrap">
      <div class="philo-grid philo-grid-photo">
        <div class="profile-photo philo-photo"><img src="${IMG_TOBIAS_BUS}" alt="Tobias Gleißner mit Urkunde und seinem Deutsch-Drahthaar im Hundeauto" width="568" height="748" loading="lazy" decoding="async"></div>
        <div class="philo-intro">
          <h2 class="h2">Warum wir anders ausbilden.</h2>
          <p class="philo-quote">„Ich will keine Jagdscheininhaber ausbilden. Ich will Jäger ausbilden.“</p>
          <p class="philo-by">Tobias Gleißner, Gründer</p>
          <div class="philo-text">
            <p>Viele bestehen die Jägerprüfung – und stehen danach zum ersten Mal allein im Revier, ohne zu wissen, wie man ein Stück Wild aufbricht oder einen Hund führt. Bei uns lernst du die Jagd mit den Händen, Seite an Seite mit Praktikern. So startest du nicht als Anfänger ins Jägerleben, sondern mit Erfahrung, Können und Verstand.</p>
          </div>
          <p style="margin:0"><a class="text-link" href="#jagdschule">Unsere Philosophie &amp; das Team ${I.right}</a></p>
        </div>
      </div>
    </div>
  </section>`;

const philosophie = (photo = null) => `
  <section class="section philo">
    <div class="wrap">
      <div class="philo-grid${photo ? ' philo-grid-photo' : ''}">
        ${photo ? (pic => photo.cap ? capFig(pic, photo.cap) : pic)(`<div class="profile-photo philo-photo"><img src="${photo.src}" alt="${photo.alt}" width="${photo.w}" height="${photo.h}" loading="lazy" decoding="async"></div>`) : ''}
        <div class="philo-intro">
          <h2 class="h2">Warum wir anders ausbilden.</h2>
          <p class="philo-quote">„Ich will keine Jagdscheininhaber ausbilden. Ich will Jäger ausbilden.“</p>
          <p class="philo-by">Tobias Gleißner, Gründer</p>
          ${photo ? '' : '</div>'}
        <div class="philo-text">
          <p>Viele bestehen die Jägerprüfung – und stehen danach zum ersten Mal allein im Revier. Mit einem Schein in der Tasche, aber ohne zu wissen, wie man ein Stück Wild aufbricht, einen Hochsitz baut oder einen Hund führt. Ihr eigentliches Lernen beginnt erst nach der Prüfung.</p>
          <p>Genau das wollen wir nicht. Bei uns lernst du die Jagd nicht aus dem Buch, sondern mit den Händen: Du brichst auf, balgst ab, arbeitest im Revier, erlebst Hundearbeit und Hege – Seite an Seite mit Menschen, die selbst jeden Tag draußen sind. Wenn du bei uns fertig bist, startest du nicht als Anfänger ins Jägerleben, sondern mit Erfahrung, Können und Verstand für dieses Handwerk.</p>
          <p>Dafür verbinden wir zwei Dinge, die selten zusammenkommen: eine moderne Ausbildung, die sich deinem Leben anpasst – und die Tradition, die zur Jagd gehört. Die Theorie lernst du online, wann es dir passt. Die Praxis buchst du individuell, wann es dir passt. Und dabei nimmt sich Tobias Zeit für dich, statt dich in einem Massenkurs abzufertigen.</p>
        </div>
        ${photo ? '</div>' : ''}
      </div>
      <div class="philo-pillars">
        ${[
          ['Praxis zuerst', 'Was ein Jäger können muss, lernst du draußen – nicht am Beamer. Unser Ausbildungsrevier bietet alles, was die Jagd ausmacht.'],
          ['Individuell statt Masse', 'Deine Praxistage richten sich nach dir. Tobias ist jeden Tag im Revier und betreut dich persönlich.'],
          ['Modern & alltagstauglich', 'Live-Unterricht online und alle Lehrmaterialien ab Tag eins – Jagdschein machen neben Job und Familie.'],
          ['Tradition & Verantwortung', 'Jagd ist Handwerk, Hege und Respekt vor Wald und Wild. Diese Haltung geben wir weiter.'],
        ].map(([t, p]) => `<div class="philo-pillar"><span class="h3">${t}</span><p>${p}</p></div>`).join('')}
      </div>
      <p class="philo-close">Wenn du nicht einfach nur einen Jagdschein willst, sondern ein richtiger Jäger werden möchtest, dann bist du bei uns genau richtig.</p>
      <div class="cta-row" style="justify-content:center; margin-top:24px"><a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Jetzt mit Tobias sprechen</a>${inquiryBtn('Jagdkurs (Jagdschein)', 'Rückruf anfragen', 'btn-ghost')}</div>
    </div>
  </section>`;

/* Team: Profile mit Text als große Zeile, übrige als Karten */
function teamHtml(team) {
  const profiles = team.filter(m => m.bio);
  const cards = team.filter(m => !m.bio);
  return profiles.map(m => `
    <article class="profile">
      ${m.img ? (pic => m.imgCap ? capFig(pic, m.imgCap) : pic)(`<div class="profile-photo"><img src="${m.img}" alt="${txt(m.imgAlt || m.name)}" width="${m.imgW || 672}" height="${m.imgH || 720}" style="aspect-ratio:${m.imgW || 672} / ${m.imgH || 720}" decoding="async"></div>`) : ''}
      <div class="profile-body">
        <h2 class="h2">${txt(m.name)}</h2>
        <ul class="profile-role">${(Array.isArray(m.role) ? m.role : [m.role]).map(r => `<li>${txt(r)}</li>`).join('')}</ul>
        ${m.bio.map(p => `<p class="profile-text">${txt(p)}</p>`).join('')}
        ${m.factsTitle ? `<p class="overline profile-facts-title">${txt(m.factsTitle)}</p>` : ''}
        ${m.facts ? `<ul class="checklist profile-facts">${m.facts.map(f => `<li>${I.check}<span>${txt(f)}</span></li>`).join('')}</ul>` : ''}
      </div>
    </article>`).join('') + (cards.length ? `<div class="grid grid-3"${profiles.length ? ' style="margin-top:var(--space-7)"' : ''}>${cards.map(({ name: n, role: r }) => `
    <div class="card" style="padding:12px">${photo('Porträt')}<div style="padding:8px 8px 4px"><span class="h3">${txt(n)}</span>${r ? `<p style="margin-top:4px">${txt(Array.isArray(r) ? r.join(' / ') : r)}</p>` : ''}</div></div>`).join('')}</div>` : '');
}

/* Blog-Karte */
function postCard(p) {
  return `<a class="post" href="#blog" data-cat="${txt(p.cat)}">${photo(txt(p.cat))}<span class="meta">${txt(p.cat)} · ${txt(p.date)} · Beispielbeitrag</span><span class="h3">${txt(p.title)}</span></a>`;
}

/* ============================================================
   3D-WALD – eigene, leichte 3D-Darstellung auf Canvas (ohne Bibliothek)
   Fichten als projizierte Silhouetten, Nebel, Tageszeit, Lichtpunkte,
   Hochsitz, Reh, Stationen. Läuft nur, solange sichtbar.
   ============================================================ */
const REDUCED = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COARSE = matchMedia('(pointer: coarse)').matches;

function rng(seed) { let s = seed >>> 0; return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; }; }
const lerp = (a, b, t) => a + (b - a) * t;
const clamp01 = t => Math.max(0, Math.min(1, t));
const smooth = t => t * t * (3 - 2 * t);
function hex(c) { const n = parseInt(c.slice(1), 16); return [n >> 16 & 255, n >> 8 & 255, n & 255]; }
function mix(a, b, t) { return [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)]; }
const rgb = (c, a = 1) => `rgba(${c[0] | 0},${c[1] | 0},${c[2] | 0},${a})`;

/* Tageszeit-Paletten: 0 Nacht · 0.5 Dämmerung · 1 Morgen */
const SKY = [
  { t: 0, top: hex('#02060a'), hor: hex('#12282b'), fog: hex('#183230'), tree: hex('#040a07'), ground: hex('#050a08'), glow: 0 },
  { t: 0.5, top: hex('#0d1c26'), hor: hex('#7a6a52'), fog: hex('#4a5446'), tree: hex('#0a140e'), ground: hex('#0b130d'), glow: 0.75 },
  { t: 1, top: hex('#1f3a46'), hor: hex('#d8c29a'), fog: hex('#8f9a80'), tree: hex('#0f1d12'), ground: hex('#16241a'), glow: 1 },
];
function palette(t) {
  t = clamp01(t);
  const i = t < 0.5 ? 0 : 1, a = SKY[i], b = SKY[i + 1], k = smooth((t - a.t) / (b.t - a.t));
  const o = {};
  for (const key of ['top', 'hor', 'fog', 'tree', 'ground']) o[key] = mix(a[key], b[key], k);
  o.glow = lerp(a.glow, b.glow, k);
  return o;
}

class Forest3D {
  constructor(canvas, opts = {}) {
    this.c = canvas; this.g = canvas.getContext('2d');
    this.o = Object.assign({ seed: 7, trees: 340, depth: 420, width: 70, clearing: null, pose: () => ({ x: 0, y: 1.7, z: 0, yaw: 0, pitch: 0 }), time: () => 0.2, objects: [], markers: [], fireflies: true, drift: true }, opts);
    if (COARSE) this.o.trees = Math.round(this.o.trees * 0.55);
    this.p = 0; this.target = 0; this.mx = 0; this.my = 0; this.tmx = 0; this.tmy = 0; this.clock = 0;
    const r = rng(this.o.seed);
    this.trees = [];
    for (let i = 0; i < this.o.trees; i++) {
      const z = r() * this.o.depth - 20, x = (r() * 2 - 1) * this.o.width;
      if (this.o.clearing && this.o.clearing(x, z)) continue;
      this.trees.push({ x, z, h: 9 + r() * 14, w: 0.34 + r() * 0.1, tone: r() * 0.25, sway: r() * 6.28 });
    }
    this.motes = Array.from({ length: COARSE ? 50 : 110 }, () => ({ x: (r() * 2 - 1) * 14, y: 0.3 + r() * 5, z: r() * 40, ph: r() * 6.28, sp: 0.4 + r() * 0.8 }));
    this.visible = false; this.running = false;
    this.resize = this.resize.bind(this); this.frame = this.frame.bind(this);
    addEventListener('resize', this.resize);
    this.onMove = e => { this.tmx = e.clientX / innerWidth * 2 - 1; this.tmy = e.clientY / innerHeight * 2 - 1; this.start(); };
    if (!COARSE) addEventListener('pointermove', this.onMove, { passive: true });
    this.io = new IntersectionObserver(es => { this.visible = es[0].isIntersecting; if (this.visible) this.start(); }, { rootMargin: '100px' });
    this.io.observe(canvas);
    this.resize();
  }
  destroy() { this.dead = true; this.visible = false; this.io.disconnect(); removeEventListener('resize', this.resize); removeEventListener('pointermove', this.onMove); }
  resize() {
    const dpr = Math.min(devicePixelRatio || 1, COARSE ? 1.5 : 2);
    const w = this.c.clientWidth, h = this.c.clientHeight;
    if (!w || !h) return;
    this.c.width = w * dpr; this.c.height = h * dpr; this.W = w; this.H = h; this.g.setTransform(dpr, 0, 0, dpr, 0, 0);
    this.f = Math.max(w, h * 1.1) * 0.62; this.draw();
  }
  setProgress(p) { this.target = clamp01(p); if (REDUCED) this.p = this.target; this.start(); }
  start() { if (!this.running && this.visible) { this.running = true; this.last = performance.now(); requestAnimationFrame(this.frame); } }
  frame(now) {
    if (this.dead) { this.running = false; return; }
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.clock += dt;
    this.p += (this.target - this.p) * (REDUCED ? 1 : 1 - Math.pow(0.0015, dt));
    this.mx += (this.tmx - this.mx) * (1 - Math.pow(0.02, dt)); this.my += (this.tmy - this.my) * (1 - Math.pow(0.02, dt));
    this.draw();
    const moving = Math.abs(this.target - this.p) > 0.0004 || Math.abs(this.tmx - this.mx) > 0.001;
    if (this.visible && (!REDUCED && (this.o.drift || moving) || moving)) requestAnimationFrame(this.frame); else this.running = false;
  }
  /* Kamera: verschieben, Gieren, Neigen, perspektivisch projizieren */
  cam() {
    const c = this.o.pose(this.p);
    const drift = REDUCED ? 0 : Math.sin(this.clock * 0.25) * 0.015;
    c.yaw = (c.yaw || 0) + this.mx * 0.07 + drift; c.pitch = (c.pitch || 0) - this.my * 0.035;
    c.cy = Math.cos(c.yaw); c.sy = Math.sin(c.yaw); c.cp = Math.cos(c.pitch); c.sp = Math.sin(c.pitch);
    return c;
  }
  proj(c, x, y, z) {
    let dx = x - c.x, dy = y - c.y, dz = z - c.z;
    const rx = dx * c.cy - dz * c.sy, rz = dx * c.sy + dz * c.cy;
    const ry = dy * c.cp - rz * c.sp, rz2 = dy * c.sp + rz * c.cp;
    if (rz2 < 0.3) return null;
    const s = this.f / rz2;
    return { x: this.W / 2 + rx * s, y: this.H * 0.56 - ry * s, s, d: rz2 };
  }
  draw() {
    const g = this.g, W = this.W, H = this.H; if (!W) return;
    const c = this.cam(), t = this.o.time(this.p), P = palette(t), hy = this.H * 0.56 - Math.tan(c.pitch) * this.f;
    // Himmel
    let gr = g.createLinearGradient(0, 0, 0, hy);
    gr.addColorStop(0, rgb(P.top)); gr.addColorStop(1, rgb(P.hor));
    g.fillStyle = gr; g.fillRect(0, 0, W, Math.max(0, hy) + 2);
    // Sonnenglühen
    if (P.glow > 0.02) {
      const sx = W * (0.68 - c.yaw * 0.9), rg = g.createRadialGradient(sx, hy, 0, sx, hy, W * 0.55);
      rg.addColorStop(0, rgb(hex('#f3d9a6'), 0.55 * P.glow)); rg.addColorStop(0.35, rgb(hex('#c49966'), 0.22 * P.glow)); rg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = rg; g.fillRect(0, 0, W, H);
    }
    // Sterne in der Nacht
    if (t < 0.45) {
      const a = (0.45 - t) / 0.45, r = rng(3);
      g.fillStyle = `rgba(230,235,225,${0.55 * a})`;
      for (let i = 0; i < 90; i++) { const x = ((r() * W * 1.4 - c.yaw * 300) % W + W) % W, y = r() * hy * 0.8; const tw = 0.6 + 0.4 * Math.sin(this.clock * 2 + i); g.globalAlpha = tw * a; g.fillRect(x, y, 1.3, 1.3); }
      g.globalAlpha = 1;
    }
    // Boden
    gr = g.createLinearGradient(0, hy, 0, H);
    gr.addColorStop(0, rgb(P.fog)); gr.addColorStop(0.25, rgb(P.ground)); gr.addColorStop(1, rgb(mix(P.ground, [0, 0, 0], 0.4)));
    g.fillStyle = gr; g.fillRect(0, hy, W, H - hy);

    // Szene sammeln (Bäume + Objekte), hinten nach vorne zeichnen
    const items = [];
    for (const tr of this.trees) {
      let z = tr.z; if (this.o.wrap) { z = ((z - c.z) % this.o.depth + this.o.depth) % this.o.depth + c.z - 10; }
      const b = this.proj(c, tr.x, 0, z); if (!b || b.d > this.o.depth) continue;
      if (b.x < -b.s * 6 || b.x > W + b.s * 6) continue;
      items.push({ d: b.d, tree: tr, b, z });
    }
    for (const ob of this.o.objects) { const b = this.proj(c, ob.x, 0, ob.z); if (b) items.push({ d: b.d, ob, b }); }
    items.sort((a, b) => b.d - a.d);
    const fogFar = this.o.depth * 0.9;
    for (const it of items) {
      const fog = clamp01(Math.pow(it.d / fogFar, 1.25)) * (0.55 + 0.45 * (1 - t * 0.4));
      if (it.tree) this.tree(c, it, P, fog, t);
      else it.ob.draw(this, c, it.ob, P, fog, t);
    }
    // Nebelbänder
    for (let i = 0; i < 4; i++) {
      const y = hy + (i - 1) * H * 0.06, off = REDUCED ? 0 : Math.sin(this.clock * 0.08 + i) * 40;
      const fg = g.createLinearGradient(0, y - H * 0.12, 0, y + H * 0.12);
      const a = (0.14 + 0.05 * i) * (1 - t * 0.35);
      fg.addColorStop(0, rgb(P.fog, 0)); fg.addColorStop(0.5, rgb(P.fog, a)); fg.addColorStop(1, rgb(P.fog, 0));
      g.fillStyle = fg; g.fillRect(-60 + off, y - H * 0.12, W + 120, H * 0.24);
    }
    // Lichtstrahlen am Morgen: schräg durch die Bäume
    if (P.glow > 0.35 && !REDUCED) {
      const a = (P.glow - 0.35) * 0.07, sx = W * (0.78 - c.yaw * 0.9), sy = hy - H * 0.32;
      g.save(); g.globalCompositeOperation = 'lighter';
      for (let i = 0; i < 6; i++) {
        const ang = 2.15 + i * 0.13 + Math.sin(this.clock * 0.07 + i * 1.7) * 0.02, len = Math.hypot(W, H) * 1.2, sp = 0.035 + (i % 3) * 0.012;
        const lg = g.createLinearGradient(sx, sy, sx + Math.cos(ang) * len, sy + Math.sin(ang) * len);
        lg.addColorStop(0, `rgba(243,217,166,${a})`); lg.addColorStop(1, 'rgba(243,217,166,0)');
        g.beginPath(); g.moveTo(sx, sy); g.lineTo(sx + Math.cos(ang - sp) * len, sy + Math.sin(ang - sp) * len); g.lineTo(sx + Math.cos(ang + sp) * len, sy + Math.sin(ang + sp) * len); g.closePath();
        g.fillStyle = lg; g.fill();
      }
      g.restore();
    }
    // Mondlicht in der Nacht
    if (t < 0.4) {
      const a = (0.4 - t) / 0.4, mx = W * (0.22 - c.yaw * 0.6), my = hy * 0.28;
      const mg = g.createRadialGradient(mx, my, 0, mx, my, W * 0.4);
      mg.addColorStop(0, `rgba(190,210,205,${0.16 * a})`); mg.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = mg; g.fillRect(0, 0, W, hy);
      g.fillStyle = `rgba(230,236,228,${0.85 * a})`; g.beginPath(); g.arc(mx, my, Math.max(6, W * 0.012), 0, 6.29); g.fill();
    }
    // Lichtpunkte: nachts Glühwürmchen, morgens Schwebeteilchen
    if (this.o.fireflies) {
      g.save(); g.globalCompositeOperation = 'lighter';
      for (const m of this.motes) {
        const z = ((m.z - c.z * 0.999) % 40 + 40) % 40 + c.z + 1.5;
        const y = m.y + (REDUCED ? 0 : Math.sin(this.clock * m.sp + m.ph) * 0.25);
        const x = m.x + c.x + (REDUCED ? 0 : Math.cos(this.clock * m.sp * 0.7 + m.ph) * 0.3);
        const q = this.proj(c, x, y, z); if (!q) continue;
        const night = 1 - t, fl = 0.5 + 0.5 * Math.sin(this.clock * 3 * m.sp + m.ph);
        const rad = Math.max(1, q.s * 0.035);
        const col = night > 0.5 ? `rgba(210,230,140,${0.65 * fl * night})` : `rgba(255,240,210,${0.35 * (1 - night)})`;
        const rg = g.createRadialGradient(q.x, q.y, 0, q.x, q.y, rad * 3);
        rg.addColorStop(0, col); rg.addColorStop(1, 'rgba(0,0,0,0)');
        g.fillStyle = rg; g.fillRect(q.x - rad * 3, q.y - rad * 3, rad * 6, rad * 6);
      }
      g.restore();
    }
    // Vignette
    const vg = g.createRadialGradient(W / 2, H * 0.55, Math.min(W, H) * 0.35, W / 2, H * 0.55, Math.max(W, H) * 0.85);
    vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(3,6,6,0.7)');
    g.fillStyle = vg; g.fillRect(0, 0, W, H);
    // Marker (DOM) mitführen
    for (const m of this.o.markers) {
      const q = this.proj(c, m.x, m.y || 3, m.z); const el = m.el; if (!el) continue;
      if (!q || q.d > 160 || q.x < -200 || q.x > W + 200) { el.style.opacity = 0; continue; }
      const near = clamp01(1 - (q.d - 6) / 70);
      el.style.opacity = near.toFixed(3);
      el.style.transform = `translate3d(${q.x.toFixed(1)}px, ${q.y.toFixed(1)}px, 0) translate(-50%, -100%) scale(${(0.7 + near * 0.3).toFixed(3)})`;
    }
  }
  tree(c, it, P, fog, t) {
    const g = this.g, tr = it.tree, b = it.b;
    const top = this.proj(c, tr.x, tr.h, it.z); if (!top) return;
    const h = b.y - top.y, w = tr.h * tr.w * 0.55 * b.s;
    if (h < 1.5) return;
    const base = mix(P.tree, [30, 52, 34], tr.tone * (0.25 + t * 0.45));
    const col = mix(base, P.fog, fog), lit = mix(mix(base, hex('#b98f5c'), 0.06 + t * 0.12), P.fog, fog);
    const sway = REDUCED ? 0 : Math.sin(this.clock * 0.6 + tr.sway) * h * 0.003;
    // Stamm
    g.fillStyle = rgb(mix([18, 14, 10], P.fog, fog));
    g.fillRect(b.x - w * 0.045, b.y - h * 0.16, w * 0.09, h * 0.16);
    const tiers = h > 120 ? 8 : h > 40 ? 6 : 4;
    const shape = (side) => {
      g.beginPath();
      for (let k = 0; k < tiers; k++) {
        const f0 = 0.1 + k * (0.9 / tiers), f1 = Math.min(1, f0 + 0.9 / tiers + 0.14);
        const yb = b.y - h * f0, yt = b.y - h * f1, ww = w * Math.pow(1 - f0, 0.9) * 1.08, xs = b.x + sway * (k + 1);
        const droop = h * 0.025, jag = ((k * 7919 + (tr.sway * 100 | 0)) % 5) / 5 * ww * 0.12;
        if (side <= 0) { g.moveTo(xs, yt); g.quadraticCurveTo(xs - ww * 0.35, yb - h * 0.05, xs - ww - jag, yb + droop); g.lineTo(xs - ww * 0.55, yb - droop * 0.2); g.lineTo(xs, yb + droop * 0.4); }
        if (side >= 0) { g.moveTo(xs, yt); g.quadraticCurveTo(xs + ww * 0.35, yb - h * 0.05, xs + ww + jag, yb + droop); g.lineTo(xs + ww * 0.55, yb - droop * 0.2); g.lineTo(xs, yb + droop * 0.4); }
      }
      g.fill();
    };
    g.fillStyle = rgb(col); shape(-1);
    g.fillStyle = rgb(t > 0.35 ? lit : col); shape(1);
  }
}

/* Hochsitz: Leiter, vier Beine, Kanzel mit Dach */
function hochsitz(x, z, rot = 0) {
  return { x, z, draw(E, c, ob, P, fog) {
    const g = E.g, col = rgb(mix(mix(P.tree, [48, 36, 24], 0.6), P.fog, fog)), edge = rgb(mix([90, 70, 48], P.fog, fog), 0.9);
    const pt = (dx, y, dz) => { const cr = Math.cos(rot), sr = Math.sin(rot); return E.proj(c, x + dx * cr - dz * sr, y, z + dx * sr + dz * cr); };
    const line = (a, b, wpx) => { if (!a || !b) return; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.lineWidth = Math.max(1, wpx); g.stroke(); };
    g.strokeStyle = col; const lw = (pt(0, 0, 0) || { s: 10 }).s * 0.09;
    for (const [dx, dz] of [[-0.7, -0.7], [0.7, -0.7], [-0.7, 0.7], [0.7, 0.7]]) line(pt(dx * 1.25, 0, dz * 1.25), pt(dx, 4, dz), lw);
    line(pt(-0.35, 0, -1.9), pt(-0.3, 4, -0.75), lw * 0.7); line(pt(0.35, 0, -1.9), pt(0.3, 4, -0.75), lw * 0.7);
    for (let k = 1; k < 8; k++) { const f = k / 8; line(pt(-0.35 + f * 0.05, 4 * f, -1.9 + f * 1.15), pt(0.35 - f * 0.05, 4 * f, -1.9 + f * 1.15), lw * 0.45); }
    const box = [pt(-0.85, 4, -0.85), pt(0.85, 4, -0.85), pt(0.85, 5.5, -0.85), pt(-0.85, 5.5, -0.85)];
    const back = [pt(-0.85, 4, 0.85), pt(0.85, 4, 0.85), pt(0.85, 5.5, 0.85), pt(-0.85, 5.5, 0.85)];
    const poly = (ps, fill) => { if (ps.some(p => !p)) return; g.beginPath(); ps.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath(); g.fillStyle = fill; g.fill(); };
    poly(back, col); poly([box[1], back[1], back[2], box[2]], col); poly([box[0], back[0], back[3], box[3]], col); poly(box, col);
    // Fensterschlitz
    const win = [pt(-0.7, 5.0, -0.86), pt(0.7, 5.0, -0.86), pt(0.7, 5.3, -0.86), pt(-0.7, 5.3, -0.86)];
    poly(win, rgb(mix([10, 14, 12], P.fog, fog * 0.8)));
    // Dach
    const r1 = pt(-1.05, 5.5, -1.05), r2 = pt(1.05, 5.5, -1.05), r3 = pt(1.05, 5.5, 1.05), r4 = pt(-1.05, 5.5, 1.05), rt = pt(0, 6.3, 0);
    poly([r1, r2, rt], edge); poly([r2, r3, rt], col); poly([r4, r1, rt], col);
  } };
}

/* Reh: stilisierte Silhouette, schaut zur Seite, hebt den Kopf */
function reh(x, z, appear) {
  return { x, z, draw(E, c, ob, P, fog, t) {
    const a = appear(E.p); if (a <= 0.01) return;
    const b = E.proj(c, x, 0, z); if (!b) return;
    const g = E.g, s = b.s * 0.95, col = rgb(mix([28, 20, 14], P.fog, fog * 0.8), a);
    const X = b.x, Y = b.y, lift = REDUCED ? 0 : Math.sin(E.clock * 0.7) * 0.03;
    g.fillStyle = col; g.strokeStyle = col; g.lineCap = 'round';
    g.beginPath(); g.ellipse(X, Y - s * 0.8, s * 0.55, s * 0.22, 0, 0, 6.29); g.fill();
    g.lineWidth = s * 0.07;
    for (const [lx, bend] of [[-0.42, 0.04], [-0.3, -0.03], [0.32, 0.05], [0.44, -0.02]]) { g.beginPath(); g.moveTo(X + lx * s, Y - s * 0.72); g.quadraticCurveTo(X + (lx + bend) * s, Y - s * 0.35, X + lx * s, Y); g.stroke(); }
    g.beginPath(); g.moveTo(X - s * 0.38, Y - s * 0.92); g.quadraticCurveTo(X - s * 0.62, Y - s * (1.25 + lift), X - s * 0.66, Y - s * (1.42 + lift)); g.lineTo(X - s * 0.5, Y - s * (1.44 + lift)); g.quadraticCurveTo(X - s * 0.44, Y - s * 1.15, X - s * 0.2, Y - s * 0.88); g.closePath(); g.fill();
    g.beginPath(); g.ellipse(X - s * 0.7, Y - s * (1.47 + lift), s * 0.16, s * 0.085, -0.35, 0, 6.29); g.fill();
    g.beginPath(); g.moveTo(X - s * 0.6, Y - s * (1.53 + lift)); g.lineTo(X - s * 0.56, Y - s * (1.72 + lift)); g.lineTo(X - s * 0.5, Y - s * (1.54 + lift)); g.fill();
    g.beginPath(); g.moveTo(X - s * 0.66, Y - s * (1.54 + lift)); g.lineTo(X - s * 0.68, Y - s * (1.73 + lift)); g.lineTo(X - s * 0.58, Y - s * (1.56 + lift)); g.fill();
    if (t > 0.5) { g.strokeStyle = `rgba(217,176,122,${(t - 0.5) * 0.8 * a})`; g.lineWidth = Math.max(1, s * 0.02); g.beginPath(); g.ellipse(X, Y - s * 0.8, s * 0.55, s * 0.22, 0, 3.6, 5.9); g.stroke(); }
  } };
}

/* Station: Lichtsäule + Bodenring in Jagdgrün */
function station(x, z) {
  return { x, z, draw(E, c, ob, P, fog) {
    const g = E.g, b = E.proj(c, x, 0, z), tp = E.proj(c, x, 7, z); if (!b || !tp) return;
    const a = 1 - fog * 0.8, w = b.s * 0.5;
    g.save(); g.globalCompositeOperation = 'lighter';
    const lg = g.createLinearGradient(0, tp.y, 0, b.y);
    lg.addColorStop(0, 'rgba(111,174,105,0)'); lg.addColorStop(1, `rgba(111,174,105,${0.45 * a})`);
    g.fillStyle = lg; g.fillRect(b.x - w / 2, tp.y, w, b.y - tp.y);
    g.strokeStyle = `rgba(160,214,150,${0.8 * a})`; g.lineWidth = Math.max(1, b.s * 0.05);
    g.beginPath(); g.ellipse(b.x, b.y, b.s * 1.4, b.s * 0.32, 0, 0, 6.29); g.stroke();
    g.restore();
  } };
}

/* 3D-Revierkarte: geneigte Fläche mit Waldstücken, Rundweg und Stationen */
class RevierMap {
  constructor(canvas, spots) {
    this.c = canvas; this.g = canvas.getContext('2d'); this.spots = spots;
    this.yaw = -0.35; this.tyaw = -0.35; this.clock = 0; this.visible = false;
    const r = rng(11); this.trees = [];
    const woods = [[-30, 18, 16], [24, 26, 18], [-6, -24, 14], [34, -14, 10], [-36, -16, 9]];
    for (const [cx, cz, rad] of woods) for (let i = 0; i < (COARSE ? 40 : 70); i++) { const a = r() * 6.28, d = Math.sqrt(r()) * rad; this.trees.push({ x: cx + Math.cos(a) * d, z: cz + Math.sin(a) * d, h: 3 + r() * 2.5 }); }
    this.frame = this.frame.bind(this); this.resize = this.resize.bind(this);
    addEventListener('resize', this.resize);
    canvas.parentElement.addEventListener('pointermove', e => { if (e.pointerType !== 'mouse') return; const r2 = canvas.getBoundingClientRect(); this.tyaw = -0.35 + ((e.clientX - r2.left) / r2.width - 0.5) * 0.5; }, { passive: true });
    this.io = new IntersectionObserver(es => { this.visible = es[0].isIntersecting; if (this.visible) { this.last = performance.now(); requestAnimationFrame(this.frame); } });
    this.io.observe(canvas);
    this.resize();
  }
  destroy() { this.dead = true; this.visible = false; this.io.disconnect(); removeEventListener('resize', this.resize); }
  resize() { const dpr = Math.min(devicePixelRatio || 1, 2), w = this.c.clientWidth, h = this.c.clientHeight; if (!w) return; this.c.width = w * dpr; this.c.height = h * dpr; this.W = w; this.H = h; this.g.setTransform(dpr, 0, 0, dpr, 0, 0); this.draw(); }
  proj(x, y, z) {
    const cy = Math.cos(this.yaw), sy = Math.sin(this.yaw);
    const rx = x * cy - z * sy, rz = x * sy + z * cy;
    const pitch = 0.95, cp = Math.cos(pitch), sp = Math.sin(pitch);
    const ry = y * cp - rz * sp, d = y * sp + rz * cp + 120;
    const s = Math.min(this.W, this.H * 1.4) * (this.W < 520 ? 0.95 : 1.12) / d;
    return { x: this.W / 2 + rx * s, y: this.H * 0.5 - ry * s, s, d };
  }
  frame(now) {
    if (this.dead) return;
    const dt = Math.min(0.05, (now - this.last) / 1000); this.last = now; this.clock += dt;
    if (!REDUCED) { this.tyaw += Math.sin(this.clock * 0.15) * 0.0004; this.yaw += (this.tyaw - this.yaw) * (1 - Math.pow(0.05, dt)); }
    this.draw();
    if (this.visible && !REDUCED) requestAnimationFrame(this.frame);
  }
  draw() {
    const g = this.g, W = this.W, H = this.H; if (!W) return;
    g.clearRect(0, 0, W, H);
    // Grundfläche
    const corners = [[-50, -40], [50, -40], [50, 40], [-50, 40]].map(([x, z]) => this.proj(x, 0, z));
    g.beginPath(); corners.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.closePath();
    const gr = g.createLinearGradient(0, Math.min(...corners.map(p => p.y)), 0, Math.max(...corners.map(p => p.y)));
    gr.addColorStop(0, '#16241a'); gr.addColorStop(1, '#22361f'); g.fillStyle = gr; g.fill();
    g.strokeStyle = 'rgba(111,174,105,0.35)'; g.lineWidth = 1; g.stroke();
    // Raster
    g.strokeStyle = 'rgba(255,255,255,0.04)';
    for (let x = -40; x <= 40; x += 10) { const a = this.proj(x, 0, -40), b = this.proj(x, 0, 40); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
    for (let z = -30; z <= 30; z += 10) { const a = this.proj(-50, 0, z), b = this.proj(50, 0, z); g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(b.x, b.y); g.stroke(); }
    // Rundweg (14 km) als Schleife
    g.beginPath();
    for (let i = 0; i <= 64; i++) { const a = i / 64 * 6.283, p = this.proj(Math.cos(a) * 38 + Math.sin(a * 3) * 4, 0.05, Math.sin(a) * 28 + Math.cos(a * 2) * 4); i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y); }
    g.setLineDash([6, 6]); g.lineDashOffset = REDUCED ? 0 : -this.clock * 8; g.strokeStyle = 'rgba(196,153,102,0.85)'; g.lineWidth = 2; g.stroke(); g.setLineDash([]);
    // Bäume (hinten nach vorne)
    const tr = this.trees.map(t => ({ t, b: this.proj(t.x, 0, t.z) })).sort((a, b) => b.b.d - a.b.d);
    for (const { t, b } of tr) { const top = this.proj(t.x, t.h, t.z), w = b.s * 0.9; g.fillStyle = `rgba(${12 + (t.h * 4 | 0)},${30 + (t.h * 6 | 0)},${20 + (t.h * 3 | 0)},1)`; g.beginPath(); g.moveTo(b.x - w, b.y); g.lineTo(top.x, top.y); g.lineTo(b.x + w, b.y); g.fill(); }
    // Stationen
    for (const s of this.spots) {
      const b = this.proj(s.x, 0, s.z), top = this.proj(s.x, 6, s.z);
      g.strokeStyle = 'rgba(160,214,150,0.9)'; g.lineWidth = 1.5; g.beginPath(); g.moveTo(b.x, b.y); g.lineTo(top.x, top.y); g.stroke();
      g.fillStyle = 'rgba(111,174,105,0.25)'; g.beginPath(); g.ellipse(b.x, b.y, b.s * 3, b.s * 1.1, 0, 0, 6.29); g.fill();
      if (s.el) s.el.style.transform = `translate3d(${top.x.toFixed(1)}px, ${top.y.toFixed(1)}px, 0) translate(-50%, -100%)`;
    }
  }
}

/* ============================================================
   V2 – Bausteine: Startseiten-Bühne, Revier-Flug, Revierkarte,
   bewegter Foto-Hero, Module
   ============================================================ */
const ARROW = `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="square" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg>`;

/* Startseite: Kurzfilm in Szenen, kein Erklärtext */
const startStage = () => `
  <section class="stage" data-stage="start" aria-label="Ein Morgen im Revier">
    <div class="stage-sticky hero" data-hero>
      <canvas class="stage-canvas" aria-hidden="true"></canvas>
      <span class="tri tri-tr" aria-hidden="true"></span>
      <div class="stage-scene" data-range="-1,0,0.13,0.2">
        <div class="hero-logo-wrap stage-logo"><img class="hero-logo" src="${LOGO}" alt="Jagdschule Nordoberpfalz" width="379" height="415"><span class="logo-shine" aria-hidden="true"></span></div>
        <h1 class="display hero-claim e e-lead" style="--delay:700ms">Du gehörst nach draußen.</h1>
        <p class="scene-line e e-sup" style="--delay:850ms">Wir machen dich zum Jäger, mit allem, was dazugehört.</p>
        <div class="scroll-hint e-fade" style="--delay:1200ms" aria-hidden="true"><i></i></div>
      </div>
      <div class="stage-scene" data-range="0.22,0.27,0.42,0.48">
        <p class="scene-kick">Die Stille vor dem Sonnenaufgang.</p>
        <p class="scene-line">Wenn der Wald erwacht, gehört er dir.</p>
      </div>
      <div class="stage-scene scene-top" data-range="0.7,0.76,0.95,1.2">
        <p class="scene-kick">Das erleben die wenigsten.</p>
        <p class="scene-line">Du schon.</p>
      </div>
      <div class="stage-progress" aria-hidden="true"><span><b></b></span><span><b></b></span><span><b></b></span></div>
    </div>
  </section>
  <section class="life" aria-labelledby="life-h">
    <div class="wrap">
      <h2 class="h2" id="life-h">Jagd ist kein Hobby.<br><em>Sie ist eine Lebensweise.</em></h2>
      <div class="life-grid">
        ${[
          [KURS_IMG['schweissfaehrte-anlegen'].src, 'Junger Drahthaar mit tiefer Nase bei der Vorbereitung auf die Schleppenarbeit', 'Ein Partner auf vier Pfoten', 'Wer einmal gesehen hat, wie sein Hund eine Fährte aufnimmt, weiß: Das ist mehr als Gehorsam. Das ist Vertrauen.', '30% center'],
          [KURS_IMG.revier.src, 'Praxis draußen im Revier', 'Draußen, wenn andere schlafen', 'Morgennebel, Wind im Gesicht, ein Revier, das du Jahr für Jahr besser kennst. Hier kommst du an.'],
          [IMG_JAHRGANG_2026, 'Absolventinnen und Absolventen mit ihren Prüfungszeugnissen', 'Eine Gemeinschaft, die bleibt', 'Du lernst nicht allein. Du wirst Teil von Menschen, die dieselbe Leidenschaft teilen – weit über die Prüfung hinaus.'],
        ].map(([src, alt, t, p, pos], i) => `
          <article class="life-card" style="--d:${[0, 90, 160, 220][i]}ms" data-life>
            <div class="tilt" data-tilt><div class="profile-photo"><img src="${src}" alt="${alt}"${pos ? ` style="object-position:${pos}"` : ''} loading="lazy" decoding="async"></div></div>
            <h3>${t}</h3><p>${p}</p>
          </article>`).join('')}
      </div>
    </div>
  </section>
  <section class="invite" aria-labelledby="invite-h">
    <canvas data-invite aria-hidden="true"></canvas>
    <div class="wrap">
      <h2 class="h2" id="invite-h">Bereit für deinen ersten Morgen im Revier?</h2>
      <div class="doors">
        <a class="door" href="#jagdschein"><span class="h3">Dein Weg zur Jagd</span><p>Für alle, die neugierig sind: Was du brauchst, wie es abläuft und was es kostet.</p><span class="go">Los geht's ${ARROW}</span></a>
        <a class="door green" href="#jagdschule"><span class="tri tri-tr" aria-hidden="true"></span><span class="h3">Die Jagdschule</span><p>Für alle, die loslegen wollen: Ausbildung, Revier, Team und der Jagdkurs ab März.</p><span class="go">Zur Jagdschule ${ARROW}</span></a>
      </div>
      <p class="hero-phone">Lieber direkt sprechen? Unverbindlich und ehrlich: <a href="${TEL}">Tobias anrufen, ${PHONE}</a></p>
    </div>
  </section>`;

/* Revier-Flug: die Ausbildung als Weg durch den Wald */
const FLUG = [
  ['Theorie online', 'Live-Unterricht und alle Lehrmaterialien der Jägerschmiede – ab dem Tag deiner Anmeldung. Du lernst, wann es in deinen Alltag passt.'],
  ['8 Praxistage am Waldlehrpfad', 'Aufbrechen, Revierarbeit, Hundearbeit, Wildhege: Du lernst mit den Händen, Seite an Seite mit Praktikern. Die Termine legst du nach deinem Kalender.'],
  ['Schießausbildung', 'Kugel auf 100 m, Schrot und Kurzwaffe – dazu ein Schießkino in der Nähe. Schritt für Schritt, bis jeder Handgriff sitzt.'],
  ['Jägerprüfung', 'Gezielt vorbereitet auf die staatliche Prüfung. Über 90 % unserer Teilnehmer bestehen.'],
  ['Dein Leben als Jäger', 'Nach der Prüfung lassen wir dich nicht allein: Tobias steht seinen Jungjägern zur Seite, wenn die ersten eigenen Schritte im Revier anstehen.'],
];
const revierFlug = () => `
  <section class="stage flug" id="ausbildung" data-chapter="ausbildung" data-stage="flug" aria-label="Die Ausbildung als Weg durchs Revier">
    <div class="stage-sticky">
      <canvas class="stage-canvas" aria-hidden="true"></canvas>
      <div class="flug-head"><h2 class="h2">Deine Ausbildung – ein Weg durchs Revier.</h2><p>Scroll weiter und geh ihn Station für Station.</p></div>
      ${FLUG.map(([t]) => `<div class="flug-label" aria-hidden="true">${t}</div>`).join('')}
      ${FLUG.map(([t, p]) => `<article class="flug-card"><span class="tri tri-tr" aria-hidden="true"></span><h3 class="h3">${t}</h3><p>${p}</p></article>`).join('')}
      <div class="flug-rail" aria-hidden="true">${FLUG.map(() => '<span><b></b></span>').join('')}</div>
    </div>
  </section>`;

/* 3D-Revierkarte: schematisch, Stationen zum Anklicken */
const KARTE = [
  ['Rotwildgatter', -28, 14], ['Waldlehrpfad', -6, -22], ['Weisergatter', 32, -14], ['Hütte mit Präparaten', 2, 4],
  ['Niederwild-Aufzucht', -34, -12], ['Wildschafe', 14, -30], ['Alle Fallenarten', -18, 30], ['Jagdliche Einrichtungen', 38, 8],
];
const KARTE_TEXT = Object.assign(Object.fromEntries(REVIER), { 'Weisergatter': 'Hier lernst du, wie Verbissgutachten funktionieren: Wo Wild frisst und wo nicht, zeigt der Vergleich direkt im Wald.' });
const KARTE_IMG = {
  'Weisergatter': ['/img/weisergatter-wald.webp', 'Kiefernwald mit Heidelbeeren und Moos im Unterwuchs, davor eine Grasfläche', 'center 50%'],
  'Waldlehrpfad': ['/img/gewaesser-sonne.webp', 'Gewässer mit Wasserlinsen und Schilf am Waldlehrpfad, umgeben von Wald', 'center 47%'],
  'Rotwildgatter': ['/img/rotwildgatter.webp', 'Rothirsch mit starkem Geweih im Rotwildgatter zwischen Fichten', '45% 45%'],
  'Wildschafe': ['/img/wildschafe.webp', 'Wildschaf-Widder mit geschwungenen Hörnern, dahinter weitere Wildschafe', '70% 45%'],
  'Hütte mit Präparaten': ['/img/praeparate-huette.webp', 'Gemütliche Hütte mit Eckbank, Kerzen, Fellen an der Wand und Präparaten', 'center 55%'],
  'Jagdliche Einrichtungen': ['/img/hochsitzbau-leiter.webp', 'Kursteilnehmer bauen die Leiter eines Hochsitzes zusammen', 'center 40%'],
  'Alle Fallenarten': ['/img/fallenjagd-ausbilder.webp', 'Zwei Ausbilder der Jagdschule hinter einer Betonrohrfalle mit Fangmeldern', 'center 58%'],
};
const karteFoto = t => { const f = KARTE_IMG[t]; return `<div class="karte-foto profile-photo kurs-foto"${f ? '' : ' hidden'} data-spot-foto><img src="${f ? f[0] : ''}" alt="${f ? f[1] : ''}" style="object-position:${f ? f[2] : 'center'}" loading="lazy" decoding="async"></div>`; };
const revierKarte = () => `
  <section class="section" id="revier" data-chapter="revier">
    <div class="wrap">
      ${sectionHead('Das Ausbildungsrevier', 'Ein Revier, das keine Wünsche offenlässt.', 'Bei uns lernst du nicht am Beamer, sondern draußen – in einem Revier, das so ziemlich alles bietet, was die Jagd ausmacht. Tipp auf eine Station.')}
      <div class="karte">
        <div class="karte-stage" data-revier-map>
          <canvas aria-hidden="true"></canvas>
          ${KARTE.map(([t], i) => `<button class="karte-spot" type="button" data-spot="${i}" aria-pressed="${i === 0}">${t}</button>`).join('')}
          <span class="karte-note">Schematische Darstellung, nicht maßstabsgetreu. Gestrichelt: 14 km Revierrundweg.</span>
        </div>
        <div class="karte-info" aria-live="polite">
          ${karteFoto(KARTE[0][0])}
          <span class="h3" data-spot-title>${KARTE[0][0]}</span>
          <p data-spot-text>${KARTE_TEXT[KARTE[0][0]]}</p>
          <p class="muted" style="margin-top:auto">Außerdem im Revier:</p>
          <ul class="karte-list"><li>14 km Revierrundweg</li><li>Vielfältige Revierstrukturen</li><li>Nisthilfen</li><li>Übernachtung möglich</li></ul>
          <p class="muted">Rotwild und Sauen erlebst du im Wildpark <a class="text-link" href="https://www.waldhaus-mehlmeisel.de/" target="_blank" rel="noopener noreferrer">Waldhaus Mehlmeisel</a>, Greifvögel und Falknerei im Greifvogelpark Katharinenberg in Wunsiedel.</p>
        </div>
      </div>
    </div>
  </section>`;

/* Bewegter Foto-Hero statt Video: langsamer Kamerazug, Tiefe beim Scrollen, Schnee oder Lichtteilchen */
function photoHero({ img, pos = 'center', fx = 'dust', title, lead, topic, cta, portrait = false, cap = '', badge = '', actions = null }) {
  return `
  <section class="photo-hero${portrait ? ' is-portrait' : ''}" data-photo-hero>
    <div class="ph-img" data-parallax><img src="${img}" alt="" style="object-position:${pos}; transform-origin:${pos}" decoding="async"></div>
    <canvas data-fx="${fx}" aria-hidden="true"></canvas>
    <span class="tri tri-tr" aria-hidden="true"></span>
    <div class="wrap">
      ${badge ? `<span class="badge ph-in" style="margin-bottom:16px">${badge}</span>` : ''}
      <h1 class="h1 ph-in">${title}</h1>
      <p class="lead ph-in" style="--delay:120ms">${lead}</p>
      <div class="cta-row ph-in" style="--delay:220ms">${actions !== null ? actions : `<a class="btn btn-brand" href="${TEL}">${PHONE_ICON}Mit Tobias sprechen</a>${inquiryBtn(topic, cta, 'btn-ghost')}`}</div>
      ${cap ? `<p class="ph-cap ph-in" style="--delay:300ms">${cap}</p>` : ''}
    </div>
  </section>`;
}

/* Module: alle Angebote kurz und knapp */
const MODULE = [
  { main: true, t: 'Jagdkurs (Jagdschein)', p: 'Der Weg zum Jagdschein – und weit darüber hinaus. Theorie online, Praxis bei uns im Revier.', facts: ['Start im März', 'Theorie online', '8 Praxistage', 'Schießausbildung'], price: '2.490 €', note: 'zzgl. Schießstand, Munition und Prüfungsgebühr', href: '#jagdschule/kurs' },
  { t: 'Jagdaufseher-Lehrgang', p: 'Zum bestätigten Jagdaufseher – inklusive Verbissgutachten mit einem Berufsjäger.', facts: ['5 Tage online', '1 Praxistag mit Prüfung'], price: '499 €', href: '#jagdaufseher' },
  { t: 'Hundeausbildung', p: 'Tobias bildet deinen Hund persönlich aus – für jede Jagdart, auf Wunsch bis zur Prüfung.', facts: ['Individuell', 'Prüfungsführung möglich'], href: '#hundeausbildung' },
  { t: 'Hundemeute für Drückjagden', p: 'Die Gleißner-Meute für Drück- und Maisjagden, abgestimmt auf dein Revier – auf Wunsch mit Drückjagdplanung. Deutschlandweit buchbar.', facts: ['Mit Meuteführern', 'Drückjagdplanung', 'Maisjagden'], href: '#hundemeute' },
  { t: 'Fallenkurs', p: 'Fallenjagd praxisnah mit allen gängigen Fallenarten – bei Tobias, Ausbilder für die Fallenjagd.', facts: ['Einzelunterricht'], price: '150 €', href: '#weitere-kurse' },
  { t: 'Einzelunterricht', p: 'Inhalt, Tempo und Termin bestimmst du – komplett individuell gestaltbar.', facts: ['Nach Absprache'], href: '#weitere-kurse' },
  { t: 'Erste Hilfe am Jagdhund', p: 'Notfallversorgung im Revier, mit unserer Dozentin Susi.', facts: ['Praxisnah'], href: '#weitere-kurse' },
  { t: 'Weitschussseminar', p: 'Long Range für Jäger mit Fabian Grasser: Theorie, zwei Trainingstage und Final Cut in Italien auf über 1.000 m.', facts: ['Ausgebucht · Voranmeldung möglich', '3 Termine', 'Eigene Waffe'], price: '1.499 €', href: '#weitere-kurse/weitschussseminar' },
  { t: 'Falknerkurs', p: 'Greifvögel und Falknerei kennenlernen – Tobias hat die Sachkunde für Greifvögel.', facts: ['Greifvogelpark Katharinenberg'], href: '#weitere-kurse' },
];
const moduleGrid = () => `<div class="module-grid">${MODULE.map(m => `
  <a class="modul${m.main ? ' main' : ''}" href="${m.href}" data-reveal>
    ${m.main ? '<span class="tri tri-tr" aria-hidden="true" style="width:56px;height:56px"></span>' : ''}
    <span class="h3">${m.t}</span>
    ${m.price ? `<span class="price">${m.price}</span>${m.note ? `<span class="muted" style="font-size:14px;margin-top:-6px">${m.note}</span>` : ''}` : ''}
    <p>${m.p}</p>
    <div class="facts">${m.facts.map(f => `<span>${f}</span>`).join('')}</div>
    <span class="go">Mehr dazu ${ARROW}</span>
  </a>`).join('')}</div>`;

const CHAPTERS = [['warum', 'Warum wir'], ['ausbildung', 'Ausbildung'], ['revier', 'Revier'], ['erfolge', 'Erfolge'], ['kurs', 'Kurs & Preis'], ['kontakt', 'Kontakt']];
const chapterBar = () => `<nav class="chapters" aria-label="Kapitel"><div class="wrap">${CHAPTERS.map(([id, l]) => `<a href="#jagdschule/${id}" data-scroll="${id}">${l}</a>`).join('')}<span class="sep" aria-hidden="true"></span><a href="#team">Team</a><a href="#module">Module</a></div></nav>`;

/* ============================================================
   V2 – Bühnen und Effekte nach jedem Seitenwechsel starten
   ============================================================ */
let LIVE = [];
function killLive() { LIVE.forEach(x => x.destroy && x.destroy()); LIVE = []; }

const stageProgress = el => { const r = el.getBoundingClientRect(), span = r.height - innerHeight; return span > 0 ? clamp01(-r.top / span) : 0; };
/* data-range = "einblenden-start, voll, ausblenden-start, weg" */
function sceneOpacity(p, [a, b, c, d]) { if (p <= a || p >= d) return 0; if (p < b) return (p - a) / (b - a); if (p > c) return 1 - (p - c) / (d - c); return 1; }

const fpath = z => Math.sin(z * 0.03) * 3;

function initStart(stage) {
  const canvas = stage.querySelector('canvas');
  const F = new Forest3D(canvas, {
    seed: 7, trees: 380, depth: 260, width: 60,
    clearing: (x, z) => Math.abs(x - fpath(z)) < 4.2 || (z > 80 && z < 125 && Math.abs(x) < 15),
    pose: p => { const z = p * 96; return { x: fpath(z), y: 1.8 + p * 0.8, z, yaw: Math.cos(z * 0.03) * 0.027, pitch: 0.02 - p * 0.02 }; },
    time: p => p < 0.12 ? 0.03 : Math.min(1, 0.03 + (p - 0.12) / 0.72),
    objects: [hochsitz(8.5, 118, -0.5), reh(-1.4, 102.5, p => clamp01((p - 0.6) / 0.12))],
  });
  const scenes = [...stage.querySelectorAll('.stage-scene')].map(el => ({ el, r: el.dataset.range.split(',').map(Number) }));
  const bars = [...stage.querySelectorAll('.stage-progress b')];
  const update = () => {
    const p = stageProgress(stage); F.setProgress(p);
    for (const s of scenes) {
      const o = sceneOpacity(p, s.r);
      s.el.style.opacity = o.toFixed(3);
      s.el.style.transform = REDUCED ? '' : `translate3d(0, ${((1 - o) * (p > s.r[1] ? -24 : 24)).toFixed(1)}px, 0) scale(${(0.97 + o * 0.03).toFixed(3)})`;
      s.el.toggleAttribute('data-active', o > 0.5);
    }
    bars.forEach((b, i) => b.style.setProperty('--f', clamp01(p * 3 - i).toFixed(3)));
  };
  update();
  return { update, F, destroy: () => F.destroy() };
}

function initFlug(stage) {
  const labels = [...stage.querySelectorAll('.flug-label')], cards = [...stage.querySelectorAll('.flug-card')], bars = [...stage.querySelectorAll('.flug-rail b')];
  const ZS = [24, 58, 92, 126, 160], END = 172, SIDE = [4.6, -4.8, 4.8, -4.6, 4.4];
  const markers = ZS.map((z, i) => ({ x: fpath(z) + SIDE[i], y: 7.8, z, el: labels[i] }));
  const F = new Forest3D(stage.querySelector('canvas'), {
    seed: 21, trees: 420, depth: 300, width: 60,
    clearing: (x, z) => Math.abs(x - fpath(z)) < 4 || ZS.some((sz, i) => Math.hypot(x - (fpath(sz) + SIDE[i]), z - sz) < 4.5) || (z > 60 && z < 70 && x > 6 && x < 14),
    pose: p => { const z = 2 + p * (END - 2); return { x: fpath(z), y: 2.1, z, yaw: Math.cos(z * 0.03) * 0.03, pitch: 0.03 }; },
    time: p => 0.12 + p * 0.88,
    objects: [...ZS.map((z, i) => station(fpath(z) + SIDE[i], z)), hochsitz(10, 66, -0.8), reh(-3.2, 182, p => clamp01((p - 0.86) / 0.08))],
    markers,
  });
  // Karte zur nächsten Station: aktiv, solange die Kamera darauf zuläuft
  const starts = ZS.map(z => (z - 2) / (END - 2) - 0.15);
  const win = starts.map((a, i) => [i ? a - 0.02 : -1, i ? a + 0.02 : 0, i < 4 ? starts[i + 1] - 0.02 : 1.1, i < 4 ? starts[i + 1] + 0.02 : 1.2]);
  const update = () => {
    const p = stageProgress(stage); F.setProgress(p);
    cards.forEach((c, i) => { const o = sceneOpacity(p, win[i]); c.style.opacity = o.toFixed(3); c.style.transform = REDUCED ? '' : `translate3d(${((1 - o) * -30).toFixed(1)}px, 0, 0)`; c.style.pointerEvents = o > 0.5 ? 'auto' : 'none'; });
    bars.forEach((b, i) => { const a = i ? starts[i] : 0, z = i < 4 ? starts[i + 1] : 1; b.style.setProperty('--f', clamp01((p - a) / (z - a)).toFixed(3)); });
  };
  update();
  return { update, F, destroy: () => F.destroy() };
}

function initInvite(canvas) {
  const F = new Forest3D(canvas, {
    seed: 33, trees: 260, depth: 220, width: 60,
    clearing: (x, z) => Math.abs(x) < 5 && z < 60,
    pose: () => ({ x: 0, y: 2.2, z: 0, yaw: 0, pitch: 0.01 }), time: () => 0.92,
    objects: [hochsitz(-6, 46, 0.4)],
  });
  F.setProgress(1);
  return { destroy: () => F.destroy() };
}

function initKarte(box) {
  const spots = KARTE.map(([t, x, z], i) => ({ x, z, el: box.querySelector(`[data-spot="${i}"]`) }));
  const M = new RevierMap(box.querySelector('canvas'), spots);
  const info = box.parentElement.querySelector('.karte-info');
  Object.values(KARTE_IMG).forEach(([src]) => { const i = new Image(); i.decoding = 'async'; i.src = src; });
  box.addEventListener('click', e => {
    const b = e.target.closest('[data-spot]'); if (!b) return;
    box.querySelectorAll('[data-spot]').forEach(x => x.setAttribute('aria-pressed', String(x === b)));
    const t = KARTE[+b.dataset.spot][0];
    info.querySelector('[data-spot-title]').textContent = t; info.querySelector('[data-spot-text]').textContent = KARTE_TEXT[t] || '';
    const fw = info.querySelector('[data-spot-foto]'), f = KARTE_IMG[t];
    fw.hidden = !f;
    if (f) { const im = fw.querySelector('img'); im.src = f[0]; im.alt = f[1]; im.style.objectPosition = f[2]; }
  });
  return { destroy: () => M.destroy() };
}

/* Partikel über Foto-Heroes: Schnee oder Lichtteilchen */
function initFx(canvas) {
  const kind = canvas.dataset.fx, g = canvas.getContext('2d'), r = rng(5);
  const N = kind === 'snow' ? (COARSE ? 70 : 150) : (COARSE ? 30 : 60);
  const P = Array.from({ length: N }, () => ({ x: r(), y: r(), z: 0.3 + r() * 0.7, ph: r() * 6.28 }));
  let W = 0, H = 0, run = false, vis = false, last = 0, dead = false;
  const size = () => { const d = Math.min(devicePixelRatio || 1, 2); W = canvas.clientWidth; H = canvas.clientHeight; canvas.width = W * d; canvas.height = H * d; g.setTransform(d, 0, 0, d, 0, 0); };
  const draw = (dt, clock) => {
    g.clearRect(0, 0, W, H);
    for (const q of P) {
      if (kind === 'snow') { q.y += dt * 0.05 * q.z; q.x += Math.sin(clock * 0.6 + q.ph) * dt * 0.01; }
      else { q.y -= dt * 0.008 * q.z; q.x += Math.sin(clock * 0.3 + q.ph) * dt * 0.004; }
      if (q.y > 1.02) q.y = -0.02; if (q.y < -0.02) q.y = 1.02; if (q.x > 1.02) q.x = -0.02; if (q.x < -0.02) q.x = 1.02;
      const rad = kind === 'snow' ? 1 + q.z * 2.4 : 1 + q.z * 1.6;
      const a = kind === 'snow' ? 0.35 + q.z * 0.55 : (0.25 + 0.25 * Math.sin(clock + q.ph)) * q.z;
      g.fillStyle = kind === 'snow' ? `rgba(245,248,250,${a})` : `rgba(243,217,166,${a})`;
      g.beginPath(); g.arc(q.x * W, q.y * H, rad, 0, 6.29); g.fill();
    }
  };
  let clock = 0;
  const frame = now => { if (dead) return; const dt = Math.min(0.05, (now - last) / 1000); last = now; clock += dt; draw(dt, clock); if (vis) requestAnimationFrame(frame); else run = false; };
  const io = new IntersectionObserver(es => { vis = es[0].isIntersecting; if (vis && !run && !REDUCED) { run = true; last = performance.now(); requestAnimationFrame(frame); } });
  io.observe(canvas); size(); draw(0, 0); addEventListener('resize', size);
  return { destroy: () => { dead = true; io.disconnect(); removeEventListener('resize', size); } };
}

/* Kapitel-Leiste: aktives Kapitel markieren */
function initChapters(root) {
  const bar = root.querySelector('.chapters'); if (!bar) return null;
  const links = [...bar.querySelectorAll('[data-scroll]')];
  const io = new IntersectionObserver(es => {
    for (const e of es) if (e.isIntersecting) {
      links.forEach(a => a.toggleAttribute('data-current', a.dataset.scroll === e.target.dataset.chapter));
      const cur = bar.querySelector('[data-current]'); if (cur) cur.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'instant' });
    }
  }, { rootMargin: '-45% 0px -50% 0px' });
  root.querySelectorAll('[data-chapter]').forEach(s => io.observe(s));
  return { destroy: () => io.disconnect() };
}

/* Einblenden mit Tiefe + Kippen der Bildkarten zur Maus */
function initReveal(root) {
  const io = new IntersectionObserver(es => es.forEach(e => { if (e.isIntersecting) { e.target.setAttribute('data-in', ''); io.unobserve(e.target); } }), { rootMargin: '0px 0px -12% 0px' });
  root.querySelectorAll('[data-life], [data-reveal]').forEach(el => io.observe(el));
  if (!COARSE && !REDUCED) root.querySelectorAll('[data-tilt]').forEach(el => {
    el.addEventListener('pointermove', e => { const r = el.getBoundingClientRect(); el.style.setProperty('--ry', `${((e.clientX - r.left) / r.width - 0.5) * 10}deg`); el.style.setProperty('--rx', `${-((e.clientY - r.top) / r.height - 0.5) * 8}deg`); });
    el.addEventListener('pointerleave', () => { el.style.setProperty('--ry', '0deg'); el.style.setProperty('--rx', '0deg'); });
  });
  return { destroy: () => io.disconnect() };
}

/* Foto-Heroes: Bild bewegt sich beim Scrollen langsamer als der Inhalt */
function parallaxUpdate() {
  if (REDUCED) return;
  document.querySelectorAll('[data-parallax]').forEach(el => { const r = el.parentElement.getBoundingClientRect(); if (r.bottom < 0) return; el.style.transform = `translate3d(0, ${(-r.top * 0.25).toFixed(1)}px, 0)`; });
}

let scrollJobs = [], ticking = false;
addEventListener('scroll', () => { if (ticking) return; ticking = true; requestAnimationFrame(() => { ticking = false; scrollJobs.forEach(f => f()); parallaxUpdate(); }); }, { passive: true });
addEventListener('resize', () => scrollJobs.forEach(f => f()));

function initVideos(root) {
  root.querySelectorAll('video[data-auto]').forEach(v => {
    if (REDUCED) { v.controls = true; v.preload = 'metadata'; return; }
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { v.play().catch(() => { v.controls = true; }); } else v.pause();
    }), { threshold: 0.25 });
    io.observe(v);
  });
}
function init3D(root) {
  initVideos(root);
  killLive(); scrollJobs = [];
  const add = x => { if (x) { LIVE.push(x); if (x.update) scrollJobs.push(x.update); } };
  root.querySelectorAll('[data-stage="start"]').forEach(s => add(initStart(s)));
  root.querySelectorAll('[data-stage="flug"]').forEach(s => add(initFlug(s)));
  root.querySelectorAll('[data-invite]').forEach(c => add(initInvite(c)));
  root.querySelectorAll('[data-revier-map]').forEach(b => add(initKarte(b)));
  root.querySelectorAll('canvas[data-fx]').forEach(c => add(initFx(c)));
  add(initChapters(root)); add(initReveal(root));
  parallaxUpdate();
}

/* ============================================================
   ROUTER
   ============================================================ */
const main = document.getElementById('main');
const navEl = document.querySelector('[data-nav]');
const mobileNavEl = document.querySelector('[data-mobile-nav]');
let firstLoad = true;
let currentPage = 'start';

let currentSub = '';
const SITE = 'https://jagdschule-nordoberpfalz.com';
const ALIAS = { weitschussseminar: 'weitere-kurse/weitschussseminar', kurskonzept: 'jagdschule/kurs', jagdkurs: 'jagdschule/kurs', gelaende: 'jagdschule/revier', erfolge: 'jagdschule/erfolge', westen: 'hundemeute', weg: 'jagdschein' };
const has = (o, k) => Object.prototype.hasOwnProperty.call(o, k);
/* Ist "ref" (z. B. "hundemeute" oder "jagdschule/revier") eine Seite? */
function pageRef(ref) {
  if (has(ALIAS, ref)) ref = ALIAS[ref];
  return has(PAGES, ref.split('/')[0]) ? ref : null;
}
function toPath(ref) { ref = pageRef(ref); return !ref || ref === 'start' ? '/' : '/' + ref + '/'; }
function routeName() {
  let path = decodeURIComponent(location.pathname).replace(/index\.html$/, '').replace(/^\/+|\/+$/g, '');
  const h = decodeURIComponent(location.hash.slice(1));
  if (h && pageRef(h)) path = h;               // alte #-Links weiter unterstützen
  path = pageRef(path) || 'start';
  const [pg, sub = ''] = path.split('/');
  currentSub = sub || (h && !pageRef(h) ? h : '');
  return pg;
}
/* Interne #-Links in echte Pfade umschreiben (für Google und teilbare Links) */
function linkify(root) {
  root.querySelectorAll('a[href^="#"]').forEach(a => {
    const ref = a.getAttribute('href').slice(1);
    if (ref && pageRef(ref)) a.setAttribute('href', toPath(ref));
  });
}

function navHtml(route, mobile) {
  const page = PAGES[route];
  const cur = route + (currentSub ? '/' + currentSub : '');
  const active = key => key === route || (key === 'weitere-kurse' && route === 'jagdaufseher') || (key === 'jagdschule' && page.school) ? ' aria-current="page"' : '';
  const CHEV = '<svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg>';
  let html = NAV.map(([k, label]) => {
    if (k === 'jagdschule' && !mobile) return `<div class="nav-drop" data-drop><button type="button" aria-expanded="false" aria-haspopup="true"${page.school ? ' data-current' : ''}>${label}${CHEV}</button><div class="nav-drop-panel">${SCHOOL.map(([sk, sl]) => `<a href="#${sk}"${sk === cur ? ' aria-current="page"' : ''}>${sl}</a>`).join('')}</div></div>`;
    if (k.startsWith('http')) return `<a href="${k}" target="_blank" rel="noopener">${label}</a>`;
    let out = `<a href="#${k}"${active(k)}>${label}</a>`;
    if (mobile && k === 'jagdschule') out += SCHOOL.slice(1).map(([sk, sl]) => `<a class="sub" href="#${sk}"${sk === cur ? ' aria-current="page"' : ''}>${sl}</a>`).join('');
    return out;
  }).join('');
  if (!mobile) html += `<a class="nav-call" href="${TEL}" aria-label="Tobias anrufen: ${PHONE}">${PHONE_ICON}<span>${PHONE}</span></a><button class="btn btn-brand" type="button" data-inquiry-current>Rückruf anfragen</button>`;
  return html;
}

function subnavHtml(route) {
  return `<nav class="subnav" aria-label="Jagdschule"><div class="wrap">${SCHOOL.map(([k, l]) => `<a href="#${k}"${k === route ? ' aria-current="page"' : ''}>${l}</a>`).join('')}</div></nav>`;
}

function render() {
  const route = routeName();
  const page = PAGES[route];
  const samePage = route === currentPage;
  const subEl = currentSub ? document.getElementById(currentSub) : null;
  if (samePage && subEl && main.contains(subEl) && !firstLoad) { closeMenu(true); scrollToSub(); return; }
  currentPage = route;
  closeMenu(true);
  main.innerHTML = (page.school && !page.noSubnav ? subnavHtml(route) : '') + page.render();
  navEl.innerHTML = navHtml(route, false);
  mobileNavEl.innerHTML = navHtml(route, true);
  document.title = route === 'start' ? page.title : `${page.title} – Jagdschule Nordoberpfalz`;
  const metaDesc = document.querySelector('meta[name="description"]');
  if (metaDesc && page.desc) metaDesc.setAttribute('content', page.desc);
  const url = SITE + toPath(route);
  const setMeta = (sel, attr, val) => { const m = document.querySelector(sel); if (m) m.setAttribute(attr, val); };
  setMeta('link[rel="canonical"]', 'href', url);
  setMeta('meta[property="og:url"]', 'content', url);
  setMeta('meta[property="og:title"]', 'content', document.title);
  if (page.desc) setMeta('meta[property="og:description"]', 'content', page.desc);
  linkify(document);
  const robots = document.querySelector('meta[name="robots"]');
  if (robots) robots.setAttribute('content', page.noindex ? 'noindex, follow' : 'index, follow');
  document.querySelector('[data-bottom-bar]').hidden = !!page.noBottomBar;

  // Hero-Einstieg nur beim ersten Besuch der Startseite
  const hero = main.querySelector('[data-hero]');
  if (hero && firstLoad) hero.setAttribute('data-enter', '');
  firstLoad = false;

  // aktiven Subnav-Tab in Sicht bringen (ohne Animation)
  const activeTab = main.querySelector('.subnav a[aria-current]');
  if (activeTab) activeTab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'instant' });

  wireForms(main);
  wireBlog();
  window.scrollTo(0, 0);
  init3D(main);
  if (currentSub) requestAnimationFrame(scrollToSub);
}
function scrollToSub() { const el = document.getElementById(currentSub); if (el) el.scrollIntoView({ behavior: REDUCED ? 'auto' : 'smooth', block: 'start' }); }

/* Desktop-Menü: Jagdschule aufklappen (Klick, Tastatur, Hover) */
function setDrop(d, open) { d.toggleAttribute('data-open', open); d.querySelector('button').setAttribute('aria-expanded', String(open)); }
document.addEventListener('click', e => {
  const btn = e.target.closest('[data-drop] > button');
  document.querySelectorAll('[data-drop]').forEach(d => setDrop(d, btn && d.contains(btn) ? (!d.hasAttribute('data-open') || performance.now() - (d._hoverAt || 0) < 500) : false));
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') document.querySelectorAll('[data-drop][data-open]').forEach(d => { setDrop(d, false); d.querySelector('button').focus(); }); });
if (matchMedia('(hover: hover) and (pointer: fine)').matches) {
  document.addEventListener('pointerover', e => { const d = e.target.closest('[data-drop]'); if (d && !d.hasAttribute('data-open')) { d._hoverAt = performance.now(); setDrop(d, true); } });
  document.addEventListener('pointerout', e => { const d = e.target.closest('[data-drop]'); if (d && !d.contains(e.relatedTarget)) setDrop(d, false); });
}

/* ============================================================
   INTERAKTIONEN
   ============================================================ */
/* Mobiles Menü */
const menu = document.getElementById('mobile-menu');
const menuOpenBtn = document.querySelector('[data-menu-open]');
function openMenu() { menu.setAttribute('data-open', ''); menuOpenBtn.setAttribute('aria-expanded', 'true'); menu.querySelector('[data-menu-close]').focus(); }
function closeMenu(instant) {
  if (!menu.hasAttribute('data-open')) return;
  if (instant) { menu.classList.add('no-anim'); requestAnimationFrame(() => requestAnimationFrame(() => menu.classList.remove('no-anim'))); }
  menu.removeAttribute('data-open'); menuOpenBtn.setAttribute('aria-expanded', 'false');
  if (!instant) menuOpenBtn.focus();
}
menuOpenBtn.addEventListener('click', openMenu);
menu.querySelector('[data-menu-close]').addEventListener('click', () => closeMenu(false));

/* Anfrage-Panel */
const sheet = document.querySelector('[data-sheet]');
const sheetBody = document.querySelector('[data-sheet-body]');
let sheetReturnFocus = null;
function openSheet(topic) {
  sheetReturnFocus = document.activeElement;
  sheetBody.innerHTML = formCard({ topic, idPrefix: 'sheet', heading: '' });
  wireForms(sheetBody);
  closeMenu(true);
  document.body.setAttribute('data-sheet-open', '');
  // Fokus erst nach dem ersten Frame, damit iOS nicht mitten in der Bewegung scrollt
  setTimeout(() => sheetBody.querySelector('select').focus({ preventScroll: true }), 60);
}
function closeSheet(instant) {
  if (!document.body.hasAttribute('data-sheet-open')) return;
  if (instant) { document.body.classList.add('no-anim'); requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.remove('no-anim'))); }
  document.body.removeAttribute('data-sheet-open');
  if (sheetReturnFocus && sheetReturnFocus.isConnected) sheetReturnFocus.focus({ preventScroll: true });
}
document.querySelectorAll('[data-sheet-close]').forEach(el => el.addEventListener('click', () => closeSheet(false)));

document.addEventListener('click', e => {
  const sc = e.target.closest('[data-scroll]');
  if (sc) { e.preventDefault(); const t = document.getElementById(sc.dataset.scroll); if (t) t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }); return; }
  const t = e.target.closest('[data-inquiry], [data-inquiry-current]');
  if (!t) return;
  openSheet(t.dataset.inquiry || PAGES[currentPage].topic);
});

document.addEventListener('keydown', e => {
  if (e.key !== 'Escape') return;
  // Tastatur-Aktion: ohne Animation schließen
  if (document.body.hasAttribute('data-sheet-open')) closeSheet(true);
  else if (menu.hasAttribute('data-open')) { closeMenu(true); menuOpenBtn.focus(); }
});

/* Sheet am Griff nach unten ziehen (nur mobil) */
const sheetHead = sheet.querySelector('.sheet-head');
let drag = null;
sheetHead.addEventListener('pointerdown', e => {
  if (drag || !matchMedia('(max-width: 720px)').matches || e.target.closest('button')) return;
  drag = { y: e.clientY, t: Date.now(), id: e.pointerId, dy: 0 };
  sheetHead.setPointerCapture(e.pointerId);
  sheet.style.transition = 'none';
});
sheetHead.addEventListener('pointermove', e => {
  if (!drag || e.pointerId !== drag.id) return;
  let dy = e.clientY - drag.y;
  if (dy < 0) dy = -Math.sqrt(-dy) * 2; // Widerstand nach oben statt harter Wand
  drag.dy = dy;
  sheet.style.transform = `translateY(${dy}px)`;
});
function endDrag(e) {
  if (!drag || e.pointerId !== drag.id) return;
  const { dy, t } = drag;
  const velocity = Math.abs(dy) / Math.max(1, Date.now() - t);
  drag = null;
  sheet.style.transition = '';
  sheet.style.transform = '';
  if (dy > 120 || (dy > 12 && velocity > 0.11)) closeSheet(false);
}
sheetHead.addEventListener('pointerup', endDrag);
sheetHead.addEventListener('pointercancel', endDrag);

/* Fokus im Panel halten */
sheet.addEventListener('keydown', e => {
  if (e.key !== 'Tab') return;
  const f = [...sheet.querySelectorAll('button, [href], input, select, textarea')].filter(el => !el.disabled && el.offsetParent !== null);
  if (!f.length) return;
  const first = f[0], last = f[f.length - 1];
  if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
  else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
});

/* Formulare */
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
function wireForms(root) {
  root.querySelectorAll('[data-inquiry-form]').forEach(form => {
    if (form.dataset.wired) return;
    form.dataset.wired = '1';
    const el = form.elements;
    const meute = form.querySelector('[data-meute-fields]');
    const ws = form.querySelector('[data-ws-fields]');
    const syncTopic = () => { meute.hidden = el.topic.value !== 'Hundemeute für Drückjagd'; ws.hidden = el.topic.value !== 'Weitschussseminar'; };
    el.topic.addEventListener('change', syncTopic);
    syncTopic();

    form.addEventListener('submit', e => {
      e.preventDefault();
      const name = el.name.value.trim();
      const contact = el.contact.value.trim();
      const errs = {};
      if (!name) errs.name = 'Bitte geben Sie Ihren Namen an.';
      const mail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact);
      const phone = /^[+\d][\d\s/()-]{5,}$/.test(contact);
      if (!contact) errs.contact = 'Wie können wir Sie erreichen?';
      else if (!mail && !phone) errs.contact = 'Bitte eine gültige E-Mail-Adresse oder Telefonnummer.';
      if (!el.consent.checked) errs.consent = 'Bitte bestätigen Sie den Hinweis zum Datenschutz.';
      ['name', 'contact', 'consent'].forEach(k => {
        form.querySelector(`[data-err="${k}"]`).textContent = errs[k] || '';
        el[k].setAttribute('aria-invalid', errs[k] ? 'true' : 'false');
      });
      const firstBad = ['name', 'contact', 'consent'].find(k => errs[k]);
      if (firstBad) { el[firstBad].focus(); return; }

      const btn = form.querySelector('button[type="submit"]');
      if (btn.disabled) return;
      btn.disabled = true; const btnText = btn.textContent; btn.textContent = 'Wird gesendet …';
      const sendErr = form.querySelector('[data-err="consent"]');
      const body = new URLSearchParams({
        topic: el.topic.value, name, contact,
        date: el.date ? el.date.value : '', place: el.place ? el.place.value : '',
        msg: el.msg ? el.msg.value : '', website: el.website ? el.website.value : '',
        t: form.dataset.t || '0', consent: '1',
      });
      if (el.topic.value === 'Weitschussseminar') {
        ['waffe', 'kaliber', 'lauf', 'muni', 'zf'].forEach(k => body.append(k, el[k].value));
        ['leihwaffe', 'zusatztag', 'einzeltraining'].forEach(k => body.append(k, el[k].checked ? '1' : ''));
      }
      fetch('/anfrage.php', { method: 'POST', body, headers: { 'Accept': 'application/json' }, credentials: 'same-origin' })
        .then(r => r.json().catch(() => ({ ok: false })).then(j => (r.ok && j.ok) ? showSuccess() : Promise.reject(j)))
        .catch(() => {
          btn.disabled = false; btn.textContent = btnText;
          sendErr.textContent = 'Senden hat nicht geklappt. Bitte erneut versuchen oder direkt anrufen: ' + PHONE;
        });
    });
    form.dataset.t = String(Date.now());

    function showSuccess() {
      const name = el.name.value.trim();
      const card = form.closest('[data-form-card]');
      const topic = el.topic.value;
      const firstName = name.split(/\s+/).find(w => /\p{L}/u.test(w)) || '';
      card.innerHTML = `
        <span class="tri tri-tr" aria-hidden="true"></span>
        <div class="success" role="status">
          <div class="check">${I.check}</div>
          <h3>Waidmannsheil${firstName ? ', ' + esc(firstName) : ''}!</h3>
          <p>Ihre Anfrage zu <strong>${esc(topic)}</strong> ist angekommen. Tobias Gleißner meldet sich persönlich bei Ihnen.</p>
          <button class="btn" type="button" data-reset>Weitere Anfrage</button>
        </div>`;
      const ok = card.querySelector('.success');
      ok.setAttribute('tabindex', '-1');
      ok.focus({ preventScroll: true });
      // Formular schrumpft beim Absenden – Bestätigung in Sicht holen (Sprung, keine Animation)
      const r = card.getBoundingClientRect();
      const top = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
      if (r.top < top || r.bottom > innerHeight) card.scrollIntoView({ block: 'start', behavior: 'instant' });
      card.querySelector('[data-reset]').addEventListener('click', () => {
        const wrap = document.createElement('div');
        wrap.innerHTML = formCard({ topic, idPrefix: card.dataset.prefix + 'r', heading: 'Weitere Anfrage' });
        const fresh = wrap.firstElementChild;
        card.replaceWith(fresh);
        wireForms(fresh.parentElement);
      });
    }
  });
}

/* Blog-Filter: sofortiger Wechsel, keine Animation (häufige Aktion) */
function wireBlog() {
  const chips = main.querySelectorAll('[data-filter]');
  chips.forEach(chip => chip.addEventListener('click', () => {
    chips.forEach(c => c.setAttribute('aria-pressed', String(c === chip)));
    let shown = 0;
    main.querySelectorAll('[data-posts] .post').forEach(p => { p.hidden = chip.dataset.filter !== 'Alle' && p.dataset.cat !== chip.dataset.filter; if (!p.hidden) shown++; });
    const empty = main.querySelector('[data-posts-empty]');
    if (empty) empty.hidden = shown > 0;
  }));
}

document.querySelectorAll('img[data-logo]').forEach(i => { i.src = LOGO; });
window.addEventListener('hashchange', () => {
  const h = decodeURIComponent(location.hash.slice(1));
  if (h && pageRef(h)) { history.replaceState(null, '', toPath(h)); }
  closeSheet(true); render();
});
window.addEventListener('popstate', () => { closeSheet(true); render(); });
/* Interne Links ohne Neuladen öffnen */
document.addEventListener('click', e => {
  if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
  const a = e.target.closest('a[href^="/"]');
  if (!a || a.target === '_blank' || /\.[a-z0-9]+$/i.test(a.pathname)) return;
  e.preventDefault();
  if (a.pathname + a.hash === location.pathname + location.hash) { window.scrollTo({ top: 0, behavior: REDUCED ? 'auto' : 'smooth' }); return; }
  history.pushState(null, '', a.pathname + a.hash);
  closeSheet(true); render();
});
/* Alte #-Adressen beim ersten Aufruf auf echte Pfade umstellen */
{ const h0 = decodeURIComponent(location.hash.slice(1)); if (h0 && pageRef(h0)) history.replaceState(null, '', toPath(h0)); }
render();
