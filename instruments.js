// L'instrument de la page d'accueil : le luth à l'ouverture, les autres avec « Un autre instrument », jouables à la souris ou au doigt.
// Sons : vrais enregistrements du dossier sons/ (sources dans sons/CREDITS.md), une note tous les 2 à 4 demi-tons.
// Un instrument absent de SAMPLES est joué par un son calculé dans le navigateur.
{
const svg = document.querySelector("#scene"), playBtn = document.querySelector("#play"), otherBtn = document.querySelector("#other"), hint = document.querySelector("#hint");
const NS = "http://www.w3.org/2000/svg";
const el = (n, a, p = svg) => { const e = document.createElementNS(NS, n); for (const k in a) e.setAttribute(k, a[k]); p.append(e); return e; };
const g = (a = {}, p = svg) => el("g", a, p);
const still = matchMedia("(prefers-reduced-motion:reduce)");
const DARK = "#2b0f0c", DEEP = "#4d1414", SPRUCE = "#e6bd78", BONE = "#fff3d6", WOOD = "#8a4b22", BRASS = "#e0ac48";

/* ---------- Sons ---------- */
let ac, out, mono; const cache = {};
function wake() {
  if (!ac) {
    ac = new (window.AudioContext || window.webkitAudioContext)();
    const c = ac.createDynamicsCompressor(); out = ac.createGain(); out.gain.value = .8; out.connect(c).connect(ac.destination);
  }
  if (ac.state === "suspended") ac.resume();
}
const hz = (m, a4) => a4 * 2 ** ((m - 69) / 12);
// Enregistrements : fichiers sons/<nom>-<note midi>.mp3, accordés à la = 440 Hz
const SAMPLES = {
  luth: { notes: [43, 45, 48, 50, 53, 55, 58, 60, 63, 65, 67, 69, 72], a4: 415, vol: 1 },
  viole: { notes: [38, 40, 42, 44, 46, 48, 50, 52, 54, 56, 58, 59, 61, 63, 65, 68], a4: 415, vol: .68, bow: { 38: 2.34243, 40: 2.34143, 42: 2.32408, 44: 2.32032, 46: 2.33143, 48: 2.33048, 50: 2.33701, 52: 2.35011, 54: 2.34605, 56: 2.34608, 58: 2.29272, 59: 2.33236, 61: 2.34689, 63: 2.33905, 65: 2.33537, 68: 2.34732 } }, // jouée liée, voir bowed()
  clavecin: { notes: [34, 38, 42, 46, 50, 54, 58, 62, 66, 70, 74, 78, 82], a4: 415, vol: .8 },
  clavecin2: { notes: [34, 38, 42, 46, 50, 54, 58, 62, 66, 70, 74, 78, 82], a4: 415, vol: .75 }, // clavier du haut
  jeudeluth: { notes: [34, 38, 42, 46, 50, 54, 58, 62, 66, 70, 74, 78, 82], a4: 415, vol: .9 },
  flute: { notes: [54, 56, 58, 60, 62, 64, 66, 68, 70, 72, 74, 76], a4: 440, vol: .9 },
  orgue: { notes: [36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88], a4: 440, vol: .8 },
  orgue4: { notes: [48, 52, 56, 60, 64, 68, 72, 76, 80, 84, 88, 92, 96], a4: 440, vol: .8 },
  principal: { notes: [36, 40, 44, 48, 52, 56, 60, 64, 68, 72, 76, 80, 84], a4: 440, vol: .8 },
  orguegj: { notes: [36, 42, 48, 54, 60, 66, 72, 78, 84], a4: 440, vol: .8 },
  vielle: { notes: [48, 60, 62, 64, 66, 68, 70, 72, 74], a4: 440, vol: .85 } // 48 : le bourdon, qui tourne en boucle
};
const files = {}, sounds = {};
const load = name => files[name] ??= Promise.all((SAMPLES[name]?.notes || []).map(k => fetch(`sons/${name}-${k}.mp3`).then(r => { if (!r.ok) throw r.status; return r.arrayBuffer(); }).then(b => [k, b])));
// Prêt à jouer ; après 2,5 s sans réponse du réseau, le son calculé prend le relais
const ready = name => sounds[name] || !SAMPLES[name] ? null : Promise.race([
  load(name).then(l => Promise.all(l.map(async ([k, b]) => [k, await ac.decodeAudioData(b.slice(0))]))).then(l => { sounds[name] = l; }).catch(() => { delete files[name]; }),
  new Promise(r => setTimeout(r, 2500))
]);
// dur : durée d'un son tenu ; sans dur, la corde résonne librement. poly : ne coupe pas la note précédente (orgue)
function sampled(name, m, dur, poly, gain = 1) {
  const set = sounds[name]; if (!set) return false;
  const { a4, vol } = SAMPLES[name], want = m + 12 * Math.log2(a4 / 440), t = ac.currentTime;
  const [k, b] = set.reduce((p, q) => Math.abs(q[0] - want) < Math.abs(p[0] - want) ? q : p);
  if (SAMPLES[name].bow) return bowed(b, SAMPLES[name].bow[k], 2 ** ((want - k) / 12), dur || .9, vol * gain);
  const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = b; s.playbackRate.value = 2 ** ((want - k) / 12);
  v.gain.setValueAtTime(vol * gain, t); s.connect(v).connect(out);
  s.start(t);
  if (dur) { v.gain.setTargetAtTime(0, t + dur, .05); s.stop(t + dur + .4); if (!poly) { hush(t); mono = { v, all: [s] }; } }
  return v;
}
// Viole : chaque fichier est un son tenu et régulier, qui tourne en boucle (loop : longueur de la boucle, en secondes).
// L'archet entre en douceur, la note précédente s'éteint sous la suivante, et une petite salle prolonge le tout.
let room;
function bowed(b, loop, rate, dur, vol) {
  const t = ac.currentTime, s = ac.createBufferSource(), v = ac.createGain(), tied = mono && mono.end > t - .15;
  if (!room) {
    const n = ac.sampleRate * 1.3 | 0, ir = ac.createBuffer(2, n, ac.sampleRate), wet = ac.createGain(); room = ac.createConvolver();
    for (let c = 0; c < 2; c++) { const d = ir.getChannelData(c); let low = 0; for (let i = 0; i < n; i++) { low += (Math.random() * 2 - 1 - low) * .22; d[i] = low * Math.min(1, i / 600) * Math.exp(-5.5 * i / n); } }
    room.buffer = ir; wet.gain.value = .3; room.connect(wet).connect(out);
  }
  s.buffer = b; s.playbackRate.value = rate; s.loop = true; s.loopStart = .7; s.loopEnd = .7 + loop;
  if (mono) { const o = mono.v.gain; o.cancelScheduledValues(t); o.setTargetAtTime(0, t, .07); mono.all.forEach(x => { try { x.stop(t + .6); } catch {} }); }
  v.gain.setValueAtTime(0, t); v.gain.setTargetAtTime(vol * .85, t, tied ? .035 : .06); // attaque
  if (dur > .5) v.gain.setTargetAtTime(vol, t + .25, .3); // les notes longues s'ouvrent un peu
  v.gain.setTargetAtTime(0, t + dur, .11); s.connect(v); v.connect(out); v.connect(room);
  s.start(t, Math.random() * .4); s.stop(t + dur + .9);
  mono = { v, all: [s], end: t + dur };
  return v;
}
function hush(t) { if (mono) { mono.v.gain.cancelScheduledValues(t); mono.v.gain.setTargetAtTime(0, t, .02); mono.all.forEach(x => { try { x.stop(t + .15); } catch {} }); } }
// Corde pincée (algorithme de Karplus et Strong) : doigt pour le luth, plume pour le clavecin
// quill : dossier de sons du clavecin ; sans lui, c'est le luth
// dur : le clavecin étouffe la corde quand la touche remonte ; sans dur, elle résonne
function plucked(m, quill, dur) {
  const played = ac && sampled(quill || "luth", m, dur, true); if (!ac || played) return played;
  const key = m + (quill ? "q" : ""); let b = cache[key];
  if (!b) {
    const sr = ac.sampleRate, p = Math.round(sr / hz(m, 415)), n = sr * 2.4 | 0, soft = quill ? .1 : .55;
    b = cache[key] = ac.createBuffer(1, n, sr);
    const d = b.getChannelData(0); let last = 0;
    for (let i = 0; i < p; i++) { last = last * soft + (Math.random() * 2 - 1) * (1 - soft); d[i] = last; }
    for (let i = p; i < n; i++) d[i] = .4978 * (d[i - p] + d[i - p + (i > p ? -1 : 0)]);
    for (let i = 0; i < n; i++) d[i] *= Math.min(1, (n - i) / (sr * .4));
  }
  const s = ac.createBufferSource(), v = ac.createGain();
  s.buffer = b; s.playbackRate.value = (Math.round(ac.sampleRate / hz(m, 415)) + .5) * hz(m, 415) / ac.sampleRate; v.gain.value = quill ? .28 : .55; s.connect(v).connect(out); s.start();
}
// Sons tenus : harmoniques, attaque, filtre, souffle, vibrato
const VOICE = {
  gamba: { h: [1, .75, .6, .42, .36, .22, .2, .14, .1, .08], a: .07, lp: 2300, air: .012, vib: 3, vol: .3, a4: 415 },
  recorder: { h: [1, .05, .16, .02, .04], a: .05, lp: 2600, air: .05, vib: 3, vol: .42, a4: 440 },
  organ: { h: [1, .3, .12, .06, .03], a: .04, lp: 3200, air: .02, vib: 0, vol: .22, a4: 440, poly: true },
  // Les autres jeux de l'orgue
  organ4: { h: [1, .1, .05], a: .03, lp: 5000, air: .01, vib: 0, vol: .1, a4: 440, poly: true, gain: .5 },
  principal: { h: [1, .6, .3, .2, .1, .06], a: .04, lp: 4000, air: .015, vib: 0, vol: .2, a4: 440, poly: true, gain: .9 },
  organgj: { h: [1, .8, .6, .7, .3, .4, .2, .5], a: .03, lp: 5000, air: .02, vib: 0, vol: .2, a4: 440, poly: true, gain: .85 },
  gurdy: { h: [1, .8, .7, .6, .5, .42, .35, .28, .22, .16], a: .03, lp: 4200, air: .01, vib: 0, vol: .2, a4: 440 }
};
let hiss;
const NAME = { gamba: "viole", recorder: "flute", organ: "orgue", organ4: "orgue4", principal: "principal", organgj: "orguegj", gurdy: "vielle" };
function sung(kind, m, dur) {
  const o = VOICE[kind];
  if (!ac || sampled(NAME[kind], m, dur, o.poly, o.gain)) return;
  const t = ac.currentTime, end = t + dur, all = [];
  if (!o.poly) hush(t);
  o.wave ??= ac.createPeriodicWave(new Float32Array(o.h.length + 1), new Float32Array([0, ...o.h]));
  if (!hiss) { hiss = ac.createBuffer(1, ac.sampleRate, ac.sampleRate); const d = hiss.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
  const s = ac.createOscillator(), v = ac.createGain(), f = ac.createBiquadFilter(), n = ac.createBufferSource(), nf = ac.createBiquadFilter(), nv = ac.createGain(), l = ac.createOscillator(), lv = ac.createGain();
  s.setPeriodicWave(o.wave); s.frequency.value = hz(m, o.a4);
  f.type = "lowpass"; f.frequency.setValueAtTime(o.lp * .4, t); f.frequency.linearRampToValueAtTime(o.lp, t + o.a * 1.6);
  n.buffer = hiss; n.loop = true; nf.type = "bandpass"; nf.frequency.value = Math.min(5000, hz(m, o.a4) * 4); nv.gain.value = o.air;
  l.frequency.value = 5.2; lv.gain.setValueAtTime(0, t); lv.gain.linearRampToValueAtTime(o.vib, t + .5); l.connect(lv).connect(s.detune);
  v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(o.vol, t + o.a); v.gain.setValueAtTime(o.vol, Math.max(t + o.a, end - .09)); v.gain.linearRampToValueAtTime(0, end + .06);
  s.connect(f).connect(v); n.connect(nf).connect(nv).connect(v); v.connect(out);
  all.push(s, n, l); all.forEach(x => { x.start(t); x.stop(end + .1); }); if (!o.poly) mono = { v, all };
}

// Bourdon de la vielle : il tourne tant qu'on joue, puis s'éteint
let bourdon;
function drone(dur) {
  const b = sounds.vielle?.find(([k]) => k === 48)?.[1]; if (!ac || !b) return;
  const t = ac.currentTime, end = t + dur + .25;
  if (!bourdon || bourdon.end < t) {
    const s = ac.createBufferSource(), v = ac.createGain(); s.buffer = b; s.loop = true; s.loopStart = 1; s.loopEnd = 6; // boucle préparée dans le fichier
    v.gain.setValueAtTime(0, t); v.gain.linearRampToValueAtTime(.5, t + .08); s.connect(v).connect(out); s.start(t); bourdon = { s, v, end };
  }
  const q = bourdon; q.end = Math.max(q.end, end); clearTimeout(q.timer);
  q.timer = setTimeout(() => { const n = ac.currentTime; q.end = 0; q.v.gain.setTargetAtTime(0, n, .09); q.s.stop(n + .6); }, (q.end - t) * 1000);
}

// Le luth, pour les cordes des tarifs (cordes.js). play : false si le navigateur n'autorise pas encore le son
window.LUTH = {
  on: () => ac?.state === "running",
  load: () => load("luth").catch(() => { delete files.luth; }),
  async play(m) {
    if (!ac && navigator.userActivation && !navigator.userActivation.hasBeenActive) return false;
    wake(); await ready("luth"); if (ac.state !== "running") await Promise.race([ac.resume(), new Promise(r => setTimeout(r, 300))]);
    if (ac.state !== "running") return false;
    plucked(m); return true;
  }
};

/* ---------- Mouvement ---------- */
let anims = new Set(), raf = 0;
const frame = now => { for (const a of anims) if (a(now) === false) anims.delete(a); raf = anims.size ? requestAnimationFrame(frame) : 0; };
const animate = a => { if (still.matches) return; anims.add(a); raf ||= requestAnimationFrame(frame); };

// Cordes communes au luth et à la viole
function stringSet({ open, y1, y2, nut, bridge, width, amp, decay, sound }) {
  const mid = (nut + bridge) / 2, box = g();
  const S = open.map((m, i) => ({ m, a: y1(i), b: y2(i), e: el("path", { class: "string", "stroke-width": width(i) }, box), amp: 0, t: 0 }));
  const shape = (s, o) => s.e.setAttribute("d", `M${nut} ${s.a}Q${mid} ${(s.a + s.b) / 2 + o * 2} ${bridge} ${s.b}`);
  S.forEach(s => shape(s, 0));
  const at = (s, x) => s.a + (s.b - s.a) * (x - nut) / (bridge - nut);
  const act = ([i, fret = 0], dur = .7) => {
    const s = S[i]; sound(s.m + fret, dur, i); s.amp = amp; s.t = performance.now();
    if (s.on) return; s.on = true;
    animate(now => {
      const t = (now - s.t) / 1000, a = s.amp * Math.exp(-Math.max(0, t - decay.hold * dur) * decay.rate);
      if (a < .15) { shape(s, 0); s.on = false; return false; }
      shape(s, a * Math.cos(t * (75 - i * 5)));
    });
    if (still.matches) s.on = false;
  };
  // Notes d'un morceau, jouées ensemble : chacune sur sa corde, à la case la plus proche du sillet
  const chord = notes => {
    const free = new Set(open.keys());
    for (const [m, dur] of notes.sort((a, b) => b[0] - a[0])) {
      const i = [...free].filter(i => m >= open[i]).sort((a, b) => open[b] - open[a])[0]; if (i === undefined) continue;
      free.delete(i); act([i, m - open[i]], dur);
    }
  };
  let prev = null;
  return {
    act, chord,
    move(p) { if (prev && ac && p.x > nut && p.x < bridge) S.forEach((s, i) => { const y = at(s, p.x); if ((prev.y - y) * (p.y - y) < 0) act([i]); }); prev = p; },
    leave() { prev = null; },
    click(p) {
      if (p.x < nut || p.x > bridge) return;
      const d = S.map(s => Math.abs(at(s, p.x) - p.y)), i = d.indexOf(Math.min(...d));
      if (d[i] < 40) act([i]);
    }
  };
}
// Trous de la flûte : cliquer un trou le bouche, ainsi que tous ceux qui le précèdent
function holeSet({ holes, shut, open, cover, note, kind }) {
  const cov = n => holes.forEach((h, i) => h.setAttribute("fill", i < n ? shut : open));
  let timer;
  const act = (m, dur = .6, n = cover(m)) => { sung(kind, m, dur); cov(n); clearTimeout(timer); timer = setTimeout(cov, dur * 1000 + 250, 0); };
  holes.forEach((h, i) => h.dataset.hit = i);
  return { act, hit: i => act(note[i], .8, +i + 1) };
}

// Registres de l'orgue et du clavecin : clic, toucher ou clavier de l'ordinateur
const onStop = (k, pull) => {
  k.addEventListener("click", e => { e.stopPropagation(); pull(); });
  k.addEventListener("keydown", e => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); pull(); } });
};
const nameStop = o => { const l = o[document.documentElement.lang === "en" ? "en" : "fr"]; o.t.textContent = l; o.k.setAttribute("aria-label", l); o.k.setAttribute("aria-checked", o.on); };

