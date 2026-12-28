/* Guitar Tuner: the screen and the microphone. The hearing itself is in pitch.js. */
'use strict';
const APP_URL = 'https://bryanwoo988.github.io/GuitarTuner/';
const RELEASES = [
  { v: '1.5.0', date: '2026-12-28', at: '2026-12-28T02:30:00Z', notes: {
    zh: ['更快：打开、认弦、指针和声音都少等', '来电话或麦克风断了，会请你再点一下，不会没有反应'],
    en: ['Faster: less waiting to open, name a string, move the needle and play a sound', 'If a call cuts the microphone off, it asks for a tap instead of going deaf'],
    ms: ['Lebih pantas: kurang menunggu untuk buka, kenal tali, jarum dan bunyi', 'Jika panggilan memutuskan mikrofon, ia minta satu tekanan dan tidak terus diam'] } },
  { v: '1.4.1', date: '2026-12-27', at: '2026-12-27T12:06:00Z', notes: {
    zh: ['新增「只听标准音」开关：开了，点一下弦就出声；关了，照常调音', '手机横放、iPad 和电脑都有自己的排法'],
    en: ['New switch, Notes only: on, one tap on a string plays its note; off, tune as usual', 'Phone on its side, iPad and computer each have their own layout'],
    ms: ['Suis baharu, Nada sahaja: hidup, tekan sekali untuk dengar nada; mati, tala seperti biasa', 'Telefon melintang, iPad dan komputer ada susun atur sendiri'] } },
  { v: '1.3.2', date: '2026-12-27', at: '2026-12-27T11:40:00Z', notes: {
    zh: ['刷弦节奏页可以换和弦，八个都能选', '播着的时候也能换，拍子不停'],
    en: ['The strumming page lets you change the chord, all eight of them', 'Change it while it plays and the beat goes on'],
    ms: ['Halaman rentak strum kini boleh tukar kord, kelapan-lapannya', 'Boleh ditukar semasa dimainkan, rentak tidak berhenti'] } },
  { v: '1.2.1', date: '2026-12-27', at: '2026-12-27T11:05:00Z', notes: {
    zh: ['小书本里的声音换了播放方式，避免按了没有声音', '往下滑时，标题不再和内容叠在一起'],
    en: ['Sounds in the book are played a different way, so a press should not stay silent', 'The title no longer overlaps the page when you scroll'],
    ms: ['Bunyi dalam buku dimainkan dengan cara lain, supaya tidak senyap apabila ditekan', 'Tajuk tidak lagi bertindih dengan kandungan apabila ditatal'] } },
  { v: '1.2.0', date: '2026-12-27', at: '2026-12-27T10:42:00Z', notes: {
    zh: ['新增：吉他知识，点右上角的小书本', '一共八页：吉他部位、口诀、和弦、刷弦节奏、六线谱、音名、变调夹、换弦'],
    en: ['New: guitar basics, behind the small book at the top right', 'Eight pages: guitar parts, memory tricks, chords, strumming, tab, note names, capo, changing strings'],
    ms: ['Baharu: asas gitar, di ikon buku kecil di atas kanan', 'Lapan halaman: bahagian gitar, cara ingat, kord, rentak strum, tab, nama not, kapo, tukar tali'] } },
  { v: '1.1.0', date: '2026-12-27', at: '2026-12-27T08:22:00Z', notes: {
    zh: ['新增：弦对准时「叮」一声，不用看着手机', '新增：长按一条弦，听它的标准音'],
    en: ['New: a ding when a string is in tune, so you need not watch the phone', 'New: press and hold a string to hear its right note'],
    ms: ['Baharu: bunyi ting apabila tali sudah tepat, tidak perlu melihat telefon', 'Baharu: tekan lama satu tali untuk dengar nada tepatnya'] } },
  { v: '1.0.1', date: '2026-12-27', at: '2026-12-27T06:16:00Z', notes: {
    zh: ['拿掉其他网站的链接和打开次数统计'],
    en: ['Removed the link to another site and the count of opens'],
    ms: ['Pautan ke laman lain dan kiraan bukaan dibuang'] } },
  { v: '1.0.0', date: '2026-12-27', at: '2026-12-27T05:51:00Z', notes: {
    zh: ['第一版：拨一根弦，马上看到偏高还是偏低'],
    en: ['First release: pluck a string and see at once if it is flat or sharp'],
    ms: ['Keluaran pertama: petik satu tali dan terus nampak rendah atau tinggi'] } },
];
const T = {
  zh: { auto: '自动', start: '点一下开始', wait: '拨一根弦', low: '拧紧', high: '放松', ok: '准了', play: '标准音', solo: '只听标准音', tap: '点一条弦，听标准音', hold: '长按一条弦，也能听标准音', str: n => n + ' 弦', set: '设置和分享', close: '关闭',
    deny: '听不到声音。请允许使用麦克风，再点一下。', none: '找不到麦克风', busy: '麦克风没有启动，再点一下试试',
    peg: (n, l) => `只听第 ${n} 弦 ${l}`, share: '分享此应用', scan: '用手机相机扫描此二维码即可打开应用。', wa: '通过 WhatsApp 分享', copy: '复制链接', copied: '已复制', more: '更多分享方式',
    rel: '更新记录', priv: '声音只在这台设备里分析，不会录音或上传。', msg: '吉他调音器：拨一根弦，马上看到偏高还是偏低。' },
  en: { auto: 'Auto', start: 'Tap to start', wait: 'Pluck a string', low: 'Tighten', high: 'Loosen', ok: 'In tune', play: 'Right note', solo: 'Notes only', tap: 'Tap a string to hear its note', hold: 'Hold a string to hear its note', str: n => 'String ' + n, set: 'Settings and share', close: 'Close',
    deny: 'I can’t hear anything. Allow the microphone, then tap again.', none: 'No microphone found', busy: 'The microphone didn’t start. Tap to try again.',
    peg: (n, l) => `Listen only for string ${n}, ${l}`, share: 'Share this app', scan: 'Scan this QR code with your phone camera to open the app.', wa: 'Share on WhatsApp', copy: 'Copy link', copied: 'Copied', more: 'More ways',
    rel: 'What’s new', priv: 'Sound is analysed on this device only. Nothing is recorded or uploaded.', msg: 'Guitar tuner: pluck a string and see at once if it is flat or sharp.' },
  ms: { auto: 'Auto', start: 'Tekan untuk mula', wait: 'Petik satu tali', low: 'Ketatkan', high: 'Longgarkan', ok: 'Tepat', play: 'Nada tepat', solo: 'Nada sahaja', tap: 'Tekan satu tali untuk dengar nadanya', hold: 'Tekan lama satu tali untuk dengar nadanya', str: n => 'Tali ' + n, set: 'Tetapan dan kongsi', close: 'Tutup',
    deny: 'Tiada bunyi. Benarkan mikrofon, kemudian tekan lagi.', none: 'Mikrofon tidak dijumpai', busy: 'Mikrofon tidak bermula. Tekan untuk cuba lagi.',
    peg: (n, l) => `Dengar tali ${n} sahaja, ${l}`, share: 'Kongsi aplikasi ini', scan: 'Imbas kod QR ini dengan kamera telefon untuk membuka aplikasi.', wa: 'Kongsi melalui WhatsApp', copy: 'Salin pautan', copied: 'Disalin', more: 'Cara lain',
    rel: 'Apa yang baharu', priv: 'Bunyi dianalisis dalam peranti ini sahaja. Tiada rakaman atau muat naik.', msg: 'Penala gitar: petik satu tali dan terus nampak rendah atau tinggi.' },
};
const GLIDE = 32;                                   // ms: how fast the needle follows
const IN_TUNE = 3, OUT_AGAIN = 5, HOLD_MS = 2500, DONE_MS = 450, OFF_MS = 300;   // cents, cents, how long a reading stays, how long it must stay true, or stay off
const $ = id => document.getElementById(id), body = document.body, S = Pitch.STRINGS;
const store = (k, v) => { try { if (v === undefined) return localStorage.getItem(k); localStorage.setItem(k, v); } catch (e) {} return null; };
let lang = store('gtnext.lang') || (/^zh/i.test(navigator.language) ? 'zh' : /^ms/i.test(navigator.language) ? 'ms' : 'en');
if (!T[lang]) lang = 'en';
const t = k => T[lang][k];
let hint = 'start', locked = null, active = null, solo = false;

