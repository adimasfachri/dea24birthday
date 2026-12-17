/* =====================================================================
   EDIT EVERYTHING HERE  ✏️  (all words, answers, photos and the note)
   ---------------------------------------------------------------------
   Photos: paste an image as a data URI ("data:image/jpeg;base64,...").
   Links to images on other websites will not load on this page.
   Answers are not case-sensitive.
   ===================================================================== */
const CONFIG = {
  // Password di awal game (sebelum layar kado)
  password: "20021217",
  passwordOn: true,    // ubah ke false buat matiin password di awal
  herName: "Syarah Dea Fakhirah",
  shortName: "Dea",
  catName: "Dari",

  photos: {
    her: "assets/dea.jpg",         // her photo (shown after level 2)
    herCaption: "Fachri's sunshine 😻",
    together: "assets/together.jpg", // your photo together (shown after level 3)
    togetherCaption: ""
  },

  // Level 1, 2 and 3 questions (multiple choice). "answer" is the
  // position of the right option, counting from 0.
  questions: [
    { q: "Apa julukan lain dari kenny?", options: ["Gunduy Dugong", "Pochi", "Troton"], answer: 0, hint: "Hint: Gemoy pokoknya 🐱😛" },
    { q: "Siapa Orang paling keren sedunia?", options: ["Adimas", "Fachri", "Ranunegoro"], answer: [0, 1, 2], hint: "Engga ada jawaban yang salah", popup: "Engga ada jawaban yang salah 🐱😛" },
    { q: "Dimana pertama kali kita first date?", options: ["Makmur Jaya", "Kyomi Space", "Bakso pak gilang"], answer: 1, hint: "Hint: pokoknya tempatnya di Dago" }
  ],

  // Level 4: the padlock. She types the answer.
  padlock: {
    q: "Masukan tanggal lahir kamu sayang, biar kamu engga lupa lagi 😛",
    answers: ["17122002"],        // any of these opens the lock
    hint: "Hint: formatnya tanggal, bulan, tahun"
  },

  // The secret sweet note (line breaks are kept).
  note: "Happy birthday, cinta akuuu!\n\nMakin bertambah umur, semoga kamu makin keren, makin sukses, dan tentunya kaya raya, hahaha. But most importantly,\nI wish you good health, endless happiness, and peace of mind ✨\n\nSemoga di umur yang baru ini, semua hal baik selalu datang ke kamu, segala urusan dilancarkan, dan apa pun yang sedang kamu perjuangkan bisa tercapai. Terus semoga marah-marahnya juga makin berkurang yaa 😛\n\nI hope everything goes well for you, my love. Maaf kalau hadiah dari aku belum seberapa yaa, but I hope you know how much you mean to me.\n\nAku sayang banget, banget, banget sama kamu. More than words can explain. ❤️❤️❤️",
  signature: "— Adimas Fachri Ranunegoro",

  fishGoal: 24,     // fish to catch in level 1
  fishSeconds: 20   // time for level 1
};
/* ===================== end of editable content ===================== */

