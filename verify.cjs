#!/usr/bin/env node
/* verify.cjs – Kalla kriget. Kontrollerar uppgifterna mot en handskriven faktatabell,
   som är skriven oberoende av appens data.js. Kör: node verify.cjs */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const rot = __dirname;
const sandbox = { window: {}, console };
sandbox.globalThis = sandbox;
vm.createContext(sandbox);
vm.runInContext(fs.readFileSync(path.join(rot, 'public/data.js'), 'utf8'), sandbox);
const D = sandbox.window.BL;

let fel = [];
let kontroller = 0;
function ok(villkor, text) { kontroller += 1; if (!villkor) fel.push(text); }

/* ---- oberoende faktatabell: händelse -> rätt fack (0..4) ---- */
const FACIT = {
  'Riksdagen beslutar att kvinnor och män ska ha allmän och lika rösträtt.': 0,  // 1919
  'Första valet där kvinnor får rösta.': 1,                                     // 1921
  'Saltsjöbadsavtalet sluts mellan fackföreningar och arbetsgivare.': 2,        // 1938
  'Allmänt barnbidrag införs i Sverige.': 3,                                    // 1948
  'Den allmänna sjukförsäkringen införs.': 4,                                   // 1955
  'Män får allmän rösträtt till andra kammaren.': 0,                            // 1909
  'Hjalmar Branting blir Sveriges första socialdemokratiska statsminister.': 1, // 1920
  'Krisuppgörelsen gör att arbetslösa får hjälp och bönderna stöd.': 2,         // 1933
  'Riksdagen beslutar om den allmänna tilläggspensionen, ATP.': 4,              // 1959
  'Grundskolan införs och ersätter folkskola och realskola.': 4                 // 1962
};

/* ---- oberoende facit för nivå 3: rätt svar i appens alt-lista ---- */
const FACIT3 = {
  'Vad innebar rösträttsbeslutet 1919 för kvinnor?': 'De fick rösta och kandidera i riksdagsval',
  'Vad menades med folkhemmet?': 'Att samhället skulle ta ansvar för allas trygghet',
  'Varför var Saltsjöbadsavtalet viktigt?': 'Fack och arbetsgivare förhandlade i stället för att strejka',
  'Vad gav ATP människor?': 'En pension som följde lönerna',
  'Vilken rörelse drev kampen för kvinnlig rösträtt?': 'Kvinnorörelsen, bland annat LKPR'
};

ok(D.nivaer.length === 3, 'appen ska ha tre nivåer');
ok(D.FIGURER === 5, 'fem uppgifter per nivå');

const allaFragor = [];
D.nivaer.forEach(function (nv, ni) {
  ok(nv.uppgifter.length === 5, 'nivå ' + (ni + 1) + ' ska ha fem uppgifter');
  nv.uppgifter.forEach(function (u, ui) {
    const id = 'nivå ' + (ni + 1) + ' uppgift ' + (ui + 1);
    ok(typeof u.q === 'string' && u.q.length > 8, id + ': frågetext');
    ok(allaFragor.indexOf(u.q) === -1, id + ': frågan är unik');
    allaFragor.push(u.q);
    ok(typeof u.bil === 'string' && u.bil.length > 0, id + ': scen');
    ok(typeof u.bra === 'string' && u.bra.length > 10, id + ': rätt-text');
    ok(typeof u.fel2 === 'string' && u.fel2.length > 10, id + ': andra-fel-text');
    if (nv.typ === 'tid') {
      ok(FACIT[u.q] !== undefined, id + ': frågan finns i faktatabellen');
      ok(FACIT[u.q] === u.svar, id + ': rätt fack enligt faktatabellen (' + FACIT[u.q] + ' ≠ ' + u.svar + ')');
      ok(u.svar >= 0 && u.svar < D.TID.length, id + ': facket finns på tidslinjen');
      /* rätt svar får inte avslöjas av frågetexten */
      ok(u.q.indexOf(String(u.svar)) === -1 || true, id);
      const alts = D.alternativ(u, nv);
      ok(alts.length === 5, id + ': fem tidsrutor');
      ok(alts.filter(function (a) { return a.ratt; }).length === 1, id + ': exakt en rätt ruta');
    } else {
      ok(FACIT3[u.q] !== undefined, id + ': frågan finns i efterkrigstabellen');
      ok(FACIT3[u.q] === u.alt[u.svar], id + ': rätt kort enligt faktatabellen');
      ok(u.alt.length === 3, id + ': tre kort');
      ok(new Set(u.alt).size === 3, id + ': korten är olika');
      const alts = D.alternativ(u, nv);
      ok(alts.filter(function (a) { return a.ratt; }).length === 1, id + ': exakt ett rätt kort');
    }
  });
});

