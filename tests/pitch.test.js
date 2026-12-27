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