{
const $ = s => document.querySelector(s);
const main = $('#main'), sayEl = $('#say'), catEl = $('#cat');
const C = CONFIG, N = C.catName;
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let keys = 0, sound = true, ac = null, timers = [], cur = null;

/* ---------- art ---------- */
const catSVG = `<svg viewBox="0 0 180 170" aria-hidden="true">
<path class="tail" d="M138 150 C175 140 172 95 152 92" fill="none" stroke="#e9c4a2" stroke-width="14" stroke-linecap="round"/>
<ellipse cx="90" cy="135" rx="54" ry="32" fill="var(--fur)" stroke="#dcb89c" stroke-width="3"/>
<path d="M38 70 L44 18 L78 44 Z M142 70 L136 18 L102 44 Z" fill="var(--fur)" stroke="#dcb89c" stroke-width="3" stroke-linejoin="round"/>
<path d="M48 54 L51 30 L68 44 Z M132 54 L129 30 L112 44 Z" fill="#ebb8b0"/>
<ellipse cx="90" cy="78" rx="58" ry="46" fill="var(--fur)" stroke="#dcb89c" stroke-width="3"/>
<path d="M70 40 q6 10 0 18 M90 36 v18 M110 40 q-6 10 0 18" stroke="#e9c4a2" stroke-width="5" stroke-linecap="round" fill="none"/>
<ellipse cx="58" cy="92" rx="10" ry="6" fill="#ebb8b0" opacity=".7"/><ellipse cx="122" cy="92" rx="10" ry="6" fill="#ebb8b0" opacity=".7"/>
<g class="eo" fill="#3a2a22"><ellipse cx="68" cy="78" rx="7" ry="9"/><ellipse cx="112" cy="78" rx="7" ry="9"/><circle cx="70" cy="75" r="2.5" fill="#fff"/><circle cx="114" cy="75" r="2.5" fill="#fff"/></g>
<g class="es" stroke="#3a2a22" stroke-width="4" stroke-linecap="round" fill="none"><path d="M60 80 q8 6 16 0"/><path d="M104 80 q8 6 16 0"/></g>
<g class="eh" stroke="#3a2a22" stroke-width="4" stroke-linecap="round" fill="none"><path d="M60 82 q8 -10 16 0"/><path d="M104 82 q8 -10 16 0"/></g>
<g class="ed" fill="#3a2a22"><ellipse cx="68" cy="80" rx="6" ry="8"/><ellipse cx="112" cy="80" rx="6" ry="8"/><path d="M58 68 l16 4 M122 68 l-16 4" stroke="#3a2a22" stroke-width="3" stroke-linecap="round"/><path d="M60 92 q-2 8 2 10 q4 -2 2 -10" fill="#9cc9dc"/></g>
<path d="M86 90 h8 l-4 5 z" fill="#d98b84"/>
<path d="M90 95 q-6 8 -12 3 M90 95 q6 8 12 3" stroke="#3a2a22" stroke-width="2.5" fill="none" stroke-linecap="round"/>
<path d="M40 88 h-26 M42 96 l-24 6 M140 88 h26 M138 96 l24 6" stroke="#cdb09e" stroke-width="2" stroke-linecap="round"/>
<path d="M64 120 q26 14 52 0" stroke="#9c6b47" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="90" cy="130" r="6" fill="#e6c26a" stroke="#c49a3c" stroke-width="2"/>
<text class="zz" x="140" y="30">z</text><text class="zz" x="154" y="14" font-size="13">z</text>
</svg>`;
const keySVG = `<svg viewBox="0 0 24 24"><circle cx="8" cy="12" r="5" fill="none" stroke="#c49a3c" stroke-width="3"/><path d="M13 12h9M19 12v4M16 12v3" stroke="#c49a3c" stroke-width="3" stroke-linecap="round"/></svg>`;
const fishSVG = c => `<svg viewBox="0 0 64 48"><path d="M8 24 C18 6 42 6 50 24 C42 42 18 42 8 24Z" fill="${c}"/><path d="M48 24 L62 12 L60 24 L62 36Z" fill="${c}"/><circle cx="20" cy="21" r="3.5" fill="#3a2a22"/><path d="M28 16 q4 8 0 16" stroke="#fff" stroke-opacity=".6" stroke-width="2.5" fill="none"/></svg>`;
const yarnSVG = `<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="15" fill="#c98b6b"/><path d="M8 14 q12 6 24 -2 M6 22 q14 6 28 -4 M10 30 q10 2 20 -8 M14 8 q2 16 14 26" stroke="#fff" stroke-opacity=".7" stroke-width="2" fill="none"/><path d="M33 28 q6 6 2 10" stroke="#c98b6b" stroke-width="2.5" fill="none"/></svg>`;
const headSVG = `<svg viewBox="0 0 40 40"><path d="M6 18 L8 3 L17 11 Z M34 18 L32 3 L23 11 Z" fill="#fff6ec" stroke="#dcb89c" stroke-width="1.5"/><ellipse cx="20" cy="22" rx="15" ry="13" fill="#fff6ec" stroke="#dcb89c" stroke-width="1.5"/><circle cx="14" cy="21" r="2.2" fill="#3a2a22"/><circle cx="26" cy="21" r="2.2" fill="#3a2a22"/><path d="M18 26 h4 l-2 2z" fill="#d98b84"/></svg>`;
const giftSVG = `<svg viewBox="0 0 240 200" aria-hidden="true"><ellipse cx="120" cy="192" rx="96" ry="7" fill="#000" opacity=".08"/><rect x="30" y="90" width="180" height="100" rx="10" fill="#b08260"/><rect x="20" y="70" width="200" height="34" rx="8" fill="#c79a74"/><rect x="108" y="70" width="24" height="120" fill="#e6c26a"/><path d="M120 70 C90 30 60 50 88 70 M120 70 C150 30 180 50 152 70" stroke="#e6c26a" stroke-width="10" fill="none" stroke-linecap="round"/></svg>`;
const boxSVG = `<svg viewBox="0 0 240 190" aria-hidden="true"><rect x="30" y="80" width="180" height="100" rx="12" fill="#b9845a"/><rect x="30" y="80" width="180" height="100" rx="12" fill="none" stroke="#7a5236" stroke-width="5"/><rect x="108" y="80" width="24" height="100" fill="#e6c26a"/><circle cx="120" cy="120" r="12" fill="#c49a3c"/><rect x="116" y="120" width="8" height="14" rx="3" fill="#7a5236"/><g class="lid"><rect x="22" y="52" width="196" height="36" rx="10" fill="#cf9c70" stroke="#7a5236" stroke-width="5"/><rect x="108" y="52" width="24" height="36" fill="#e6c26a"/></g></svg>`;
const lockSVG = open => `<svg viewBox="0 0 100 110" aria-hidden="true"><path d="M28 50 V34 a22 22 0 0 1 44 0 ${open ? 'V22' : 'V50'}" fill="none" stroke="#b5a597" stroke-width="10" stroke-linecap="round" ${open ? 'transform="translate(0,-12)"' : ''}/><rect x="14" y="48" width="72" height="56" rx="12" fill="#e6c26a" stroke="#c49a3c" stroke-width="4"/><circle cx="50" cy="72" r="7" fill="#7a5236"/><rect x="47" y="74" width="6" height="16" rx="3" fill="#7a5236"/></svg>`;
const cakeSVG = `<svg viewBox="0 0 200 190" aria-hidden="true"><rect x="30" y="110" width="140" height="66" rx="12" fill="#fff6ec" stroke="#dcb89c" stroke-width="3"/><path d="M30 126 q17 18 35 0 q17 18 35 0 q17 18 35 0 q17 18 35 0" fill="#c99a72"/><rect x="20" y="172" width="160" height="12" rx="6" fill="#d9c5ab"/><path d="M60 112 L68 88 L76 112 Z M124 112 L132 88 L140 112 Z" fill="#fff6ec" stroke="#dcb89c" stroke-width="3"/><rect x="94" y="62" width="12" height="48" rx="4" fill="#f1e6d6"/><path d="M94 74 l12 -6 M94 86 l12 -6 M94 98 l12 -6" stroke="#b08260" stroke-width="3"/><g class="flame"><path d="M100 30 C112 46 110 60 100 62 C90 60 88 46 100 30Z" fill="#f2a93b"/><path d="M100 42 C106 52 104 58 100 59 C96 58 94 52 100 42Z" fill="#fff1b8"/></g><path class="smoke" d="M100 58 q-8 -10 0 -18 q8 -8 0 -18" stroke="#b9b0a6" stroke-width="4" fill="none" stroke-linecap="round"/></svg>`;
const muteSVG = on => on
  ? `<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="var(--accent)"/><path d="M16 8q3 4 0 8M18.5 5.5q5 6.5 0 13" stroke="var(--accent)" stroke-width="2" fill="none" stroke-linecap="round"/></svg>`
  : `<svg viewBox="0 0 24 24"><path d="M4 9h4l5-4v14l-5-4H4z" fill="var(--soft)"/><path d="M16 9l5 6M21 9l-5 6" stroke="var(--soft)" stroke-width="2" stroke-linecap="round"/></svg>`;

catEl.innerHTML = catSVG;
$('#keys').innerHTML = [0,1,2,3].map(() => `<span class="key">${keySVG}</span>`).join('');
const muteBtn = $('#mute');
muteBtn.innerHTML = muteSVG(true);
muteBtn.onclick = () => { sound = !sound; muteBtn.innerHTML = muteSVG(sound); };

/* ---------- helpers ---------- */
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const $p = s => cur.querySelector(s), $$p = s => cur.querySelectorAll(s);
const anim = (el, frames, opts) => { if (el && el.animate && !calm) el.animate(frames, opts); };
const say = (t, m) => {
  sayEl.textContent = t;
  anim(sayEl, [{opacity: .2, transform: 'translateY(5px)'}, {opacity: 1, transform: 'none'}], {duration: 320, easing: 'cubic-bezier(.22,1,.36,1)'});
  if (m) mood(m);
};
const mood = m => { catEl.dataset.m = ''; void catEl.offsetWidth; catEl.dataset.m = m; };
const clear = () => { timers.forEach(t => { clearInterval(t); clearTimeout(t); }); timers = []; };
/* swap screens with a soft cross-fade: the old panel fades out while the new one rises in */
const view = html => {
  clear();
  const old = cur;
  if (old) {
    old.querySelectorAll('[id]').forEach(e => e.removeAttribute('id'));
    old.inert = true; old.classList.add('leaving');
    const rm = () => old.remove();
    old.addEventListener('animationend', e => { if (e.target === old) rm(); });
    setTimeout(rm, 450);
  }
  cur = document.createElement('div');
  cur.className = 'panel'; cur.innerHTML = html;
  main.appendChild(cur);
  if (scrollY > 30) scrollTo({top: 0, behavior: calm ? 'auto' : 'smooth'});
  return cur;
};
const addKey = () => { const k = document.querySelectorAll('.key')[keys++]; if (k) k.classList.add('got'); };

/* ---------- sound (synthesised, no files) ---------- */
function tone(f1, f2, dur, type = 'triangle', vol = .18) {
  if (!sound) return;
  try {
    ac = ac || new (window.AudioContext || window.webkitAudioContext)();
    if (ac.state === 'suspended') ac.resume();
    const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime;
    o.type = type; o.frequency.setValueAtTime(f1, t);
    o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .04);
    g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + dur + .05);
  } catch (e) {}
}
const meow = () => { tone(520, 900, .18); setTimeout(() => tone(900, 480, .3), 170); };
const sadMeow = () => { tone(700, 600, .2, 'sawtooth', .07); setTimeout(() => tone(600, 300, .6, 'sawtooth', .07), 190); };
const chime = () => { tone(880, 1320, .15, 'sine', .14); setTimeout(() => tone(1320, 1760, .2, 'sine', .12), 110); };
const blip = () => tone(600, 1100, .08, 'sine', .1);

