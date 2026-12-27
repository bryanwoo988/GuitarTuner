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
});
test('all three languages say the same things', () => {
  const T = new Function(app.match(/const T = \{[\s\S]*?\n\};/)[0] + 'return T')();
  assert.deepEqual(Object.keys(T.zh), Object.keys(T.en)); assert.deepEqual(Object.keys(T.zh), Object.keys(T.ms));
});
test('a personal app: no brand, no visit counter, nothing loaded from other sites', () => {
  for (const f of ['index.html', 'app.js', 'tones.js', 'style.css', 'sw.js', 'whatsnew.js', 'manifest.webmanifest', 'icon.svg', 'README.md'])
    assert.doesNotMatch(read(f), /woo\s*bro|goatcounter|gc\.zgo/i, f);
  assert.doesNotMatch(html, /<(?:script|link|img)[^>]+(?:src|href)="https?:/);
});
