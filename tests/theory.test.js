const test = require('node:test'), assert = require('node:assert'), T = require('../theory.js');
const want = { C: 'C E G', A: 'A C♯ E', G: 'G B D', E: 'E G♯ B', D: 'D F♯ A', Am: 'A C E', Em: 'E G B', Dm: 'D F A' };
const set = ms => [...new Set(ms.filter(m => m !== null).map(T.name))].sort().join(' ');
test('every chord shape sounds exactly its own three notes, lowest one the root', () => {
  assert.deepEqual(Object.keys(T.CHORDS).sort(), Object.keys(want).sort());
  for (const k in want) { assert.equal(set(T.midis(k)), want[k].split(' ').sort().join(' '), k);
    assert.equal(T.name(T.midis(k).find(m => m !== null)), k[0]); }
});
test('a finger wherever a string is pressed, and nowhere else', () => {
  for (const [s, f] of Object.values(T.CHORDS)) [...s].forEach((c, i) => assert.equal(/[1-9]/.test(c), f[i] !== '0', s));
});
test('capo: the name shown is what the shape really sounds', () => {
  for (const k in want) for (let c = 0; c <= 7; c++) {
    const n = T.moved(k, c), r = T.NAMES.indexOf(n.replace('m', '')), third = /m$/.test(n) ? 3 : 4;
    assert.equal(set(T.midis(k, c)), [r, r + third, r + 7].map(T.name).sort().join(' '), `${k} capo ${c} = ${n}`); }
  assert.equal(T.moved('G', 2), 'A'); assert.equal(T.moved('C', 2), 'D'); assert.equal(T.moved('Am', 2), 'Bm');
});
test('memory tricks are true', () => {
  [5, 5, 5, 4, 5].forEach((f, i) => assert.equal(T.OPEN[i] + f, T.OPEN[i + 1]));
  assert.equal(T.OPEN.map(T.name).join(''), 'EADGBE');
  T.OPEN.forEach(m => assert.equal(T.name(m + 12), T.name(m)));
  const gaps = 'CDEFGABC'.split('').map(n => T.NAMES.indexOf(n));
  for (let i = 0; i < 7; i++) assert.equal(((gaps[i + 1] - gaps[i]) + 12) % 12, [2, 6].includes(i) ? 1 : 2);
});
test('the tab example is the C chord', () => T.TAB.forEach(([s, f]) => assert.equal(T.CHORDS.C[0][6 - s], String(f))));