/* ---------- confetti (frame-rate independent) ---------- */
const fx = $('#fx'), cx = fx.getContext('2d');
let bits = [], running = false, last = 0;
const D = () => Math.min(devicePixelRatio || 1, 2);
const size = () => { fx.width = innerWidth * D(); fx.height = innerHeight * D(); };
addEventListener('resize', () => { if (running) size(); });
function confetti(n = 140) {
  if (calm) n = 24;
  if (!running) size();
  const d = D(), cols = ['#9c6b47', '#d9c5ab', '#e6c26a', '#ffffff', '#b9a48e', '#e3a46f', '#c98b6b'];
  for (let i = 0; i < n; i++) bits.push({x: Math.random() * fx.width, y: -Math.random() * fx.height * .5 - 20, vx: (Math.random() - .5) * 3, vy: 1.5 + Math.random() * 3, r: (5 + Math.random() * 6) * d, a: Math.random() * 6, va: (Math.random() - .5) * .2, c: cols[i % cols.length], paw: i % 7 === 0, ph: Math.random() * 6});
  if (!running) { running = true; last = performance.now(); requestAnimationFrame(tick); }
}
function tick(now) {
  const dt = Math.min(3, (now - last) / 16.67), d = D(); last = now;
  cx.clearRect(0, 0, fx.width, fx.height);
  bits = bits.filter(b => b.y < fx.height + 40);
  for (const b of bits) {
    b.ph += .05 * dt; b.vy = Math.min(b.vy + .03 * dt, 5);
    b.x += (b.vx + Math.sin(b.ph) * .8) * dt * d; b.y += b.vy * dt * d; b.a += b.va * dt;
    cx.save(); cx.translate(b.x, b.y); cx.rotate(b.a); cx.fillStyle = b.c;
    if (b.paw) { cx.beginPath(); cx.ellipse(0, 3, b.r, b.r * .8, 0, 0, 7); [[-1, -1.1], [-.35, -1.6], [.35, -1.6], [1, -1.1]].forEach(([px, py]) => { cx.moveTo(px * b.r + b.r * .35, py * b.r); cx.arc(px * b.r, py * b.r, b.r * .35, 0, 7); }); cx.fill(); }
    else { cx.scale(1, Math.cos(b.ph * 2)); cx.fillRect(-b.r / 2, -b.r / 4, b.r, b.r / 2); }
    cx.restore();
  }
  if (bits.length) requestAnimationFrame(tick); else { running = false; cx.clearRect(0, 0, fx.width, fx.height); }
}

