/* Kalla kriget – data och ALL text appen SÄGER.
   Alla meningar här är exakt de strängar appen talar, så varje replik får en mp3. */
(function () {
  var G = (typeof window !== 'undefined') ? window : globalThis;

  /* Tidslinjen 1945–1991 i fem fack. Samma fack i nivå 1 och 2. */
  var TID = [
    { t: '1945–49', kort: '45–49' },
    { t: '1950-talet', kort: '50-tal' },
    { t: '1960-talet', kort: '60-tal' },
    { t: '1970-talet', kort: '70-tal' },
    { t: '1980–91', kort: '80–91' }
  ];

  /* ------------------------------------------------------------------
     NIVÅ 1 – kända händelser, ett tydligt årtionde var
     ------------------------------------------------------------------ */
  var niva1 = {
    nr: 1, namn: 'Nivå 1', typ: 'tid',
    intro: 'Nivå 1. När hände det? Tryck på rätt ruta på tidslinjen.',
    fel1: 'Inte den rutan. Läs årtalen på tidslinjen och tänk efter när det hände.',
    uppgifter: [
      { q: 'Berlinmuren byggs och delar staden.', bil: 'mur', svar: 2,
        bra: 'Rätt! Berlinmuren byggdes 1961 och delade staden i tjugoåtta år.',
        fel2: 'Berlinmuren byggdes 1961, på 1960-talet.' },
      { q: 'Kubakrisen: världen är nära ett kärnvapenkrig.', bil: 'raket', svar: 2,
        bra: 'Rätt! Kubakrisen var 1962, på 1960-talet.',
        fel2: 'Kubakrisen var 1962, på 1960-talet.' },
      { q: 'Warszawapakten bildas av Sovjetunionen och Östeuropa.', bil: 'skold', svar: 1,
        bra: 'Rätt! Warszawapakten bildades 1955, på 1950-talet.',
        fel2: 'Warszawapakten bildades 1955, på 1950-talet.' },
      { q: 'Koreakriget rasar mellan Nordkorea och Sydkorea.', bil: 'karta', svar: 1,
        bra: 'Rätt! Koreakriget pågick 1950 till 1953, på 1950-talet.',
        fel2: 'Koreakriget pågick 1950 till 1953, på 1950-talet.' },
      { q: 'Sovjetunionen upplöses och kalla kriget tar slut.', bil: 'flagga', svar: 4,
        bra: 'Rätt! Sovjetunionen upplöstes 1991, i slutet av perioden.',
        fel2: 'Sovjetunionen upplöstes 1991, i slutet av perioden.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 2 – händelser som ligger nära varandra i tid
     ------------------------------------------------------------------ */
  var niva2 = {
    nr: 2, namn: 'Nivå 2', typ: 'tid',
    intro: 'Nivå 2. Nu ligger händelserna nära varandra. Tryck på rätt ruta.',
    fel1: 'Inte den rutan. Jämför med grannhändelserna och tänk på ordningen.',
    uppgifter: [
      { q: 'Berlinblockaden: flygplan förser Västberlin med mat.', bil: 'plan', svar: 0,
        bra: 'Rätt! Blockaden var 1948 till 1949, direkt efter kriget.',
        fel2: 'Berlinblockaden var 1948 till 1949, direkt efter kriget.' },
      { q: 'Ungernrevolten krossas av sovjetiska trupper.', bil: 'folk', svar: 1,
        bra: 'Rätt! Ungernrevolten var 1956, på 1950-talet.',
        fel2: 'Ungernrevolten var 1956, på 1950-talet.' },
      { q: 'Pragvåren: reformer i Tjeckoslovakien stoppas av Warszawapakten.', bil: 'tank', svar: 2,
        bra: 'Rätt! Warszawapaktens trupper gick in i Tjeckoslovakien 1968.',
        fel2: 'Warszawapaktens trupper gick in i Tjeckoslovakien 1968, på 1960-talet.' },
      { q: 'Sovjetunionen invaderar Afghanistan.', bil: 'berg', svar: 3,
        bra: 'Rätt! Invasionen skedde 1979, på 1970-talet.',
        fel2: 'Invasionen av Afghanistan skedde 1979, på 1970-talet.' },
      { q: 'Gorbatjov blir ledare för Sovjetunionen.', bil: 'gubbe', svar: 4,
        bra: 'Rätt! Gorbatjov blev ledare 1985, i slutet av kalla kriget.',
        fel2: 'Gorbatjov blev ledare 1985, i slutet av kalla kriget.' }
    ]
  };

  /* ------------------------------------------------------------------
     NIVÅ 3 – världen efter kalla kriget (tre svarskort)
     ------------------------------------------------------------------ */
  var niva3 = {
    nr: 3, namn: 'Nivå 3', typ: 'kort',
    intro: 'Nivå 3. Vad hände efter kalla kriget? Tryck på rätt kort.',
    fel1: 'Inte det kortet. Läs frågan en gång till och tänk på vad som hände efter 1991.',
    uppgifter: [
      { q: 'Vad hände med Östtyskland och Västtyskland 1990?', bil: 'karta',
        alt: ['De återförenades till ett Tyskland', 'De fortsatte som två länder', 'De blev en del av Sovjetunionen'],
        svar: 0,
        bra: 'Rätt! 1990 återförenades Tyskland, och Berlinmuren var redan riven.',
        fel2: '1990 återförenades Östtyskland och Västtyskland till ett land.' },
      { q: 'Vilka länder blev medlemmar i EU år 2004?', bil: 'eu',
        alt: ['Polen, Tjeckien och Ungern med flera', 'Ryssland och Ukraina', 'Bara Sverige och Finland'],
        svar: 0,
        bra: 'Rätt! 2004 gick tio länder med i EU, bland dem Polen, Tjeckien och Ungern.',
        fel2: '2004 gick tio länder med i EU, bland dem Polen, Tjeckien och Ungern.' },
      { q: 'Vad kännetecknade krigen i Jugoslavien på 1990-talet?', bil: 'kris',
        alt: ['Etniska konflikter och folkmord', 'En strid om kolonier i Afrika', 'Ett krig mellan Nato och Kina'],
        svar: 0,
        bra: 'Rätt! Krigen fördes mellan folkgrupper, och i Srebrenica begicks folkmord 1995.',
        fel2: 'Krigen i Jugoslavien var etniska konflikter, med folkmordet i Srebrenica 1995.' },
      { q: 'Vad gjorde Nato efter kalla kriget?', bil: 'skold',
        alt: ['Utvidgades österut och ingrep i Kosovo', 'Upplöstes när Sovjetunionen föll', 'Blev en del av FN'],
        svar: 0,
        bra: 'Rätt! Nato tog in nya medlemmar i Östeuropa och ingrep i Kosovo 1999.',
        fel2: 'Nato utvidgades österut och ingrep i Kosovo 1999.' },
      { q: 'Vad hände 2014 som påminde om kalla kriget?', bil: 'krim',
        alt: ['Ryssland annekterade Krim', 'Berlinmuren byggdes igen', 'Kuba blev medlem i Nato'],
        svar: 0,
        bra: 'Rätt! Ryssland annekterade Krim 2014, och motsättningarna skärptes igen.',
        fel2: 'Ryssland annekterade Krim 2014, och motsättningarna skärptes igen.' }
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
    start: 'Välkommen! Följ med genom kalla kriget, från 1945 till i dag.',
    klarniva: 'Nivån är klar!',
    klar: 'Alla nivåer är klara! Du kan kalla kriget och tiden efter.'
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
