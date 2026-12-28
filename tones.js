/* tones.js: the sounds the app makes itself, worked out as plain numbers (no sound files).
     Tones.ding(rate)        one short bell, for "in tune"
     Tones.note(freq, rate, secs)  a plucked string at exactly that pitch
     Tones.strum(freqs, rate, gap, secs)  several strings, `gap` seconds apart
     Tones.mix(events, rate, secs)  sounds one after another in one piece: { at, wave, vol, cut }, cut ends the one before
     Tones.wav(sound, rate)  the bytes of a .wav, for the page's <audio>
   A phone speaker hardly plays anything below about 400 Hz, and low E is 82 Hz. So the note is
   built mostly from its overtones: the ear puts them together and still hears the low E. */
(function (root) {
  'use strict';
  function ding(rate) {
    var d = new Float32Array(Math.round(rate * .32)), w = 2 * Math.PI / rate;
    for (var k = 0; k < d.length; k++) {
      var x = k / rate, end = Math.min(1, (d.length - k) / (rate * .02));
      d[k] = .8 * Math.min(1, x / .003) * end * (.72 * Math.exp(-x * 13) * Math.sin(w * 2093 * k) + .28 * Math.exp(-x * 26) * Math.sin(w * 4186 * k));
    }
    return d;
  }
  function note(freq, rate, secs) {
    secs = secs || 4;
    var d = new Float32Array(Math.round(rate * secs)), top = 0, i;
    for (var h = 1; h * freq < 3400; h++) {
      var f = h * freq, a = Math.pow(h, -.55) * (.25 + Math.abs(Math.sin(Math.PI * h * .18))) * (f < 350 ? .6 : 1);
      var w = 2 * Math.PI * f / rate, ph = h * h * 1.7, r = Math.exp(-(.55 + f / 1500) / rate);
      // each overtone steps itself along from its last two values: far quicker than a sine per sample
      var k = 2 * r * Math.cos(w), rr = r * r, p = a * Math.sin(ph - w) / r, q = a * Math.sin(ph);
      for (i = 0; i < d.length; i++) { d[i] += q; var nx = k * q - rr * p; p = q; q = nx; }
    }
    for (i = 0; i < d.length; i++) {
      d[i] *= Math.min(1, i / (rate * .006)) * Math.min(1, (d.length - i) / (rate * .35));
      if (Math.abs(d[i]) > top) top = Math.abs(d[i]);
    }
    for (i = 0; i < d.length; i++) d[i] *= .9 / top;
    return d;
  }
  function strum(freqs, rate, gap, secs) {                   // several strings, one just after the other
    var d = new Float32Array(Math.round(rate * secs)), top = 0;
    freqs.forEach(function (f, n) {
      var w = note(f, rate, secs), o = Math.round(n * gap * rate);
      for (var i = o; i < d.length; i++) d[i] += w[i - o];
    });
    for (var i = 0; i < d.length; i++) { d[i] *= Math.min(1, (d.length - i) / (rate * .1)); top = Math.max(top, Math.abs(d[i])); }
    for (i = 0; i < d.length; i++) d[i] *= .9 / top;
    return d;
  }
  function mix(ev, rate, secs) {
    var d = new Float32Array(Math.round(rate * secs)), top = .95, i;
    ev.forEach(function (e, n) {
      if (!e.wave) return;
      var next = ev.slice(n + 1).find(function (x) { return x.cut; }), o = Math.round(e.at * rate), v = e.vol || 1;
      var end = next && e.cut ? Math.round(next.at * rate) : Infinity;                       // faded out over a few ms, so it does not click
      for (var i = o, to = Math.min(d.length, o + e.wave.length, end + rate * .08); i < to; i++) d[i] += e.wave[i - o] * v * (i > end ? Math.exp((end - i) / (rate * .012)) : 1);
    });
    for (i = 0; i < d.length; i++) { d[i] *= Math.min(1, (d.length - i) / (rate * .15)); top = Math.max(top, Math.abs(d[i])); }
    if (top > .95) for (i = 0; i < d.length; i++) d[i] *= .95 / top;
    return d;
  }
  function wav(d, rate) {
    var b = new ArrayBuffer(44 + d.length * 2), v = new DataView(b), str = function (at, s) { for (var i = 0; i < s.length; i++) v.setUint8(at + i, s.charCodeAt(i)); };
    str(0, 'RIFF'); v.setUint32(4, 36 + d.length * 2, true); str(8, 'WAVEfmt '); v.setUint32(16, 16, true); v.setUint16(20, 1, true); v.setUint16(22, 1, true);
    v.setUint32(24, rate, true); v.setUint32(28, rate * 2, true); v.setUint16(32, 2, true); v.setUint16(34, 16, true); str(36, 'data'); v.setUint32(40, d.length * 2, true);
    for (var i = 0, w = new Int16Array(b, 44); i < d.length; i++) w[i] = Math.max(-1, Math.min(1, d[i])) * 32767;       // every phone and computer stores these low byte first, as a .wav does
    return b;
  }
  var api = { ding: ding, note: note, strum: strum, mix: mix, wav: wav };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Tones = api;
})(typeof self !== 'undefined' ? self : this);