/* ---------- screens ---------- */
function intro() {
  say('tap/click kadonya untuk bangunin aku Dea!', 'sleep');
  view(`<button class="gift" id="gift" aria-label="Wake up ${esc(N)}">${giftSVG}</button>
    <p class="small c" style="margin:14px 0 0">Tap the present</p>`);
  $p('#gift').onclick = () => {
    meow(); confetti(100);
    say('Meonggg', 'happy');
    view(`<h1>Happy birthday, ${esc(C.herName)}</h1>
      <p class="jus" lang="id">Haloww Dea, Fachri ada nitipin aku secret note hanya buat kamu, dan aku menjaganya dengan 4 gembok, jadi kamu harus buka gemboknya terlebih dahulu ya!.</p>
      <p class="jus" lang="id">Kamu hanya perlu menang little games aku dan jawab beberapa pertanyaan untuk mendapatkan 4 kunci tersebut. Don't worry, aku juga akan kasih kamu hint kok buat ngebatu kamu 🐱😛</p>
      <button class="btn" id="go">Let's play</button>`);
    $p('#go').onclick = fishLevel;
  };
}
//bikin muka kucing jadi laper dulu, terus pas sudah catch all fish ubah muka kucingnya jadi kenyang
function fishLevel() {
  let caught = 0, left = C.fishSeconds, done = false;
  say(`Level 1: Aku laper nih, tolong tangkepin aku ${C.fishGoal} ikan dong`, 'open');
  view(`<h2>Sebelum kita main tolong bantu aku nangkap ikan dulu ya, karna aku lagi laper nih</h2> 
    <div class="bar"><span id="cnt">0 / ${C.fishGoal} fish</span><span id="tm">${left}s</span></div>
    <div class="sea" id="sea"></div>`);
  const sea = $p('#sea'), cnt = $p('#cnt'), tm = $p('#tm'), cols = ['#e3a46f', '#9fb8c2', '#d8a39c', '#e6c26a'];
  const spawn = () => {
    const h = sea.clientHeight, w = sea.clientWidth;
    const f = document.createElement('button');
    f.className = 'fish'; f.setAttribute('aria-label', 'Fish');
    f.innerHTML = `<span>${fishSVG(cols[Math.random() * 4 | 0])}</span>`;
    f.style.left = Math.random() * Math.max(0, w - 86) + 'px';
    f.firstChild.style.animationDelay = -Math.random() * 1.4 + 's';
    sea.appendChild(f);
    const fall = f.animate([{transform: 'translate3d(0,-80px,0)'}, {transform: `translate3d(0,${h + 10}px,0)`}],
      {duration: calm ? 4200 : 2900 + Math.random() * 1700, easing: 'linear', fill: 'forwards'});
    fall.onfinish = () => f.remove();
    f.onpointerdown = f.onclick = e => {
      e.preventDefault(); if (f.dataset.c || done) return; f.dataset.c = 1;
      fall.pause(); f.classList.add('caught'); blip(); caught++;
      setTimeout(() => f.remove(), 380);
      cnt.textContent = `${caught} / ${C.fishGoal} fish`;
      anim(cnt, [{transform: 'scale(1.25)'}, {transform: 'none'}], {duration: 300, easing: 'cubic-bezier(.34,1.56,.64,1)'});
      if (caught >= C.fishGoal) win();
    };
  };
  const win = () => { done = true; clear(); meow(); say('Makasi Dea, sekarang aku udah kenyang, nah sekarang pertanyaan pertama dari aku nih', 'happy'); timers.push(setTimeout(() => quiz(0, mazeLevel), 1000)); };
  spawn();
  timers.push(setInterval(spawn, 650));
  timers.push(setInterval(() => {
    tm.textContent = --left + 's';
    if (left <= 0 && !done) {
      done = true; clear(); sadMeow();
      say(`So close! I only got ${caught}. Let's try again, I believe in you!`, 'sad');
      view(`<h2>Dikit lagi!</h2><p>Kamu dapet ${caught} dari ${C.fishGoal} ikan. Coba sekali lagi yuk?</p><button class="btn" id="re">Coba lagi</button>`);
      $p('#re').onclick = fishLevel;
    }
  }, 1000));
}