/* ---------- screen ---------- */
(function ruler() {
  let s = `<rect class="zone" x="${-IN_TUNE * 2.8}" y="6" width="${IN_TUNE * 5.6}" height="56" rx="6"/>`;
  for (let c = -50; c <= 50; c += 5) {
    const big = c % 25 === 0, h = c === 0 ? 56 : big ? 34 : 18, w = c === 0 ? 5 : big ? 3 : 2.4;
    s += `<rect ${c === 0 ? 'class="mid"' : ''} x="${c * 2.8 - w / 2}" y="6" width="${w}" height="${h}" rx="${w / 2}" opacity="${c === 0 ? 1 : (big ? .75 : .4) * (1 - Math.abs(c) / 90)}"/>`;
  }
  $('ruler').innerHTML = s;
})();
S.forEach((s, i) => {
  const b = document.createElement('button');
  b.type = 'button'; b.className = 'peg'; b.innerHTML = '<i>' + s.name + '</i>';
  b.onclick = e => { if (tone.long) { tone.long = false; again(); return; } if (solo) { if (!e.detail) playTone(i); else again(); return; } stopTone(); setLock(locked === i ? null : i); if (!mic.on) startMic(); };
  // a short tap listens for this string only; holding it plays the string's right note. With notes only, it plays as the finger lands
  b.onpointerdown = () => { tone.long = false; tone.due = null; clearTimeout(tone.wait); tone.down = true; if (solo) return playTone(i); tone.wait = setTimeout(() => { tone.long = true; playTone(i); }, 380); setTimeout(() => wave(i)); };
  b.onpointerup = () => { clearTimeout(tone.wait); tone.down = false; again(); };   // iPhone may only allow sound once the finger lifts
  b.onpointercancel = b.onpointerleave = () => { clearTimeout(tone.wait); tone.down = false; };
  b.oncontextmenu = e => e.preventDefault();
  $('pegs').appendChild(b);
});
const pegs = [...document.querySelectorAll('.peg')];
function setLock(i) {
  locked = i; tracker.reset(); shown = null;
  pegs.forEach((p, k) => p.setAttribute('aria-pressed', k === i));
  $('auto').setAttribute('aria-pressed', i === null);
  if (mic.on) state('wait');
}
const put = (id, s) => { const e = $(id); if (e.textContent !== s) e.textContent = s; };       // the page is only touched when something is different
let stated = '';
function state(s) {
  wake();
  if (s === 'off' || s === 'wait') { body.classList.remove('held'); mark(null); }
  if (s === 'wait') hint = 'wait';
  const now = [s, solo, hint, lang].join(); if (now === stated && body.dataset.state === s) return; stated = now;
  if (body.dataset.state !== s) body.dataset.state = s;
  $('go').tabIndex = s === 'off' && !solo ? 0 : -1;
  $('read').setAttribute('aria-hidden', s === 'off' || s === 'wait');
  $('hint').textContent = solo ? '' : t(hint);
}
function mark(i) { if (active !== i) { active = i; wake(); pegs.forEach((p, k) => p.classList.toggle('on', k === i)); } }
function speak() {
  document.documentElement.lang = lang;
  document.querySelectorAll('[data-t]').forEach(n => { n.textContent = t(n.dataset.t); });
  $('auto').textContent = t('auto'); $('hint').textContent = solo ? '' : t(hint);
  $('info-btn').setAttribute('aria-label', t('set')); $('info-x').setAttribute('aria-label', t('close')); $('go').setAttribute('aria-label', t('start'));
  pegs.forEach((p, i) => p.setAttribute('aria-label', solo ? `${t('play')} ${t('str')(S[i].n)} ${S[i].name}` : t('peg')(S[i].n, S[i].name)));
  document.querySelectorAll('#lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === lang));
  $('wa').href = 'https://wa.me/?text=' + encodeURIComponent(t('msg') + ' ' + APP_URL);
  $('ver').textContent = WhatsNew.label(RELEASES);
  if (window.LearnReady) Learn.label();
  $('solo').children[1].textContent = t('solo'); $('hold').textContent = t(solo ? 'tap' : 'hold');
  if (shown) paintWords(shown.state, shown.c, shown.i);
}

/* ---------- the reading ---------- */
const tracker = new Pitch.Tracker();
let shown = null, okSince = 0, offSince = 0, rung = false, deaf = 0, needle = 0, target = 0, energy = 0, said = '';
function paintWords(st, c, i) {
  const r = Math.round(c);
  put('letter', S[i].name); put('num', t('str')(S[i].n)); put('word', t(st)); put('cents', st === 'ok' ? '' : (r > 0 ? '+' : '−') + Math.abs(r));
  const line = `${t('str')(S[i].n)} ${S[i].name}: ${t(st)}`;
  if (line !== said) { said = line; $('live').textContent = line; }
}
function show(freq, now) {
  const i = locked !== null ? locked : Pitch.nearest(freq), c = Pitch.cents(freq, S[i].freq), a = Math.abs(c);
  if (locked !== null && c > 300) return;          // that is a higher string being played, not this one gone sharp
  const same = shown && shown.i === i, was = same && shown.state === 'ok', flow = same && now - shown.at < 300;
  if (!same) rung = false;                         // another string, or the first sound after a silence: it may ding again
  const st = a <= (was ? OUT_AGAIN : IN_TUNE) ? 'ok' : c < 0 ? 'low' : 'high';
  if (st === 'ok') {
    if (!was || !flow) okSince = now;
    else if (now - okSince > DONE_MS) { pegs[i].classList.add('done'); if (!rung) { rung = true; ding(now); } }
  } else {
    if (!flow || was) offSince = now;
    else if (now - offSince > OFF_MS) { rung = false; pegs[i].classList.remove('done'); }
  }
  shown = { i, c, state: st, at: now };
  target = Math.max(-54, Math.min(54, c)); wake();
  body.classList.remove('held'); state(st); mark(i); paintWords(st, c, i);
}

/* ---------- the ding ----------
   Once each time a string settles in tune. The tuner must not listen to its own ding, so it
   stops listening until the sound, its delay on the way out, and the last bit of recording that
   could hold it have all passed; the reading on the screen stays as it was. */
const DEAF_MS = 800;
function ding(now) {
  deaf = now + DEAF_MS;
  try { sound(mic.ctx, mic.ding = mic.ding || Tones.ding(mic.ctx.sampleRate)); } catch (e) {}
}
function sound(c, w) {                             // through the microphone's own sound engine, while it is on
  const b = c.createBuffer(1, w.length, c.sampleRate), n = c.createBufferSource(), v = c.createGain();
  b.getChannelData(0).set(w); n.buffer = b; n.connect(v); v.connect(c.destination); n.start(0);
  return () => { v.gain.setTargetAtTime(0, c.currentTime, .015); n.stop(c.currentTime + .1); };     // faded out, so it does not click
}
/* With the microphone off, sounds go through the page's <audio>, the way a song would. On an iPhone
   the silent switch mutes the sound engine (Web Audio) when the microphone is off, and that engine can
   also fall silent after the microphone has been on, with its clock still running. */
const RATE = 22050, out = { els: [$('out'), $('out2')], now: 0, urls: [], id: 0, over: null, lag: .04 };
out.els.forEach((el, k) => { el.onpause = el.onended = () => { const f = out.over; if (f && k === out.now && el.paused) { out.over = null; f(); } }; });       // it ended, or the phone stopped it
document.addEventListener('click', () => out.els.forEach(el => { if (el.paused) el.load(); }), { once: true, capture: true });       // a first tap lets them play later, when a long press has no tap of its own yet
/* A sound that will be played again keeps its file (wave.url), so the next press has nothing left to make.
   join: a time in the sound now playing. The new one is made ready in the second <audio> and takes over right there, so the beat goes on. */
const fileOf = wave => URL.createObjectURL(new Blob([Tones.wav(wave, RATE)], { type: 'audio/wav' }));
function playOut(wave, over, join) {
  const id = ++out.id, was = out.els[out.now], k = join === undefined ? out.now : 1 - out.now, el = out.els[k], old = out.urls[k], mine = () => id === out.id;
  out.over = null; if (join !== undefined) el.pause();
  el.src = wave.url || (out.urls[k] = fileOf(wave)); if (wave.url) out.urls[k] = null;
  if (old) URL.revokeObjectURL(old);
  const start = () => { let t0 = performance.now(); const from = el.currentTime; el.oncanplay = () => { t0 = performance.now(); }; return el.play().then(() => {
    if (!mine()) return;
    el.oncanplay = null; out.now = k; out.over = over;
    // the old sound goes on until the new one really moves; how long that took is remembered, so the next change can start that much earlier
    const settle = () => { if (!mine()) return; const at = el.currentTime - from; if (at > 0 && el !== was) was.pause();
      if (at > .15) out.lag = Math.max(0, Math.min(.25, (performance.now() - t0) / 1000 - at)); else requestAnimationFrame(settle); }; settle(); }); };
  let ready;
  if (join === undefined) ready = start();
  else { el.load(); ready = new Promise((yes, no) => { const wait = () => {
    if (!mine()) return no();
    const late = was.currentTime - join;
    if (was.ended || late >= -out.lag) { if (late > .04) el.currentTime = late + out.lag; return start().then(yes, no); }
    if (was.paused) return no();
    requestAnimationFrame(wait); }; wait(); }); }
  return { ready, time: () => el.currentTime, stop: () => { if (mine()) { out.id++; out.over = null; out.els.forEach(e => e.pause()); } } };
}

/* ---------- the right note ----------
   While the phone plays, the tuner does not listen at all, or it would tune the phone. */
const tone = { i: null, due: null, refused: false, coming: false, long: false, down: false, wait: 0, quiet: null, end: 0, waves: {} };
function wave(i) {
  const rate = mic.ctx ? mic.ctx.sampleRate : RATE, key = i + ':' + rate;
  let w = tone.waves[key]; if (!w) { w = tone.waves[key] = Tones.note(S[i].freq, rate); if (!mic.ctx) w.url = fileOf(w); }
  return w;
}
// the six notes, made one by one while nothing else is going on
function warm(i = 0) { if (i < 6 && !mic.ctx) { wave(i); setTimeout(warm, 40, i + 1); } }
const again = () => { if (tone.due !== null && tone.refused) playTone(tone.due); };
let asked = 0;
function playTone(i) {
  const c = mic.ctx, w = wave(i), me = ++asked;
  const begin = quiet => {
    if (tone.due !== i) return quiet();
    stopTone();
    Object.assign(tone, { i, quiet, coming: false, end: performance.now() + 4000 }); deaf = Infinity; shown = null; rung = false; target = 0; tracker.reset();
    state('play'); mark(i); put('letter', S[i].name); put('num', t('str')(S[i].n)); put('word', t('play')); put('cents', '');
  };
  tone.due = i; tone.refused = false; tone.coming = true;
  if (!c) { const p = playOut(w, stopTone); p.ready.then(() => begin(p.stop), () => { if (me === asked) { tone.refused = true; tone.coming = false; } }); }      // refused: still due, so lifting the finger tries again
  else if (c.state === 'running') begin(sound(c, w)); else { tone.refused = true; c.resume().then(() => { if (tone.due === i) begin(sound(c, w)); }, () => {}); }
}
function stopTone() {
  tone.due = null; tone.coming = false;
  if (tone.i === null) return;
  try { tone.quiet(); } catch (e) {}
  tone.i = null; deaf = performance.now() + 500; energy = 0; wake();
  if (body.dataset.state === 'play') { hint = mic.on ? 'wait' : 'start'; state(mic.on ? 'wait' : 'off'); }
}

/* ---------- notes only ----------
   On: the microphone is off, and one tap on a string plays its right note. Off: back to tuning. */
function setSolo(on, listen) {
  if (solo === on) return;
  tone.due = null; clearTimeout(tone.wait); stopTone(); solo = on;
  body.classList.toggle('solo', on); $('solo').setAttribute('aria-checked', on); $('auto').disabled = $('go').disabled = on;
  hint = 'start'; setLock(null);
  if (on) { mic.want = false; if (mic.on) stopMic('start'); setTimeout(warm); }
  speak(); if (!mic.on) state('off');
  if (!on && listen) startMic();
}

/* ---------- strings that move with the sound ---------- */
const cv = $('strings'), g = cv.getContext('2d'), still = matchMedia('(prefers-reduced-motion:reduce)').matches;
const THICK = [5.2, 4.4, 3.6, 2.8, 2.1, 1.6];
let W = 0, H = 0, gw = 0, drawn = '', fades = {};
function size() {
  const r = cv.getBoundingClientRect(), d = Math.min(3, devicePixelRatio || 1), w = Math.round(r.width * d), h = Math.round(r.height * d);
  gw = $('gauge').clientWidth; wake();
  if (w === cv.width && h === cv.height && W) return;
  W = r.width; H = r.height; cv.width = w; cv.height = h; g.setTransform(d, 0, 0, d, 0, 0); drawn = ''; fades = {};
}
function paint(rgb, al) {                          // a string's colour, coming out of the dark at the top; made once per size
  const key = rgb + al; if (fades[key]) return fades[key];
  const f = g.createLinearGradient(0, 0, 0, H * .4); f.addColorStop(0, `rgba(${rgb},0)`); f.addColorStop(1, `rgba(${rgb},${al})`); return (fades[key] = f);
}
function drawStrings(now) {                        // true while a string is moving
  if (!W || !H) return false;
  const ok = body.dataset.state === 'ok', amp = active === null || still ? 0 : Math.min(11, 2 + energy * 90) * Math.min(1, energy * 60), moving = amp > .3;
  const look = [ok, active, moving].join(), all = look !== drawn;
  if (!all && !moving) return false;               // the same picture as last time
  drawn = look;
  const step = W / 6, fat = Math.max(1, Math.min(1.5, W / 460)), bronze = ok ? '190,235,205' : '214,160,96', steel = ok ? '225,250,235' : '232,224,214';
  g.lineCap = 'butt';
  if (all) g.clearRect(0, 0, W, H); else g.clearRect(step * active, 0, step, H);       // only the string that moves
  for (let i = all ? 0 : active; i < (all ? 6 : active + 1); i++) {
    const x = step * (i + .5), on = i === active, rgb = i < 4 ? bronze : steel;
    const curve = off => { g.beginPath(); g.moveTo(x, 0); g.quadraticCurveTo(x + off * 2, H / 2, x, H); g.stroke(); };
    g.lineWidth = THICK[i] * fat;
    if (on && moving) {
      g.strokeStyle = paint(rgb, .17); for (let k = -3; k <= 3; k++) curve(amp * k / 3);
      g.strokeStyle = paint(rgb, .95); curve(amp * Math.sin(now * .055));
    } else { g.strokeStyle = paint(rgb, on ? 1 : active === null ? .75 : .38); curve(0); }
  }
  return moving;
}

/* ---------- microphone ---------- */
const mic = { on: false, busy: false, want: false, ctx: null, stream: null, an: null, buf: null, awake: null };
async function startMic() {
  if (mic.busy) { mic.want = true; if (mic.early) mic.early.resume().catch(() => {}); }       // an iPhone starts sound inside a tap only, and this is the tap
  if (mic.on || mic.busy) return;
  stopTone();
  mic.busy = true; mic.want = true;
  let ctx, stream;
  try {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) throw { name: 'NotFoundError' };
    ctx = new (window.AudioContext || window.webkitAudioContext)();        // made inside the tap: iPhone needs that
    mic.early = ctx; ctx.resume().catch(() => {});
    // phones "improve" speech by cutting out steady tones, and a guitar string is one, so all of that goes off
    stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: false, noiseSuppression: false, autoGainControl: false } });
    if (ctx.state !== 'running') await Promise.race([ctx.resume(), new Promise(r => setTimeout(r, 900))]);
    if (ctx.state !== 'running') throw { name: 'Asleep' };
    const an = ctx.createAnalyser(), mute = ctx.createGain();
    an.fftSize = ctx.sampleRate > 64000 ? 16384 : ctx.sampleRate < 32000 ? 4096 : 8192; mute.gain.value = 0;
    ctx.createMediaStreamSource(stream).connect(an); an.connect(mute); mute.connect(ctx.destination);
    Object.assign(mic, { on: true, heard: false, ctx, stream, an, buf: new Float32Array(an.fftSize) });
    stream.getAudioTracks()[0].addEventListener('ended', () => { if (mic.stream === stream) stopMic('start'); });
    tracker.reset(); shown = null; deaf = stuck = blank = 0; state('wait'); keepAwake();
    if (document.hidden) stopMic('start', true); else if (!mic.want) stopMic('start');       // the book was opened meanwhile
  } catch (e) {
    if (stream) stream.getTracks().forEach(k => k.stop());
    if (ctx) ctx.close().catch(() => {});
    mic.want = false;
    hint = e.name === 'Asleep' ? 'start' : /NotAllowed|Security/.test(e.name) ? 'deny' : /NotFound|Overconstrained/.test(e.name) ? 'none' : 'busy';
    state('off');
  }
  mic.busy = false; mic.early = null;
}
function stopMic(why, comeBack) {
  stopTone();
  if (mic.stream) mic.stream.getTracks().forEach(k => k.stop());
  if (mic.ctx) mic.ctx.close().catch(() => {});
  if (mic.awake) mic.awake.release().catch(() => {});
  Object.assign(mic, { on: false, want: !!comeBack, ctx: null, stream: null, an: null, awake: null, ding: null });
  shown = null; energy = 0; hint = why; state('off');
}
async function keepAwake() {                      // both hands are on the guitar: the screen must not go dark
  try { if (navigator.wakeLock) { const s = mic.stream, w = await navigator.wakeLock.request('screen'); if (mic.on && mic.stream === s && !mic.awake) mic.awake = w; else w.release(); } } catch (e) {}
}
// leaving the app lets go of the microphone; coming back picks it up again
document.addEventListener('visibilitychange', () => {
  if (document.hidden) { stopTone(); Learn.hush(); if (mic.on) stopMic('start', true); }
  else if (mic.want && !mic.on) startMic();
});