// Médaillon doré portant le logo, au centre de l'orgue
function seal(x, y, size) {
  const q = g({ transform: `translate(${x} ${y}) scale(${size})`, "pointer-events": "none" });
  for (let i = 0; i < 20; i++) el("path", { d: "M0-92c-16-3-20-20-8-25 10-4 18 4 14 12M0-92c12-2 20-10 18-20", fill: "none", stroke: BRASS, "stroke-width": 6, "stroke-linecap": "round", transform: `rotate(${i * 18})` }, q);
  el("circle", { r: 96, fill: BRASS, stroke: DEEP, "stroke-width": 4 }, q); el("circle", { r: 87, fill: BONE, stroke: "#702222", "stroke-width": 3 }, q);
  el("image", { href: "img/logo-bordeaux.svg", x: -84, y: -84, width: 168, height: 168 }, q);
}

/* ---------- Les instruments ---------- */
const INSTRUMENTS = {
  luth: {
    fr: ["Écouter le luth", "Ou pincez les cordes vous-même."], en: ["Hear the lute", "Or pluck the strings yourself."], focus: 1240,
    draw() {
      const body = "M640 246C800 214 950 30 1230 22 1450 18 1572 150 1572 290S1450 562 1230 558C950 550 800 366 640 334Z";
      el("path", { d: body, fill: "#3a1010", transform: "translate(6 12)" });
      el("path", { d: body, fill: SPRUCE, stroke: DEEP, "stroke-width": 7 });
      el("path", { d: "M860 170H1490M790 206H1540M1000 104H1430M860 410H1490M790 374H1540M1000 476H1430M1120 58H1330M1120 522H1330M930 136H1465M930 444H1465M1062 80H1390M1062 500H1390", stroke: "#d7a75c", "stroke-width": 2 });
      el("path", { d: "M700 243-20 249V331L700 337 716 316 704 290 716 264Z", fill: DARK });
      for (let n = 1; n <= 9; n++) { const x = 120 + 1282 * (1 - 2 ** (-n / 12)); el("line", { x1: x, x2: x, y1: 243, y2: 337, stroke: "#d9b98a", "stroke-width": 3 }); }
      el("path", { d: "M118 247-30 262V318L118 333Z", fill: WOOD });
      for (let i = 0; i < 6; i++) for (const s of [-1, 1]) {
        const x = 6 + i * 17, y = 290 + s * (36 + i * 1.5);
        el("path", { d: `M${x} ${y}v${s * 20}`, stroke: "#c98f4e", "stroke-width": 5 });
        el("ellipse", { cx: x, cy: y + s * 30, rx: 6.5, ry: 13, fill: SPRUCE });
      }
      el("rect", { x: 112, y: 244, width: 9, height: 92, fill: BONE });
      // Rosace
      const r = g({ transform: "translate(1050 290)" }), R = 104, P = Math.PI * 2, pt = (q, a) => [q * Math.cos(a), q * Math.sin(a)];
      el("circle", { r: R, fill: "#3a1410" }, r);
      for (const [stroke, w] of [["#8a5524", 6.5], ["#e2b36a", 3.6]]) {
        const s = g({ fill: "none", stroke, "stroke-width": w }, r);
        for (let i = 0; i < 12; i++) { const [cx, cy] = pt(R * .5, i * P / 12); el("circle", { cx, cy, r: R * .5 }, s); }
        for (let i = 0; i < 6; i++) { const [cx, cy] = pt(R * .3, i * P / 6 + P / 12); el("circle", { cx, cy, r: R * .3 }, s); }
        for (const k of [0, 1, 2]) el("path", { d: "M" + [0, 1, 2, 3].map(i => pt(R * .97, i * P / 4 + k * P / 12)).join("L") + "Z" }, s);
        el("circle", { r: R * .62 }, s);
      }
      el("circle", { r: R + 3, fill: "none", stroke: DEEP, "stroke-width": 9 }, r);
      el("circle", { r: R + 3, fill: "none", stroke: "#f6dca6", "stroke-width": 9, "stroke-dasharray": "6.72 6.72" }, r);
      el("circle", { r: R + 13, fill: "none", stroke: "#702222", "stroke-width": 3 }, r);
      el("path", { d: "M1400 196h26q8 0 8 10v168q0 10-8 10h-26q-6-94 0-188ZM1404 196q0-26 20-34-6 16 4 34ZM1404 384q0 26 20 34-6-16 4-34Z", fill: DEEP });
      // Accord renaissance en sol
      const ring = []; // une corde repincée fait taire sa note précédente
      return stringSet({ open: [67, 62, 57, 53, 48, 43, 41], y1: i => 255 + i * 70 / 6, y2: i => 214 + i * 152 / 6, nut: 120, bridge: 1402, width: i => 1.3 + i * .32, amp: 15, decay: { hold: 0, rate: 3.2 }, sound(m, dur, i) { ring[i]?.gain.setTargetAtTime(0, ac.currentTime, .03); ring[i] = plucked(m); } });
    }
  },

  viole: {
    fr: ["Écouter la viole de gambe", "Ou passez sur les cordes vous-même."], en: ["Hear the viola da gamba", "Or bow the strings yourself."], focus: 1200, shift: -30,
    draw() {
      const half = s => `C720 ${290 - s * 40} 740 ${290 - s * 168} 850 ${290 - s * 186} 915 ${290 - s * 196} 960 ${290 - s * 182} 985 ${290 - s * 150} 1010 ${290 - s * 104} 1110 ${290 - s * 104} 1138 ${290 - s * 166} 1165 ${290 - s * 236} 1290 ${290 - s * 262} 1390 ${290 - s * 244} 1490 ${290 - s * 226} 1536 ${290 - s * 150} 1536 290`;
      const top = `M640 268${half(1)}`, low = `M640 312${half(-1)}`;
      const both = a => { const q = g(a); for (const d of [top + "L640 290Z", low + "L640 290Z"]) el("path", { d }, q); return q; };
      both({ fill: "#3a1010", transform: "translate(6 12)" });
      both({ fill: "#c8803a" });
      for (const d of [top, low]) { el("path", { d, fill: "none", stroke: DEEP, "stroke-width": 7 }); el("path", { d, fill: "none", stroke: "#7a3d18", "stroke-width": 2.5, transform: "translate(66 16.5) scale(.943)" }); }
      el("path", { d: "M900 215H1480M860 180H960M1190 150H1480M1230 105H1430M900 365H1480M860 400H960M1190 430H1480M1230 475H1430", stroke: "#b56f2e", "stroke-width": 2 });
      // Ouïes en C
      for (const s of [-1, 1]) {
        el("path", { d: `M1048 ${290 + s * 78}c${s * 0} ${s * 34} 92 ${s * 34} 92 0`, fill: "none", stroke: DARK, "stroke-width": 9, "stroke-linecap": "round" });
        for (const x of [1048, 1140]) el("circle", { cx: x, cy: 290 + s * 78, r: 8, fill: DARK });
      }
      // Manche, touche, frettes, tête sculptée
      el("path", { d: "M700 250 40 262V318L700 330Z", fill: WOOD });
      for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const x = 58 + i * 25 + (s > 0 ? 8 : 0); el("path", { d: `M${x} ${290 + s * 26}v${s * 30}`, stroke: DARK, "stroke-width": 6 }); el("ellipse", { cx: x, cy: 290 + s * 66, rx: 9, ry: 14, fill: DARK }); }
      el("path", { d: "M46 262C10 256-22 262-26 288-29 312-8 326 8 318 22 311 20 292 6 292-3 292-6 302 1 306", fill: "none", stroke: WOOD, "stroke-width": 15, "stroke-linecap": "round" });
      el("path", { d: "M128 260 900 238Q912 290 900 342L128 320Z", fill: DARK });
      for (let n = 1; n <= 7; n++) { const x = 130 + 1060 * (1 - 2 ** (-n / 12)), k = 31 + (x - 130) * .0285; el("line", { x1: x, x2: x, y1: 290 - k, y2: 290 + k, stroke: "#d9b98a", "stroke-width": 4 }); }
      el("rect", { x: 122, y: 257, width: 9, height: 66, fill: BONE });
      // Cordier et chevalet
      el("path", { d: "M1190 232 1272 256M1190 255 1272 270M1190 278 1272 283M1190 302 1272 297M1190 325 1272 310M1190 348 1272 324", stroke: BONE, "stroke-width": 2 });
      el("path", { d: "M1262 246 1470 270Q1482 290 1470 310L1262 334Q1272 290 1262 246Z", fill: DARK });
      el("path", { d: "M1472 290H1538", stroke: DARK, "stroke-width": 12 });
      el("path", { d: "M1184 214h13q8 76 0 152h-13q6-76 0-152Z", fill: "#f0cf95", stroke: DEEP, "stroke-width": 3 });
      const bow = g(), at = y => bow.setAttribute("transform", `translate(0 ${y})`);
      const S = stringSet({ open: [62, 57, 52, 48, 43, 38], y1: i => 264 + i * 52 / 5, y2: i => 232 + i * 116 / 5, nut: 130, bridge: 1190, width: i => 1.5 + i * .5, amp: 7, decay: { hold: .9, rate: 7 }, sound(m, dur) {
        sung("gamba", m, dur); dir = -dir; const from = pos, to = dir * 120, t0 = performance.now();
        const me = now => { if (last !== me) return false; const k = Math.min(1, (now - t0) / (dur * 1000)); pos = from + (to - from) * k; at(pos); return k < 1; };
        last = me; animate(me);
      } });
      let pos = 60, dir = 1, last; at(pos);
      svg.append(bow);
      el("path", { d: "M1166-150V730", stroke: "#7a3d18", "stroke-width": 10 }, bow); el("path", { d: "M1166-150V730", stroke: BONE, "stroke-width": 6 }, bow);
      el("path", { d: "M1166-150Q1120 290 1160 730", fill: "none", stroke: "#5b2a12", "stroke-width": 9 }, bow);
      el("path", { d: "M1140 560h26v60h-24Z", fill: DARK }, bow);
      return S;
    }
  },

  clavecin: {
    fr: ["Écouter le clavecin", "Ou jouez vous-même : accouplez les claviers, essayez le jeu de luth."], en: ["Hear the harpsichord", "Or play it yourself: couple the manuals, try the lute stop."], focus: 800,
    draw() {
      const X = 176, W = 43, N = 29, R = X + W * N;
      el("path", { d: "M84 0H1520V580H84Z", fill: "#3a1010", transform: "translate(8 0)" });
      el("path", { d: "M84-60H1512V640H84Z", fill: SPRUCE });
      el("path", { d: "M84-60H104V640H84ZM1492-60H1512V640H1492Z", fill: "#23458a" });
      // Barre d'adresse peinte
      el("path", { d: "M128 14H1468V122H128Z", fill: "none", stroke: "#23458a", "stroke-width": 4 });
      const vine = g({ fill: "none", stroke: "#23458a", "stroke-width": 4, "stroke-linecap": "round" });
      for (let i = 0; i < 12; i++) if (i < 3 || i > 8) {
        const x = 150 + i * 109, s = i % 2 ? 1 : -1;
        el("path", { d: `M${x} 68c30 ${s * 46} 72 ${s * 40} 72 ${s * 8} 0-${18}-28-${18}-30 0M${x + 50} ${68 + s * 32}c14 ${s * 4} 40 ${-s * 10} 59 ${-s * 32}`.replace(/--/g, "-") }, vine);
        el("circle", { cx: x + 84, cy: 68 + s * 20, r: 6, fill: "#702222", stroke: "none" }, vine);
      }
      const t = el("text", { x: 806, y: 64, "text-anchor": "middle", "font-family": "Forum, Georgia, serif", "font-size": 58, "letter-spacing": 16, fill: "#702222" }); t.textContent = "ARMA";
      // Filet et ornement du logo, sous le nom
      const orn = el("svg", { x: 690, y: 74, width: 216, height: 43, viewBox: "172 774 1174 234", "pointer-events": "none" }); el("image", { href: "img/logo-bordeaux.svg", width: 1518, height: 1518 }, orn);
      // Claviers : naturelles en ébène, feintes en os
      const keys = {}, NAT = [0, 2, 4, 5, 7, 9, 11];
      const manual = (y, h, name, box) => {
        el("rect", { x: X - 46, y: y - 8, width: W * N + 92, height: h + 26, fill: WOOD }, box);
        el("rect", { x: X, y: y - 8, width: W * N, height: h + 8, fill: "#120605" }, box);
        for (let i = 0; i < N; i++) {
          const m = 36 + 12 * (i / 7 | 0) + NAT[i % 7], k = g({ "data-hit": name + m }, box);
          el("rect", { x: X + i * W + 1.5, y, width: W - 3, height: h, rx: 3, fill: "#3b1f1a" }, k);
          el("path", { d: `M${X + i * W + 7} ${y + h * .62}h${W - 14}M${X + i * W + 7} ${y + h * .67}h${W - 14}`, stroke: "#7a4a3d", "stroke-width": 2 }, k);
          el("rect", { x: X + i * W + 1.5, y: y + h - 9, width: W - 3, height: 9, rx: 3, fill: "#a5642f" }, k);
          keys[name + m] = k;
        }
        for (let i = 0; i < N - 1; i++) if (![2, 6].includes(i % 7)) {
          const m = 37 + 12 * (i / 7 | 0) + NAT[i % 7], k = g({ "data-hit": name + m }, box);
          el("rect", { x: X + (i + 1) * W - 13, y: y - 4, width: 26, height: h * .58, rx: 3, fill: "#1b0a08" }, k);
          el("rect", { x: X + (i + 1) * W - 10, y: y - 4, width: 20, height: h * .55, rx: 2, fill: BONE }, k);
          keys[name + m] = k;
        }
        for (const x of [X - 46, R + 10]) el("rect", { x: x + 6, y: y + 6, width: 24, height: 120, rx: 12, fill: "none", stroke: SPRUCE, "stroke-width": 3 }, box);
      };
      const drawer = g({ class: "drawer" }); manual(150, 160, "h", drawer); manual(352, 178, "b", svg);
      // Deux registres, à droite et à gauche du nom : le tiroir qui accouple les claviers, et le jeu de luth
      const STOPS = [["tiroir", 550, "Accouplement", "Couple manuals"], ["luth", 1046, "Jeu de luth", "Lute stop"]].map(([id, x, fr, en]) => {
        const k = g({ "data-stop": id, role: "switch", tabindex: 0, transform: `translate(${x} 48)` });
        el("rect", { x: -84, y: -28, width: 168, height: 94, fill: "transparent" }, k);
        el("rect", { x: -40, y: -9, width: 80, height: 18, rx: 9, fill: DARK }, k);
        const b = g({ class: "lever" }, k); el("circle", { r: 18, fill: BRASS, stroke: DEEP, "stroke-width": 4 }, b); el("circle", { cx: -5, cy: -6, r: 5, fill: "#fbe6ad" }, b);
        const t = el("text", { y: 53, "text-anchor": "middle", "font-family": "Alegreya Sans, sans-serif", "font-weight": 700, "font-size": 25, fill: "#4d1414" }, k);
        return { id, fr, en, k, t, on: false, open: false };
      }), [tiroir, luth] = STOPS;
      const names = () => { STOPS.forEach(nameStop); drawer.classList.toggle("out", tiroir.on); };
      names();
      const pull = async o => {
        wake(); o.on = !o.on; names(); await prepared(); o.open = o.on; if (live !== me || timers.length) return;
        [48, 60, 64, 67].forEach((m, i) => timers.push(setTimeout(() => press("b" + m), i * 70))); timers.push(setTimeout(stop, 300));
      };
      STOPS.forEach(o => onStop(o.k, () => pull(o)));
      drawer.addEventListener("click", e => { if (!e.target.closest("[data-hit]")) { e.stopPropagation(); pull(tiroir); } }); // on peut aussi tirer le clavier par ses joues
      const down = (id, dur) => { const k = keys[id]; if (!k) return; k.classList.add("down"); clearTimeout(k.t); k.t = setTimeout(() => k.classList.remove("down"), dur * 1000); };
      // Clavier du bas : premier 8 pieds, ou jeu de luth ; accouplé, il entraîne aussi celui du haut
      const press = (id, dur = .3, damp) => {
        const m = +id.slice(1), low = id[0] === "b"; down(id, dur);
        if (low) plucked(m, luth.open ? "jeudeluth" : "clavecin", damp && dur);
        if (!low || tiroir.open) { plucked(m, "clavecin2", damp && dur); if (low) down("h" + m, dur); }
      };
      const me = { act: (m, dur) => press("b" + m, dur, true), hit: id => { if (!keys[id].classList.contains("down")) press(id); }, names, sets: () => ["clavecin", "clavecin2", ...(luth.on ? ["jeudeluth"] : [])] };
      return me;
    }
  },

  flute: {
    fr: ["Écouter la flûte à bec basse", "Ou bouchez les trous vous-même."], en: ["Hear the bass recorder", "Or cover the holes yourself."], focus: 960,
    draw() {
      const Y = 320, edge = [[150, 58], [168, 66], [300, 66], [318, 58], [560, 53], [590, 62], [612, 62], [630, 52], [1180, 46], [1232, 50], [1400, 52], [1420, 60], [1440, 50], [1500, 58], [1550, 80]];
      const line = (k, o = 0) => "M" + edge.map(([x, w]) => [x, Y - w * k + o]).join("L");
      const shape = "M" + [...edge.map(([x, w]) => [x, Y - w]), ...edge.slice().reverse().map(([x, w]) => [x, Y + w])].join("L") + "Z";
      // Bocal en laiton
      for (const [stroke, w] of [[DEEP, 22], [BRASS, 14], ["#f7d88f", 4]]) el("path", { d: "M236 262C236 120 200 74 120 92 64 106 52 170 22 196", fill: "none", stroke, "stroke-width": w, "stroke-linecap": "round" });
      el("path", { d: shape, fill: "#3a1010", transform: "translate(6 14)" });
      el("path", { d: shape, fill: "#d99a4e", stroke: DEEP, "stroke-width": 6, "stroke-linejoin": "round" });
      el("path", { d: line(.55), fill: "none", stroke: "#f3c98a", "stroke-width": 12, "stroke-linejoin": "round" });
      el("path", { d: line(-.72), fill: "none", stroke: "#b97a34", "stroke-width": 16, "stroke-linejoin": "round" });
      for (const [x, w] of [[300, 68], [600, 65], [1400, 56]]) el("rect", { x: x - 9, y: Y - w, width: 18, height: w * 2, rx: 4, fill: BRASS, stroke: DEEP, "stroke-width": 4 });
      // Fenêtre et biseau
      el("path", { d: `M388 ${Y - 27}H470L486 ${Y - 34}V${Y + 34}L470 ${Y + 27}H388Z`, fill: "#f3c98a", stroke: DEEP, "stroke-width": 3 });
      el("rect", { x: 372, y: Y - 27, width: 20, height: 54, fill: DARK });
      const holes = [690, 772, 854, 972, 1054, 1136].map(x => el("ellipse", { cx: x, cy: Y, rx: 17, ry: 16, stroke: DEEP, "stroke-width": 4, fill: DARK, class: "hole" }));
      // Clé en queue d'aronde et fontanelle percée
      const key = el("path", { d: `M1236 ${Y - 8}H1212L1180 ${Y - 32}Q1192 ${Y} 1180 ${Y + 32}L1212 ${Y + 8}H1236Z`, fill: DARK, stroke: "#f7d88f", "stroke-width": 4, class: "hole" });
      el("path", { d: `M1232 ${Y - 62}Q1310 ${Y - 80} 1388 ${Y - 62}V${Y + 62}Q1310 ${Y + 80} 1232 ${Y + 62}Z`, fill: "#e6b066", stroke: DEEP, "stroke-width": 6, "data-hit": 6 });
      for (let r = -2; r <= 2; r++) for (let c = -2; c <= 2; c++) if (Math.abs(r) + Math.abs(c) < 4) el("circle", { cx: 1310 + c * 25, cy: Y + r * 22, r: r || c ? 5 : 8, fill: DARK, "data-hit": 6 });
      holes.push(key);
      const COV = { 53: 7, 54: 7, 55: 6, 56: 6, 57: 5, 58: 4, 59: 4, 60: 3, 61: 4, 62: 2, 63: 3, 64: 1, 65: 1, 66: 2, 67: 0, 68: 1, 69: 5, 70: 4, 71: 4, 72: 3, 73: 3, 74: 2 };
      return holeSet({ holes, shut: "#f7d88f", open: DARK, cover: m => COV[m] ?? 2, note: [64, 62, 60, 58, 57, 55, 53], kind: "recorder" });
    }
  },

  orgue: {
    fr: ["Écouter l’orgue Renaissance", "Ou jouez vous-même, et tirez les jeux pour changer le son."], en: ["Hear the Renaissance organ", "Or play it yourself, and pull the stops to change the sound."], focus: 800,
    draw() {
      const TIN = "#d9d3c6", GOLD = BRASS, OAK = "#7a4120", defs = el("defs", {});
      const metal = (id, stops) => { const q = el("linearGradient", { id }, defs); stops.forEach(([o, c]) => el("stop", { offset: o, "stop-color": c }, q)); return `url(#${id})`; };
      const tin = metal("etain", [[0, "#8d8a86"], [.22, "#f4f0e6"], [.45, TIN], [1, "#77716c"]]);
      const pine = metal("sapin", [[0, "#8a5526"], [.1, "#d9a35c"], [.55, "#cf9550"], [.86, "#b87c3c"], [.87, "#7c4a1f"], [1, "#6b3d18"]]);
      // Buffet
      el("path", { d: "M44-60H1572V640H44Z", fill: "#3a1010", transform: "translate(6 0)" });
      el("path", { d: "M44-60H1556V640H44Z", fill: OAK });
      el("path", { d: "M64-60H1536V384H64Z", fill: "#1d0807" });
      // Façade : les graves au milieu, puis en alternance à gauche et à droite, comme un sommier diatonique
      const tins = {}, woods = {}, FOOT = 338;
      const pipe = (m, x, w, top) => {
        const c = x + w / 2, y = FOOT - 50, k = g({ "data-hit": m }), a = w - 3;
        el("rect", { x: c - a / 2, y: top, width: a, height: y - top, fill: tin }, k);
        el("path", { d: `M${c - a / 2} ${y - .5}H${c + a / 2}L${c + 4} ${FOOT}H${c - 4}Z`, fill: tin }, k);
        el("path", { d: `M${c - a * .32} ${y - 3}Q${c - a * .26} ${y - a * .75} ${c} ${y - a * 1.25}Q${c + a * .26} ${y - a * .75} ${c + a * .32} ${y - 3}Z`, fill: GOLD }, k);
        el("path", { d: `M${c - a * .32} ${y + 4}Q${c} ${y + a * .75} ${c + a * .32} ${y + 4}Z`, fill: GOLD }, k);
        el("rect", { x: c - a * .34, y: y - 4, width: a * .68, height: 8, fill: DARK }, k);
        tins[m] = k;
      };
      // Tuyaux de bois carrés, bouchés par un tampon
      const block = (m, x, w, top) => {
        const c = x + w / 2, a = w - 4, l = c - a / 2, y = FOOT - 56, k = g({ "data-hit": m });
        el("rect", { x: c - 3, y: top - 22, width: 6, height: 24, fill: "#6b3d18" }, k); el("rect", { x: c - 8, y: top - 28, width: 16, height: 9, rx: 4, fill: "#b87c3c" }, k);
        el("rect", { x: l, y: top, width: a, height: FOOT - 18 - top, fill: pine }, k); el("rect", { x: l, y: top, width: a, height: 6, fill: "#f0c98a" }, k);
        el("path", { d: `M${l + 3} ${y - 34}H${l + a - 6}V${y - 7}H${l + 3}Z`, fill: "#f0c98a" }, k);
        el("rect", { x: l + 2, y: y - 7, width: a - 7, height: 9, fill: DARK }, k);
        el("rect", { x: l, y: y + 2, width: a, height: 36, fill: "#8a5526" }, k); for (const q of [l + 6, l + a - 6]) el("circle", { cx: q, cy: y + 20, r: 2.2, fill: BRASS }, k);
        el("path", { d: `M${c - 6} ${FOOT - 18}H${c + 6}L${c + 3} ${FOOT}H${c - 3}Z`, fill: "#6b3d18" }, k);
        woods[m] = k;
      };
      const row = (notes, x, w, top, make = pipe) => notes.forEach((m, i) => make(m, x + i * w, w, top(i)));
      const alt = (from, n) => { const l = [], r = []; for (let i = 0; i < n; i++) (i % 2 ? r : l).push(from + i); return [l, r]; };
      const [cl, cr] = alt(37, 6), [fl, fr] = alt(43, 22), [bl, br] = alt(50, 18);
      row([...cl.slice().reverse(), 36, ...cr], 646, 44, i => -40 + Math.abs(i - 3) * 12);
      row(bl.slice().reverse(), 383, 26.8, i => 112 + (8 - i) * 10, block); row(br, 976, 26.8, i => 112 + i * 10, block);
      row(fl.slice().reverse(), 82, 25.4, i => 44 + (10 - i) * 12); row(fr, 1238, 25.4, i => 44 + i * 12);
      // Claires-voies dorées qui cachent le haut des tuyaux
      const veil = (x0, x1, y, dip) => {
        const m = (x0 + x1) / 2, n = Math.round((x1 - x0) / 44);
        el("path", { d: `M${x0}-60V${y + dip}Q${x0 + (m - x0) * .5} ${y + dip * .9} ${m} ${y}Q${x1 - (x1 - m) * .5} ${y + dip * .9} ${x1} ${y + dip}V-60Z`, fill: OAK });
        const s = g({ fill: "none", stroke: GOLD, "stroke-width": 5, "stroke-linecap": "round" });
        el("path", { d: `M${x0} ${y + dip}Q${x0 + (m - x0) * .5} ${y + dip * .9} ${m} ${y}Q${x1 - (x1 - m) * .5} ${y + dip * .9} ${x1} ${y + dip}` }, s);
        for (const q of [-1, 1]) for (let i = 0; i < n / 2 - .5; i++) {
          const h = y + dip * Math.min(1, ((i + .5) * 88 / (x1 - x0)) ** 1.4) - 20;
          const c = g({ transform: `translate(${m + q * (i + .5) * 44} ${h}) scale(${q} 1)` }, s);
          el("path", { d: "M-8 0c-20-12-14-42 6-40 18 2 16 28 0 24-8-2-6-12 1-11" }, c);
          el("circle", { cx: 15, cy: -4, r: 5, fill: GOLD, stroke: "none" }, c);
        }
      };
      veil(82, 362, 26, 56); veil(382, 624, 34, 44); veil(646, 954, -14, 40); veil(976, 1218, 34, 44); veil(1238, 1518, 26, 56);
      // Montants et sommier
      for (const x of [62, 362, 624, 954, 1218, 1518]) {
        const w = x === 624 ? 22 : x === 954 ? 22 : 20;
        el("rect", { x, y: -60, width: w, height: 444, fill: OAK }); el("rect", { x: x + w / 2 - 2.5, y: -60, width: 5, height: 430, fill: GOLD });
      }
      seal(800, 104, 1);
      // Console : fond peint et quatre tirants de jeux
      el("rect", { x: 44, y: FOOT, width: 1512, height: 92, fill: "#5b2a12" });
      el("path", { d: `M44 ${FOOT}H1556M44 ${FOOT + 92}H1556`, stroke: GOLD, "stroke-width": 5 });
      const vine = g({ fill: "none", stroke: GOLD, "stroke-width": 4, "stroke-linecap": "round" });
      const curl = (x, q) => { const c = g({ transform: `translate(${x} ${FOOT + 46}) scale(${q} 1)` }, vine); el("path", { d: "M0 0c34-34 78-30 78-4 0 20-30 20-30 0 0-6 6-10 11-8M8 6c30 34 66 34 92 8 18-18 40-16 40 2 0 14-20 14-20 1" }, c); el("circle", { cx: 100, cy: -14, r: 6, fill: GOLD, stroke: "none" }, c); };
      for (const q of [-1, 1]) { curl(800 + q * 394, q); curl(800 + q * 560, q); }
      const STOPS = [["principal", 0, "Principale 8′", "Principale 8′", tins], ["organ", 0, "Flûte 8′", "Flute 8′", woods], ["organ4", 12, "Flûte 4′", "Flute 4′", woods], ["organgj", 0, "Grand jeu", "Full organ", tins]].map(([kind, up, fr, en, rank], i) => {
        const x = [512, 660, 940, 1088][i], k = g({ "data-stop": kind, role: "switch", tabindex: 0, transform: `translate(${x} ${FOOT + 34})` });
        el("rect", { x: -72, y: -32, width: 144, height: 88, fill: "transparent" }, k);
        el("circle", { r: 27, fill: "#2b1208" }, k);
        const b = g({ class: "knob" }, k); el("circle", { r: 21, fill: "#8a4b22", stroke: DARK, "stroke-width": 3 }, b); el("circle", { r: 13, fill: "none", stroke: "#5b2a12", "stroke-width": 3 }, b); el("circle", { cx: -7, cy: -8, r: 4, fill: "#ffe9b8" }, b);
        const t = el("text", { y: 49, "text-anchor": "middle", "font-family": "Alegreya Sans, sans-serif", "font-weight": 700, "font-size": 25, fill: BONE }, k);
        return { kind, up, fr, en, rank, k, t, on: i === 0 || i === 2, open: true };
      });
      const names = () => STOPS.forEach(nameStop);
      names();
      // Tirer ou repousser un jeu ; le dernier reste tiré, sinon l'orgue serait muet
      const pull = async o => {
        wake(); if (o.on && STOPS.filter(x => x.on).length === 1) return;
        o.on = !o.on; o.open = false; names(); await prepared(); o.open = true; if (live !== me || timers.length) return;
        [48, 60, 64, 67].forEach(m => press(m, .9));
      };
      STOPS.forEach(o => onStop(o.k, () => pull(o)));
      // Clavier : naturelles en buis, feintes en ébène
      const W = 40, X = 220, H = 134, Y = 438, NAT = [0, 2, 4, 5, 7, 9, 11], keys = {};
      el("rect", { x: X - 22, y: Y - 10, width: W * 29 + 44, height: 240, fill: "#4a2110" });
      el("rect", { x: X, y: Y - 4, width: W * 29, height: H + 6, fill: "#120605" });
      for (let i = 0; i < 29; i++) {
        const m = 36 + 12 * (i / 7 | 0) + NAT[i % 7], k = keys[m] = g({ "data-hit": m });
        el("rect", { x: X + i * W + 1.5, y: Y, width: W - 3, height: H, rx: 3, fill: "#e9c98c" }, k);
        el("path", { d: `M${X + i * W + 6} ${Y + H * .64}h${W - 12}M${X + i * W + 6} ${Y + H * .69}h${W - 12}`, stroke: "#a97a3c", "stroke-width": 2 }, k);
        el("rect", { x: X + i * W + 1.5, y: Y + H - 9, width: W - 3, height: 9, rx: 3, fill: "#b98645" }, k);
      }
      for (let i = 0; i < 28; i++) if (![2, 6].includes(i % 7)) {
        const m = 37 + 12 * (i / 7 | 0) + NAT[i % 7], k = keys[m] = g({ "data-hit": m });
        el("rect", { x: X + (i + 1) * W - 12, y: Y - 4, width: 24, height: H * .58, rx: 3, fill: "#140706" }, k);
        el("rect", { x: X + (i + 1) * W - 8, y: Y - 2, width: 16, height: H * .5, rx: 2, fill: "#46302a" }, k);
      }
      const fold = (m, rank) => { while (!rank[m]) m += m > 55 ? -12 : 12; return rank[m]; };
      const press = (m, dur = .8) => {
        const lit = [];
        for (const o of STOPS) if (o.on && o.open) { sung(o.kind, m + o.up, dur); lit.push(fold(m + o.up, o.rank)); }
        for (const k of [keys[m], ...lit]) { k.classList.add(k === keys[m] ? "down" : "speak"); clearTimeout(k.t); k.t = setTimeout(() => k.classList.remove("down", "speak"), dur * 1000 - 40); }
      };
      const me = { act: press, hit: m => { if (!keys[m].classList.contains("down")) press(+m); }, names, sets: () => STOPS.filter(o => o.on).map(o => NAME[o.kind]) };
      return me;
    }
  },

  vielle: {
    fr: ["Écouter la vielle à roue", "Ou pressez les touches vous-même : le bourdon suit."], en: ["Hear the hurdy-gurdy", "Or press the keys yourself, and the drone follows."], focus: 645, shift: -24,
    draw() {
      const half = s => { const y = v => 290 - s * v; return `C400 ${y(150)} 470 ${y(196)} 600 ${y(196)} 700 ${y(196)} 750 ${y(166)} 820 ${y(166)} 900 ${y(166)} 960 ${y(226)} 1090 ${y(226)} 1235 ${y(226)} 1335 ${y(130)} 1335 290`; };
      const shape = `M400 290${half(1)}C1335 420 1235 516 1090 516 960 516 900 456 820 456 750 456 700 486 600 486 470 486 400 440 400 290Z`;
      el("path", { d: shape, fill: "#3a1010", transform: "translate(6 12)" });
      el("path", { d: shape, fill: SPRUCE, stroke: DEEP, "stroke-width": 7 });
      el("path", { d: "M480 180H760M960 120H1200M900 205H1130M1020 92H1150M480 400H760M960 460H1200M900 375H1130M1020 488H1150M1100 250H1290M1100 330H1290", stroke: "#d7a75c", "stroke-width": 2 });
      // Filet de marqueterie
      for (const [stroke, dash] of [[DEEP, "none"], [BONE, "13 13"]]) el("path", { d: shape, fill: "none", stroke, "stroke-width": 9, "stroke-dasharray": dash, transform: "translate(43 14.5) scale(.95)" });
      for (const s of [-1, 1]) { el("path", { d: `M1165 ${290 + s * 120}c0 ${s * 34} 82 ${s * 34} 82 0`, fill: "none", stroke: DARK, "stroke-width": 9, "stroke-linecap": "round" }); for (const x of [1165, 1247]) el("circle", { cx: x, cy: 290 + s * 120, r: 8, fill: DARK }); }
      // Tête et chevilles
      for (let i = 0; i < 3; i++) for (const s of [-1, 1]) { const x = 96 + i * 52 + (s > 0 ? 14 : 0); el("path", { d: `M${x} ${290 + s * 34}v${s * 34}`, stroke: DARK, "stroke-width": 8 }); el("ellipse", { cx: x, cy: 290 + s * 82, rx: 11, ry: 19, fill: DARK }); }
      el("path", { d: "M62 262C20 254-14 262-18 290-20 316 2 330 20 322 34 315 32 296 18 296", fill: "none", stroke: WOOD, "stroke-width": 18, "stroke-linecap": "round" });
      el("path", { d: "M56 250 268 228V352L56 330Z", fill: WOOD, stroke: DEEP, "stroke-width": 4 });
      el("path", { d: "M80 272 268 262V318L80 308Z", fill: DARK });
      // Roue
      const wheel = g(), WX = 956, WR = 168;
      el("rect", { x: WX - 8, y: 290 - WR - 10, width: 60, height: WR * 2 + 20, rx: 6, fill: DARK }, wheel);
      el("rect", { x: WX, y: 290 - WR, width: 44, height: WR * 2, rx: 4, fill: "#c98a48", "data-hit": 60 }, wheel);
      const marks = Array.from({ length: 12 }, () => el("rect", { x: WX, width: 44, height: 4, fill: "#8a5524", "pointer-events": "none" }, wheel));
      el("path", { d: `M${WX + 8} ${290 - WR}V${290 + WR}`, stroke: "#efc587", "stroke-width": 7, "pointer-events": "none" }, wheel);
      // Cordier, chevalets
      el("path", { d: "M1180 250 1318 270V310L1180 330Q1192 290 1180 250Z", fill: DARK });
      for (const [y, h] of [[290, 58], [160, 28], [422, 28]]) el("path", { d: `M1060 ${y - h}h14q8 ${h} 0 ${h * 2}h-14q6-${h} 0-${h * 2}Z`, fill: "#b9743a", stroke: DEEP, "stroke-width": 3 });
      // Cordes : deux chanterelles, deux bourdons
      const strings = [[262, 278, 274, 268, 2.4], [262, 302, 306, 312, 2.4], [120, 262, 160, 262, 4], [134, 318, 422, 318, 4]].map(([x, a, b, c, w], i) => ({ i, x, a, b, c, e: el("path", { class: "string", "stroke-width": w, ...(i > 1 && { style: "stroke:#8a4b22" }) }) }));
      const lay = (s, o) => s.e.setAttribute("d", s.i < 2 ? `M${s.x} ${s.a}L${WX} ${s.b + o}L1066 ${s.b}L1190 ${s.c}` : `M${s.x} ${s.a}L300 ${s.b}L${WX} ${s.b + o}L1066 ${s.b}L1190 ${s.i < 3 ? 256 : 324}`);
      strings.forEach(s => lay(s, 0));
      // Touches, à leur vraie place le long de la corde
      const keys = {}, NUT = 262, LEN = 804;
      const at = n => NUT + LEN * (1 - 2 ** (-n / 12));
      for (let n = 1; n <= 14; n++) {
        const flat = [1, 3, 6, 8, 10, 13].includes(n), w = Math.min(34, (at(n) - at(n - 1)) * .84), k = g({ "data-hit": 60 + n }), y = flat ? 382 : 406;
        el("rect", { x: at(n) - w / 2 - 3, y: 338, width: w + 6, height: y - 330, fill: "transparent" }, k);
        el("rect", { x: at(n) - w * .3, y: 330, width: w * .6, height: y - 338, fill: flat ? "#140706" : "#c9a56a" }, k);
        el("rect", { x: at(n) - w / 2, y: y - 30, width: w, height: 30, rx: 6, fill: flat ? DARK : BONE, stroke: DEEP, "stroke-width": 2.5 }, k);
        keys[60 + n] = k;
      }
      // Clavier : coffre fermé, orné de losanges
      el("path", { d: "M252 226H724V350H252Z", fill: "#702222", stroke: DEEP, "stroke-width": 5 });
      el("path", { d: "M266 240H710V336H266Z", fill: "none", stroke: BRASS, "stroke-width": 3 });
      for (let i = 0; i < 9; i++) { const x = 294 + i * 48.5; el("path", { d: `M${x} 254L${x + 19} 288 ${x} 322 ${x - 19} 288Z`, fill: i % 2 ? BONE : BRASS }); el("circle", { cx: x, cy: 288, r: 6, fill: "#702222" }); }
      // Manivelle
      el("path", { d: "M1328 280H1412V300H1328Z", fill: "#b9b3a8", stroke: DEEP, "stroke-width": 4 });
      const arm = [[DEEP, 24], ["#d9d3c6", 15]].map(([stroke, w]) => el("path", { fill: "none", stroke, "stroke-width": w, "stroke-linecap": "round" }));
      const knob = g(); el("path", { d: "M0-7H22V-17Q60-28 92-15V15Q60 28 22 17V7H0Z", fill: DARK, stroke: DEEP, "stroke-width": 3 }, knob); el("path", { d: "M32-12Q60-18 84-9", fill: "none", stroke: "#8a4b22", "stroke-width": 5 }, knob);
      let turn = -.9;
      const pose = () => {
        const y = 290 + 128 * Math.sin(turn);
        arm.forEach(e => e.setAttribute("d", `M1410 290C1450 290 1410 ${y} 1456 ${y}`)); knob.setAttribute("transform", `translate(1456 ${y})`);
        marks.forEach((e, i) => { const a = turn + i * Math.PI / 6; e.setAttribute("y", 288 + (WR - 5) * Math.sin(a)); e.setAttribute("opacity", Math.cos(a) > 0 ? .75 * Math.cos(a) : 0); });
      };
      pose();
      let end = 0, spinning = false, before = 0;
      const spin = dur => {
        end = Math.max(end, performance.now() + dur * 1000 + 250); if (spinning || still.matches) return; spinning = true; before = performance.now();
        animate(now => {
          const dt = Math.max(0, now - before) / 1000; before = now; const go = now < end;
          turn += dt * 7.5; pose(); strings.forEach(s => lay(s, go ? (s.i < 2 ? 2.5 : 4) * Math.sin(now * (.31 + s.i * .07)) : 0));
          if (!go) spinning = false; return go;
        });
      };
      const press = (m, dur = .8) => {
        drone(dur); sung("gurdy", m, dur); spin(dur); Object.values(keys).forEach(k => k.classList.remove("push"));
        const k = keys[m]; if (!k) return; k.classList.add("push"); clearTimeout(k.t); k.t = setTimeout(() => k.classList.remove("push"), dur * 1000);
      };
      return { act: press, hit: m => { if (!keys[m]?.classList.contains("push")) press(+m); }, click(p) { if (p.x > 262 && p.x < 724 && p.y > 340 && p.y < 460) press(60 + Math.max(1, Math.min(14, Math.round(-12 * Math.log2(1 - (p.x - NUT) / LEN))))); else if (p.x > 724 && p.x < 1200 && p.y > 170 && p.y < 420) press(60); } };
    }
  }
};