/* pop-up teks di tengah layar, hilang sendiri (atau tap buat tutup) */
function popup(text, ms) {
  const p = document.createElement('div');
  p.className = 'pop'; p.setAttribute('role', 'status');
  p.innerHTML = `<div>${esc(text)}</div>`;
  document.body.appendChild(p);
  const close = () => { if (!p.isConnected || p.classList.contains('out')) return; p.classList.add('out'); setTimeout(() => p.remove(), 300); };
  p.onclick = close; setTimeout(close, ms);
}

function quiz(i, next) {
  const Q = C.questions[i];
  view(`<p class="small">Pertanyaan ${i + 1} dari 4</p><h2>${esc(Q.q)}</h2>
    <div class="opts">${Q.options.map((o, j) => `<button class="opt" data-j="${j}">${esc(o)}</button>`).join('')}</div>
    <div class="hint" id="hint">${esc(Q.hint)}</div>`);
  const opts = $$p('.opt'), hint = $p('#hint');
  opts.forEach(b => b.onclick = () => {
    if ([].concat(Q.answer).includes(+b.dataset.j)) { // answer boleh angka atau daftar angka
      b.classList.add('yes'); chime(); addKey(); confetti(70);
      say(`Yey, kamu benar, ini kunci ${['pertama', 'kedua', 'ketiga', 'keempat'][keys - 1] || 'ke-' + keys} dari aku`, 'happy');
      opts.forEach(x => x.disabled = true);
      if (Q.popup) popup(Q.popup, 2400);
      timers.push(setTimeout(next, Q.popup ? 2800 : 1400));
    } else {
      b.classList.remove('no'); void b.offsetWidth; b.classList.add('no');
      sadMeow(); say(Q.hint ? 'Meww... bukan ini, nih aku kasih hint nya yaa' : 'Mew... not that one.', 'sad');
      if (Q.hint) hint.classList.add('on');
    }
  });
}

