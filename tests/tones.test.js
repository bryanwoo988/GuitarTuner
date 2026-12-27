const test = require('node:test'), assert = require('node:assert'), P = require('../pitch.js'), T = require('../tones.js');
test('each right note is in tune to a tenth of a cent, never clips, ends quietly', () => {
  for (const rate of [44100, 48000]) for (const s of P.STRINGS) {
    const w = T.note(s.freq, rate);
    for (const at of [.2, 1, 2]) { const r = P.detect(w.subarray(at * rate | 0, (at * rate | 0) + 8192), rate);
      assert.ok(r && Math.abs(P.cents(r.freq, s.freq)) < .1, `${s.name}${s.oct} at ${at}s: ${r && P.cents(r.freq, s.freq)}`); }
    assert.ok(w.every(v => Math.abs(v) <= .91)); assert.ok(Math.abs(w[w.length - 1]) < .001);
  }
});
test('low strings carry most of their sound above 400 Hz, where a phone speaker plays', () => {
  const rate = 48000;
  for (const s of P.STRINGS.slice(0, 3)) {
    const w = T.note(s.freq, rate).subarray(4800, 4800 + 24000); let low = 0, high = 0;
    for (let h = 1; h * s.freq < 3400; h++) { let a = 0, b = 0; const q = 2 * Math.PI * h * s.freq / rate;
      for (let i = 0; i < w.length; i++) { a += w[i] * Math.cos(q * i); b += w[i] * Math.sin(q * i); }
      if (h * s.freq < 400) low += a * a + b * b; else high += a * a + b * b; }
    assert.ok(high / (high + low) > .5, `${s.name}${s.oct} ${(high / (high + low)).toFixed(2)}`);
  }
});
test('the ding is short and does not clip', () => { const w = T.ding(48000); assert.ok(w.length < 48000 * .4 && w.every(v => Math.abs(v) < .95)); });
test('a mixed piece starts each sound on time, cuts the one before, and never clips', () => {
  const rate = 44100, one = new Float32Array(rate).fill(.5);
  const d = T.mix([{ at: 0, wave: one, cut: true }, { at: .5, wave: one, cut: true, vol: .5 }, { at: .6 }], rate, 2);
  assert.equal(d.length, 2 * rate); assert.ok(Math.abs(d[100] - .5) < .01); assert.ok(Math.abs(d[Math.round(.59 * rate)] - .25) < .01);
  assert.ok(d.every(v => Math.abs(v) <= .951)); assert.ok(Math.abs(d[d.length - 1]) < .001);
});
test('the .wav says what it holds, and holds the same sound', () => {
  const w = T.note(P.STRINGS[1].freq, 44100, 1), b = Buffer.from(T.wav(w, 44100));
  assert.equal(b.toString('latin1', 0, 4) + b.toString('latin1', 8, 16), 'RIFFWAVEfmt '); assert.equal(b.readUInt32LE(4), b.length - 8);
  assert.equal(b.readUInt32LE(24), 44100); assert.equal(b.readUInt32LE(40), w.length * 2); assert.equal(b.length, 44 + w.length * 2);
  for (let i = 0; i < w.length; i += 997) assert.ok(Math.abs(b.readInt16LE(44 + i * 2) / 32767 - w[i]) < 1e-4);
});
