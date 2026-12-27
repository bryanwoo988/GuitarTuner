/* pitch.js: hears one guitar string and says which note it is and how far off.
   No page code in here, so tests/pitch.test.js can run it in Node.

   detect(buf, rate) → { freq, clarity, rms } or null
     1. Low-pass and thin the sound out to about 12 kHz, then find the length of
        one repeat (normalised autocorrelation, McLeod's method). Working on the
        repeat, not on the loudest tone, is what keeps low E right on a phone:
        its own 82 Hz is often weaker than the tones above it.
     2. Go back to the full-rate sound and measure across several repeats, which
        divides the reading error by that many. */
(function (root) {
  'use strict';

  var STRINGS = [
    { n: 6, name: 'E', oct: 2, midi: 40 },
    { n: 5, name: 'A', oct: 2, midi: 45 },
    { n: 4, name: 'D', oct: 3, midi: 50 },
    { n: 3, name: 'G', oct: 3, midi: 55 },
    { n: 2, name: 'B', oct: 3, midi: 59 },
    { n: 1, name: 'E', oct: 4, midi: 64 }
  ];
  var NOTES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  var A4 = 440;
  function hz(midi) { return A4 * Math.pow(2, (midi - 69) / 12); }
  STRINGS.forEach(function (s) { s.freq = hz(s.midi); });

  function cents(f, ref) { return 1200 * Math.log(f / ref) / Math.LN2; }
  function noteOf(f) {
    var m = Math.round(69 + 12 * Math.log(f / A4) / Math.LN2);
    return { name: NOTES[((m % 12) + 12) % 12], oct: Math.floor(m / 12) - 1, midi: m };
  }
  function nearest(f) {
    var best = 0, d = Infinity;
    for (var i = 0; i < STRINGS.length; i++) {
      var c = Math.abs(cents(f, STRINGS[i].freq));
      if (c < d) { d = c; best = i; }
    }
    return best;
  }

  var FMIN = 55, FMAX = 520, MIN_RMS = 0.0008, MIN_CLARITY = 0.88;
  var kernels = {};
  function kernel(factor) {                       // windowed-sinc low-pass for the thinned-out copy
    if (kernels[factor]) return kernels[factor];
    var half = factor * 6, fc = 0.40 / factor, k = new Float32Array(2 * half + 1), sum = 0;
    for (var i = -half; i <= half; i++) {
      var s = i === 0 ? 2 * fc : Math.sin(2 * Math.PI * fc * i) / (Math.PI * i);
      k[i + half] = s * (0.54 + 0.46 * Math.cos(Math.PI * i / half));
      sum += k[i + half];
    }
    for (i = 0; i < k.length; i++) k[i] /= sum;
    return (kernels[factor] = k);
  }
  function thin(x, factor) {
    if (factor === 1) return x;
    var k = kernel(factor), n = Math.floor((x.length - k.length) / factor), y = new Float32Array(n);
    for (var i = 0; i < n; i++) {
      var s = 0, o = i * factor;
      for (var j = 0; j < k.length; j++) s += x[o + j] * k[j];
      y[i] = s;
    }
    return y;
  }
  // how alike the sound is to itself `lag` samples later: 1 = a perfect repeat
  function alike(x, lag) {
    var ac = 0, e = 0;
    for (var i = 0, n = x.length - lag; i < n; i++) {
      var a = x[i], b = x[i + lag];
      ac += a * b; e += a * a + b * b;
    }
    return e > 0 ? 2 * ac / e : 0;
  }
  function vertex(a, b, c) {                      // top of the curve through three points
    var d = a - 2 * b + c;
    return d < 0 ? 0.5 * (a - c) / d : 0;
  }
  function peakNear(x, guess, reach) {            // exact top of the likeness curve around a guess
    var lo = Math.max(2, Math.floor(guess - reach)), hi = Math.min(x.length - 64, Math.ceil(guess + reach));
    var best = -1, at = 0;
    for (var l = lo; l <= hi; l++) { var v = alike(x, l); if (v > best) { best = v; at = l; } }
    if (at <= lo || at >= hi) return null;
    return { lag: at + vertex(alike(x, at - 1), best, alike(x, at + 1)), v: best };
  }

  function detect(buf, rate) {
    var n = buf.length, mean = 0, i;
    for (i = 0; i < n; i++) mean += buf[i];
    mean /= n;
    var x = new Float32Array(n), e = 0;
    for (i = 0; i < n; i++) { x[i] = buf[i] - mean; e += x[i] * x[i]; }
    var rms = Math.sqrt(e / n);
    if (rms < MIN_RMS) return null;

    var factor = Math.max(1, Math.round(rate / 12000)), y = thin(x, factor), r = rate / factor;
    var minLag = Math.floor(r / FMAX), maxLag = Math.min(Math.ceil(r / FMIN), y.length >> 1);
    var c = new Float32Array(maxLag + 2);
    for (i = 1; i <= maxLag + 1; i++) c[i] = alike(y, i);

    // every hump after the curve first drops below zero; the first one nearly as tall as the tallest is one repeat
    var peaks = [], top = 0, l = 1;
    while (l <= maxLag && c[l] > 0) l++;
    for (; l <= maxLag; l++) {
      if (l >= minLag && c[l] > 0 && c[l] > c[l - 1] && c[l] >= c[l + 1]) {
        var off = vertex(c[l - 1], c[l], c[l + 1]);
        var v = c[l] - 0.25 * (c[l - 1] - c[l + 1]) * off;
        peaks.push({ lag: l + off, v: v });
        if (v > top) top = v;
      }
    }
    if (top < MIN_CLARITY) return null;
    var pick = null;
    for (i = 0; i < peaks.length; i++) if (peaks[i].v >= 0.94 * top) { pick = peaks[i]; break; }

    var T = pick.lag * factor, one = peakNear(x, T, factor);
    if (!one) return null;
    T = one.lag;
    // 2, 4, 8… repeats, as long as at least half the sound still overlaps and still matches
    for (var m = 2; m * T < n * 0.5; m *= 2) {
      var p = peakNear(x, m * T, Math.max(2, T * 0.02 * m > T / 4 ? T / 4 : 2 + m * 0.5));
      if (!p || p.v < 0.8) break;
      T = p.lag / m;
    }
    return { freq: rate / T, clarity: pick.v, rms: rms };
  }

  /* Tracker: turns a stream of readings into one steady reading for the screen.
     A new string has to be heard three times running, and normally after a fresh pluck
     (the sound got louder), before the screen changes. Without that rule a dying low E
     turns into its own octave, because the 82 Hz fades before the tones above it do. */
  function Tracker() { this.reset(); }
  Tracker.prototype.reset = function () {
    this.hist = []; this.value = null; this.stray = []; this.last = -1e9; this.loud = []; this.pluck = -1e9;
  };
  Tracker.prototype.push = function (res, now) {
    if (!res) return this.value != null && now - this.last < 250 ? this.value : null;
    if (now - this.last > 600) this.reset();
    if (this.loud.length && res.rms > 1.4 * Math.min.apply(null, this.loud)) this.pluck = now;
    this.loud.push(res.rms); if (this.loud.length > 12) this.loud.shift();

    var f = res.freq, fresh = now - this.pluck < 500;
    if (this.value != null && Math.abs(cents(f, this.value)) > 60) {
      if (!fresh) {
        var up = Math.round(f / this.value);
        if (up >= 2 && up <= 4 && Math.abs(cents(f / up, this.value)) < 25) f = f / up;   // its own overtone
      }
      if (Math.abs(cents(f, this.value)) > 60) {
        this.stray.push(f);
        var s = this.stray.slice(-3), need = fresh ? 3 : 15;
        if (this.stray.length < need || Math.abs(cents(s[0], s[2])) > 60 || Math.abs(cents(s[1], s[2])) > 60)
          return now - this.last < 250 ? this.value : null;
        this.hist = s.slice(0, 2); f = s[2]; this.value = null;
      }
    }
    this.last = now; this.stray = [];
    this.hist.push(f); if (this.hist.length > 5) this.hist.shift();
    if (this.hist.length < 3) return null;
    var mid = this.hist.slice().sort(function (a, b) { return a - b; })[this.hist.length >> 1];
    if (this.value == null && Math.abs(cents(this.hist[0], mid)) > 60) return null;       // still settling
    this.value = this.value == null ? mid : this.value * Math.pow(mid / this.value, 0.45);
    return this.value;
  };

  var api = { STRINGS: STRINGS, detect: detect, cents: cents, noteOf: noteOf, nearest: nearest, hz: hz, Tracker: Tracker };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Pitch = api;
})(typeof self !== 'undefined' ? self : this);
