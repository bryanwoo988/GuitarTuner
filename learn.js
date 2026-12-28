/* learn.js: the eight learning pages behind the book button. Facts come from theory.js, sounds from tones.js.
   In Chinese each technical word also shows the English one, so lessons and videos in English make sense. */
'use strict';
const Learn = (() => {
  const INK = '#f8ecdb', DIM = '#b39c88', BR = '#e6ac4e', DK = '#2a1808', WOOD = '#3a271d', EDGE = '#6b5546', BRONZE = '#d6a060', STEEL = '#e8e0d6', OK = '#4be08f';
  const TH = [5.2, 4.4, 3.6, 2.8, 2.1, 1.6], hue = i => (i < 4 ? BRONZE : STEEL), Y = Theory;
  const ORDER = ['parts', 'rhymes', 'chords', 'strum', 'tab', 'notes', 'capo', 'change'];
  const EN = { parts: 'Guitar parts', rhymes: 'Memory tricks', chords: 'Chords', strum: 'Strumming', tab: 'Tab', notes: 'Note names', capo: 'Capo', change: 'Changing strings' };
  const TEXT = {
    zh: { learn: '吉他知识', back: '返回', next: '下一个', tune: '去调音', hear: '听一听', stop: '停',
      parts: ['吉他部位', '每个部分叫什么'], rhymes: ['口诀', '背得住的小句子'], chords: ['和弦', '8 个新手和弦'], strum: ['刷弦节奏', '右手怎么刷'], tab: ['六线谱', '看懂数字'], notes: ['音名', '每一格是什么音'], capo: ['变调夹', '夹一下就换调'], change: ['换弦', '一步一步来'],
      part: [['琴头', '', 'Headstock'], ['弦钮', '转它来调音', 'Tuning peg'], ['琴枕', '弦从这里开始', 'Nut'], ['品丝', '一条条金属线', 'Fret'], ['第几格', '两条品丝中间', ''], ['琴颈', '左手握这里', 'Neck'], ['音孔', '声音从这里出来', 'Sound hole'], ['琴桥', '弦固定在这里', 'Bridge']],
      nums: '弦的号码', thick: '最粗', thin: '最细',
      r1: '六条空弦，从粗到细', r1en: 'Open strings', phrase: [['饿', 'è'], ['啊', 'a'], ['弟', 'dì'], ['哥', 'gē'], ['爸', 'bà'], ['饿', 'è']], r2: '哪些音贴在一起', r2b: 'E F 贴，B C 贴，其他都要隔一格', dot: '小点是升音 Sharp，例如 C♯', r3: '没有调音器，也能对音', r3b: '按第 5 格，等于更细那条的空弦', r3c: '只有 3 弦，按第 4 格', r4: '第 12 格', r4b: '过了 12 格，从头再来', r4c: '音名和空弦一样，只是更高',
      all: '全部', major: ['大和弦', 'Major'], minor: ['小和弦', 'Minor'], fingers: ['食指', '中指', '无名指'], mute: '不弹', open: '空弦，不用按',
      pats: [['全部向下', '先练稳'], ['一下一上', '手像钟摆'], ['下、下上、上下上', '很多歌都能用']], down: ['向下', 'Down'], up: ['向上', 'Up'], speed: ['慢', '中', '快'], swing: '手一直上下摆，没刷到弦的那一下也照摆。', hold: ['左手按哪个和弦', 'Chord'],
      t1: '一条线是一条弦', t1b: '最上面是最细的 1 弦', t2: '数字是第几格', t2b: '0 是空弦，不用按', t3: '叠在一起，同时弹', t3b: '分开写，就一个一个弹', follow: '跟着谱听',
      tapNote: '点一个音，听它', capoAt: ['不夹', n => `夹第 ${n} 格`], capoTip: '夹在品丝后面一点，不要压在品丝上。', shape: '你按', sounds: '听起来是',
      steel: ['钢弦', 'Steel'], nylon: ['尼龙弦', 'Nylon'], which: { steel: '琴桥上有六颗小钉，就是钢弦。', nylon: '弦在琴桥上打结，就是尼龙弦。' }, wood: '这里教的是木吉他。',
      warn: { steel: ['先转松，再剪断', '弦还紧的时候剪会弹起来。脸不要靠近，线头很尖。'], nylon: ['尼龙弦吉他不能装钢弦', '钢弦拉力太大，会伤到琴颈和琴身。'] },
      steps: { steel: [['把弦转松', '转到弦软软的'], ['剪断，拿下来', '小心线头，不要刮到琴'], ['拔出弦钉', '照顺序放好', 'Bridge pin'], ['新弦圆头放进孔', '插回弦钉，把弦往上拉到卡住'], ['穿过弦钮，转紧', '粗弦绕 2 到 3 圈，细弦约 6 圈'], ['调音，轻轻拉弦，再调', '重复几次，音才会稳'], ['剪掉多出来的线头', '不然会刺到手']],
        nylon: [['把弦转松', '转到软了才剪，不要紧着剪'], ['拿下旧弦', '琴桥后面垫一张纸，免得刮伤'], ['新弦穿过琴桥的孔', '从音孔那边穿，后面留一段'], ['绕回来打结', '粗弦绕 2 次，细弦绕 3 次，拉紧'], ['穿过弦钮，转紧', '最多绕 4 到 6 圈'], ['调音，轻轻拉弦，再调', '新尼龙弦要多调几次'], ['剪掉多出来的线头', '留短短一点']] } },
    en: { learn: 'Guitar basics', back: 'Back', next: 'Next', tune: 'Tune now', hear: 'Hear it', stop: 'Stop',
      parts: ['Guitar parts', 'What each part is called'], rhymes: ['Memory tricks', 'Short lines that stick'], chords: ['Chords', '8 for beginners'], strum: ['Strumming', 'What the right hand does'], tab: ['Tab', 'Read the numbers'], notes: ['Note names', 'Which note each fret is'], capo: ['Capo', 'Clip it, change key'], change: ['Changing strings', 'Step by step'],
      part: [['Headstock', ''], ['Tuning peg', 'turn it to tune'], ['Nut', 'strings start here'], ['Fret', 'a thin metal bar'], ['“Fret 5”', 'the gap before that bar'], ['Neck', 'left hand goes here'], ['Sound hole', 'sound comes out here'], ['Bridge', 'holds the strings']],
      nums: 'String numbers', thick: 'thickest', thin: 'thinnest',
      r1: 'The six open strings, thick to thin', phrase: [['Every'], ['Apple'], ['Dropped'], ['Grandma'], ['Baked'], ['Extra']], r2: 'Which notes touch', r2b: 'E F touch, B C touch, the rest skip one', dot: 'The small dots are sharps, like C♯', r3: 'Tuning without a tuner', r3b: 'Fret 5 is the next thinner open string', r3c: 'Only string 3 uses fret 4', r4: 'Fret 12', r4b: 'At fret 12 it all starts again', r4c: 'Same names as the open strings, just higher',
      all: 'All', major: ['Major'], minor: ['Minor'], fingers: ['Index', 'Middle', 'Ring'], mute: 'Don’t play', open: 'Open string',
      pats: [['All down', 'Get it steady first'], ['Down and up', 'Like a pendulum'], ['Down, down‑up, up‑down‑up', 'Fits many songs']], down: ['Down'], up: ['Up'], speed: ['Slow', 'Medium', 'Fast'], swing: 'Keep your hand swinging, even on the beats where you miss the strings.', hold: ['Left hand chord'],
      t1: 'One line is one string', t1b: 'The top line is string 1, the thinnest', t2: 'The number is the fret', t2b: '0 is an open string', t3: 'Stacked: play together', t3b: 'Apart: play one by one', follow: 'Hear the tab',
      tapNote: 'Tap a note to hear it', capoAt: ['No capo', n => 'Fret ' + n], capoTip: 'Clip it just behind the fret, not on top of it.', shape: 'You hold', sounds: 'It sounds as',
      steel: ['Steel'], nylon: ['Nylon'], which: { steel: 'Six small pins on the bridge: steel strings.', nylon: 'Strings tied at the bridge: nylon strings.' }, wood: 'This is for acoustic guitars.',
      warn: { steel: ['Loosen first, then cut', 'A tight string whips when cut. Keep your face away; the ends are sharp.'], nylon: ['Never put steel strings on a nylon guitar', 'They pull too hard and can damage the neck and body.'] },
      steps: { steel: [['Loosen the string', 'Until it is floppy'], ['Cut it and take it off', 'Mind the sharp ends and the wood'], ['Pull out the bridge pin', 'Keep the pins in order'], ['Put the new ball end in the hole', 'Push the pin in, pull the string up until it catches'], ['Through the peg, then wind', '2 to 3 turns for thick strings, about 6 for thin'], ['Tune, stretch gently, tune again', 'Repeat until it holds'], ['Cut off the extra end', 'So it can’t prick you']],
        nylon: [['Loosen the string', 'Never cut it while tight'], ['Take the old string off', 'Put paper behind the bridge to save the wood'], ['Through the hole in the bridge', 'From the sound hole side, leave a tail'], ['Bring it back and tie', 'Wrap thick strings twice, thin ones 3 times, pull tight'], ['Through the peg, then wind', 'No more than 4 to 6 turns'], ['Tune, stretch gently, tune again', 'New nylon needs a few rounds'], ['Cut off the extra end', 'Leave a short tail']] } },
    ms: { learn: 'Asas gitar', back: 'Kembali', next: 'Seterusnya', tune: 'Tala sekarang', hear: 'Dengar', stop: 'Henti',
      parts: ['Bahagian gitar', 'Nama setiap bahagian'], rhymes: ['Cara ingat', 'Ayat pendek yang melekat'], chords: ['Kord', '8 kord asas'], strum: ['Rentak strum', 'Gerakan tangan kanan'], tab: ['Tab', 'Faham nombornya'], notes: ['Nama not', 'Not pada setiap fret'], capo: ['Kapo', 'Kepit untuk tukar kunci'], change: ['Tukar tali', 'Langkah demi langkah'],
      part: [['Kepala gitar', '', 'Headstock'], ['Pemutar tali', 'pusing untuk tala', 'Tuning peg'], ['Nut', 'tali bermula di sini'], ['Fret', 'palang logam nipis'], ['“Fret 5”', 'ruang sebelum palang itu'], ['Leher', 'tangan kiri di sini', 'Neck'], ['Lubang bunyi', 'bunyi keluar di sini', 'Sound hole'], ['Bridge', 'tempat ikat tali']],
      nums: 'Nombor tali', thick: 'paling tebal', thin: 'paling nipis',
      r1: 'Enam tali kosong, tebal ke nipis', phrase: [['Emak'], ['Ambil'], ['Dua'], ['Gula'], ['Baru'], ['Enak']], r2: 'Not mana yang rapat', r2b: 'E F rapat, B C rapat, yang lain langkau satu', dot: 'Titik kecil ialah not sharp, contohnya C♯', r3: 'Tala tanpa penala', r3b: 'Fret 5 sama dengan tali kosong lebih nipis', r3c: 'Hanya tali 3 guna fret 4', r4: 'Fret 12', r4b: 'Di fret 12, semuanya bermula semula', r4c: 'Nama sama dengan tali kosong, cuma lebih tinggi',
      all: 'Semua', major: ['Major'], minor: ['Minor'], fingers: ['Telunjuk', 'Tengah', 'Manis'], mute: 'Jangan petik', open: 'Tali kosong',
      pats: [['Semua ke bawah', 'Biar stabil dahulu'], ['Bawah dan atas', 'Macam bandul jam'], ['Bawah, bawah‑atas, atas‑bawah‑atas', 'Sesuai untuk banyak lagu']], down: ['Bawah'], up: ['Atas'], speed: ['Perlahan', 'Sederhana', 'Laju'], swing: 'Tangan terus berayun, walaupun pada ketukan yang tidak kena tali.', hold: ['Kord tangan kiri'],
      t1: 'Satu garis ialah satu tali', t1b: 'Garis paling atas ialah tali 1, paling nipis', t2: 'Nombor ialah fret', t2b: '0 ialah tali kosong', t3: 'Bertindan: petik serentak', t3b: 'Berasingan: petik satu demi satu', follow: 'Dengar tab ini',
      tapNote: 'Tekan satu not untuk dengar', capoAt: ['Tanpa kapo', n => 'Fret ' + n], capoTip: 'Kepit betul-betul di belakang fret, bukan di atasnya.', shape: 'Anda pegang', sounds: 'Bunyinya',
      steel: ['Tali keluli'], nylon: ['Tali nilon'], which: { steel: 'Ada enam pin kecil pada bridge: tali keluli.', nylon: 'Tali diikat pada bridge: tali nilon.' }, wood: 'Ini untuk gitar akustik.',
      warn: { steel: ['Longgarkan dahulu, baru potong', 'Tali yang tegang akan melenting. Jauhkan muka; hujungnya tajam.'], nylon: ['Jangan pasang tali keluli pada gitar nilon', 'Tarikannya terlalu kuat dan boleh merosakkan leher dan badan gitar.'] },
      steps: { steel: [['Longgarkan tali', 'Sampai lembik'], ['Potong dan tanggalkan', 'Awas hujung tajam dan kayu gitar'], ['Cabut pin bridge', 'Simpan ikut susunan'], ['Masukkan hujung bulat ke dalam lubang', 'Tekan pin, tarik tali ke atas sampai tersangkut'], ['Masuk ke pemutar, kemudian pusing', '2 hingga 3 lilitan tali tebal, kira-kira 6 tali nipis'], ['Tala, tarik perlahan, tala lagi', 'Ulang sampai stabil'], ['Potong hujung yang lebih', 'Supaya tidak mencucuk jari']],
        nylon: [['Longgarkan tali', 'Jangan potong semasa tegang'], ['Tanggalkan tali lama', 'Letak kertas di belakang bridge supaya kayu tidak calar'], ['Masuk lubang pada bridge', 'Dari arah lubang bunyi, tinggalkan hujungnya'], ['Patah balik dan ikat', 'Lilit tali tebal 2 kali, tali nipis 3 kali, tarik ketat'], ['Masuk ke pemutar, kemudian pusing', 'Tidak lebih 4 hingga 6 lilitan'], ['Tala, tarik perlahan, tala lagi', 'Tali nilon baharu perlu beberapa kali'], ['Potong hujung yang lebih', 'Tinggalkan sedikit']] } }
  };
  const t = k => TEXT[lang][k], en = w => (lang === 'zh' && w ? ` <small lang="en">${w}</small>` : ''), pair = a => a[0] + en(a[1]);

  /* ---------- drawing ---------- */
  const svg = (w, h, b, more = '') => `<svg viewBox="0 0 ${w} ${h}" ${more}>${b}</svg>`;
  const line = (a, b, c, d, col, w, o = '') => `<path d="M${a} ${b}L${c} ${d}" stroke="${col}" stroke-width="${w}" ${o}/>`;
  const dot = (x, y, r, f, o = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" stroke="none" ${o}/>`;
  const box = (x, y, w, h, r, f, o = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${r}" fill="${f}" stroke="none" ${o}/>`;
  const word = (x, y, s, z, c = INK, w = 700, a = 'middle') => `<text x="${x}" y="${y + z * .36}" font-size="${z}" font-weight="${w}" fill="${c}" stroke="none" text-anchor="${a}">${s}</text>`;
  const SPK = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5ZM15.5 9a4.2 4.2 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>';
  const STOP = '<svg class="sq" viewBox="0 0 24 24" aria-hidden="true"><rect x="6.5" y="6.5" width="11" height="11" rx="2"/></svg>';
  function chordArt(k, x, y, w, h, big) {
    const [s, f] = Y.CHORDS[k], g = w / 5, q = h / 3; let o = '';
    for (let i = 1; i <= 3; i++) o += line(x, y + q * i, x + w, y + q * i, EDGE, big ? 3 : 1.8);
    for (let i = 0; i < 6; i++) o += line(x + g * i, y, x + g * i, y + h, hue(i), TH[i] * (big ? .95 : .5), `opacity="${s[i] === 'x' ? .35 : .9}"`);
    o += box(x - 3, y - (big ? 8 : 4), w + 6, big ? 8 : 4, 2, INK);
    for (let i = 0; i < 6; i++) {
      const c = x + g * i, u = y - (big ? 26 : 13), r = big ? 8 : 3.6;
      if (s[i] === 'x') o += `<path d="M${c - r * .8} ${u - r * .8}l${r * 1.6} ${r * 1.6}m0 ${-r * 1.6}l${-r * 1.6} ${r * 1.6}" stroke="${DIM}" stroke-width="${big ? 3 : 1.6}"/>`;
      else if (s[i] === '0') o += `<circle cx="${c}" cy="${u}" r="${r}" stroke="${INK}" stroke-width="${big ? 2.6 : 1.5}"/>`;
      else { const v = y + q * (+s[i] - .5), n = big ? 21 : Math.min(g * .47, q * .4); o += dot(c, v, n, BR) + word(c, v, f[i], big ? 22 : n * 1.35, DK, 800); }
    }
    return o;
  }
  const arrow = (x, y, h, up, c, w) => up ? `<path d="M${x} ${y + h}V${y}m${-h * .22} ${h * .24}L${x} ${y}l${h * .22} ${h * .24}" stroke="${c}" stroke-width="${w}"/>` : `<path d="M${x} ${y}v${h}m${-h * .22} ${-h * .24}L${x} ${y + h}l${h * .22} ${-h * .24}" stroke="${c}" stroke-width="${w}"/>`;
  const GUITAR = 'M95 285C60 276 28 290 28 325C28 350 42 360 42 385C42 405 12 415 12 465C12 515 50 540 95 540C140 540 178 515 178 465C178 415 148 405 148 385C148 360 162 350 162 325C162 290 130 276 95 285Z';
  function guitar() {
    let o = `<path d="${GUITAR}" fill="#8a5a33" stroke="#c98d52" stroke-width="3"/>` + dot(95, 385, 27, '#1a110d', '') + `<circle cx="95" cy="385" r="31" stroke="${BR}" stroke-width="2"/>`;
    o += `<path d="M76 22q19-10 38 0l-4 66H80Z" fill="#6e4526" stroke="#c98d52" stroke-width="2.5"/>`;
    for (let i = 0; i < 3; i++) o += box(60, 32 + i * 18, 13, 9, 4.5, '#d9cdbd') + box(117, 32 + i * 18, 13, 9, 4.5, '#d9cdbd');
    o += `<path d="M81 95h28l3 262H78Z" fill="#2a1a12" stroke="none"/>`;
    for (let n = 1; n < 18; n++) { const y = 95 + 370 * (1 - Math.pow(2, -n / 12)); o += line(80, y, 110, y, '#cbbda9', 1.6); }
    o += box(79, 90, 32, 6, 2, INK) + box(64, 460, 62, 15, 4, '#2a1a12') + box(72, 461, 46, 3, 1.5, INK);
    for (let i = 0; i < 6; i++) o += line(84 + i * 4.4, 93, 82.5 + i * 5, 466, hue(i), TH[i] * .3 + .4, 'opacity=".9"');
    return o;
  }
  const art = {
    parts: () => `<g transform="translate(62 14) scale(.22)">${guitar()}</g>`,
    rhymes: () => t('phrase').map((p, i) => { const x = 30 + (i % 3) * 51, y = 58 + (i / 3 | 0) * 50; return dot(x, y, 20, WOOD) + word(x, y, lang === 'zh' ? p[0] : 'EADGBE'[i], 19) + (lang === 'zh' ? dot(x + 16, y + 15, 9.5, BR) + word(x + 16, y + 15, 'EADGBE'[i], 12, DK, 800) : ''); }).join(''),
    chords: () => chordArt('C', 54, 40, 66, 84),
    strum: () => [0, 1, 2, 3, 4].map(i => arrow(32 + i * 26, 48, 50, i % 2, i % 2 ? DIM : BR, 5)).join(''),
    tab: () => [0, 1, 2, 3, 4, 5].map(i => line(22, 40 + i * 17, 146, 40 + i * 17, DIM, 1.6)).join('') + Y.TAB.map(([s, f], k) => dot(38 + k * 28, 40 + (s - 1) * 17, 10, '#2e1e16') + word(38 + k * 28, 40 + (s - 1) * 17, f, 17, BR, 800)).join(''),
    notes: () => { let o = '<g transform="translate(14 14) scale(.92)">'; for (let i = 1; i < 4; i++) o += line(24 + i * 32, 34, 24 + i * 32, 124, EDGE, 2); for (let i = 0; i < 6; i++) o += line(24, 34 + i * 18, 146, 34 + i * 18, hue(5 - i), TH[5 - i] * .55, 'opacity=".8"'); o += box(20, 31, 5, 96, 2, INK);
      [[1, 1], [1, 3], [3, 2], [3, 3], [5, 1], [5, 3]].forEach(([s, f]) => { const n = Y.name(Y.OPEN[5 - s] + f), x = 8 + f * 32, y = 34 + s * 18, c = n === 'C'; o += dot(x, y, 12, c ? BR : WOOD, '') + `<circle cx="${x}" cy="${y}" r="12" stroke="${c ? BR : '#8d7462'}" stroke-width="1.5"/>` + word(x, y, n, 14, c ? DK : INK); }); return o + '</g>'; },
    capo: () => { let o = box(22, 42, 124, 74, 4, '#2f1f16'); for (let i = 1; i < 5; i++) o += line(22 + i * 27, 42, 22 + i * 27, 116, EDGE, 2.4); for (let i = 0; i < 6; i++) o += line(22, 49 + i * 12, 146, 49 + i * 12, hue(5 - i), TH[5 - i] * .5); return o + box(18, 39, 6, 80, 2, INK) + box(60, 30, 13, 98, 6.5, BR) + box(60, 30, 13, 14, 6.5, '#a8701f'); },
    change: () => `<circle cx="106" cy="92" r="26" stroke="${BRONZE}" stroke-width="3"/><circle cx="106" cy="92" r="18" stroke="${BRONZE}" stroke-width="3"/><circle cx="106" cy="92" r="9" fill="#d9cdbd"/><path d="M106 66V44M92 40h28" stroke="${DIM}" stroke-width="5"/><path d="M22 118h84" stroke="${BRONZE}" stroke-width="3"/>`
  };

  /* ---------- sound ---------- */
  let quiet = null, live = null, turn = 0, loop = 0;
  const cache = {};
  const kept = (key, make) => { if (!cache[key]) { const all = Object.keys(cache); if (all.length > 60) delete cache[all[0]]; cache[key] = make(); } return cache[key]; };
  const strumWave = (chord, capo, up) => kept([chord, capo, up].join(), () => {
    let f = Y.midis(chord, capo).filter(m => m !== null).map(Pitch.hz); if (up) f = f.slice(-4).reverse();
    return Tones.strum(f, RATE, up ? .012 : .022, up ? 1.6 : 2.6);
  });
  const noteWave = midi => kept('n' + midi, () => Tones.note(Pitch.hz(midi), RATE, 2.2));
  // sounds this page may need next, made one by one while nobody is waiting; leaving the page drops the rest
  let ahead = 0;
  function prepare(list) { clearTimeout(ahead); const next = () => { const job = list.shift(); if (job) { job(); ahead = setTimeout(next, 50); } }; ahead = setTimeout(next, 250); }
  const dark = m => m.el.forEach(e => e.classList.remove('hot'));
  function hush() { turn++; if (quiet) quiet(); quiet = null; cancelAnimationFrame(loop); if (live) live.marks.forEach(dark); live = null; root.querySelectorAll('.playing').forEach(b => b.classList.remove('playing')); }
  /* events: { at, wave, vol, cut, el } — cut stops the sound before it, el lights up while it sounds.
     The lights follow the sound that is really playing, so they stand still if it does not.
     join: the moment in the sound now playing where this one takes over */
  function play(ev, btn, end, join, tag) {
    if (!live) join = undefined;
    if (join === undefined) hush();
    const mine = ++turn, p = playOut(Tones.mix(ev, RATE, end), hush, join); quiet = p.stop;
    if (btn) btn.classList.add('playing');
    p.ready.then(() => {
      if (mine !== turn) return;
      if (live) live.marks.forEach(dark);
      live = { time: p.time, tag, marks: ev.filter(e => e.el).map(e => ({ on: e.at, el: [].concat(e.el).filter(Boolean) })) };
      cancelAnimationFrame(loop); loop = requestAnimationFrame(light);
    }, () => { if (mine === turn) hush(); });
  }
  function light() {
    if (!live) return;
    const n = live.time(); let on = null;
    live.marks.forEach(m => { if (n >= m.on) on = m; });
    live.marks.forEach(m => { if (m !== on) m.el.forEach(e => { if (!on || !on.el.includes(e)) e.classList.remove('hot'); }); });
    if (on) on.el.forEach(e => e.classList.add('hot'));
    loop = requestAnimationFrame(light);
  }
  const chime = (chord, capo, btn) => play([{ at: 0, wave: strumWave(chord, capo || 0, false) }], btn, 2.5);
  const pluck = (midi, el) => play([{ at: 0, wave: noteWave(midi), el }], null, 1.4);

  /* ---------- pages ---------- */
  const root = $('learn'), page = $('page'), dock = $('dock'), toc = $('toc'), low = matchMedia('(min-aspect-ratio:6/5) and (max-height:520px)');
  const btnHear = (label, id = 'hear') => `<button class="btn main big" id="${id}" type="button">${SPK}<span>${label}</span></button>`;
  const seg = (list, on, name) => `<div class="chips" data-name="${name}">${list.map(([v, s]) => `<button type="button" class="chip" data-v="${v}" aria-pressed="${String(v) === String(on)}">${s}</button>`).join('')}</div>`;
  const on = (sel, fn) => root.querySelectorAll(sel).forEach(e => { e.onclick = () => fn(e); });
  const keep = { chords: 'all', note: 'C', capo: 2, kind: 'steel', pat: 0, bpm: 1, strum: 'C' };
  const pick = (name, fn) => on(`[data-name=${name}] .chip`, e => { hush(); fn(e.dataset.v); });

  const draw = {
    home() {
      page.innerHTML = '<div class="cards">' + ORDER.map((k, i) => `<button type="button" class="card" data-go="${k}"><i>${i + 1}</i>${svg(168, 136, art[k](), 'aria-hidden="true"')}<b>${t(k)[0]}${en(EN[k])}</b><span>${t(k)[1]}</span></button>`).join('') + '</div>';
    },
    parts() {
      const at = [[104, 40, 30], [124, 58, 88], [106, 93, 148], [108, 176, 208], [100, 215, 266], [108, 262, 324], [118, 385, 388], [120, 467, 452]];
      const small = (x, y, s) => `<text x="${x}" y="${y}" font-size="13" font-weight="500" fill="${DIM}" stroke="none">${s}</text>`;
      let o = guitar();
      at.forEach(([x, y, ly], i) => { const p = t('part')[i], e = lang !== 'en' && p[2] ? p[2] : '';
        o += `<path d="M${x} ${y}L186 ${ly}H198" stroke="${BR}" stroke-width="1.6"/>` + dot(x, y, 4, BR) + word(205, ly - (p[1] || e ? 7 : 0), p[0], 16.5, INK, 700, 'start');
        o += e && p[1] ? small(205, ly + 14, e) + small(205, ly + 31, p[1]) : small(205, ly + 14, e || p[1]); });
      const nums = [0, 1, 2, 3, 4, 5].map(i => { const x = 35 + i * 56; return line(x, 46, x, 112, hue(i), TH[i]) + word(x, 24, 6 - i, 22, INK, 800) + dot(x, 134, 18, WOOD) + word(x, 134, Pitch.STRINGS[i].name, 17); }).join('');
      page.innerHTML = `<div class="panel">${svg(350, 552, o)}</div><div class="panel"><h3>${t('nums')}${en('String')}</h3>${svg(350, 156, nums)}<p class="ends"><span>${t('thick')}</span><span>${t('thin')}</span></p></div>`;
    },
    rhymes() {
      const ph = t('phrase').map((p, i) => `<button type="button" class="syll" data-m="${Y.OPEN[i]}"><b class="${lang === 'zh' ? '' : 'w'}">${lang === 'zh' ? p[0] : `<u>${p[0][0]}</u>${p[0].slice(1)}`}</b>${p[1] ? `<small>${p[1]}</small>` : ''}<i>${'EADGBE'[i]}</i></button>`).join('');
      const pos = [0, 2, 4, 5, 7, 9, 11, 12], X = k => 16 + k * 24.8; let row = line(16, 24, X(12), 24, EDGE, 3);
      for (let k = 0; k < 13; k++) if (!pos.includes(k)) row += dot(X(k), 24, 4, '#8d7462');
      [4, 11].forEach(k => { row += box(X(k) - 17, 5, 58.8, 38, 19, OK, 'fill-opacity=".25"'); });
      pos.forEach((k, i) => { const h = [4, 5, 11, 12].includes(k); row += dot(X(k), 24, 12.5, h ? OK : WOOD) + (h ? '' : `<circle cx="${X(k)}" cy="24" r="12.5" stroke="#8d7462" stroke-width="1.4"/>`) + word(X(k), 24, 'CDEFGABC'[i], 14, h ? '#082516' : INK); });
      page.innerHTML = `<div class="panel"><h3>${t('r1')}${en(t('r1en'))}</h3><div class="sylls">${ph}</div></div>
        <div class="panel"><h3>${t('r2')}</h3><p class="say">${t('r2b')}</p>${svg(330, 48, row)}<p class="note">${t('dot')}</p></div>
        <div class="panel"><h3>${t('r3')}</h3><p class="say">${t('r3b')}</p><p class="say hi">${t('r3c')}</p></div>
        <div class="panel"><h3>${t('r4')}${en('Fret 12')}</h3><p class="say">${t('r4b')}</p><p class="note">${t('r4c')}</p></div>`;
      on('.syll', e => pluck(+e.dataset.m, e));
    },
    chords() {
      const f = keep.chords;
      page.innerHTML = seg([['all', t('all')], ['major', pair(t('major'))], ['minor', pair(t('minor'))]], f, 'kind') + '<div class="cards tight">' +
        Object.keys(Y.CHORDS).filter(k => f === 'all' || (f === 'minor') === /m$/.test(k)).map(k => `<button type="button" class="card c" data-go="chord" data-arg="${k}" aria-label="${k}">${svg(168, 156, word(18, 32, k, 26, INK, 800, 'start') + chordArt(k, 76, 36, 70, 100))}</button>`).join('') + '</div>';
      pick('kind', v => { keep.chords = v; render(false); });
    },
    chord(k) {
      const legend = t('fingers').map((n, i) => `<span><i>${i + 1}</i>${n}</span>`).join('');
      page.innerHTML = `<div class="hero"><b>${k}</b><span>${pair(t(/m$/.test(k) ? 'minor' : 'major'))}</span></div>` +
        svg(350, 346, chordArt(k, 50, 40, 250, 270, true) + [...'EADGBE'].map((n, i) => word(50 + i * 50, 332, n, 16, DIM)).join('')) +
        `<p class="legend">${legend}</p><p class="legend"><span><em>×</em>${t('mute')}</span><span><em>○</em>${t('open')}</span></p>` + btnHear(t('hear'));
      on('#hear', e => chime(k, 0, e)); prepare([() => strumWave(k, 0, false)]);
    },
    strum() {
      const q = low.matches, len = q ? 22 : 44;                       // a phone on its side: shorter arrows, so all three patterns fit
      const slot = p => [...Y.STRUMS[p]].map((c, i) => { const x = 26 + i * 40.5; return `<g class="slot" data-i="${i}">` + box(x - 17, 2, 34, q ? 55 : 84, 12, 'transparent', 'class="lit"') + (c === '_' ? dot(x, q ? 19 : 34, 3.5, EDGE) : arrow(x, q ? 8 : 12, len, c === 'U', c === 'U' ? '#74b8f5' : BR, 5.5)) + word(x, q ? 45 : 74, i % 2 ? '&amp;' : i / 2 + 1, 15, i % 2 ? DIM : INK) + '</g>'; }).join('');
      page.innerHTML = Y.STRUMS.map((_, p) => `<button type="button" class="panel pat" data-p="${p}" aria-pressed="${p === keep.pat}"><h3><strong>${t('pats')[p][0]}</strong><span>${t('pats')[p][1]}</span></h3>${svg(335, q ? 59 : 90, slot(p))}</button>`).join('') +
        `<div class="speed">` + seg(t('speed').map((s, i) => [i, s]), keep.bpm, 'bpm') + `<p class="legend"><span>${svg(16, 22, arrow(8, 2, 18, false, BR, 3.2))}${t('down')[0]}</span><span>${svg(16, 22, arrow(8, 2, 18, true, '#74b8f5', 3.2))}${t('up')[0]}</span></p></div><p class="note mid">${t('swing')}</p>`;
      dock.innerHTML = `<div><h3>${pair(t('hold'))}</h3><div class="round-chips eight">${Object.keys(Y.CHORDS).map(k => `<button type="button" data-k="${k}">${k}</button>`).join('')}</div>` +
        `${seg(t('speed').map((s, i) => [i, s]), keep.bpm, 'bpm')}<div class="go"><span id="shape" aria-hidden="true"></span><button class="btn main big" id="hear" type="button">${SPK}${STOP}<span class="a">${t('hear')}</span><span class="b">${t('stop')}</span></button></div></div>`;
      const shape = () => { $('shape').innerHTML = svg(104, 112, chordArt(keep.strum, 22, 28, 60, 70)); on('[data-k]', e => pickChord(e.dataset.k)); dock.querySelectorAll('[data-k]').forEach(b => b.setAttribute('aria-pressed', b.dataset.k === keep.strum)); };
      // while it plays, the new chord comes in on the next strum that can still be made ready, and the pattern goes on from there
      const pickChord = k => { keep.strum = k; shape(); strumWave(k, 0, false); strumWave(k, 0, true); if (!live) return go(0); const [half, first] = live.tag; let n = Math.ceil((live.time() + Math.max(.1, out.lag + .08)) / half); while (Y.STRUMS[keep.pat][(first + n) % 8] === '_') n++; go((first + n) % 8, n * half); };
      const go = (from, join) => { const half = 60 / [60, 80, 100][keep.bpm] / 2, pat = Y.STRUMS[keep.pat], els = [...page.querySelectorAll(`.pat[data-p="${keep.pat}"] .slot`)];
        const ev = []; for (let n = 0; n < 32; n++) { const k = (from + n) % 8, ch = pat[k]; ev.push(ch === '_' ? { at: n * half, el: els[k] } : { at: n * half, el: els[k], cut: true, vol: ch === 'U' ? .6 : k % 4 ? .8 : 1, wave: strumWave(keep.strum, 0, ch === 'U') }); } play(ev, $('hear'), 32 * half, join, [half, from]); };
      prepare([keep.strum, ...Object.keys(Y.CHORDS)].flatMap(k => [() => strumWave(k, 0, false), () => strumWave(k, 0, true)]));       // so a change is quick
      shape();
      on('.pat', e => { keep.pat = +e.dataset.p; page.querySelectorAll('.pat').forEach(x => x.setAttribute('aria-pressed', x === e)); go(0); });
      pick('bpm', v => { keep.bpm = +v; root.querySelectorAll('[data-name=bpm] .chip').forEach(x => x.setAttribute('aria-pressed', x.dataset.v === v)); });
      on('#hear', e => (e.classList.contains('playing') ? hush() : go(0)));
    },
    tab() {
      const y = s => 40 + (s - 1) * 34, F = Object.fromEntries(Y.TAB); let o = '';
      for (let s = 1; s <= 6; s++) o += line(54, y(s), 340, y(s), hue(6 - s), TH[6 - s] * .7, 'opacity=".75"') + word(26, y(s), Pitch.STRINGS[6 - s].name, 16);
      o += word(12, 12, t('thin'), 12.5, DIM, 500, 'start') + word(12, 240, t('thick'), 12.5, DIM, 500, 'start');
      Y.TAB.forEach(([s, f], k) => { const x = 88 + k * 46; o += `<g class="slot" data-i="${k}">` + dot(x, y(s), 15, '#2e1e16', 'class="lit"') + word(x, y(s), f, 21, INK, 800) + '</g>'; });
      o += `<g class="slot" data-i="4">` + box(287, y(2) - 20, 36, 142, 18, WOOD, 'class="lit"') + [2, 3, 4, 5].map(s => word(305, y(s), F[s], 21, INK, 800)).join('') + '</g>';
      const row = (pic, a, b) => `<div class="panel row">${svg(100, 84, pic)}<p><b>${a}</b><span>${b}</span></p></div>`;
      page.innerHTML = `<div class="panel">${svg(350, 252, o)}</div>` +
        row([0, 1, 2, 3, 4, 5].map(i => line(8, 14 + i * 11.4, 92, 14 + i * 11.4, hue(5 - i), TH[5 - i] * .7)).join(''), t('t1'), t('t1b')) +
        row(line(8, 42, 92, 42, BRONZE, 3) + dot(50, 42, 20, BR) + word(50, 42, 3, 23, DK, 800), t('t2') + en('Fret'), t('t2b')) +
        row(box(32, 3, 36, 78, 18, WOOD) + [1, 0, 2].map((n, i) => word(50, 21 + i * 21, n, 18)).join(''), t('t3'), t('t3b')) + btnHear(t('follow'));
      const els = [...page.querySelectorAll('.slot')];
      on('#hear', e => play(Y.TAB.map(([s, f], k) => ({ at: k * .6, wave: noteWave(Y.OPEN[6 - s] + f), vol: .8, cut: true, el: els[k] })).concat({ at: 2.7, cut: true, el: els[4], wave: kept('tab', () => Tones.strum(Y.TAB.map(([s, f]) => Pitch.hz(Y.OPEN[6 - s] + f)), RATE, .004, 2.6)) }), e, 5));
    },
    notes() {
      const face = (x, y, n, f, h) => `<circle class="lit" cx="${x}" cy="${y}" r="${h ? 18 : 15.5}" fill="${h ? BR : f ? '#3f2b20' : '#241710'}" stroke="${h ? BR : '#7d6552'}" stroke-width="1.4"/>` + word(x, y, n, h ? 18 : 14.5, h ? DK : '#d9c7b4', h ? 800 : 600);
      const X = i => 62 + i * 54, q = 45.5, top = 62; let o = box(40, top, 314, q * 12, 8, '#2f1f16');
      for (let f = 1; f <= 12; f++) o += line(40, top + q * f, 354, top + q * f, EDGE, f === 12 ? 4 : 2.4) + word(16, top + q * (f - .5), f, 13, [3, 5, 7, 9, 12].includes(f) ? INK : '#8b7463');
      [3, 5, 7, 9].forEach(f => { o += dot(X(2.5), top + q * (f - .5), 6, EDGE); }); [1.5, 3.5].forEach(k => { o += dot(X(k), top + q * 11.5, 6, EDGE); });
      for (let i = 0; i < 6; i++) o += line(X(i), top, X(i), top + q * 12, hue(i), TH[i] * .8, 'opacity=".7"');
      o += box(38, top - 7, 318, 8, 3, INK);
      for (let i = 0; i < 6; i++) for (let f = 0; f <= 12; f++) { const n = Y.name(Y.OPEN[i] + f); if (n.length > 1) continue; const x = X(i), y = f ? top + q * (f - .5) : 27, h = n === keep.note;
        o += `<g class="slot tap" data-m="${Y.OPEN[i] + f}" data-n="${n}">` + dot(x, y, 22, 'transparent') + face(x, y, n, f, h) + '</g>'; }
      page.innerHTML = `<div class="round-chips">${[...'CDEFGAB'].map(n => `<button type="button" data-n="${n}" aria-pressed="${n === keep.note}">${n}</button>`).join('')}</div>${svg(370, top + q * 12 + 6, o)}<p class="note mid ic">${SPK}${t('tapNote')}</p>`;
      // only the notes that change are drawn again, not the whole neck
      const set = n => { hush(); const was = keep.note; keep.note = n; page.querySelectorAll('.tap').forEach(e => { const m = e.dataset.n; if (m !== was && m !== n) return; const c = e.firstElementChild, x = +c.getAttribute('cx'), y = +c.getAttribute('cy');
        while (c.nextSibling) c.nextSibling.remove(); c.insertAdjacentHTML('afterend', face(x, y, m, y > top ? 1 : 0, m === n)); });
        page.querySelectorAll('.round-chips button').forEach(b => b.setAttribute('aria-pressed', b.dataset.n === n)); };
      on('.round-chips button', e => set(e.dataset.n));
      on('.tap', e => { const m = e.dataset.m; if (e.dataset.n !== keep.note) set(e.dataset.n); pluck(+m, page.querySelector(`[data-m="${m}"]`)); });
    },
    capo() {
      const c = keep.capo, X = f => 20 + f * 40; let o = box(16, 22, 328, 104, 6, '#2f1f16');
      for (let f = 1; f <= 8; f++) o += line(X(f), 22, X(f), 126, EDGE, 2.6) + word(X(f) - 20, 146, f, 13, f === c ? BR : DIM);
      [3, 5, 7].forEach(f => { o += dot(X(f) - 20, 74, 5, EDGE); });
      for (let i = 0; i < 6; i++) o += line(16, 32 + i * 16.8, 344, 32 + i * 16.8, hue(5 - i), TH[5 - i] * .7);
      o += box(12, 18, 8, 112, 3, INK); if (c) o += box(X(c) - 17, 8, 14, 132, 7, BR) + box(X(c) - 17, 8, 14, 18, 7, '#a8701f');
      page.innerHTML = `<div class="panel">${svg(350, 156, o)}<p class="note mid">${t('capoTip')}</p></div><div class="round-chips eight" data-name="capo">${[0, 1, 2, 3, 4, 5, 6, 7].map(n => `<button type="button" data-n="${n}" aria-label="${n ? t('capoAt')[1](n) : t('capoAt')[0]}" aria-pressed="${n === c}">${n}</button>`).join('')}</div>
        <p class="say mid">${c ? t('capoAt')[1](c) + en('Fret ' + c) : t('capoAt')[0]}</p>
        <div class="table"><p><span>${t('shape')}</span><span></span><span>${t('sounds')}</span></p>${Object.keys(Y.CHORDS).map(k => `<button type="button" data-k="${k}"><b>${k}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"/></svg><b class="hi">${Y.moved(k, c)}</b>${SPK}</button>`).join('')}</div>`;
      on('.round-chips button', e => { keep.capo = +e.dataset.n; const y = root.scrollTop; hush(); render(false); root.scrollTop = y; });
      on('.table button', e => chime(e.dataset.k, keep.capo, e));
    },
    change() {
      const k = keep.kind, w = t('warn')[k];
      const S1 = `<path d="M8 74h84" stroke="${BRONZE}" stroke-width="4"/>`, peg = `<circle cx="50" cy="38" r="15" fill="#d9cdbd"/>`, turnA = d => `<path d="${d ? 'M28 52a27 27 0 1 1 44 0m-1-12 1 12 12-3' : 'M72 52a27 27 0 1 0-44 0m1-12-1 12-12-3'}" stroke="${BR}" stroke-width="4"/>`;
      const bridge = `<rect x="14" y="50" width="72" height="22" rx="5" fill="#2a1a12" stroke="#c98d52" stroke-width="2"/>`;
      const cut = `<g stroke="#d9cdbd" stroke-width="4"><path d="M36 20l24 40M64 20L40 60"/><circle cx="35" cy="66" r="8"/><circle cx="65" cy="66" r="8"/></g>`;
      const pics = { steel: [
        peg + turnA(false) + `<path d="M4 76q24-14 46 0t46 0" stroke="${BRONZE}" stroke-width="4"/>`,
        `<path d="M4 34h30M66 34q14-2 30 12" stroke="${BRONZE}" stroke-width="4"/>` + cut,
        bridge + `<path d="M50 58V28" stroke="${INK}" stroke-width="7"/><circle cx="50" cy="25" r="7" fill="${INK}"/><path d="M72 40V16m-8 8 8-8 8 8" stroke="${BR}" stroke-width="4"/>`,
        bridge + `<path d="M50 60V34Q50 20 70 18H96" stroke="${BRONZE}" stroke-width="4"/>` + dot(50, 62, 7, BR) + `<path d="M26 14v24m-8-8 8 8 8-8" stroke="${BR}" stroke-width="4"/>`,
        S1 + peg + `<path d="M34 34h32M34 42h32" stroke="${BRONZE}" stroke-width="4"/>` + turnA(true),
        `<path d="M6 62Q50 14 94 62" stroke="${BRONZE}" stroke-width="4"/><path d="M50 58V24m-9 9 9-9 9 9" stroke="${BR}" stroke-width="4" transform="translate(0 -12)"/>`,
        peg + `<path d="M4 38h30M66 38h12" stroke="${BRONZE}" stroke-width="4"/><path d="M80 24v28" stroke="#ff8459" stroke-width="4" stroke-dasharray="5 7"/>`], nylon: null };
      pics.nylon = [pics.steel[0], `<rect x="18" y="16" width="64" height="26" rx="3" fill="${INK}"/>` + bridge, bridge + `<path d="M4 61h92" stroke="${STEEL}" stroke-width="4"/><path d="M22 40h44m-9-9 9 9-9 9" stroke="${BR}" stroke-width="4" transform="translate(4 -10)"/>`,
        bridge + `<path d="M4 61h60q22 0 20-16T62 34q-16 0-14 14t16 12" stroke="${STEEL}" stroke-width="4"/>`, pics.steel[4], pics.steel[5], pics.steel[6]];
      page.innerHTML = seg([['steel', pair(t('steel'))], ['nylon', pair(t('nylon'))]], k, 'type') + `<p class="note mid">${t('which')[k]}${lang === 'zh' ? '' : ' '}${t('wood')}</p>` +
        `<div class="panel warn"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 4 2.8 20h18.4ZM12 10v4.5M12 17.4v.1"/></svg><p><b>${w[0]}</b><span>${w[1]}</span></p></div>` +
        t('steps')[k].map((s, i) => `<div class="panel row step"><i>${i + 1}</i>${svg(100, 84, pics[k][i])}<p><b>${s[0]}${en(s[2])}</b><span>${s[1]}</span></p></div>`).join('') + `<button class="btn main big" id="tune" type="button">${t('tune')}</button>`;
      pick('type', v => { keep.kind = v; render(false); });
      on('#tune', () => { if (solo) { setSolo(false); resume = true; } close(); });
    }
  };

  /* ---------- moving about: the phone's own back swipe works too ---------- */
  let here = null, resume = false;
  low.addEventListener('change', () => { if (here && here.p === 'strum') { hush(); render(false); } });
  function render(top = true) {
    const { p, arg } = here;
    $('learn-title').textContent = p === 'home' ? t('learn') : p === 'chord' ? '' : t(p)[0];
    if (p !== 'home' && p !== 'chord' && en(EN[p])) $('learn-title').insertAdjacentHTML('beforeend', en(EN[p]));
    $('learn-back').setAttribute('aria-label', t('back'));
    clearTimeout(ahead); dock.innerHTML = ''; root.dataset.p = p; draw[p](arg);
    // on wide screens the eight pages stay listed at the left
    toc.innerHTML = p === 'home' ? '' : `<div><button type="button" class="round" id="toc-back" aria-label="${t('back')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14.5 5 7.5 12l7 7"/></svg></button><b>${t('learn')}</b></div>` +
      ORDER.map((k, i) => `<button type="button" data-go="${k}" data-swap="1" ${k === (p === 'chord' ? 'chords' : p) ? 'aria-current="page"' : ''}><i>${i + 1}</i><span><b>${t(k)[0]}</b>${lang === 'zh' ? `<small lang="en">${EN[k]}</small>` : ''}</span></button>`).join('');
    on('#toc-back', () => history.back());
    const n = ORDER[ORDER.indexOf(p) + 1];
    if (ORDER.includes(p) && n) page.insertAdjacentHTML('beforeend', `<button type="button" class="next" data-go="${n}" data-swap="1"><span>${t('next')}</span><i>${ORDER.indexOf(n) + 1}</i><b>${t(n)[0]}</b><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m9.5 5 7 7-7 7"/></svg></button>`);
    on('[data-go]', e => { const s = { learn: { p: e.dataset.go, arg: e.dataset.arg, deep: here.deep + (e.dataset.swap ? 0 : 1) } }; history[e.dataset.swap ? 'replaceState' : 'pushState'](s, ''); show(s); });
    if (top) root.scrollTop = 0;
  }
  function show(s) {
    hush(); const was = here; here = (s && s.learn) || null;
    root.hidden = !here; body.classList.toggle('learning', !!here);
    if (here) { if (!was) { resume = mic.on || mic.want; if (mic.on) stopMic('start'); else stopTone(); mic.want = false; } render(); }
    else { page.innerHTML = dock.innerHTML = toc.innerHTML = ''; if (was) { $('book').focus({ preventScroll: true }); if (resume) startMic(); resume = false; } }
  }
  function open() { const s = { learn: { p: 'home', deep: 1 } }; history.pushState(s, ''); show(s); }
  function close() { history.go(-here.deep); }
  addEventListener('popstate', e => show(e.state));
  $('book').onclick = open;
  $('learn-back').onclick = () => history.back();
  if (history.state && history.state.learn) history.replaceState(null, '');       // a reload starts at the tuner
  return { hush, open, label: () => $('book').setAttribute('aria-label', t('learn')), TEXT, ORDER };
})();
Learn.label(); window.LearnReady = true;
