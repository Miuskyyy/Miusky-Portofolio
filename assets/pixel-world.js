/* PixelWorld v1 – reusable 16-bit night scenery (sky, moon, stars, clouds, trees, cats, ground, fossils, treasure).
   Usage: const w = PixelWorld.create({canvas, scale:3}); w.render(timeSec, scrollRatio 0..1);
   Edit CONFIG below to reuse on other sites. */
(function (g) {
  const PAL = ['#421107', '#f3cb48', '#f8edb1', '#884d14', '#cd8f19', '#f3cd13'];
  const SPR = {"sit": [".3.....22........", "343...3333.......", "0433333433.......", "0443334433.......", "0455155533.......", "0552215533.......", "0132231533.......", "0222222133.......", ".02222233........", "..000002.........", ".01555533........", ".04555433..20000.", ".05555533.3345440", "04450144303300000", "050501043333.....", "050202043333.....", ".0000000003......", ".2.......2......."], "play": ["....................33.", "...................3333", "...................0340", "...................2040", "...2.....2..........040", "..202...232.........050", "..040...0302........040", "..044000440000000000510", "..04555554045454545110.", "..0552215504545454500..", "..040220140455555510...", ".0022222210455555550...", "02102222230000034010...", "0330000004533.234010...", "0330..021502...2000....", ".00....0002............", ".22....222............."], "walkA": ["....................0.", "...................040", "...................040", "...................050", "...................050", "2222...22222.......040", "033333333302.......040", "33443334443322222..040", ".044154543230300322050", ".050220153034545400510", ".04022014344454545550.", ".0222222134545454550..", ".02222223455555555510.", "..000000455555555100..", "...015040000000340510.", "....050402....234010..", "...020202......202020.", "....000.........2000.."], "box": [".......000000.......", ".....0044444400.....", "...00443333334403...", "..0443303333303433..", ".040030403330400333.", "04444004400040044433", "04444440011004444433", ".004444440044444303.", "..0004444004444003..", "..0440000430000333..", "..0444444433333333..", "..3444444433333332..", "...33444443333332...", ".....3344433333.....", ".......334333.......", ".........22........."], "lie": ["..........200......", "...........203.....", "............22.....", ".2.....22..........", "333...2332.........", "0432223333.........", "04433344332222222..", "04555555300000000..", "015221553345454550.", "0002230333454545550", "0222222133401555050", ".022222344340551050", ".000000353340000550", ".01202153035414550.", "..000000000000000.."], "walkB": [".3.....32.............", "333...3332.........33.", "0432223433........2332", "0443334433........0440", "0451155533........0503", "0542245533........3432", "0402201433.........010", "0222222133.........040", ".022222000000000000550", "..0000044445545455510.", "....0555454454545500..", "....055555555555550...", "....055555555555550...", "....05400000000450....", "....02102....20220....", ".....002.......00.....", ".....22........22....."]};
  // colors order: outline, fur, cream, stripe, shade, fur2
  const CATS = [
    ['#1a1512', '#4a413a', '#9b9080', '#2a221d', '#352d27', '#544a42'],
    ['#4a3a2e', '#F6F1E7', '#FFFFFF', '#B8AC96', '#D6CCB9', '#EEE7DA'],
    PAL,
    ['#2a2724', '#8d928e', '#D9D4C8', '#565b58', '#6f7470', '#9aa09b'],
    ['#3a2418', '#F6F1E7', '#FFF8EC', '#4a3020', '#D9862D', '#F6F1E7'],
  ];
  const CONFIG = {
    sky: ['#1B1613', '#29201B', '#3B2A21', '#523728'],
    cream: '#F6F1E7', ochre: '#E09F3E', grass: ['#5B8C5A', '#74AB73', '#41683E'],
    leaf: ['#20351F', '#2E472D', '#476B45', '#5B8050'], bark: ['#24170F', '#765238', '#A17A4E'],
    soil: ['#3B281C', '#302219', '#29201A', '#211A17', '#191412'],
  };
  const el = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
  function rng(seed) { let v = seed >>> 0; return () => ((v = (v * 1664525 + 1013904223) >>> 0) / 4294967296); }
  function bake(rows, cols, flip) {
    const h = rows.length, w = rows[0].length, c = el(w, h), x = c.getContext('2d');
    rows.forEach((r, j) => [...r].forEach((ch, i) => {
      if (ch === '.') return; x.fillStyle = cols[+ch]; x.fillRect(flip ? w - 1 - i : i, j, 1, 1);
    }));
    return c;
  }
  const FR = CATS.map((cols) => { const o = {}; ['sit', 'play', 'walkA', 'walkB', 'lie'].forEach((k) => (o[k] = [bake(SPR[k], cols, 0), bake(SPR[k], cols, 1)])); return o; });
  const BOX = bake(SPR.box, PAL, 0);
  // Prop art: '.' empty, letters map to a per-prop palette
  function art(rows, pal) {
    const c = el(rows[0].length, rows.length), x = c.getContext('2d');
    rows.forEach((r, j) => [...r].forEach((ch, i) => { if (pal[ch]) { x.fillStyle = pal[ch]; x.fillRect(i, j, 1, 1); } }));
    return c;
  }
  const B = { o: '#171310', w: '#F6F1E7', s: '#D8CDB6', d: '#A99C82', g: '#E09F3E', y: '#F6D26B', r: '#D95D39', b: '#765238', n: '#4F3525', m: '#5B8C5A', p: '#8c6a9e', c: '#6ec6b8', k: '#3a2d25', t: '#9a9288', u: '#6b645d' };
  const PROPS = {
    chest: art(['..oooooooooo..', '.obbbbbbbbbbo.', 'obbnbbbbbbnbbo', 'obbnbbbbbbnbbo', 'oggggggggggggo', 'obbbbggggbbbbo', 'obbbbgoogbbbbo', 'obbnbbggbbnbbo', 'oobbbbbbbbbboo', '.oooooooooooo.'], B),
    coins: art(['...oooo...', '..oyyggo..', '.oyggggyo.', 'oggyoogggo', 'oyggggyggo', 'oooooooooo'], B),
    gem: art(['..oo..', '.occo.', 'occwco', '.occo.', '..oo..'], B),
    gemr: art(['..oo..', '.orro.', 'orrwro', '.orro.', '..oo..'], B),
    crystal: art(['....oo....', '...ocpo...', '..ocpwpo..', '.oocpppo..', '.ocpppppoo', 'oocppppppo', 'oppppppppo', '.oooooooo.'], B),
    femur: art(['oo.......oo..', 'owwoooooowwo..', 'owwwwwwwwwwwwo', 'oswwssssswwwo.', '.oo.......oo..'].map((r) => r.padEnd(14, '.')), B),
    skull: art(['....oooooooo....', '..ooswwwwwwso...', '.owwwwwwwwwwwo..', 'owwwwwwwwwwwwwoo', 'owoowwwwwwoowwwo', 'owoowwwwwwoowwso', 'oswwwwwwwwwwwwso', '.oswowowowowwso.', '..owowowowowoo..', '...oooooooooo...'], B),
    ribs: art(['....oo....', '..oowwoo..', '.owwoowwo.', 'owwo..owwo', 'owo....owo', 'owo.oo.owo', 'owo.ww.owo', '.oo.oo.oo.'], B),
    ammo: art(['...oooo...', '..odddso..', '.odwwwddo.', 'odwoooddso', 'odwodswdso', 'odwoddwdso', '.odwwddso.', '..oddsso..', '...oooo...'], B),
    trilo: art(['..oooooo..', '.odssssdo.', 'odsdsdsdso', 'odsdsdsdso', '.odsdsdso.', '..oooooo..'], B),
    shell: art(['..oooo..', '.owwwwo.', 'owsoosso', 'owsoosdo', '.odsssdo', '..oooo..'], B),
    ore: art(['..ooo...', '.oggto..', 'otuggtoo', 'otuuugto', '.ottuuoo', '..oooo..'], B),
    mush: art(['..oooo..', '.orrwro.', 'orwrrrwo', '.oowwoo.', '...owo..', '...ooo..'], B),
    key: art(['.oooo.....', 'oyggyo....', 'og..go....', 'oyggyoooooo', '.oooogggggo', '.....oooggo', '..........o'].map((r) => r.padEnd(11, '.')), B),
    z: art(['wwww', '..w.', '.w..', 'wwww'], { w: '#F6F1E7' }),
  };
  function disc(x, cx, cy, r, col) { x.fillStyle = col; for (let j = -r; j <= r; j++) { const hw = Math.floor(Math.sqrt(r * r - j * j) + 0.4); x.fillRect(cx - hw, cy + j, hw * 2 + 1, 1); } }
  // ---- Trees (baked once) ----
  function pine(h, seed) {
    const R = rng(seed), W = Math.floor(h * 0.62), c = el(W, h), x = c.getContext('2d'), cx = W >> 1, L = CONFIG.leaf, K = CONFIG.bark;
    const tw = Math.max(5, Math.floor(h * 0.07));
    x.fillStyle = K[0]; x.fillRect(cx - (tw >> 1) - 1, h * 0.45, tw + 2, h * 0.55);
    x.fillStyle = K[1]; x.fillRect(cx - (tw >> 1), h * 0.45, tw, h * 0.55);
    x.fillStyle = K[2]; x.fillRect(cx - (tw >> 1) + 1, h * 0.47, 1, h * 0.5);
    x.fillStyle = K[0]; x.fillRect(cx - tw, h - 4, tw * 2, 4); x.fillStyle = K[1]; x.fillRect(cx - tw + 1, h - 3, tw * 2 - 2, 3);
    const tiers = 6;
    for (let t = tiers - 1; t >= 0; t--) {
      const top = Math.floor(h * 0.02 + t * h * 0.12), th = Math.floor(h * 0.26), mw = Math.floor(W * 0.2 + t * (W * 0.28 / tiers) * 1.05);
      for (let r = 0; r < th; r++) {
        const hw = Math.floor((r / th) * mw) + 1 + (R() > 0.7 ? 1 : 0), y = top + r;
        x.fillStyle = L[0]; x.fillRect(cx - hw - 1, y, hw * 2 + 3, 1);
        x.fillStyle = L[1]; x.fillRect(cx - hw, y, hw * 2 + 1, 1);
        x.fillStyle = L[2]; x.fillRect(cx - hw, y, Math.max(1, Math.floor(hw * 0.8)), 1);
        if (r % 4 === 1) { x.fillStyle = L[3]; x.fillRect(cx - Math.floor(hw * 0.6), y, 2, 1); }
      }
    }
    return c;
  }
  function oak(h, seed) {
    const R = rng(seed), W = Math.floor(h * 0.95), c = el(W, h), x = c.getContext('2d'), cx = W >> 1, L = CONFIG.leaf, K = CONFIG.bark;
    const tw = Math.max(7, Math.floor(h * 0.1)), th = Math.floor(h * 0.5);
    x.fillStyle = K[0]; x.fillRect(cx - (tw >> 1) - 1, h - th, tw + 2, th);
    x.fillStyle = K[1]; x.fillRect(cx - (tw >> 1), h - th, tw, th);
    x.fillStyle = K[2]; x.fillRect(cx - (tw >> 1) + 1, h - th + 3, 2, th - 8);
    x.fillStyle = K[0]; x.fillRect(cx - tw, h - 5, tw * 2, 5); x.fillStyle = K[1]; x.fillRect(cx - tw + 1, h - 4, tw * 2 - 2, 4);
    x.fillStyle = K[1]; x.fillRect(cx - tw - 3, h - th * 0.7, tw, 3); x.fillRect(cx + 2, h - th * 0.8, tw + 3, 3);
    const blobs = [];
    for (let i = 0; i < 9; i++) blobs.push([cx + (R() - 0.5) * W * 0.55, h * 0.3 + (R() - 0.5) * h * 0.2, h * (0.15 + R() * 0.08)]);
    blobs.push([cx, h * 0.28, h * 0.25]);
    [[L[0], 1], [L[1], 0], [L[2], -3]].forEach(([col, d], k) => blobs.forEach(([bx, by, r]) => disc(x, Math.round(bx + (k === 2 ? -3 : 0)), Math.round(by + (k === 2 ? -3 : 0)), Math.round(r + d), col)));
    x.fillStyle = L[3]; for (let i = 0; i < 40; i++) x.fillRect(Math.floor(R() * W * 0.8 + W * 0.1), Math.floor(h * 0.1 + R() * h * 0.3), 2, 1);
    return c;
  }
  function create(opt) {
    const cv = opt.canvas, ctx = cv.getContext('2d');
    let S = opt.scale || 3; // square pixels always: no stretching on phones
    let W = 320, H = 180, docH = 0, lastDoc = -9;
    // 100lvh ignores the mobile address-bar show/hide, so the scene never resizes or jumps while scrolling
    const probe = document.createElement('div');
    probe.style.cssText = 'position:fixed;left:0;top:0;width:0;height:100lvh;visibility:hidden;pointer-events:none';
    document.documentElement.appendChild(probe);
    const vh = () => Math.max(probe.offsetHeight || 0, innerHeight);
    const R = rng(0x4D495553);
    const trees = [];
    for (let i = 0; i < 14; i++) {
      const back = i % 2 === 0, h = back ? 70 + Math.floor(R() * 25) : 100 + Math.floor(R() * 50), type = R() > 0.45 ? 'pine' : 'oak';
      trees.push({ rx: 0.02 + (i / 14) * 0.96 + (R() - 0.5) * 0.03, back, img: (type === 'pine' ? pine : oak)(h, 100 + i * 7) });
    }
    const stars = Array.from({ length: 70 }, (_, i) => ({ rx: R(), ry: R() * 0.85, big: i % 7 === 0, ph: R() * 6.28 }));
    const clouds = [[0.1, 0.12, 42, 0.012, 0.8], [0.5, 0.2, 56, 0.008, 0.6], [0.8, 0.09, 36, 0.016, 0.9], [0.3, 0.28, 30, 0.01, 0.5], [0.65, 0.34, 44, 0.007, 0.5]];
    const flora = Array.from({ length: 60 }, () => ({ rx: R(), t: R() > 0.8 ? 2 : R() > 0.35 ? 1 : 0, s: R() > 0.5 }));
    const types = {
      a: ['mush', 'shell', 'ore'], b: ['trilo', 'ammo', 'femur', 'ribs', 'shell'], c: ['skull', 'ribs', 'femur', 'ammo', 'trilo'], d: ['chest', 'coins', 'gem', 'gemr', 'crystal', 'key', 'ore'], e: ['crystal', 'chest', 'gem', 'gemr', 'coins', 'skull'],
    };
    const props = [];
    for (let i = 0; i < 26; i++) {
      let rx, df, n = 0;
      do { rx = 0.04 + R() * 0.92; df = 0.03 + R() * 0.94; n++; } while (n < 30 && props.some((p) => Math.abs(p.rx - rx) < 0.16 && Math.abs(p.df - df) < 0.1));
      const pool = df < 0.2 ? types.a : df < 0.45 ? types.b : df < 0.65 ? types.c : df < 0.85 ? types.d : types.e;
      props.push({ rx, df, k: pool[Math.floor(R() * pool.length)], sc: R() > 0.5 ? 3 : 2, fl: R() > 0.5 });
    }
    const CS = 2; // cat/sprite size multiplier (integer keeps pixels crisp)
    const actions = [0.14, 0.32, 0.52, 0.7, 0.88];
    function resize() {
      const nS = innerWidth < 640 ? 2 : (opt.scale || 3), nW = Math.max(1, Math.ceil(innerWidth / nS)), nH = Math.max(1, Math.ceil(vh() / nS));
      if (nS === S && nW === W && nH === H && cv.width === W) return;
      S = nS; W = nW; H = nH; cv.width = W; cv.height = H; ctx.imageSmoothingEnabled = false;
      cv.style.cssText += ';position:fixed;left:0;top:0;right:auto;bottom:auto;width:' + W * S + 'px;height:' + H * S + 'px';
    }
    addEventListener('resize', resize); resize();
    const px = (c, x, y, flip, sc) => { sc = sc || 1; ctx.save(); ctx.translate(Math.round(x), Math.round(y)); if (flip) ctx.scale(-1, 1); ctx.drawImage(c, -(c.width * sc >> 1), -c.height * sc, c.width * sc, c.height * sc); ctx.restore(); };
    // Piko-style walking cat (4-frame cycle, faces left). Colors: fur, stripe, cream, far-leg, collar, eye base, highlight
    const PK = [
      { f: '#3a332d', s: '#241e1a', c: '#8f8576', d: '#2b2521', k: '#D95D39', e: '#E09F3E', h: '#161412', i: '#8f8576' },
      { f: '#F6F1E7', s: '#D6CCB9', c: '#FFFFFF', d: '#DDD4C3', k: '#5B8C5A', e: '#161412', h: '#F6F1E7', i: '#E8B9A8' },
      { f: '#E67E22', s: '#9C421A', c: '#F6F1E7', d: '#C9651B', k: '#5B8C5A', e: '#161412', h: '#F6F1E7', i: '#F6F1E7' },
      { f: '#8d928e', s: '#565b58', c: '#D9D4C8', d: '#777C78', k: '#E09F3E', e: '#161412', h: '#F6F1E7', i: '#D9D4C8' },
      { f: '#F6F1E7', s: '#D9862D', c: '#FFFFFF', d: '#E4DACA', k: '#D95D39', e: '#161412', h: '#F6F1E7', i: '#E8B9A8' },
    ];
    const mk = (W, H, flip, fn) => { const c = el(W, H), x = c.getContext('2d'); fn((a, b, w, h, col) => { x.fillStyle = col; x.fillRect(flip ? W - a - w : a, b, w, h); }); return c; };
    // Piko's exact face, used by EVERY pose so the cats stay consistent
    function head(r0, ox, oy, P, closed) {
      const r = (a, b, w, h, col) => r0(a + ox, b + oy, w, h, col);
      r(3, 2, 2, 3, P.s); r(11, 2, 2, 3, P.s); r(4, 3, 1, 2, P.i); r(11, 3, 1, 2, P.i);
      r(2, 5, 12, 7, P.f); r(7, 5, 2, 2, P.s); r(4, 5, 1, 2, P.s); r(11, 5, 1, 2, P.s); r(2, 8, 2, 1, P.s); r(12, 8, 2, 1, P.s);
      r(4, 9, 8, 3, P.c);
      if (closed) { r(4, 8, 2, 1, '#161412'); r(10, 8, 2, 1, '#161412'); }
      else { r(4, 7, 2, 2, P.e); r(10, 7, 2, 2, P.e); r(4, 7, 1, 1, P.h); r(10, 7, 1, 1, P.h); if (P.e !== '#161412') { r(5, 7, 1, 2, '#161412'); r(11, 7, 1, 2, '#161412'); } }
      r(7, 9, 2, 1, '#D95D39'); r(6, 10, 1, 1, '#161412'); r(9, 10, 1, 1, '#161412'); r(7, 11, 2, 1, '#161412');
      r(0, 8, 2, 1, '#F6F1E7'); r(0, 10, 2, 1, '#F6F1E7'); r(14, 8, 2, 1, '#F6F1E7'); r(14, 10, 2, 1, '#F6F1E7');
      r(3, 12, 10, 1, P.k); r(7, 12, 2, 2, '#E09F3E');
    }
    function pikoWalk(P, fr, flip, o) {
      o = o || {};
      return mk(34, 23, flip, (r) => {
        const sw = [-1, 0, 1, 0][fr % 4], sw2 = [1, 0, -1, 0][fr % 4], tail = [0, 1, 0, -1][fr % 4];
        const leg = (lx, dx, col) => { const l = dx === 0 ? 1 : 0; r(lx + dx, 18, 2, 5 - l, col); r(lx + dx, 22 - l, 2, 1, P.c); };
        leg(23, sw2, P.d); leg(12, sw, P.d);
        r(27, 12, 2, 4, P.f); r(28 + tail, 8, 2, 4, P.s); r(29 + tail, 4, 2, 5, P.f); r(29 + tail, 4, 2, 1, P.s);
        r(8, 10, 21, 9, P.f); r(12, 10, 1, 4, P.s); r(16, 10, 1, 4, P.s); r(20, 10, 1, 4, P.s); r(24, 10, 1, 4, P.s);
        r(10, 17, 17, 2, P.c); r(26, 14, 2, 1, P.s);
        leg(25, sw, P.f); leg(14, sw2, P.f);
        if (o.ball !== undefined) { const bx = 3 + o.ball * 2; r(bx, 19, 4, 4, '#D95D39'); r(bx + 1, 20, 1, 1, '#F6F1E7'); r(bx + 3, 22, 4, 1, '#F6F1E7'); }
        head(r, 0, o.oy || 0, P, false);
      });
    }
    function pikoSit(P, fr, flip) {
      return mk(20, 22, flip, (r) => {
        r(4, 13, 12, 9, P.f); r(7, 14, 6, 6, P.c);
        r(4, 15, 2, 1, P.s); r(4, 18, 2, 1, P.s); r(14, 15, 2, 1, P.s); r(14, 18, 2, 1, P.s);
        r(5, 21, 3, 1, P.c); r(12, 21, 3, 1, P.c);
        if (fr % 2 === 0) { r(16, 18, 3, 2, P.f); r(18, 14, 2, 5, P.s); r(18, 13, 2, 1, P.f); }
        else { r(16, 19, 4, 2, P.f); r(19, 16, 1, 4, P.s); }
        head(r, 2, 0, P, fr === 2);
      });
    }
    function pikoLie(P, fr, flip) {
      return mk(34, 18, flip, (r) => {
        const up = fr % 2;
        r(8, 11 - up, 22, 7 + up, P.f); [13, 17, 21, 25].forEach((v) => r(v, 11 - up, 1, 3, P.s));
        r(29, 15, 4, 3, P.f); r(32, 12, 2, 4, P.s); r(14, 17, 3, 1, P.c);
        head(r, 0, 4, P, true);
      });
    }
    const WALK = PK.map((P) => [0, 1].map((fl) => [0, 1, 2, 3].map((fr) => pikoWalk(P, fr, fl))));
    const SIT = PK.map((P) => [0, 1].map((fl) => [0, 1, 2].map((fr) => pikoSit(P, fr, fl))));
    const LIE = PK.map((P) => [0, 1].map((fl) => [0, 1].map((fr) => pikoLie(P, fr, fl))));
    const PLAY = PK.map((P) => [0, 1].map((fl) => [0, 1].map((fr) => pikoWalk(P, 1 + fr * 0, fl, { ball: fr, oy: fr }))));
    const padded = (c) => { const o = el(34, 23); o.getContext('2d').drawImage(c, (34 - c.width) >> 1, 23 - c.height); return o; };
    const URLS = {};
    const url = (k, c) => URLS[k] || (URLS[k] = padded(c).toDataURL());
    function drawCat(i, t, gl) {
      const P = 40 + i * 3, st = i * 8; let e = (t - st) % P; if (e < 0) e += P;
      const dur = 38, ph = e / dur; if (ph > 1) return;
      const dir = i % 2 ? -1 : 1, stopX = actions[i] * W, edge = dir > 0 ? -44 : W + 44, T = [0.3, 0.36, 0.5, 0.58, 0.82, 1], f = FR[i], flip = dir > 0 ? 1 : 0;
      let x, k = 'walkA', fr = null, oy = 0;
      const wk = Math.floor(t * 5) % 2 ? 'walkB' : 'walkA';
      if (ph < T[0]) { x = edge + (stopX - edge) * (ph / T[0]); k = wk; }
      else if (ph < T[1]) { x = stopX; k = 'sit'; }
      else if (ph < T[2]) { x = stopX; k = 'play'; }
      else if (ph < T[3] && i === 4) { x = stopX; k = 'peek'; }
      else if (ph < T[4]) { x = stopX; k = 'lie'; }
      else { x = stopX + ((dir > 0 ? W + 44 : -44) - stopX) * ((ph - T[4]) / (1 - T[4])); k = wk; }
      
      if (k === 'peek') { px(SIT[i][flip][0], x, gl + 1, 0, 2); px(BOX, x, gl + 1, 0, CS); return; }
      if (k.startsWith('walk')) px(WALK[i][flip][Math.floor(t * 8) % 4], x, gl, 0, 1);
      else if (k === 'sit') px(SIT[i][flip][t % 4 < 0.15 ? 2 : Math.floor(t * 2) % 2], x, gl, 0, 1);
      else if (k === 'play') px(PLAY[i][flip][Math.floor(t * 3) % 2], x, gl, 0, 1);
      else px(LIE[i][flip][Math.floor(t * 1.2) % 2], x, gl, 0, 1);
      if (k === 'lie') { for (let z = 0; z < 3; z++) { const q = (t * 0.6 + z / 3) % 1; ctx.globalAlpha = 1 - q; px(PROPS.z, x + (dir > 0 ? 10 : -10) + q * 8, gl - 22 - q * 16, 0, 1); } ctx.globalAlpha = 1; }
    }
    function render(t, scrollY) {
      if (t - lastDoc > 0.5) { docH = Math.max(document.documentElement.scrollHeight, innerHeight * 2); lastDoc = t; }
      const total = Math.max(H * 2.6, Math.floor(docH / (S * 1.45))), cam = Math.floor(scrollY / (S * 1.45)), gy = Math.floor(H * 0.72), sg = gy - cam;
      if (sg > 0) {
        CONFIG.sky.forEach((c, i) => { const a = Math.floor((gy * i) / 4 - cam), b = i === 3 ? sg : Math.floor((gy * (i + 1)) / 4 - cam); if (b > 0 && a < H) { ctx.fillStyle = c; ctx.fillRect(0, Math.max(0, a), W, Math.min(H, b) - Math.max(0, a)); } });
        stars.forEach((s) => { const tw = Math.sin(t * 2 + s.ph), sx = Math.floor(s.rx * W), sy = Math.floor(s.ry * gy - cam * 0.7); if (tw > -0.4 && sy >= 0 && sy < sg - 10) { ctx.fillStyle = tw > 0.4 ? CONFIG.cream : CONFIG.ochre; ctx.fillRect(sx, sy, 1, 1); if (s.big && tw > 0.2) { ctx.fillRect(sx - 1, sy, 3, 1); ctx.fillRect(sx, sy - 1, 1, 3); } } });
        const mx = Math.floor(W * 0.8), my = Math.floor(gy * 0.2 - cam * 0.65);
        if (my > -40 && my < H) { ctx.globalAlpha = 0.1; disc(ctx, mx, my, 24, CONFIG.ochre); disc(ctx, mx, my, 18, CONFIG.ochre); ctx.globalAlpha = 1; disc(ctx, mx, my, 13, CONFIG.cream); disc(ctx, mx + 6, my - 3, 11, CONFIG.sky[1]); ctx.fillStyle = '#E4D9C4'; ctx.fillRect(mx - 8, my + 2, 3, 3); ctx.fillRect(mx - 5, my - 6, 2, 2); }
        clouds.forEach((c) => { const cx = Math.floor(((c[0] + t * c[3]) % 1.25) * W - 30), cy = Math.floor(c[1] * gy - cam * c[4]); if (cy > -14 && cy < sg - 8) { const w = c[2]; ctx.fillStyle = '#573D2E'; ctx.fillRect(cx + 4, cy + 3, w - 8, 6); ctx.fillRect(cx, cy + 6, w, 5); ctx.fillStyle = '#755340'; ctx.fillRect(cx + 8, cy, w - 18, 4); ctx.fillRect(cx + 3, cy + 3, w - 8, 4); ctx.fillStyle = '#8a6650'; ctx.fillRect(cx + 12, cy, w - 28, 1); } });
        [['#221B17', 0.025, 14, 0.04, 18], ['#2A211B', 0.03, 10, 0.07, 10]].forEach(([col, f1, a, f2, base]) => { ctx.fillStyle = col; for (let x = 0; x < W; x += 2) { const r = Math.sin(x * f1 + base) * a + Math.cos(x * f2) * 5 + base; const top = Math.floor(sg - r); ctx.fillRect(x, top, 2, sg - top); } });
                trees.filter((q) => q.back).forEach((q) => { ctx.globalAlpha = 0.6; px(q.img, q.rx * W, sg + 1); }); ctx.globalAlpha = 1;
        ctx.fillStyle = CONFIG.grass[1]; ctx.fillRect(0, sg - 1, W, 1);
        trees.filter((q) => !q.back).forEach((q) => px(q.img, q.rx * W, sg + 2));
        px(BOX, actions[4] * W, sg + 1, 0, CS);
        flora.forEach((f, i) => { const x = Math.floor(f.rx * W), y = sg; if (f.t === 2) { ctx.fillStyle = CONFIG.grass[2]; ctx.fillRect(x, y - 3, 1, 3); ctx.fillStyle = i % 2 ? CONFIG.ochre : CONFIG.cream; ctx.fillRect(x - 1, y - 4, 3, 1); ctx.fillRect(x, y - 5, 1, 3); } else if (f.t === 1) { ctx.fillStyle = f.s ? CONFIG.grass[2] : CONFIG.grass[1]; ctx.fillRect(x, y - 3, 1, 3); ctx.fillRect(x + 2, y - 4, 1, 4); ctx.fillRect(x + 3, y - 2, 1, 2); } else { ctx.fillStyle = '#66503A'; ctx.fillRect(x, y - 2, 3, 2); } });
        for (let i = 0; i < 5; i++) drawCat(i, t, sg + 3);
      }
      const span = Math.max(1, total - gy);
      const bands = [[0, 10, CONFIG.grass[0]], [10, span * 0.18, CONFIG.soil[0]], [span * 0.18, span * 0.43, CONFIG.soil[1]], [span * 0.43, span * 0.72, CONFIG.soil[2]], [span * 0.72, span * 0.91, CONFIG.soil[3]], [span * 0.91, total + 300, CONFIG.soil[4]]];
      bands.forEach(([a, b, col], i) => { const y0 = Math.floor(gy + a - cam), y1 = Math.floor(gy + b - cam); if (y1 > 0 && y0 < H) { ctx.fillStyle = col; ctx.fillRect(0, Math.max(0, y0), W, Math.min(H, y1) - Math.max(0, y0)); ctx.fillStyle = i === 0 ? CONFIG.grass[1] : col === CONFIG.soil[0] ? '#4a3425' : col; if (y0 > -4 && y0 < H + 4) for (let x = 0; x < W; x += 4) ctx.fillRect(x, y0 + (((x * 7 + i * 13) % 3) - 1), 4, 2); } });
      const us = Math.max(180, total - (gy + 16));
      props.forEach((p) => { const y = Math.floor(gy + 16 + p.df * us - cam); if (y > -20 && y < H + 20) { const im = PROPS[p.k]; px(im, p.rx * W, y + im.height * p.sc, p.fl, p.sc); if ((p.k === 'chest' || p.k === 'gem' || p.k === 'gemr' || p.k === 'coins') && Math.sin(t * 3 + p.rx * 40) > 0.85) { ctx.fillStyle = CONFIG.cream; const sx = Math.round(p.rx * W) + 3, sy = y - 2; ctx.fillRect(sx, sy, 1, 1); ctx.fillRect(sx - 1, sy, 3, 1); ctx.fillRect(sx, sy - 1, 1, 3); } } });
    }
    return { render, resize, walk: (n, fr) => url('w' + n + fr, WALK[n][0][fr]), sit: (n, fr) => url('s' + n + fr, SIT[n][0][fr]), vh: () => vh(), cat: (n, k, f) => FR[n][k][f ? 1 : 0].toDataURL() };
  }
  g.PixelWorld = { create };
})(window);
