/* Demokratins väg – data och ALL text appen SÄGER.
   Alla meningar här är exakt de strängar appen talar, så varje replik får en mp3. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  /* Tidslinjen 1900–1970 i fem fack. Samma fack i nivå 1 och 2. */
  var TID = [
    { t: '1900–1919', kort: '1900–19' },
    { t: '1920-talet', kort: '20-tal' },
    { t: '1930-talet', kort: '30-tal' },
    { t: '1940-talet', kort: '40-tal' },
    { t: '1950–70', kort: '1950–70' }
  ];

  /* ------------------------------------------------------------------
     NIVÅ 1 – reformer och beslut, ett tydligt årtionde var
     ------------------------------------------------------------------ */
  var niva1 = {
    nr: 1, namn: 'Nivå 1', typ: 'tid',
    intro: 'Nivå 1. När hände det? Tryck på rätt ruta på tidslinjen.',
    fel1: 'Inte den rutan. Läs årtalen på tidslinjen och tänk efter när det hände.',
    uppgifter: [
      { q: 'Riksdagen beslutar att kvinnor och män ska ha allmän och lika rösträtt.', bil: 'val', svar: 0,
        bra: 'Rätt! Beslutet fattades 1919, och första valet blev 1921.',
        fel2: 'Beslutet om allmän och lika rösträtt fattades 1919.' },
      { q: 'Första valet där kvinnor får rösta.', bil: 'urna', svar: 1,
        bra: 'Rätt! 1921 röstade kvinnor i riksdagsvalet för första gången.',
        fel2: 'Första valet med kvinnlig rösträtt hölls 1921.' },
      { q: 'Saltsjöbadsavtalet sluts mellan fackföreningar och arbetsgivare.', bil: 'handslag', svar: 2,
        bra: 'Rätt! Saltsjöbadsavtalet kom 1938 och gav fredliga förhandlingar.',
        fel2: 'Saltsjöbadsavtalet slöts 1938.' },
      { q: 'Allmänt barnbidrag införs i Sverige.', bil: 'familj', svar: 3,
        bra: 'Rätt! Barnbidraget infördes 1948.',
        fel2: 'Barnbidraget infördes 1948, på 1940-talet.' },
      { q: 'Den allmänna sjukförsäkringen införs.', bil: 'vard', svar: 4,
        bra: 'Rätt! Den allmänna sjukförsäkringen infördes 1955.',
        fel2: 'Den allmänna sjukförsäkringen infördes 1955.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 2 – beslut som ligger nära varandra i tid
     ------------------------------------------------------------------ */
  var niva2 = {
    nr: 2, namn: 'Nivå 2', typ: 'tid',
    intro: 'Nivå 2. Nu ligger besluten nära varandra. Tryck på rätt ruta.',
    fel1: 'Inte den rutan. Jämför med grannbesluten och tänk på ordningen.',
    uppgifter: [
      { q: 'Män får allmän rösträtt till andra kammaren.', bil: 'val', svar: 0,
        bra: 'Rätt! 1909 fick män allmän rösträtt till andra kammaren.',
        fel2: 'Mäns allmänna rösträtt till andra kammaren kom 1909.' },
      { q: 'Hjalmar Branting blir Sveriges första socialdemokratiska statsminister.', bil: 'talare', svar: 1,
        bra: 'Rätt! Branting bildade regering 1920.',
        fel2: 'Branting blev statsminister 1920, på 1920-talet.' },
      { q: 'Krisuppgörelsen gör att arbetslösa får hjälp och bönderna stöd.', bil: 'sad', svar: 2,
        bra: 'Rätt! Krisuppgörelsen slöts 1933.',
        fel2: 'Krisuppgörelsen slöts 1933, på 1930-talet.' },
      { q: 'Riksdagen beslutar om den allmänna tilläggspensionen, ATP.', bil: 'pension', svar: 4,
        bra: 'Rätt! ATP beslöts 1959 och gällde från 1960.',
        fel2: 'ATP beslöts 1959 och gällde från 1960.' },
      { q: 'Grundskolan införs och ersätter folkskola och realskola.', bil: 'skola', svar: 4,
        bra: 'Rätt! Grundskolan infördes 1962.',
        fel2: 'Grundskolan infördes 1962.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 3 – vad besluten betydde (tre svarskort)
     ------------------------------------------------------------------ */
  var niva3 = {
    nr: 3, namn: 'Nivå 3', typ: 'kort',
    intro: 'Nivå 3. Vad betydde reformerna? Tryck på rätt kort.',
    fel1: 'Inte det kortet. Läs frågan en gång till och tänk på vad reformen gav människor.',
    uppgifter: [
      { q: 'Vad innebar rösträttsbeslutet 1919 för kvinnor?', bil: 'urna',
        alt: ['De fick rösta och kandidera i riksdagsval', 'De fick bara rösta i kyrkoval', 'De fick vänta till 1945'],
        svar: 0,
        bra: 'Rätt! Från 1921 fick kvinnor både rösta och ställa upp i val.',
        fel2: 'Från 1921 fick kvinnor rösta och kandidera i riksdagsval.' },
      { q: 'Vad menades med folkhemmet?', bil: 'hem',
        alt: ['Att samhället skulle ta ansvar för allas trygghet', 'Att alla skulle bo på landet', 'Att staten skulle äga alla företag'],
        svar: 0,
        bra: 'Rätt! Folkhemmet var tanken att samhället tar hand om alla, från vaggan till graven.',
        fel2: 'Folkhemmet betydde att samhället skulle ge alla trygghet.' },
      { q: 'Varför var Saltsjöbadsavtalet viktigt?', bil: 'handslag',
        alt: ['Fack och arbetsgivare förhandlade i stället för att strejka', 'Det förbjöd alla fackföreningar', 'Det bestämde att alla skulle jobba sex dagar'],
        svar: 0,
        bra: 'Rätt! Avtalet gjorde att parterna förhandlade och slapp stora strejker.',
        fel2: 'Saltsjöbadsavtalet gjorde att parterna förhandlade i stället för att strejka.' },
      { q: 'Vad gav ATP människor?', bil: 'pension',
        alt: ['En pension som följde lönerna', 'Gratis bostad till alla pensionärer', 'Rätt att sluta jobba vid 50'],
        svar: 0,
        bra: 'Rätt! ATP gav en tilläggspension som räknades upp när lönerna steg.',
        fel2: 'ATP gav en pension som räknades upp med lönerna.' },
      { q: 'Vilken rörelse drev kampen för kvinnlig rösträtt?', bil: 'folk',
        alt: ['Kvinnorörelsen, bland annat LKPR', 'Idrottsrörelsen', 'Företagarnas organisationer'],
        svar: 0,
        bra: 'Rätt! LKPR, Landsföreningen för kvinnans politiska rösträtt, samlade kampen.',
        fel2: 'Kvinnorörelsen och LKPR drev kampen för kvinnlig rösträtt.' }
    ]
  };

  var nivaer = [niva1, niva2, niva3];

  function alternativ(u, nv) {
    if (nv.typ === 'tid') {
      return TID.map(function (t, i) {
        return { t: t.t, kort: t.kort, ratt: i === u.svar };
      });
    }
    return u.alt.map(function (txt, i) {
      return { t: txt, ratt: i === u.svar };
    });
  }

  var FRASER = {
    start: 'Välkommen! Följ med från rösträttskampen till folkhemmet.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du kan demokratins väg i Sverige.'
  };

  G.BL = {
    TID: TID, nivaer: nivaer, alternativ: alternativ, FRASER: FRASER,
    fraga: function (u) { return u.q; },
    bra: function (u) { return u.bra; },
    fel1: function (nv) { return nv.fel1; },
    fel2: function (u) { return u.fel2; },
    FIGURER: 5
  };
})();