/* ---------- every frame ----------
   Runs while the microphone is on, a note sounds or something still moves, and rests otherwise. */
let lastHear = 0, lastFrame = 0, going = 0, placed = null, stuck = 0, blank = 0;
function wake() { if (!going) going = requestAnimationFrame(frame); }
function frame(now) {
  going = 0;
  const dt = now - lastFrame < 200 ? now - lastFrame : 16; lastFrame = now;
  if (tone.i !== null) {
    energy = .1 * Math.exp((now - tone.end) / 2500 + .4);
    if (tone.down && !tone.coming && tone.end - now < 700) { tone.due = tone.i; playTone(tone.i); }       // still held: play it again
    else if (now > tone.end) stopTone();
  } else if (mic.on && now < deaf) { if (shown) shown.at = now; energy *= Math.exp(-dt / 550); }
  else if (mic.on && now - lastHear >= 15) {
    const gap = Math.min(100, now - lastHear); lastHear = now;
    if (!alive(now)) return;
    const f = tracker.hear(mic.buf, mic.ctx.sampleRate, now);
    energy += (tracker.rms - energy) * (1 - Math.exp(-gap / 90));
    if (f) show(f, now);
    else if (shown) {
      if (now - shown.at > HOLD_MS) { shown = null; state('wait'); }
      else if (now - shown.at > 300) body.classList.add('held');
    }
  }
  needle = still || Math.abs(target - needle) < .02 ? target : needle + (target - needle) * (1 - Math.exp(-dt / GLIDE));
  const x = (needle * 2.8 / 320 * gw).toFixed(2);
  if (x !== placed) { placed = x; $('pick').style.transform = `translate(calc(-50% + ${x}px),0)`; }
  const moving = drawStrings(now);
  if (mic.on || tone.i !== null || moving || needle !== target) { if (!going) going = requestAnimationFrame(frame); }
}
/* Takes the newest sound. A phone call can leave the sound engine asleep, or the microphone handing over
   nothing at all; without this the app would look as if it were listening and never hear a string again. */
