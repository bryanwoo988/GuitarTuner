const test = require('node:test'), assert = require('node:assert'), fs = require('fs'), path = require('path');
const root = path.join(__dirname, '..'), read = f => fs.readFileSync(path.join(root, f), 'utf8');
const html = read('index.html'), app = read('app.js'), sw = read('sw.js');
test('every file the page and the worker name exists', () => {
  const named = [...html.matchAll(/(?:src|href)="([^":#?]+)(?:\?[^"]*)?"/g)].map(m => m[1])
    .concat([...sw.match(/FILES = \[(.*?)\]/s)[1].matchAll(/'([^']+)'/g)].map(m => m[1]), JSON.parse(read('manifest.webmanifest')).icons.map(i => i.src));
  assert.ok(named.length > 30);
  for (const f of named) assert.ok(fs.existsSync(path.join(root, f)), f);
});
test('page files carry the newest release number', () => {
  const v = app.match(/v: '([\d.]+)'/)[1];
  for (const m of html.matchAll(/\?v=([\d.]+)"/g)) assert.equal(m[1], v);
  assert.equal(sw.match(/VERSION = '([\d.]+)'/)[1], v);       // the app opens from the saved copy of this version
});
test('all three languages say the same things', () => {
  const T = new Function(app.match(/const T = \{[\s\S]*?\n\};/)[0] + 'return T')();
  assert.deepEqual(Object.keys(T.zh), Object.keys(T.en)); assert.deepEqual(Object.keys(T.zh), Object.keys(T.ms));
});
test('a personal app: no brand, no visit counter, nothing loaded from other sites', () => {
  for (const f of ['index.html', 'app.js', 'tones.js', 'theory.js', 'learn.js', 'style.css', 'sw.js', 'whatsnew.js', 'manifest.webmanifest', 'icon.svg', 'README.md'])
    assert.doesNotMatch(read(f), /woo\s*bro|goatcounter|gc\.zgo/i, f);
  assert.doesNotMatch(html, /<(?:script|link|img)[^>]+(?:src|href)="https?:/);
});
test('the learning pages say the same things in all three languages', () => {
  const src = read('learn.js'), T = new Function(src.slice(src.indexOf('const TEXT = {'), src.indexOf('\n  };\n  const t =') + 5) + 'return TEXT')();
  const shape = v => Array.isArray(v) ? v.map(shape) : v && typeof v === 'object' ? Object.keys(v).sort().map(k => [k, shape(v[k])]) : typeof v;
  const keys = l => Object.keys(T[l]).filter(k => k !== 'r1en').sort();
  assert.deepEqual(keys('en'), keys('zh')); assert.deepEqual(keys('ms'), keys('zh'));
  for (const l of ['zh', 'en', 'ms']) { assert.equal(T[l].part.length, 8); assert.equal(T[l].phrase.length, 6); assert.equal(T[l].steps.steel.length, 7); assert.equal(T[l].steps.nylon.length, 7); assert.equal(T[l].pats.length, 3);
    assert.equal(T[l].phrase.map(p => (p[1] || p[0]).normalize('NFD')[0].toUpperCase()).join(''), 'EADGBE', l + ' phrase'); }
});
