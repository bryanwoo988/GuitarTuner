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

  /* The moment of the last pluck inside the recording, as a place in buf, or -1. The sound before it is
     another string or an empty room, and the first few ms are the knock of the finger on the wood: neither
     says anything about the new note, so the reading starts after both. */
  function onset(buf, rate) {
    var BLOCK = Math.round(rate / 187.5), k = Math.floor(buf.length / BLOCK), off = buf.length - k * BLOCK, env = new Float32Array(k), at = -1;
    for (var b = 0; b < k; b++) { var e = 0; for (var i = off + b * BLOCK, to = i + BLOCK; i < to; i++) e += buf[i] * buf[i]; env[b] = Math.sqrt(e / BLOCK); }
    for (b = 3; b < k; b++) {
      var was = Math.max(env[b - 1], env[b - 2], env[b - 3]);
      if (env[b] > MIN_RMS && env[b] > JUMP * was) at = off + b * BLOCK;
    }
    return at;
  }
  var JUMP = 1.7, SKIP = 0.016, LEAST = 0.042;

  /* Tracker: turns a stream of readings into one steady reading for the screen.
     hear(buf, rate, now) listens to the newest recording; push(reading, now, plucked) takes a reading.
     A new string has to be heard three times running, and normally after a fresh pluck
     (the sound got louder), before the screen changes. Without that rule a dying low E
     turns into its own octave, because the 82 Hz fades before the tones above it do.
     That overtone rule only counts for a note that has been heard as itself for a while: the
     knock of a pluck can pass for a low note for a moment, and must not swallow the real one. */
  function Tracker() { this.reset(); }
  Tracker.prototype.reset = function () {
    this.hist = []; this.value = null; this.stray = []; this.last = -1e9; this.loud = []; this.pluck = -1e9; this.own = 0; this.rms = 0;
  };
  Tracker.prototype.hear = function (buf, rate, now) {
    var at = onset(buf, rate), x = buf;
    if (at >= 0) {
      at += Math.round(SKIP * rate);
      if (buf.length - at < LEAST * rate) return this.push(null, now);              // too little of the new note yet
      x = buf.subarray(at);
    }
    var res = detect(x, rate);
    if (res && x !== buf && (x.length * res.freq < 3.2 * rate ||                    // fewer than three repeats, or
      res.clarity < 0.95 && Math.abs(cents(res.freq, STRINGS[nearest(res.freq)].freq)) > 150)) res = null;      // still rough and near no string: high E starts out like this, an octave low
    this.rms = res ? res.rms : 0;
    return this.push(res, now, at >= 0);
  };
  Tracker.prototype.push = function (res, now, plucked) {
    if (!res) return this.value != null && now - this.last < 250 ? this.value : null;
    if (now - this.last > 600) this.reset();
    var loud = this.loud.filter(function (l) { return now - l.at < 400; });
    if (plucked || loud.length && res.rms > 1.4 * Math.min.apply(null, loud.map(function (l) { return l.rms; }))) this.pluck = now;
    loud.push({ at: now, rms: res.rms }); this.loud = loud;

    var f = res.freq, fresh = now - this.pluck < 500, folded = false;
    if (this.value != null && Math.abs(cents(f, this.value)) > 60) {
      if (!fresh && this.own >= OWN) {
        var up = Math.round(f / this.value);
        if (up >= 2 && up <= 4 && Math.abs(cents(f / up, this.value)) < 25) { f = f / up; folded = true; }   // its own overtone
      }
      if (Math.abs(cents(f, this.value)) > 60) {
        this.stray.push({ at: now, f: f });
        var s = this.stray.slice(-3), n = this.stray.length, long = now - this.stray[0].at;
        if (n < 3 || long < (fresh ? AGAIN : this.own < OWN ? 100 : 450) || Math.abs(cents(s[0].f, s[2].f)) > 60 || Math.abs(cents(s[1].f, s[2].f)) > 60)
          return now - this.last < 250 ? this.value : null;
        this.hist = s.slice(0, 2); f = s[2].f; this.value = null; this.own = 0;
      }
    }
    if (!folded) this.own += Math.min(50, Math.max(0, now - this.last));
    this.last = now; this.stray = [];
    this.hist.push({ at: now, f: f });
    this.hist = this.hist.filter(function (h, i, all) { return now - h.at < SPAN || i >= all.length - 3; });
    if (this.hist.length < 3) return null;
    var h = this.hist.map(function (x) { return x.f; }).sort(function (a, b) { return a - b; }), mid = h[h.length >> 1];
    if (this.value == null && Math.abs(cents(this.hist[0].f, mid)) > 60) return null;       // still settling
    var dt = this.was ? Math.min(100, now - this.was) : 33; this.was = now;
    this.value = this.value == null || Math.abs(cents(mid, this.value)) > 10 ? mid :       // plucked again after a turn of the peg: go straight there, not through every pitch between
      this.value * Math.pow(mid / this.value, 1 - Math.exp(-dt / EASE));
    return this.value;
  };
  var OWN = 300, AGAIN = 30, SPAN = 100, EASE = 40;

  var api = { STRINGS: STRINGS, detect: detect, cents: cents, noteOf: noteOf, nearest: nearest, hz: hz, Tracker: Tracker };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Pitch = api;
})(typeof self !== 'undefined' ? self : this);