function alive(now) {
  if (mic.ctx.state !== 'running') {
    mic.ctx.resume().catch(() => {}); stuck = stuck || now;
    if (now - stuck > 1500) { stopMic('start'); return false; }
  } else stuck = 0;
  mic.an.getFloatTimeDomainData(mic.buf);
  const track = mic.stream.getAudioTracks()[0], some = mic.buf.some(v => v !== 0); mic.heard = mic.heard || some;       // some microphones do hand over pure silence between sounds, so that alone means nothing once they have worked
  if (stuck || some || mic.heard && !track.muted) blank = 0; else { blank = blank || now; if (now - blank > 3000) { stopMic('busy'); return false; } }
  return true;
}

/* ---------- buttons ---------- */
$('go').onclick = startMic;
$('solo').onclick = () => setSolo(!solo, true);
$('auto').onclick = () => { setLock(null); if (!mic.on) startMic(); };
const dlg = $('info');
$('info-btn').onclick = () => dlg.showModal();
$('info-x').onclick = () => dlg.close();
dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
$('lang').onclick = e => { const l = e.target.dataset.l; if (l) { lang = l; store('gtnext.lang', l); speak(); } };
$('rel').onclick = () => { dlg.close(); WhatsNew.history(); };
const copyLink = async () => {
  try { await navigator.clipboard.writeText(APP_URL); $('copy').textContent = t('copied'); setTimeout(() => { $('copy').textContent = t('copy'); }, 1600); } catch (e) {}
};
$('copy').onclick = copyLink;
$('more').onclick = () => { if (navigator.share) navigator.share({ title: document.title, text: t('msg'), url: APP_URL }).catch(() => {}); else copyLink(); };

/* ---------- start ---------- */
setLock(null); speak(); state('off'); size();
addEventListener('resize', size); if (window.ResizeObserver) { const ro = new ResizeObserver(size); ro.observe(cv); ro.observe($('gauge')); }
wake();
const firstEver = !store('gtnext.opened'); store('gtnext.opened', '1');
WhatsNew.init({ version: RELEASES[0].v, releases: RELEASES, key: 'gtnext.seenVersion', lang: () => lang, isNewUser: () => firstEver });
// the saved copy only changes with the version number, so that is what tells whether there is something new
WhatsNew.watch({ newer: () => fetch('sw.js', { cache: 'no-store' }).then(r => r.text()).then(s => WhatsNew.cmp((s.match(/VERSION = '([\d.]+)'/) || [])[1], RELEASES[0].v) > 0) });
window.LearnReady = false;
if ('serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});
// already allowed before: start listening straight away
if (navigator.permissions && navigator.permissions.query)
  navigator.permissions.query({ name: 'microphone' }).then(p => { if (p.state === 'granted' && !document.hidden) startMic(); }).catch(() => {});