function mazeLevel() {
  const M = ['S....#.', '####.#.', '.#...#.', '.#.###.', '...#...', '.###.#.', '.....#Y']; // 24 langkah dari S ke Y
  let r = 0, c = 0, won = false;
  say('Level 2: Dea pas aku bangun aku kehilangan bola aku 😿, pleasee tolong bantu aku buat nyari bolanya yahh', 'open');
  view(`<h2>Labirin Dari</h2><p class="small">Kamu bisa tap/click panah buat arahnya yaa.</p>
    <div class="maze" id="maze"></div>
    <div class="pad"><button class="u" data-d="-1,0" aria-label="Up">↑</button><button class="l" data-d="0,-1" aria-label="Left">←</button><button class="d" data-d="1,0" aria-label="Down">↓</button><button class="r" data-d="0,1" aria-label="Right">→</button></div>`);
  const mz = $p('#maze');
  mz.innerHTML = M.map(row => [...row].map(ch => `<div class="cell${ch === '#' ? ' w' : ''}">${ch === 'Y' ? yarnSVG : ''}</div>`).join('')).join('') + `<div class="sprite">${headSVG}</div>`;
  const cells = mz.querySelectorAll('.cell'), sp = mz.querySelector('.sprite');
  const place = instant => {
    const el = cells[r * 7 + c];
    if (instant) sp.style.transition = 'none';
    sp.style.width = el.offsetWidth + 'px'; sp.style.height = el.offsetHeight + 'px';
    sp.style.transform = `translate3d(${el.offsetLeft}px,${el.offsetTop}px,0)`;
    if (instant) { void sp.offsetWidth; sp.style.transition = ''; }
  };
  place(true);
  const mazeRO = new ResizeObserver(() => place(true)); mazeRO.observe(mz);
  const move = (dy, dx) => {
    if (won) return;
    const y = r + dy, x = c + dx;
    if (y < 0 || x < 0 || y > 6 || x > 6 || M[y][x] === '#') {
      anim(sp.firstChild, [{transform: 'none'}, {transform: `translate(${dx * 5}px,${dy * 5}px)`}, {transform: 'none'}], {duration: 180, easing: 'ease-out'});
      return;
    }
    r = y; c = x; blip(); place();
    anim(sp.firstChild, [{transform: 'none'}, {transform: 'scale(1.12,.9)'}, {transform: 'none'}], {duration: 220, easing: 'ease-out'});
    if (M[r][c] === 'Y') {
      won = true; off(); meow();
      anim(cells[r * 7 + c].firstChild, [{transform: 'none'}, {transform: 'scale(1.4) rotate(180deg)'}, {transform: 'scale(0)', opacity: 0}], {duration: 600, easing: 'ease-in-out', fill: 'forwards'});
      say('Makasi Dea, pertanyaan dari aku nih', 'happy');
      timers.push(setTimeout(() => { mazeRO.disconnect(); quiz(1, () => reward('her')); }, 900));
    }
  };
  $$p('.pad button').forEach(b => b.onclick = () => move(...b.dataset.d.split(',').map(Number)));
  const kd = e => { const d = {ArrowUp: [-1, 0], ArrowDown: [1, 0], ArrowLeft: [0, -1], ArrowRight: [0, 1]}[e.key]; if (d) { e.preventDefault(); move(...d); } };
  let sx = 0, sy = 0;
  mz.onpointerdown = e => { sx = e.clientX; sy = e.clientY; };
  mz.onpointerup = e => { const dx = e.clientX - sx, dy = e.clientY - sy; if (Math.max(Math.abs(dx), Math.abs(dy)) < 20) return; Math.abs(dx) > Math.abs(dy) ? move(0, Math.sign(dx)) : move(Math.sign(dy), 0); };
  addEventListener('keydown', kd);
  const off = () => removeEventListener('keydown', kd);
}

