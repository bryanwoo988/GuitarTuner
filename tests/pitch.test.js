// node --test tests/*.test.js
const test = require('node:test'), assert = require('node:assert'), P = require('../pitch.js');
let seed = 7; const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
const gauss = () => Math.sqrt(-2 * Math.log(rnd() + 1e-12)) * Math.cos(2 * Math.PI * rnd());
function string(f, rate, sec, o = {}) {
  const amps = o.amps || [1, .8, .6, .45, .3, .22, .15, .1], x = new Float32Array(Math.round(rate * sec));
  amps.forEach((a, k) => { const ph = rnd() * 6.283, w = 2 * Math.PI * f * (k + 1) / rate;
    for (let i = 0; i < x.length; i++) x[i] += a * .1 * Math.exp(-i / rate * (1 + k * .4)) * Math.sin(w * i + ph); });
  if (o.noise) for (let i = 0; i < x.length; i++) x[i] += o.noise * gauss();
  return x;
}
const kinds = { normal: {}, 'weak low tone, like a phone microphone': { amps: [.08, .9, 1, .6, .4, .2] }, 'with noise': { noise: .004 } };
for (const [name, o] of Object.entries(kinds)) test('every string, 60 cents flat to 60 sharp, within 1 cent: ' + name, () => {
  for (const rate of [44100, 48000]) for (const s of P.STRINGS) for (let c = -60; c <= 60; c += 10) {
    const f = s.freq * 2 ** (c / 1200), r = P.detect(string(f, rate, 8192 / rate, o), rate);
    assert.ok(r, `${s.name}${s.oct} ${c}`);
    assert.ok(Math.abs(P.cents(r.freq, f)) < 1, `${s.name}${s.oct} ${c}: ${P.cents(r.freq, f)}`);
    assert.equal(P.STRINGS[P.nearest(r.freq)], s);
  }
});
test('silence and hiss show nothing', () => {
  assert.equal(P.detect(new Float32Array(8192), 48000), null);
  for (let k = 0; k < 50; k++) assert.equal(P.detect(Float32Array.from({ length: 8192 }, () => .02 * gauss()), 48000), null);
});
test('standard tuning', () => assert.deepEqual(P.STRINGS.map(s => s.freq.toFixed(2)), ['82.41', '110.00', '146.83', '196.00', '246.94', '329.63']));
test('a dying low E is not mistaken for its octave; a new pluck is followed', () => {
  const t = new P.Tracker(); let now = 0;
  const feed = (f, rms, n) => { let v; while (n--) v = t.push({ freq: f, rms }, now += 33); return v; };
  assert.ok(Math.abs(feed(82.4, .1, 10) - 82.4) < .1);
  assert.ok(Math.abs(feed(164.9, .05, 40) - 82.4) < .2);
  assert.ok(Math.abs(feed(110, .1, 8) - 110) < .2);
});
/* hear: the same recording window the app hands over, every 16 ms */
const listen = (x, rate, from, to) => { const t = new P.Tracker(), seen = []; for (let ms = from; ms < to; ms += 16) { const e = Math.round(ms * rate / 1000), w = new Float32Array(8192); w.set(x.subarray(Math.max(0, e - 8192), e), Math.max(0, 8192 - e)); seen.push([ms, t.hear(w, rate, ms)]); } return seen; };
test('a pluck is named within 130 ms, right from the first reading, on every string', () => {
  for (const rate of [44100, 48000]) for (const s of P.STRINGS) for (const c of [-40, 0, 30]) {
    const f = s.freq * 2 ** (c / 1200), quiet = Math.round(rate * .4), y = string(f, rate, 1, { noise: .0004 }), x = new Float32Array(quiet + y.length);
    for (let i = 0; i < quiet; i++) x[i] = .0004 * gauss(); x.set(y, quiet);
    const seen = listen(x, rate, 200, 1300).filter(v => v[1]);
    assert.ok(seen[0][0] - 400 <= 130, `${s.name}${s.oct}: ${seen[0][0] - 400} ms`);
    for (const [ms, v] of seen) assert.ok(Math.abs(P.cents(v, f)) < (ms < 600 ? 4 : 1), `${s.name}${s.oct} ${c} at ${ms - 400}: ${P.cents(v, f)}`);
  }
});
test('the next string is followed while the last one still rings', () => {
  const rate = 48000, a = string(146.83, rate, 2), b = string(196, rate, 1, { amps: [2, 1.6, 1.2, .9, .6] }), x = a.slice(); for (let i = 0; i < b.length; i++) x[48000 + i] += b[i];
  const seen = listen(x, rate, 200, 1900), at = seen.find(v => v[0] > 1000 && v[1] && Math.abs(P.cents(v[1], 196)) < 10);
  assert.ok(at && at[0] - 1000 < 160, String(at));
});
