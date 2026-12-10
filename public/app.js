/* app.js – Kalla kriget. Tidslinjen 1945–1991 (Lgr22 HI.7-9.3.2).
   Allt ritas i kod, ingen bildfil, ingen talsyntes – bara förinspelade mp3-filer. */
(function () {
'use strict';
const D = window.BL;
const $ = (s) => document.querySelector(s);

const S = {
  niva: 0, i: 0, stjarnor: [0, 0, 0], fel: 0,
  klar: false, ljud: true, samling: 0
};
let ACC = [];

function tala(text) {
  if (!S.ljud || !text) return;
  if (window.__rost && window.__rost(text)) return;
  console.warn('saknar mp3:', text);
}

function skicka(ev, extra) {
  if (window.skolappar && window.skolappar.event) window.skolappar.event(ev, extra);
}

/* ---------- Kotten ---------- */
function kotten(uttryck) {
  const mun = {
    glad: 'M40 62 q20 16 40 0', tanker: 'M44 64 q16 8 32 -2',
    hejar: 'M38 60 q22 22 44 0', firar: 'M36 58 q24 26 48 0',
    nyfiken: 'M46 64 a10 10 0 0 0 20 0'
  }[uttryck] || 'M40 62 q20 16 40 0';
  const blick = uttryck === 'tanker' ? 'translate(-4,-3)' : uttryck === 'nyfiken' ? 'translate(4,2)' : '';
  return `<svg viewBox="0 0 120 120" role="img" aria-label="Kotten">
    <ellipse cx="60" cy="46" rx="30" ry="34" fill="#8A5A33"/>
    <ellipse cx="60" cy="40" rx="24" ry="26" fill="#A97245"/>
    <path d="M30 30 q6 -18 20 -14 q-2 12 -8 18z" fill="#8A5A33"/>
    <path d="M90 30 q-6 -18 -20 -14 q2 12 8 18z" fill="#8A5A33"/>
    <circle cx="60" cy="86" r="20" fill="#8A5A33"/>
    <circle cx="60" cy="84" r="16" fill="#A97245"/>
    <g transform="${blick}">
      <circle cx="48" cy="44" r="9" fill="#fff"/><circle cx="72" cy="44" r="9" fill="#fff"/>
      <circle cx="48" cy="45" r="4.6" fill="#2C2A26"/><circle cx="72" cy="45" r="4.6" fill="#2C2A26"/>
    </g>
    <circle cx="36" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <circle cx="84" cy="58" r="4" fill="#E7A98F" opacity=".7"/>
    <path d="${mun}" stroke="#5C3A20" stroke-width="3" fill="none" stroke-linecap="round"/>
  </svg>`;
}

/* ---------- canvas ---------- */
const farg = (namn, fallback) => getComputedStyle(document.documentElement)
  .getPropertyValue(namn).trim() || fallback;

let duk, ctx, scen;

function layout() {
  const r = scen.getBoundingClientRect();
  if (!r.width || !r.height) return;
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  duk.width = Math.round(r.width * dpr);
  duk.height = Math.round(r.height * dpr);
  duk.style.width = r.width + 'px';
  duk.style.height = r.height + 'px';
  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
  rita(r.width, r.height);
}

function kortRam(w, h) {
  ctx.fillStyle = '#fff';
  ctx.strokeStyle = farg('--kant', '#E3D9C7'); ctx.lineWidth = 3;
  const lw = Math.min(w * 0.94, 640), lh = Math.min(h * 0.94, 400);
  const x0 = Math.round((w - lw) / 2), y0 = Math.round((h - lh) / 2);
  ctx.beginPath(); ctx.roundRect(x0, y0, lw, lh, 20); ctx.fill(); ctx.stroke();
  return { x0, y0, lw, lh, s: Math.min(lw, lh) / 16, cx: x0 + lw / 2, cy: y0 + lh / 2 };
}

function ritaScen(w, h, bil) {
  const f = kortRam(w, h);
  const s = f.s, cx = f.cx, cy = f.cy;
  const ink = farg('--ink', '#2C2A26');
  const rod = '#B3352C', bla = '#2B5D8C', guld = farg('--guld', '#E8B94A'), gron = '#2E7D4F';
  ctx.lineJoin = 'round'; ctx.lineCap = 'round';

  function person(x, y, skala, fargKropp) {
    ctx.fillStyle = fargKropp;
    ctx.beginPath(); ctx.arc(x, y - 1.5 * s * skala, 0.85 * s * skala, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.roundRect(x - 0.95 * s * skala, y - 0.5 * s * skala, 1.9 * s * skala, 2.8 * s * skala, s * 0.4 * skala); ctx.fill();
  }

  if (bil === 'val' || bil === 'urna') {
    /* valurnan: låda med springa, en valsedel på väg ner */
    ctx.fillStyle = '#C9B79B';
    ctx.beginPath(); ctx.roundRect(cx - 3.6 * s, cy - 1.4 * s, 7.2 * s, 5.0 * s, s * 0.4); ctx.fill();
    ctx.strokeStyle = '#A08B6C'; ctx.lineWidth = s * 0.14; ctx.stroke();
    ctx.fillStyle = '#8A7454';
    ctx.beginPath(); ctx.roundRect(cx - 2.4 * s, cy - 1.8 * s, 4.8 * s, 0.7 * s, s * 0.2); ctx.fill();
    ctx.save(); ctx.translate(cx + 0.6 * s, cy - 3.6 * s); ctx.rotate(-0.18);
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.roundRect(-1.9 * s, -1.4 * s, 3.8 * s, 2.8 * s, s * 0.15); ctx.fill();
    ctx.strokeStyle = '#CFC5B3'; ctx.lineWidth = s * 0.1; ctx.stroke();
    ctx.strokeStyle = gron; ctx.lineWidth = s * 0.3;
    ctx.beginPath(); ctx.moveTo(-1.0 * s, 0.1 * s); ctx.lineTo(-0.2 * s, 0.9 * s); ctx.lineTo(1.3 * s, -0.9 * s); ctx.stroke();
    ctx.restore();
    ctx.fillStyle = rod;
    ctx.beginPath(); ctx.arc(cx - 2.6 * s, cy + 2.4 * s, 0.45 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = bla;
    ctx.beginPath(); ctx.arc(cx - 1.2 * s, cy + 2.4 * s, 0.45 * s, 0, Math.PI * 2); ctx.fill();
  } else if (bil === 'handslag') {
    /* två armar som möts i ett handslag */
    ctx.strokeStyle = '#E8C9A8'; ctx.lineWidth = s * 1.1;
    ctx.beginPath(); ctx.moveTo(cx - 5.6 * s, cy + 1.4 * s); ctx.lineTo(cx - 0.6 * s, cy); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(cx + 5.6 * s, cy - 1.4 * s); ctx.lineTo(cx + 0.6 * s, cy); ctx.stroke();
    ctx.strokeStyle = '#4E6E8E'; ctx.lineWidth = s * 0.9;
    ctx.beginPath(); ctx.moveTo(cx - 6.4 * s, cy + 1.8 * s); ctx.lineTo(cx - 4.6 * s, cy + 1.4 * s); ctx.stroke();
    ctx.strokeStyle = '#7A6A52';
    ctx.beginPath(); ctx.moveTo(cx + 6.4 * s, cy - 1.8 * s); ctx.lineTo(cx + 4.6 * s, cy - 1.4 * s); ctx.stroke();
    ctx.fillStyle = '#E8C9A8';
    ctx.beginPath(); ctx.ellipse(cx, cy, 1.3 * s, 1.0 * s, 0.1, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#C79C74'; ctx.lineWidth = s * 0.1; ctx.stroke();
  } else if (bil === 'familj') {
    /* barnbidrag: två vuxna och ett barn, mynt ovanför */
    person(cx - 2.2 * s, cy + 0.4 * s, 1.25, '#4E6E8E');
    person(cx + 2.2 * s, cy + 0.4 * s, 1.25, '#7A6A52');
    person(cx, cy + 2.2 * s, 0.85, rod);
    ctx.fillStyle = guld;
    [[-1.4, -3.0], [0, -3.8], [1.4, -3.0]].forEach(function (p) {
      ctx.beginPath(); ctx.arc(cx + p[0] * s, cy + p[1] * s, 0.55 * s, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = '#C99A25'; ctx.lineWidth = s * 0.08; ctx.stroke();
    });
    ctx.fillStyle = '#CFC6B9';
    ctx.fillRect(cx - 5.4 * s, cy + 4.2 * s, 10.8 * s, 0.5 * s);
  } else if (bil === 'vard') {
    /* sjukförsäkring: vitt kors på röd sköld och ett hjärta */
    ctx.fillStyle = rod;
    ctx.beginPath();
    ctx.moveTo(cx - 2.8 * s, cy - 3.2 * s); ctx.lineTo(cx + 2.8 * s, cy - 3.2 * s);
    ctx.lineTo(cx + 2.8 * s, cy + 0.4 * s);
    ctx.quadraticCurveTo(cx, cy + 4.4 * s, cx - 2.8 * s, cy + 0.4 * s);
    ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.fillRect(cx - 0.55 * s, cy - 2.4 * s, 1.1 * s, 4.0 * s);
    ctx.fillRect(cx - 2.0 * s, cy - 0.95 * s, 4.0 * s, 1.1 * s);
  } else if (bil === 'talare') {
    /* talare vid pulpet, med banderoll bakom */
    ctx.fillStyle = '#B3352C';
    ctx.beginPath(); ctx.roundRect(cx - 4.8 * s, cy - 4.2 * s, 9.6 * s, 1.6 * s, s * 0.2); ctx.fill();
    ctx.fillStyle = '#F3E9D8';
    ctx.beginPath(); ctx.roundRect(cx - 3.6 * s, cy - 3.9 * s, 2.4 * s, 0.4 * s, s * 0.1); ctx.fill();
    ctx.beginPath(); ctx.roundRect(cx - 0.6 * s, cy - 3.9 * s, 4.0 * s, 0.4 * s, s * 0.1); ctx.fill();
    person(cx, cy + 0.4 * s, 1.5, '#3A5570');
    ctx.fillStyle = '#8A7454';
    ctx.beginPath(); ctx.roundRect(cx - 2.6 * s, cy + 1.4 * s, 5.2 * s, 2.6 * s, s * 0.25); ctx.fill();
    ctx.strokeStyle = '#6E5B3E'; ctx.lineWidth = s * 0.12; ctx.stroke();
  } else if (bil === 'sad') {
    /* krisuppgörelsen: vete och fabrik */
    ctx.strokeStyle = '#C9A15A'; ctx.lineWidth = s * 0.22;
    for (let i = 0; i < 3; i += 1) {
      const x = cx - 3.6 * s + i * 1.0 * s;
      ctx.beginPath(); ctx.moveTo(x, cy + 3.6 * s); ctx.lineTo(x, cy - 2.0 * s); ctx.stroke();
      ctx.fillStyle = '#E8C86A';
      [-1.6, -0.9, -0.2].forEach(function (dy) {
        ctx.beginPath(); ctx.ellipse(x - 0.35 * s, cy + dy * s, 0.3 * s, 0.5 * s, -0.5, 0, Math.PI * 2); ctx.fill();
        ctx.beginPath(); ctx.ellipse(x + 0.35 * s, cy + dy * s, 0.3 * s, 0.5 * s, 0.5, 0, Math.PI * 2); ctx.fill();
      });
    }
    ctx.fillStyle = '#9AA6B2';
    ctx.beginPath(); ctx.roundRect(cx + 1.6 * s, cy + 0.4 * s, 4.4 * s, 3.2 * s, s * 0.2); ctx.fill();
    ctx.fillStyle = '#C8D2DA';
    for (let i = 0; i < 3; i += 1) ctx.fillRect(cx + 2.0 * s + i * 1.4 * s, cy + 0.9 * s, 0.8 * s, 0.9 * s);
    ctx.fillStyle = '#7C8794';
    ctx.beginPath(); ctx.roundRect(cx + 3.2 * s, cy - 1.6 * s, 1.2 * s, 2.0 * s, s * 0.15); ctx.fill();
  } else if (bil === 'pension') {
    /* pension: äldre person med mynt och brev */
    person(cx - 1.2 * s, cy + 0.2 * s, 1.5, '#4E6E8E');
    ctx.fillStyle = '#D8D2C6';
    ctx.beginPath(); ctx.arc(cx - 1.2 * s, cy - 2.5 * s, 1.3 * s, 0, Math.PI * 2); ctx.fill();
    ctx.fillStyle = '#fff';
    ctx.beginPath(); ctx.roundRect(cx + 1.4 * s, cy - 0.6 * s, 4.0 * s, 2.6 * s, s * 0.15); ctx.fill();
    ctx.strokeStyle = '#CFC5B3'; ctx.lineWidth = s * 0.1; ctx.stroke();
    ctx.fillStyle = guld;
    ctx.beginPath(); ctx.arc(cx + 3.4 * s, cy + 3.2 * s, 0.75 * s, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = '#C99A25'; ctx.lineWidth = s * 0.08; ctx.stroke();
  } else if (bil === 'skola') {
    /* grundskolan: skolhus med flagga */
    ctx.fillStyle = '#E6D6BC';
    ctx.beginPath(); ctx.roundRect(cx - 4.6 * s, cy - 1.2 * s, 9.2 * s, 4.8 * s, s * 0.25); ctx.fill();
    ctx.strokeStyle = '#C2AE8E'; ctx.lineWidth = s * 0.12; ctx.stroke();
    ctx.fillStyle = '#B3352C';
    ctx.beginPath(); ctx.moveTo(cx - 5.2 * s, cy - 1.2 * s); ctx.lineTo(cx, cy - 4.2 * s); ctx.lineTo(cx + 5.2 * s, cy - 1.2 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = '#8A7454';
    ctx.beginPath(); ctx.roundRect(cx - 0.9 * s, cy + 1.4 * s, 1.8 * s, 2.2 * s, s * 0.2); ctx.fill();
    ctx.fillStyle = '#BFD3E0';
    [[-3.2, 0.2], [2.4, 0.2]].forEach(function (p) {
      ctx.beginPath(); ctx.roundRect(cx + p[0] * s, cy + p[1] * s, 1.4 * s, 1.2 * s, s * 0.15); ctx.fill();
    });
    ctx.strokeStyle = '#7C8794'; ctx.lineWidth = s * 0.12;
    ctx.beginPath(); ctx.moveTo(cx, cy - 4.2 * s); ctx.lineTo(cx, cy - 6.0 * s); ctx.stroke();
    ctx.fillStyle = '#2B5D8C';
    ctx.beginPath(); ctx.roundRect(cx, cy - 6.0 * s, 2.0 * s, 1.2 * s, s * 0.1); ctx.fill();
  } else if (bil === 'hem') {
    /* folkhemmet: hus med hjärta i fönstret */
    ctx.fillStyle = '#E6D6BC';
    ctx.beginPath(); ctx.roundRect(cx - 3.8 * s, cy - 0.4 * s, 7.6 * s, 4.4 * s, s * 0.25); ctx.fill();
    ctx.strokeStyle = '#C2AE8E'; ctx.lineWidth = s * 0.12; ctx.stroke();
    ctx.fillStyle = '#8A7454';
    ctx.beginPath(); ctx.moveTo(cx - 4.6 * s, cy - 0.4 * s); ctx.lineTo(cx, cy - 4.4 * s); ctx.lineTo(cx + 4.6 * s, cy - 0.4 * s); ctx.closePath(); ctx.fill();
    ctx.fillStyle = rod;
    const hx = cx, hy = cy + 1.6 * s;
    ctx.beginPath();
    ctx.moveTo(hx, hy + 0.9 * s);
    ctx.bezierCurveTo(hx - 1.5 * s, hy - 0.1 * s, hx - 0.9 * s, hy - 1.5 * s, hx, hy - 0.6 * s);
    ctx.bezierCurveTo(hx + 0.9 * s, hy - 1.5 * s, hx + 1.5 * s, hy - 0.1 * s, hx, hy + 0.9 * s);
    ctx.fill();
  } else if (bil === 'folk') {
    /* kvinnorörelsen: folkmassa med banderoll */
    ctx.fillStyle = '#B3352C';
    ctx.beginPath(); ctx.roundRect(cx - 4.4 * s, cy - 3.4 * s, 8.8 * s, 1.9 * s, s * 0.2); ctx.fill();
    ctx.fillStyle = '#F3E9D8';
    ctx.beginPath(); ctx.roundRect(cx - 3.7 * s, cy - 3.0 * s, 2.2 * s, 0.5 * s, s * 0.1); ctx.fill();
    ctx.beginPath(); ctx.roundRect(cx - 0.9 * s, cy - 3.0 * s, 3.2 * s, 0.5 * s, s * 0.1); ctx.fill();
    for (let i = 0; i < 6; i += 1) {
      person(cx - 4.6 * s + i * 1.9 * s, cy + 2.2 * s + (i % 2) * 0.7 * s, 0.85, i % 2 ? '#4E6E8E' : '#7A6A52');
    }
  }
}

function rita(w, h) {
  const papper = farg('--papper', '#FBF7EF');
  ctx.clearRect(0, 0, w, h);
  ctx.fillStyle = papper;
  ctx.fillRect(0, 0, w, h);
  const u = uppgift();
  if (!u) return;
  ritaScen(w, h, u.bil);
}

/* ---------- uppgiftsflöde ---------- */
function niva() { return D.nivaer[S.niva]; }
function uppgift() { return niva().uppgifter[S.i]; }

function blanda(alts) {
  const a = alts.slice();
  for (let i = a.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    const t = a[i]; a[i] = a[j]; a[j] = t;
  }
  const first = alts.findIndex(function (x) { return x.ratt; });
  if (a[0] && a[0].ratt && first === 0 && a[1] && !a[1].ratt) a.push(a.shift());
  return a;
}

function visaPrickar() {
  const p = $('#prickar');
  p.innerHTML = '';
  niva().uppgifter.forEach(function (_, k) {
    const i = document.createElement('i');
    if (k < S.i) i.className = 'gjord';
    if (k === S.i) i.className = 'nu';
    p.appendChild(i);
  });
}

function byggSvar() {
  const wrap = $('#svar');
  wrap.innerHTML = '';
  const tid = niva().typ === 'tid';
  const alts = tid ? D.alternativ(uppgift(), niva()) : blanda(D.alternativ(uppgift(), niva()));
  ACC = alts;
  wrap.className = tid ? 'tid' : 'kort';
  alts.forEach(function (alt, idx) {
    const b = document.createElement('button');
    b.type = 'button';
    b.className = tid ? 'svarKnapp tidKnapp' : 'svarKnapp';
    b.textContent = alt.t;
    b.setAttribute('aria-label', 'Svar ' + alt.t);
    b.dataset.idx = String(idx);
    b.addEventListener('click', function () { svara(idx); });
    wrap.appendChild(b);
  });
}

function startaBild(tyst) {
  S.klar = false;
  S.fel = 0;
  $('#nastarad').hidden = true;
  const u = uppgift();
  $('#fragText').textContent = D.fraga(u, niva());
  $('#svarText').textContent = '';
  $('#svarText').className = '';
  const kk = $('#kotte');
  kk.innerHTML = ''; kk.className = '';
  visaPrickar();
  byggSvar();
  layout();
  if (!tyst) tala(D.fraga(u, niva()));
}

function startaNiva(nr, tyst) {
  S.niva = nr;
  S.i = 0;
  skicka('level', nr + 1);
  $('#nivaKnapp').textContent = niva().namn;
  $('#ruta').hidden = true;
  $('#stjarnText').textContent = S.stjarnor[nr];
  startaBild(tyst);
  if (!tyst) tala(niva().intro);
}

function svara(idx) {
  if (S.klar) return;
  const alt = ACC[idx];
  const btn = $('#svar').children[idx];
  if (alt && alt.ratt) {
    S.klar = true;
    if (S.fel === 0) {
      S.stjarnor[S.niva] += 1;
      S.samling += 1;
      $('#stjarnText').textContent = S.stjarnor[S.niva];
    }
    const txt = D.bra(uppgift(), niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = 'ratt';
    if (btn) btn.classList.add('ratt');
    const kk = $('#kotte');
    kk.innerHTML = kotten('firar'); kk.className = 'hopp';
    tala(txt);
    skicka('round_done', Math.round((S.samling / (D.nivaer.length * D.FIGURER)) * 100));
    visaPrickar();
    visaNasta();
    return;
  }
  S.fel += 1;
  if (btn) btn.classList.add('felval');
  if (S.fel === 1) {
    const txt = D.fel1(niva());
    $('#svarText').textContent = txt;
    $('#svarText').className = '';
    tala(txt);
    return;
  }
  S.klar = true;
  const txt = D.fel2(uppgift(), niva());
  $('#svarText').textContent = txt;
  $('#svarText').className = '';
  tala(txt);
  skicka('hint');
  ACC.forEach(function (a, i2) {
    const b = $('#svar').children[i2];
    if (!b) return;
    b.disabled = true;
    if (a.ratt) b.classList.add('pulse');
  });
  visaNasta();
}

/* Nästa: rösten får läsa klart förklaringen tills eleven trycker. Ingen klocka går vidare. */
function visaNasta() {
  $('#nastarad').hidden = false;
  $('#nasta').scrollIntoView({ block: 'nearest' });
}

function stegaVidare() {
  if ($('#spel').hidden || !S.klar) return;
  S.i += 1;
  if (S.i >= niva().uppgifter.length) return klartNiva();
  startaBild();
}

function klartNiva() {
  const sista = S.niva === D.nivaer.length - 1;
  $('#ruta').hidden = false;
  $('#rutaKotte').innerHTML = kotten(sista ? 'firar' : 'hejar');
  $('#rutaText').textContent = sista ? D.FRASER.klar : D.FRASER.klarniva;
  $('#rutaSiffra').textContent =
    'Du har ' + S.stjarnor.reduce(function (a, b) { return a + b; }, 0) + ' av ' +
    (D.nivaer.length * D.FIGURER) + ' stjärnor';
  $('#rutaKnapp').textContent = sista ? '↺' : '▶';
  tala(sista ? D.FRASER.klar : D.FRASER.klarniva);
}

/* ---------- start ---------- */
function starta() {
  $('#startskarm').hidden = true;
  $('#hud').hidden = false;
  $('#spel').hidden = false;
  startaNiva(0);
  layout();
  tala(D.FRASER.start);
  skicka('round_start');
}

function init() {
  duk = $('#duk');
  ctx = duk.getContext('2d');
  scen = $('#scen');
  $('#kotte').innerHTML = kotten('glad');
  $('#startkotte').innerHTML = kotten('glad');

  $('#spela').addEventListener('click', starta);
  $('#nasta').addEventListener('click', stegaVidare);

  $('#nivaKnapp').addEventListener('click', function () {
    startaNiva((S.niva + 1) % D.nivaer.length, true);
  });

  $('#rutaKnapp').addEventListener('click', function () {
    const n2 = S.niva + 1;
    if (n2 >= D.nivaer.length) {
      S.stjarnor = [0, 0, 0];
      S.samling = 0;
      startaNiva(0, true);
    } else {
      startaNiva(n2, true);
    }
  });

  $('#ljud').addEventListener('click', function () {
    S.ljud = !S.ljud;
    this.textContent = S.ljud ? '🔊' : '🔇';
    this.setAttribute('aria-pressed', String(S.ljud));
    this.setAttribute('aria-label', S.ljud ? 'Stäng av ljudet' : 'Sätt på ljudet');
    if (!S.ljud) {
      if (window.__rostStopp) window.__rostStopp();
      skicka('sound_off');
    }
  });

  document.addEventListener('keydown', function (ev) {
    if ($('#spel').hidden) return;
    if (ev.key >= '1' && ev.key <= '5') {
      const b = $('#svar').children[Number(ev.key) - 1];
      if (b && !b.disabled) b.click();
      ev.preventDefault();
    }
    if (ev.key === 'Enter' && !$('#ruta').hidden) { $('#rutaKnapp').click(); ev.preventDefault(); }
  });

  window.addEventListener('resize', function () { if (!$('#spel').hidden) layout(); });

  window.__game = {
    S: S, starta: starta, startaNiva: startaNiva, niva: niva,
    uppgift: uppgift, svara: svara, ACC: function () { return ACC; },
    kotten: kotten, D: D
  };
}

if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init);
else init();
})();