function photoHTML(src, cap, label) {
  return `<figure class="photo"><div class="img${src ? ' has' : ''}" ${src ? `style="background-image:url('${src.replace(/'/g, '%27')}')" role="img" aria-label="${esc(cap || 'Foto')}"` : ''}>${src ? '' : esc(label)}</div>${cap ? `<figcaption>${esc(cap)}</figcaption>` : ''}</figure>`;
}

function reward(which) {
  confetti(90); meow();
  if (which === 'her') {
    say('Lihat apa yang aku temuin saat explorasi labirin, aku menemukan the prettiest birthday girl, ever!', 'happy');
    view(`${photoHTML(C.photos.her, C.photos.herCaption, 'Her photo goes here')}<button class="btn" id="go">Next level</button>`);
    $p('#go').onclick = memoryLevel;
  } else {
    say('dibalik kartu tadi, aku nemuin foto kalian lohh hihi!', 'happy');
    view(`${photoHTML(C.photos.together, C.photos.togetherCaption, 'Your photo together goes here')}<button class="btn" id="go">Kunci Terakhir</button>`);
    $p('#go').onclick = padlock;
  }
}

function memoryLevel() {
  const icons = ['🐟', '🧶', '🐾', '🎀']; // 4 pasang = 8 kartu (4x2)
  const deck = [...icons, ...icons].sort(() => Math.random() - .5);
  let open = [], pairs = 0, busy = false;
  say('Level 3: Flip kartunya dan cocokan dengan pasangannya!', 'open');
  view(`<h2>Memory match</h2><p class="small">Temukan keempat pasangannya</p>
    <div class="cards">${deck.map((s, i) => `<button class="card" data-i="${i}" data-s="${s}" aria-label="Card"><span class="in"><span class="face back"></span><span class="face front">${s}</span></span></button>`).join('')}</div>`);
  $$p('.card').forEach(b => b.onclick = () => {
    if (busy || b.classList.contains('up') || b.classList.contains('done')) return;
    b.classList.add('up'); blip(); open.push(b);
    if (open.length < 2) return;
    const [a, z] = open; open = [];
    if (a.dataset.s === z.dataset.s) {
      a.classList.add('done'); z.classList.add('done'); timers.push(setTimeout(chime, 250));
      if (++pairs === icons.length) { meow(); say('Purr-fect memory! Pertanyaan dari aku lagi nih', 'happy'); timers.push(setTimeout(() => quiz(2, () => reward('together')), 1100)); }
    } else {
      busy = true;
      timers.push(setTimeout(() => { a.classList.remove('up'); z.classList.remove('up'); busy = false; }, 950));
    }
  });
}

function gate() {
  if (!C.passwordOn) return intro();
  sayEl.textContent = 'Sebelum mulai, masukin password dulu ya'; mood('sleep'); // tanpa animasi
  view(`<div class="lock" id="lk">${lockSVG(false)}</div>
    <h2 class="c">Masukin password</h2>
    <form id="f"><input type="password" id="pw" inputmode="numeric" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="Password" aria-label="Password">
    <button class="btn" type="submit">Masuk</button></form>`);
  const inp = $p('#pw'), lk = $p('#lk');
  let ok = false;
  $p('#f').onsubmit = e => {
    e.preventDefault();
    if (ok) return;
    if (inp.value.trim() === String(C.password)) {
      ok = true; inp.blur();
      lk.innerHTML = lockSVG(true); chime();
      anim(lk, [{transform: 'scale(1)'}, {transform: 'scale(1.18)'}, {transform: 'scale(1)'}], {duration: 500, easing: 'cubic-bezier(.34,1.56,.64,1)'});
      say('Yay, passwordnya benar!', 'sleep');
      timers.push(setTimeout(intro, 1100));
    } else {
      inp.classList.remove('no'); void inp.offsetWidth; inp.classList.add('no');
      anim(lk, [{transform: 'rotate(0)'}, {transform: 'rotate(-8deg)'}, {transform: 'rotate(8deg)'}, {transform: 'rotate(0)'}], {duration: 400, easing: 'ease-in-out'});
      sadMeow(); say('Mew... passwordnya salah. Coba lagi ya!', 'sleep');
      inp.select();
    }
  };
}