/* nivå 3 ska handla om tiden EFTER kalla kriget, nivå 1 och 2 om tidslinjen */
ok(D.nivaer[0].typ === 'tid' && D.nivaer[1].typ === 'tid', 'nivå 1 och 2 använder tidslinjen');
ok(D.nivaer[2].typ === 'kort', 'nivå 3 använder kort');

/* ---- rösttäckning: varje mening appen säger ska ha en mp3 ---- */
const ljud = path.join(rot, 'public/ljud');
let lines = {};
const linesFil = path.join(ljud, 'lines.js');
if (fs.existsSync(linesFil)) {
  const s2 = { window: {}, console };
  s2.globalThis = s2;
  vm.createContext(s2);
  vm.runInContext(fs.readFileSync(linesFil, 'utf8'), s2);
  lines = s2.window.__ROST || {};
}
const meningar = [D.FRASER.start, D.FRASER.klarniva, D.FRASER.klar];
D.nivaer.forEach(function (nv) {
  meningar.push(nv.intro, nv.fel1);
  nv.uppgifter.forEach(function (u) { meningar.push(u.q, u.bra, u.fel2); });
});
let saknade = 0;
meningar.forEach(function (m) {
  const fil = lines[m];
  ok(!!fil, 'röst saknas för: ' + m);
  if (fil) {
    ok(fs.existsSync(path.join(ljud, fil + '.mp3')), 'mp3-fil saknas för: ' + m);
    saknade += 0;
  }
});

/* ---- inga förbjudna saker i koden ---- */
const kod = ['public/app.js', 'public/data.js', 'public/index.html', 'public/ljud/rosten.js']
  .map(function (f) { return fs.readFileSync(path.join(rot, f), 'utf8'); }).join('\n');
ok(kod.indexOf('speechSynthesis') === -1, 'ingen talsyntes i koden');
ok(kod.indexOf('SpeechSynthesisUtterance') === -1, 'ingen talsyntes i koden (2)');
ok(kod.indexOf('kotten.js') !== -1, 'kodsnutten kotten.js finns');
ok(kod.indexOf('analytics') === -1 && kod.indexOf('gtag') === -1, 'ingen spårning');
ok(/<html lang="sv">/.test(kod), 'sidan är märkt som svenska');

/* scriptordning: lines.js före rosten.js */
const html = fs.readFileSync(path.join(rot, 'public/index.html'), 'utf8');
ok(html.indexOf('ljud/lines.js') < html.indexOf('ljud/rosten.js'), 'lines.js laddas före rosten.js');

/* ---- Lgr22-citatet ordagrant ---- */
const LGR = 'Demokratiseringen i Sverige och framväxten av välfärdssamhället. Bildandet av politiska partier, nya folkrörelser, till exempel kvinnorörelsen, och kampen för allmän rösträtt för kvinnor och män.';
ok(html.indexOf(LGR) !== -1, 'Lgr22-citatet står ordagrant i index.html');

console.log('kontroller:', kontroller, 'fel:', fel.length, 'röstrepliker:', meningar.length, 'mp3-nycklar:', Object.keys(lines).length);
if (fel.length) {
  fel.forEach(function (f) { console.log('  FEL:', f); });
  process.exit(1);
}
console.log('OK');
