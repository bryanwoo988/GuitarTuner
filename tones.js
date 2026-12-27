/* tones.js: the two sounds the app makes itself, worked out as plain numbers (no sound files).
     Tones.ding(rate)        one short bell, for "in tune"
     Tones.note(freq, rate)  a plucked string at exactly that pitch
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
  function note(freq, rate) {
    var secs = 4, d = new Float32Array(Math.round(rate * secs)), top = 0, i;
    for (var h = 1; h * freq < 3400; h++) {
      var f = h * freq, a = Math.pow(h, -.55) * (.25 + Math.abs(Math.sin(Math.PI * h * .18))) * (f < 350 ? .6 : 1);
      var w = 2 * Math.PI * f / rate, ph = h * h * 1.7, fall = .55 + f / 1500;
      for (i = 0; i < d.length; i++) d[i] += a * Math.exp(-fall * i / rate) * Math.sin(w * i + ph);
    }
    for (i = 0; i < d.length; i++) {
      d[i] *= Math.min(1, i / (rate * .006)) * Math.min(1, (d.length - i) / (rate * .35));
      if (Math.abs(d[i]) > top) top = Math.abs(d[i]);
    }
    for (i = 0; i < d.length; i++) d[i] *= .9 / top;
    return d;
  }
  var api = { ding: ding, note: note };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Tones = api;
})(typeof self !== 'undefined' ? self : this);
