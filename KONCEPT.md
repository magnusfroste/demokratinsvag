# Demokratins väg – koncept

**Mål (en sak):** eleven ska kunna när de stora demokratiska och sociala reformerna kom
(1909–1962) och vad de betydde.

**Målgrupp:** historia åk 7–9. Lgr22 **HI.7-9.3.1** (demokratiseringen i Sverige och
framväxten av välfärdssamhället; kvinnorörelsen; kampen för allmän rösträtt).

**Kärnmekanik (touch först):** en scen ritas i koden och en mening står skriven och läses upp.
Nivå 1–2: eleven trycker på rätt fack på tidslinjen 1900–1919 / 20-tal / 30-tal / 40-tal /
1950–70. Nivå 3: tre kort, välj vad reformen betydde.

**5-minuterssession:** 15 uppgifter i tre nivåer, en stjärna per uppgift utan fel.

**Belöning barnet kan berätta om:** "Jag kan veta när kvinnor fick rösta och när barnbidraget kom."

**Vad eleven lär:** årtalen 1909, 1919, 1921, 1920, 1933, 1938, 1948, 1955, 1959, 1962 samt
innebörden av rösträtt, folkhem, Saltsjöbadsavtalet, ATP och kvinnorörelsens kamp.

**Varför det funkar på iPad:** allt ritas i kod, inga bildfiler, inga externa anrop; fem stora
tidsrutor (53×77 px på telefon, 178×84 px på iPad) och tre kort i nivå 3; all text står också
skriven så appen fungerar med ljudet avstängt.

## Testplan (mätbara krav)

1. `node verify.cjs` 0 fel: varje årtal mot handskriven faktatabell, exakt en rätt ruta per
   uppgift, tre olika kort i nivå 3, rösttäckning 54/54 med fil, ingen `speechSynthesis`.
2. Hela rundan 15/15 spelad med **äkta touch** (`Input.dispatchTouchEvent`), först lokalt,
   sedan nivå 1 på driftsatt URL; mp3-anrop räknade i `performance.getEntriesByType('resource')`.
3. 0 px scroll (`scrollHeight-innerHeight`, `scrollWidth-innerWidth`) i 1024×768, 768×1024,
   390×844 och 1440×900, mätt **efter** att startskärmen stängts.
4. Minsta tryckyta ≥ 44 px; Kottens hörn (80×80 px) tomt i start och spel.
5. Felvägen: första felet ger ledtråd utan stjärnförlust, andra felet pulserar rätt ruta.
6. Kortbild 1200×900 från ett spelmoment, granskad i full storlek.

## Genomfört

- verify.cjs: 282 kontroller, 0 fel.
- Hela rundan 15/15 med äkta touch lokalt (34 mp3-anrop), nivå 1 på driftsatt URL (5/5, 13 mp3).
- 0 px scroll i alla fyra storlekar; minsta knapp 44 px; Kottens hörn tomt i alla storlekar.
- check_app: 20 kontroller, 0 fel, 0 varningar.
- Kortbild 1200×900 tagen i nivå 1 (valurnan och valsedeln), 1 294 färger.