function padlock() {
  const P = C.padlock;
  say('Gembok terakhir nihh, aku yakin kamu pasti bisa pecahkan!', 'open');
  view(`<p class="small">Pertanyaan 4 dari 4</p><div class="lock" id="lk">${lockSVG(false)}</div>
    <h2 class="lockq" lang="id">${esc(P.q)}</h2>
    <form id="f"><input type="text" id="ans" autocomplete="off" autocapitalize="none" autocorrect="off" spellcheck="false" enterkeyhint="go" placeholder="Type your answer" aria-label="Answer">
    <button class="btn" type="submit">Buka kuncinya!</button></form>
    <div class="hint on" id="hint">${esc(P.hint)}</div>`);
  const inp = $p('#ans'), lk = $p('#lk'), hint = $p('#hint');
  let opened = false;
  $p('#f').onsubmit = e => {
    e.preventDefault();
    if (opened) return;
    const v = inp.value.trim().toLowerCase();
    if (P.answers.some(a => a.trim().toLowerCase() === v)) {
      opened = true; inp.blur();
      lk.innerHTML = lockSVG(true); chime(); addKey(); confetti(90);
      anim(lk, [{transform: 'scale(1)'}, {transform: 'scale(1.18)'}, {transform: 'scale(1)'}], {duration: 500, easing: 'cubic-bezier(.34,1.56,.64,1)'});
      say('Yayy akhirnya kamu dapet keempat kuncinya!', 'happy');
      timers.push(setTimeout(treasure, 1400));
    } else {
      inp.classList.remove('no'); void inp.offsetWidth; inp.classList.add('no');
      anim(lk, [{transform: 'rotate(0)'}, {transform: 'rotate(-8deg)'}, {transform: 'rotate(8deg)'}, {transform: 'rotate(0)'}], {duration: 400, easing: 'ease-in-out'});
      sadMeow(); say('Meww... gemboknya belum kebuka, coba lagi yaa. Lihat hint-nya di bawah!', 'sad');
      hint.classList.add('on');
    }
  };
}

function treasure() {
  say('tap/click untuk ngebuka treasure box nya', 'open');
  view(`<h2 class="c">The secret note</h2><button class="box" id="box" aria-label="Open the treasure box">${boxSVG}</button><p class="small c" style="margin:12px 0 0">Tap the box</p>`);
  $p('#box').onclick = function () {
    if (this.classList.contains('open')) return;
    this.classList.add('open'); meow(); confetti(200);
    timers.push(setTimeout(letter, 1100));
  };
}

function letter() {
  say('Kita lihat apa isinya....', 'happy');
  view(`<div class="note" id="note"></div><p class="sig" id="sig">${esc(C.signature)}</p>
    <button class="btn" id="skip" style="display:none">Satu kejutan lagi</button>`);
  const el = $p('#note'), sig = $p('#sig'), skip = $p('#skip'), txt = C.note.replace(/ (?=\p{Extended_Pictographic})/gu, '\u00a0'); // emoji nempel ke kata sebelumnya
  let i = 0;
  const finish = () => {
    clear(); el.textContent = txt; el.classList.add('end'); sig.classList.add('on');
    skip.style.display = ''; skip.style.animation = 'rise .5s var(--ease) both'; skip.onclick = cake;
  };
  timers.push(setInterval(() => { el.textContent = txt.slice(0, ++i); if (i >= txt.length) finish(); }, 38));
}

function cake() {
  say('Make a wish sayang, tap/click buat tiup lilinnya yaa', 'open');
  view(`<h1 class="c">Make a wish</h1><button class="cake" id="ck" aria-label="Blow out the candle">${cakeSVG}</button>
    <p class="small c" id="ct" style="margin:12px 0 0">Tap the candle</p>`);
  const ck = $p('#ck'), ct = $p('#ct');
  ck.onclick = () => {
    if (ck.classList.contains('out')) return;
    ck.classList.add('out'); tone(300, 120, .5, 'sine', .05); meow(); confetti(240);
    say('once again, happy 24 Sayang!', 'happy');
    const end = document.createElement('div');
    end.style.animation = 'rise .6s var(--ease) both';
    end.innerHTML = `<button class="btn ghost" id="again">Main lagi</button>`;
    ct.replaceWith(end);
    $p('#again').onclick = () => { keys = 0; document.querySelectorAll('.key').forEach(k => k.classList.remove('got')); intro(); };
  };
}

gate();
}
