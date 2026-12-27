/* theory.js: the facts the learning pages are drawn from. No page code, so tests/theory.test.js checks them by sum.
   Strings always run 6 → 1, thick to thin. */
(function (root) {
  'use strict';
  var OPEN = [40, 45, 50, 55, 59, 64];                       // E A D G B E
  var NAMES = ['C', 'C♯', 'D', 'D♯', 'E', 'F', 'F♯', 'G', 'G♯', 'A', 'A♯', 'B'];
  // fret on each string (x = not played) and the finger that presses it (1 index, 2 middle, 3 ring); as taught by Fender
  var CHORDS = {
    C: ['x32010', '032010'], A: ['x02220', '001230'], G: ['320003', '210003'], E: ['022100', '023100'],
    D: ['xx0232', '000132'], Am: ['x02210', '002310'], Em: ['022000', '023000'], Dm: ['xx0231', '000231']
  };
  var TAB = [[5, 3], [4, 2], [3, 0], [2, 1]];                // [string, fret]: a C chord, one note at a time, then together
  var STRUMS = ['D_D_D_D_', 'DUDUDUDU', 'D_DU_UDU'];         // eight half-beats: 1 & 2 & 3 & 4 &
  var STEEL = 'steel', NYLON = 'nylon';
  function name(midi) { return NAMES[((midi % 12) + 12) % 12]; }
  function midis(chord, capo) {
    return CHORDS[chord][0].split('').map(function (c, i) { return c === 'x' ? null : OPEN[i] + +c + (capo || 0); });
  }
  function moved(chord, capo) {                              // what a chord shape becomes with the capo on that fret
    var root = chord.charAt(0), minor = chord.slice(1);
    return name(NAMES.indexOf(root) + capo) + minor;
  }
  var api = { OPEN: OPEN, NAMES: NAMES, CHORDS: CHORDS, TAB: TAB, STRUMS: STRUMS, name: name, midis: midis, moved: moved, KINDS: [STEEL, NYLON] };
  if (typeof module !== 'undefined' && module.exports) module.exports = api; else root.Theory = api;
})(typeof self !== 'undefined' ? self : this);