/* ---------- Choix de l'instrument : toujours le luth d'abord, puis les autres dans le désordre, chacun une fois avant de recommencer ---------- */
const names = Object.keys(INSTRUMENTS); let current, live, timers = [], bag = [];
function draw() {
  if (!current) return "luth";
  if (!bag.length) { bag = names.filter(n => n !== current); for (let i = bag.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [bag[i], bag[j]] = [bag[j], bag[i]]; } }
  return bag.shift();
}
function label() {
  const t = INSTRUMENTS[current][document.documentElement.lang === "en" ? "en" : "fr"];
  playBtn.querySelector("span").textContent = t[0]; hint.textContent = piece ? piece[document.documentElement.lang === "en" ? "en" : "fr"] : t[1]; live?.names?.();
}
// Morceaux (morceaux.js) : trois par instrument, à tour de rôle, même d'une visite à l'autre ; ils changent chaque lundi
let piece = null;
const STEP = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
function read(voice) {
  let t = 0, d = 1; const l = [];
  for (const w of voice.trim().split(/\s+/)) {
    const [n, len] = w.split(":"); if (len) d = +len;
    const m = /^([A-G])([#b]?)(\d)$/.exec(n); if (m) l.push([t, STEP[m[1]] + (m[2] === "#" ? 1 : m[2] ? -1 : 0) + 12 * (+m[3] + 1), d]);
    t += d;
  }
  return l;
}
const swissDay = () => new Date().toLocaleDateString("sv", { timeZone: "Europe/Zurich" });
// Numéro de la semaine depuis PREMIER_LUNDI ; négatif avant
const weekNow = () => Math.floor((Date.parse(swissDay()) - Date.parse(PREMIER_LUNDI)) / 6048e5);
let turn;
function nextPiece() {
  const week = weekNow(), ofMonth = MORCEAU_DU_MOIS[swissDay().slice(0, 7)]?.[current];
  const list = week >= 0 ? SEMAINES[week % SEMAINES.length][current] : ofMonth ? [...MORCEAUX[current], ofMonth] : MORCEAUX[current];
  try { turn ??= JSON.parse(localStorage.getItem("arma-morceaux")); } catch {}
  if (turn?.semaine !== week) turn = { semaine: week };
  const i = (turn[current] || 0) % list.length; turn[current] = i + 1;
  try { localStorage.setItem("arma-morceaux", JSON.stringify(turn)); } catch {}
  return list[i];
}
// Écran étroit : on cadre sur la partie qui se joue. Écran large : on montre tout.
function fit() {
  const { clientWidth: w, clientHeight: h } = svg; if (!w || !h) return;
  const vw = 580 * w / h, x = vw < 1600 ? Math.max(0, Math.min(1600 - vw, INSTRUMENTS[current].focus - vw / 2)) : (1600 - vw) / 2 + (INSTRUMENTS[current].shift || 0);
  svg.setAttribute("viewBox", `${x} 0 ${vw} 580`);
}
// Dossiers de sons dont l'instrument affiché a besoin
const sets = () => live.sets?.() || [current], prepared = () => Promise.all(sets().map(ready));
function show(name) {
  timers.forEach(clearTimeout); timers = []; anims.clear(); piece = null;
  current = name; svg.replaceChildren(); svg.dataset.instrument = name;
  live = INSTRUMENTS[name].draw(); label(); svg.setAttribute("aria-hidden", !live.names); // seuls les registres de l'orgue et du clavecin se commandent au clavier de l'ordinateur
  fit();
  if (!navigator.connection?.saveData) sets().forEach(n => load(n).catch(() => { delete files[n]; }));
}
show(draw());
const watch = new ResizeObserver(fit); watch.observe(svg);
document.addEventListener("langue", label);

const pos = e => new DOMPoint(e.clientX, e.clientY).matrixTransform(svg.getScreenCTM().inverse());
const hit = e => e.target.closest?.("[data-hit]")?.dataset.hit;
svg.addEventListener("pointermove", e => live.move?.(pos(e)));
svg.addEventListener("pointerleave", () => live.leave?.());
svg.addEventListener("pointerover", e => { const h = hit(e); if (h !== undefined && ac && e.pointerType !== "touch" && !timers.length) live.hit(h); });
svg.addEventListener("click", async e => { wake(); stop(); const h = hit(e), p = pos(e), me = live; await prepared(); if (me !== live) return; if (h !== undefined) live.hit(h); else live.click?.(p); });
const stop = () => { timers.forEach(clearTimeout); timers = []; playing(0); };
// Pendant un morceau : la barre avance, le bouton passe au suivant, et l'on peut arrêter
const bar = document.querySelector("#progress"), halt = document.querySelector("#halt"); let run;
function playing(ms) {
  run?.cancel(); run = null; playBtn.classList.toggle("on", ms > 0); halt.hidden = !ms;
  if (ms) run = bar.animate([{ transform: "scaleX(0)" }, { transform: "scaleX(1)" }], { duration: ms });
}
halt.onclick = () => { stop(); hush(ac.currentTime); playBtn.focus(); };
playBtn.onclick = async () => {
  wake(); stop(); const me = live; await prepared(); if (me !== live) return; stop();
  const p = piece = nextPiece(), at = new Map(); let end = 0; label();
  // Les notes qui tombent ensemble partent ensemble ; un unisson n'est joué qu'une fois, avec la plus longue durée
  for (const [t, m, d] of p.voix.flatMap(read)) { if (!at.has(t)) at.set(t, new Map()); const c = at.get(t); c.set(m, Math.max(c.get(m) || 0, d)); end = Math.max(end, t + d); }
  for (const [t, c] of at) timers.push(setTimeout(() => {
    const notes = [...c].map(([m, d]) => [m, d * p.temps / 1000 * .96]);
    if (live.chord) live.chord(notes); else notes.forEach(([m, d]) => live.act(m, d));
  }, 60 + t * p.temps));
  timers.push(setTimeout(stop, 60 + end * p.temps)); playing(60 + end * p.temps);
};
otherBtn.onclick = () => { stop(); show(draw()); };
}
