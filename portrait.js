/* portrait.js: the living ASCII portrait (red scarf), played after the "Our Date" ticket, before the bloom finale.
   Loaded after extras.js. The photo lives in portrait-photo.js (loaded only when needed). */
(function(){
if(typeof FLOW === 'undefined' || typeof nextStep === 'undefined'){ console.error('portrait.js: main page not found'); return; }

const fl = document.createElement('link'); fl.rel = 'stylesheet';
fl.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@1,500;1,600&family=Dancing+Script:wght@600&display=swap';
document.head.appendChild(fl);
const st = document.createElement('style'); st.textContent = "\n#xpo{position:fixed;inset:0;z-index:90;display:none;background:#0b0b0c;touch-action:none;overflow:hidden;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none;-webkit-tap-highlight-color:transparent}\n#xpo.on{display:block}\nhtml.xpo-on .stage,html.xpo-on .heart-particle,html.xpo-on .burst-heart{visibility:hidden}\nhtml.xpo-on #bg{display:none}\n#xpo canvas{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}\n#xpo #xhint{position:absolute;left:0;right:0;top:calc(12px + env(safe-area-inset-top,0px));text-align:center;font:11px/1.2 ui-monospace,Menlo,Consolas,monospace;color:#8a8a90;letter-spacing:.14em;padding:0 12px;text-transform:uppercase;transition:opacity 1.4s;pointer-events:none;z-index:3}\n@media (max-width:600px){#xpo #xhint{font-size:9.5px;letter-spacing:.06em}}\n#xpo #xq{position:absolute;inset:0;z-index:2;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:calc(24px + env(safe-area-inset-top,0px)) 7vw calc(130px + env(safe-area-inset-bottom,0px));box-sizing:border-box;text-align:center}\n#xpo #xq.instant,#xpo #xq.instant *{transition:none !important;animation:none !important}\n#xpo .moon{width:clamp(64px,13vmin,120px);aspect-ratio:1;border-radius:50%;margin-bottom:clamp(14px,4vh,40px);background:radial-gradient(circle at 36% 34%,#fffdf0 0%,#ffeeb8 48%,#e9c873 100%);box-shadow:0 0 36px 8px rgba(255,236,170,.38),0 0 120px 40px rgba(255,170,200,.16);opacity:0;transform:translateY(44px) scale(.7);transition:opacity 1.6s ease,transform 2.1s cubic-bezier(.2,.7,.2,1)}\n#xpo #xq.show .moon{opacity:1;transform:none;animation:xpulse 4.5s ease-in-out 2.1s infinite}\n@keyframes xpulse{0%,100%{box-shadow:0 0 36px 8px rgba(255,236,170,.38),0 0 120px 40px rgba(255,170,200,.16)}50%{box-shadow:0 0 52px 14px rgba(255,236,170,.55),0 0 150px 56px rgba(255,170,200,.24)}}\n#xpo .ln{margin:.12em 0;font-family:'Cormorant Garamond',Georgia,'Times New Roman',serif;font-style:italic;font-weight:600;font-size:clamp(26px,min(6.4vw,7vh),62px);line-height:1.2;color:#fdf1f4;text-shadow:0 2px 18px rgba(0,0,0,.85),0 0 2px rgba(0,0,0,.6);text-wrap:balance}\n#xpo .w{display:inline-block;opacity:0;transform:translateY(18px) scale(.96);filter:blur(9px);transition:opacity 1.2s ease,transform 1.3s cubic-bezier(.2,.7,.2,1),filter 1.2s ease;transition-delay:calc(var(--i) * 1s + 0.7s)}\n#xpo #xq.show .w{opacity:1;transform:none;filter:blur(0)}\n#xpo .gold{color:#ffe7a1}\n#xpo .pink{color:#ffb3c6}\n#xpo #xq.show .gold{animation:xgold 3.4s ease-in-out 3.5s infinite}\n#xpo #xq.show .pink{animation:xpink 3.4s ease-in-out 4.5s infinite}\n@keyframes xgold{0%,100%{text-shadow:0 2px 18px rgba(0,0,0,.85),0 0 10px rgba(255,226,140,.15)}50%{text-shadow:0 2px 18px rgba(0,0,0,.85),0 0 24px rgba(255,226,140,.85)}}\n@keyframes xpink{0%,100%{text-shadow:0 2px 18px rgba(0,0,0,.85),0 0 10px rgba(255,150,185,.15)}50%{text-shadow:0 2px 18px rgba(0,0,0,.85),0 0 24px rgba(255,150,185,.85)}}\n#xpo .sig{margin-top:clamp(16px,4.5vh,44px);font-family:'Dancing Script','Segoe Script',cursive;font-weight:600;font-size:clamp(17px,3vmin,26px);color:#ffc9d6;letter-spacing:.03em;text-shadow:0 2px 14px rgba(0,0,0,.85);opacity:0;transform:translateY(10px);transition:opacity 1.8s ease,transform 1.8s ease}\n#xpo #xq.show .sig{opacity:.95;transform:none;transition-delay:var(--sd)}\n#xpo #xbar{position:absolute;z-index:4;left:50%;bottom:calc(24px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:12px;opacity:0;pointer-events:none;transition:opacity 1.4s ease}\n#xpo #xbar.on{opacity:1;pointer-events:auto}\n#xpo #xfinal{box-sizing:border-box;padding:11px 20px;font:800 13px 'Trebuchet MS','Segoe UI',sans-serif;letter-spacing:1px;text-transform:uppercase;color:var(--red,#e23b4e);background:#fff8f4;border:3px dashed var(--coral,#d97b73);border-radius:8px;box-shadow:0 4px 0 rgba(217,123,115,.4);cursor:pointer;touch-action:manipulation;white-space:nowrap}\n#xpo #xfinal:active{transform:translateY(2px)}\n#xpo #xagain{box-sizing:border-box;padding:8px 14px;font:700 11px 'Trebuchet MS','Segoe UI',sans-serif;letter-spacing:1.5px;text-transform:uppercase;color:#ffc9d6;background:rgba(11,11,12,.6);border:1px dashed rgba(255,201,214,.65);border-radius:8px;cursor:pointer;touch-action:manipulation;white-space:nowrap}\n#xpo #xagain:active{transform:translateY(1px)}\n@media (max-height:480px){#xpo #xbar{left:auto;right:14px;bottom:calc(14px + env(safe-area-inset-bottom,0px));transform:none;flex-direction:row-reverse;gap:10px}#xpo #xfinal{padding:8px 14px;font-size:12px}#xpo #xq{padding-bottom:24px}}\n"; document.head.appendChild(st);
const ov = document.createElement('div'); ov.id = 'xpo';
ov.innerHTML = '<canvas></canvas><div id="xq"><div class="moon"></div><div id="xqtext"></div><div class="sig" id="xsig">&mdash; from 1625 meters away</div></div>' +
  '<div id="xhint">move to touch &middot; tap to scatter &middot; double-tap to replay</div>' +
  '<div id="xbar"><button id="xfinal" type="button">my final message to you \u2665</button><button id="xagain" type="button">\u21bb see the picture again</button></div>';
document.body.appendChild(ov);

/* ---------- the portrait engine (scoped) ---------- */

  // ---------- settings you can tweak ----------
  const FONT_DESKTOP = 5.5;    // smaller = finer picture (heavier on weak phones)
  const FONT_MOBILE  = 4.2;    // the whole picture is shown, so on a phone it is smaller: finer letters keep the detail
  const MAX_CELLS    = 60000;  // safety cap so big screens stay smooth
  const MAX_CELLS_MOBILE = 26000;
  const REPEL_RADIUS = 85;     // mouse / finger push area (px)
  const REPEL_POWER  = 3.2;
  const GAMMA        = 0.6;    // higher = darker mid-tones
  const LOCAL        = 0.35;   // detail boost (0 = off)
  const BUILD_TIME   = 1.6;    // the picture is fully built about 3 seconds after the start (bigger = slower)
  const DISSOLVE_AT  = 6;      // seconds after the start when the picture starts to drift away (build ~3s + hold 3s)
  const DISSOLVE_TIME = 2.0;   // seconds the picture takes to dissolve completely
  const QUOTE_AT     = DISSOLVE_AT + 1.3;   // when the quote scene begins (the picture is almost gone by then)
  const FRAME_ASPECT = 9 / 16;   // the picture is cropped to this shape (9:16, like a phone screen)
  const CROP_FOCUS_X = 0.555;    // which part of a wide photo stays in the frame: 0 = left edge, 0.5 = middle, 1 = right edge
  const LEVELS       = 10;     // colour steps per channel
  // --------------------------------------------

  const QUOTE = [
    [['Your'], ['Mother'], ['was'], ['right.']],
    [['You'], ['are'], ['precious'], ['like'], ['Moon.', 'gold']],
    [['Only one', 'pink'], ['in the'], ['entire'], ['universe.']]
  ];

  let ON = false, SD = 9;
  const cv = ov.querySelector('canvas');
  const ctx = cv.getContext('2d', { alpha: false });
  const hint = ov.querySelector('#xhint'), fb = ov.querySelector('#xfinal'), rb = ov.querySelector('#xagain'), bar = ov.querySelector('#xbar');
  const q = ov.querySelector('#xq');
  const sig = ov.querySelector('#xsig');
  const dpr = Math.min(window.devicePixelRatio || 1, innerWidth < 600 ? 1.5 : 2);
  const RAMP = ['.', ',', ':', ';', '-', '=', '+', '*', 'x', '#', '%', '@'];
  const NR = RAMP.length;
  const ACOLS = 120;

  // ---------- build the quote text ----------
  (function () {
    const box = ov.querySelector('#xqtext');
    let n = 0;
    QUOTE.forEach((line, li) => {
      const p = document.createElement('p');
      p.className = 'ln';
      line.forEach(([txt, cls]) => {
        const s = document.createElement('span');
        s.className = 'w' + (cls ? ' ' + cls : '');
        s.textContent = txt;
        s.style.setProperty('--i', (n * 0.2 + li * 0.35).toFixed(2));
        p.appendChild(s);
        p.appendChild(document.createTextNode(' '));
        n++;
      });
      box.appendChild(p);
    });
    SD = 0.7 + n * 0.2 + QUOTE.length * 0.35 + 0.6; sig.style.setProperty('--sd', SD.toFixed(2) + 's');
  })();

  let quoteOn = false, quoteT = 0, qp = 0;
  let dissolving = false, dsT = 0, pa = 1, bgGrad = null;
  function hideQuote() {
    q.classList.add('instant');
    q.classList.remove('show');
    void q.offsetWidth;
    q.classList.remove('instant');
  }

  // ---------- state ----------
  let W, H, cw, ch, tw, th, atlas, stat, sctx, settled = false, lastAct = 0, maxDL = 5, QL = ((navigator.hardwareConcurrency || 8) <= 4 || (navigator.deviceMemory || 8) <= 3) ? 1 : 0, ema = 16, imgTop = 0, imgH = 1;
  const QMUL = [1, 0.65, 0.45];
  let N = 0, X, Y, VX, VY, HX, HY, DL, CI, CU, TILE;
  let t0 = performance.now(), last = t0;
  let mx = -9999, my = -9999;
  let stars = [], petals = [];

  const img = new Image();

  function boxBlur(src, w, h, r) {
    const tmp = new Float32Array(src.length), out = new Float32Array(src.length);
    for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
      let s = 0, n = 0;
      for (let k = -r; k <= r; k++) { const xx = x + k; if (xx >= 0 && xx < w) { s += src[y * w + xx]; n++; } }
      tmp[y * w + x] = s / n;
    }
    for (let x = 0; x < w; x++) for (let y = 0; y < h; y++) {
      let s = 0, n = 0;
      for (let k = -r; k <= r; k++) { const yy = y + k; if (yy >= 0 && yy < h) { s += tmp[yy * w + x]; n++; } }
      out[y * w + x] = s / n;
    }
    return out;
  }

  function makeAtlas(fs, colors) {
    tw = Math.ceil(fs * 0.6 * dpr);
    th = Math.ceil(fs * dpr);
    const tiles = colors.length * NR;
    atlas = document.createElement('canvas');
    atlas.width = ACOLS * tw;
    atlas.height = Math.ceil(tiles / ACOLS) * th;
    const a = atlas.getContext('2d');
    a.font = 'bold ' + Math.round(fs * dpr) + 'px ui-monospace, Menlo, Consolas, "Courier New", monospace';
    a.textAlign = 'center';
    a.textBaseline = 'middle';
    for (let u = 0; u < colors.length; u++) {
      a.fillStyle = colors[u];
      for (let c = 0; c < NR; c++) {
        const tile = u * NR + c;
        a.fillText(RAMP[c], (tile % ACOLS) * tw + tw / 2, Math.floor(tile / ACOLS) * th + th / 2 + th * 0.05);
      }
    }
  }

  function build() {
    W = innerWidth; H = innerHeight;
    cv.width = Math.round(W * dpr);
    cv.height = Math.round(H * dpr);
    ctx.imageSmoothingEnabled = false;
    stat = document.createElement('canvas'); stat.width = cv.width; stat.height = cv.height;
    sctx = stat.getContext('2d', { alpha: false }); sctx.imageSmoothingEnabled = false; settled = false;

    // the WHOLE picture is shown, fitted to the screen (phone, tablet or laptop)
    const iw = img.naturalWidth, ih = img.naturalHeight;
    // crop the photo to a 9:16 frame (like a phone screen), then fit that frame to the screen
    let sw, sh, sx, sy;
    if (iw / ih > FRAME_ASPECT) { sh = ih; sw = ih * FRAME_ASPECT; sy = 0; sx = Math.min(iw - sw, Math.max(0, iw * CROP_FOCUS_X - sw / 2)); }
    else { sw = iw; sh = iw / FRAME_ASPECT; sx = 0; sy = (ih - sh) / 2; }
    const scale = Math.min(W / sw, H / sh) * 0.96;
    const dispW = sw * scale, dispH = sh * scale;

    let fs = W < 600 ? FONT_MOBILE : FONT_DESKTOP;
    fs = Math.max(fs / Math.sqrt(QMUL[QL]), Math.sqrt((dispW * dispH) / (0.6 * ((W < 600 ? MAX_CELLS_MOBILE : MAX_CELLS) * QMUL[QL]))));
    cw = fs * 0.6; ch = fs;

    const cols = Math.floor(dispW / cw), rows = Math.floor(dispH / ch);
    const ox = (W - cols * cw) / 2, oy = (H - rows * ch) / 2;
    imgTop = oy; imgH = rows * ch;

    const s = document.createElement('canvas');
    s.width = cols; s.height = rows;
    const sc = s.getContext('2d', { willReadFrequently: true });
    sc.imageSmoothingEnabled = true;
    sc.imageSmoothingQuality = 'high';
    sc.drawImage(img, sx, sy, sw, sh, 0, 0, cols, rows);
    const d = sc.getImageData(0, 0, cols, rows).data;

    // brightness: mix of luma and strongest colour channel (keeps the red scarf bright)
    const raw = new Float32Array(cols * rows);
    for (let i = 0; i < raw.length; i++) {
      const r = d[i * 4], g = d[i * 4 + 1], b = d[i * 4 + 2];
      raw[i] = (0.45 * (0.2126 * r + 0.7152 * g + 0.0722 * b) + 0.55 * Math.max(r, g, b)) / 255;
    }
    // light denoise, so dark areas (hair) do not turn into random sparkles
    const base = boxBlur(raw, cols, rows, 1);
    // local contrast: shows ribs, hair strands, folds (weaker in the dark, where it would only boost noise)
    const blur = boxBlur(base, cols, rows, Math.max(2, Math.round(cols / 30)));
    const lum = new Float32Array(cols * rows);
    for (let i = 0; i < lum.length; i++) {
      const lift = Math.pow(base[i], 0.55);                 // brighten the shadows
      const detail = 0.5 + (base[i] - blur[i]) * 2.0 * Math.min(1, base[i] / 0.3);
      lum[i] = (1 - LOCAL) * lift + LOCAL * detail;
    }
    const sorted = Float32Array.from(lum).sort();
    const lo = sorted[Math.floor(sorted.length * 0.02)];
    const hi = sorted[Math.floor(sorted.length * 0.94)];
    const span = Math.max(0.05, hi - lo);

    const hx = [], hy = [], ci = [], cu = [];
    const colorMap = new Map(), colors = [];
    const lv = LEVELS - 1;
    for (let r = 0; r < rows; r++) {
      for (let c = 0; c < cols; c++) {
        const idx = r * cols + c;
        let l = (lum[idx] - lo) / span;
        l = Math.pow(Math.min(1, Math.max(0, l)), GAMMA);
        // truly dark areas (black background / hair) stay empty
        l *= Math.min(1, Math.max(0, (base[idx] - 0.02) / 0.08));
        // soft fade at the edges of the frame, so the 9:16 crop never shows a hard cut
        const ex = Math.min(c, cols - 1 - c) / (cols * 0.07), ey = Math.min(r, rows - 1 - r) / (rows * 0.03);
        const ef = Math.min(1, ex, ey); l *= ef * ef * (3 - 2 * ef);
        if (l < 0.07) continue;

        // colour of this cell: the photo's own colour, brightened by how bright the cell is
        const R = d[idx * 4] / 255, G = d[idx * 4 + 1] / 255, B = d[idx * 4 + 2] / 255;
        const v = Math.max(R, G, B);
        const k = Math.min(4.2, (0.92 + 0.5 * l) / Math.max(v, 0.3));
        let qr = Math.round(Math.min(1, R * k) * lv);
        let qg = Math.round(Math.min(1, G * k) * lv);
        let qb = Math.round(Math.min(1, B * k) * lv);
        if (qr + qg + qb === 0) { qr = qg = qb = 1; }
        const key = (qr * LEVELS + qg) * LEVELS + qb;
        let u = colorMap.get(key);
        if (u === undefined) {
          u = colors.length;
          colorMap.set(key, u);
          colors.push('rgb(' + Math.round(qr * 255 / lv) + ',' + Math.round(qg * 255 / lv) + ',' + Math.round(qb * 255 / lv) + ')');
        }
        hx.push(ox + c * cw);
        hy.push(oy + r * ch);
        ci.push(Math.min(NR - 1, Math.floor(l * NR)));
        cu.push(u);
      }
    }
    makeAtlas(fs, colors);

    N = hx.length;
    HX = Float32Array.from(hx); HY = Float32Array.from(hy);
    CI = Uint8Array.from(ci);   CU = Uint16Array.from(cu);
    X = new Float32Array(N); Y = new Float32Array(N);
    VX = new Float32Array(N); VY = new Float32Array(N);
    DL = new Float32Array(N);
    TILE = new Uint32Array(N);
    for (let i = 0; i < N; i++) TILE[i] = CU[i] * NR + CI[i];

    // twinkling stars + falling petals for the quote scene
    stars = [];
    const ns = Math.min(150, Math.round(W * H / 9000));
    for (let i = 0; i < ns; i++) stars.push({ x: Math.random() * W, y: Math.random() * H, r: 0.5 + Math.random() * 1.2, ph: Math.random() * 6.28, sp: 0.8 + Math.random() * 1.8 });
    petals = [];
    for (let i = 0; i < 28; i++) petals.push({ x: 0, y: 0, s: 0.7 + Math.random() * 0.9, vy: 22 + Math.random() * 34, ph: Math.random() * 6.28, rot: Math.random() * 6.28, vr: (Math.random() - 0.5) * 1.6, hue: Math.random() });

    const gx = cv.width / 2, gy = cv.height * 0.42;
    bgGrad = ctx.createRadialGradient(gx, gy, 0, gx, gy, Math.max(cv.width, cv.height) * 0.75);
    bgGrad.addColorStop(0, 'rgba(78,32,64,.6)');
    bgGrad.addColorStop(0.5, 'rgba(32,14,40,.38)');
    bgGrad.addColorStop(1, 'rgba(0,0,0,0)');

    replay();
  }

  // everything flies in from random places, revealing top to bottom; the quote starts over
  function replay() {
    if (!N) return;
    hideQuote();
    quoteOn = false; qp = 0; dissolving = false; pa = 1; settled = false; maxDL = BUILD_TIME + 0.5; lastAct = performance.now();
    for (let i = 0; i < N; i++) {
      const a = Math.random() * Math.PI * 2;
      const dist = 60 + Math.random() * 320;
      X[i] = HX[i] + Math.cos(a) * dist;
      Y[i] = HY[i] + Math.sin(a) * dist;
      VX[i] = 0; VY[i] = 0;
      DL[i] = ((HY[i] - imgTop) / imgH) * BUILD_TIME + Math.random() * 0.5;
    }
    for (const p of petals) { p.x = Math.random() * W; p.y = -Math.random() * H; }
    t0 = performance.now();
    hint.style.opacity = 1;
    clearTimeout(replay.timer);
    replay.timer = setTimeout(() => { hint.style.opacity = 0; }, 6000);
  }

  function burst(px, py) {
    const now = (performance.now() - t0) / 1000;
    for (let i = 0; i < N; i++) {
      if (now < DL[i]) continue;
      const dx = X[i] - px, dy = Y[i] - py;
      const dist = Math.sqrt(dx * dx + dy * dy) + 1;
      const p = (26 * Math.exp(-dist / 260) + 4) * (0.6 + Math.random() * 0.8);
      VX[i] += (dx / dist) * p + (Math.random() - 0.5) * 6;
      VY[i] += (dy / dist) * p + (Math.random() - 0.5) * 6;
    }
  }

  const smooth = x => x * x * (3 - 2 * x);
  function enterSettled() {
    sctx.fillStyle = '#0b0b0c'; sctx.fillRect(0, 0, stat.width, stat.height);
    for (let i = 0; i < N; i++) {
      X[i] = HX[i]; Y[i] = HY[i]; VX[i] = 0; VY[i] = 0;
      const tile = TILE[i];
      sctx.drawImage(atlas, (tile % ACOLS) * tw, Math.floor(tile / ACOLS) * th, tw, th, Math.round(HX[i] * dpr), Math.round(HY[i] * dpr), tw, th);
    }
    settled = true;
  }
  const OVN = 320, ovi = new Int32Array(OVN).fill(-1); let ovp = 0;
  function staticFrame() {
    ctx.drawImage(stat, 0, 0);
    for (let n = 0; n < 12; n++) {          // the living flicker: a few characters change, the latest 320 keep their change
      const i = (Math.random() * N) | 0;
      TILE[i] = Math.random() < 0.5 ? CU[i] * NR + CI[i] : CU[i] * NR + Math.min(NR - 1, Math.max(0, CI[i] + (Math.random() < 0.5 ? -1 : 1)));
      ovi[ovp] = i; ovp = (ovp + 1) % OVN;
    }
    ctx.fillStyle = '#0b0b0c';
    for (let j = 0; j < OVN; j++) {
      const i = ovi[j]; if (i < 0) continue;
      const px = Math.round(HX[i] * dpr), py = Math.round(HY[i] * dpr), tile = TILE[i];
      ctx.fillRect(px, py, tw, th);
      ctx.drawImage(atlas, (tile % ACOLS) * tw, Math.floor(tile / ACOLS) * th, tw, th, px, py, tw, th);
    }
  }

  function frame(now) {
    if (!ON) return;
    requestAnimationFrame(frame);
    if (!N) return;
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    const f = dt * 60;
    const t = (now - t0) / 1000;
    ema += (dt * 1000 - ema) * 0.06;
    const k = (dissolving ? 0 : 0.06) * f, damp = Math.pow(dissolving ? 0.95 : 0.82, f);
    const R2 = REPEL_RADIUS * REPEL_RADIUS;

    // timeline: build -> hold -> picture drifts away -> quote scene on its own
    if (!dissolving && t > DISSOLVE_AT) {
      dissolving = true; settled = false; dsT = now;
      const cx = W / 2, cy = H / 2;
      for (let i = 0; i < N; i++) {
        const dx = X[i] - cx, dy = Y[i] - cy, dd = Math.hypot(dx, dy) + 1;
        const p = 2 + Math.random() * 6;
        VX[i] += (dx / dd) * p + (Math.random() - 0.5) * 2;
        VY[i] += (dy / dd) * p - Math.random() * 1.5;
      }
    }
    if (!settled && !dissolving && !quoteOn && t > maxDL + 1.4 && now - lastAct > 1500) enterSettled();
    pa = dissolving ? 1 - smooth(Math.min(1, (now - dsT) / (DISSOLVE_TIME * 1000))) : 1;
    if (!quoteOn && t > QUOTE_AT) { quoteOn = true; quoteT = now; q.classList.add('show'); }
    if (quoteOn && now - quoteT > (SD + 1.6) * 1000) bar.classList.add('on');   // the buttons, once the quote is done
    if (quoteOn) qp = Math.min(1, (now - quoteT) / 1600);

    // living flicker
    for (let n = 0, m = pa > 0.003 ? N * 0.02 : 0; n < m; n++) {
      const i = (Math.random() * N) | 0;
      if (Math.random() < 0.5) TILE[i] = CU[i] * NR + CI[i];
      else TILE[i] = CU[i] * NR + Math.min(NR - 1, Math.max(0, CI[i] + (Math.random() < 0.5 ? -1 : 1)));
    }

    ctx.setTransform(1, 0, 0, 1, 0, 0);
    if (settled) { staticFrame(); return; }   // picture at rest: one blit instead of thousands of draws
    ctx.fillStyle = '#0b0b0c';
    ctx.fillRect(0, 0, cv.width, cv.height);
    if (qp > 0 && bgGrad) {
      ctx.globalAlpha = qp;
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.globalAlpha = 1;
    }

    if (pa > 0.003) ctx.globalAlpha = pa;
    for (let i = 0; i < N && pa > 0.003; i++) {
      if (t < DL[i]) continue;
      let x = X[i], y = Y[i], vx = VX[i], vy = VY[i];

      vx += (HX[i] - x) * k;
      vy += (HY[i] - y) * k;

      const dx = x - mx, dy = y - my, d2 = dx * dx + dy * dy;
      if (d2 < R2) {
        const d = Math.sqrt(d2) + 0.01, qq = 1 - d / REPEL_RADIUS;
        const p = qq * qq * REPEL_POWER * f;
        vx += (dx / d) * p;
        vy += (dy / d) * p;
      }

      vx *= damp; vy *= damp;
      x += vx * f; y += vy * f;
      X[i] = x; Y[i] = y; VX[i] = vx; VY[i] = vy;

      const tile = TILE[i];
      ctx.drawImage(atlas, (tile % ACOLS) * tw, Math.floor(tile / ACOLS) * th, tw, th,
                    Math.round(x * dpr), Math.round(y * dpr), tw, th);
    }

    ctx.globalAlpha = 1;

    // stars and petals
    if (qp > 0) {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      for (const s of stars) {
        const a = qp * (0.15 + 0.6 * (0.5 + 0.5 * Math.sin(now / 1000 * s.sp + s.ph)));
        ctx.fillStyle = 'rgba(255,244,225,' + a.toFixed(3) + ')';
        ctx.beginPath(); ctx.arc(s.x, s.y, s.r, 0, 6.2832); ctx.fill();
      }
      for (const p of petals) {
        p.y += p.vy * dt;
        p.x += Math.sin(now / 1000 * 0.8 + p.ph) * 22 * dt;
        p.rot += p.vr * dt;
        if (p.y > H + 20) { p.y = -20; p.x = Math.random() * W; }
        const a = (0.35 + 0.45 * p.hue) * qp;
        ctx.fillStyle = p.hue > 0.5 ? 'rgba(255,176,200,' + a.toFixed(3) + ')' : 'rgba(255,222,232,' + a.toFixed(3) + ')';
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate(p.rot + Math.sin(now / 1000 + p.ph) * 0.5);
        ctx.beginPath();
        ctx.ellipse(0, 0, 6.5 * p.s, 3.4 * p.s, 0, 0, 6.2832);
        ctx.fill();
        ctx.restore();
      }
    }
  }

  // ---------- interaction ----------
  let lastDown = 0, lastX = 0, lastY = 0;
  ov.addEventListener('pointermove', e => { mx = e.clientX; my = e.clientY; lastAct = performance.now(); settled = false; });
  ov.addEventListener('pointerdown', e => {
    if (e.target.closest('#xbar')) return;
    const now = performance.now();
    lastAct = now; settled = false;
    const dbl = now - lastDown < 350 && Math.hypot(e.clientX - lastX, e.clientY - lastY) < 60;
    lastDown = now; lastX = e.clientX; lastY = e.clientY;
    mx = e.clientX; my = e.clientY;
    if (dbl) { lastDown = 0; replay(); } else burst(mx, my);
  });
  ov.addEventListener('pointerup', e => { if (e.pointerType !== 'mouse') { mx = my = -9999; } });
  ov.addEventListener('pointerleave', () => { mx = my = -9999; });
  addEventListener('keydown', e => { if (ON && (e.key === 'r' || e.key === 'R')) replay(); });

  let rz;
  addEventListener('resize', () => { clearTimeout(rz); rz = setTimeout(() => { if (ON && img.naturalWidth) build(); }, 250); });


/* ---------- loading (the photo comes from portrait-photo.js) ---------- */
let dataP = null;
function loadData(){
  return dataP || (dataP = new Promise((res, rej)=>{
    if(window.PORTRAIT_PHOTO) return res();
    const s = document.createElement('script'); s.src = 'portrait-photo.js?v=1'; s.onload = res; s.onerror = ()=>{ dataP = null; rej(); };
    document.head.appendChild(s);
  }));
}
function loadImg(){
  if(img.naturalWidth) return Promise.resolve();
  return new Promise((res, rej)=>{ img.onload = res; img.onerror = rej; img.src = window.PORTRAIT_PHOTO; });
}
const pre = document.getElementById('toQuestions');          // start downloading while she answers the questions
if(pre) pre.addEventListener('click', ()=>{ loadData().catch(()=>{}); });

/* ---------- flow: after the ticket, before the bloom ---------- */
async function enter(){
  try{ await loadData(); await loadImg(); }catch(e){ nextStep(); return; }   // could not load: just carry on
  bar.classList.remove('on'); mx = my = -9999;
  ov.style.pointerEvents = ''; document.documentElement.classList.add('xpo-on');   // hide the page behind
  ov.classList.add('on'); ON = true; last = performance.now(); build(); requestAnimationFrame(frame);
}
rb.addEventListener('click', ()=>{ replay(); });
fb.addEventListener('click', ()=>{
  ov.style.pointerEvents = 'none';
  nextStep();                       // the bloom fades in ON TOP of the portrait, so nothing else shows in between
  setTimeout(()=>{ ON = false; ov.classList.remove('on'); document.documentElement.classList.remove('xpo-on'); }, 1700);
});
FLOW.push({t:'xportrait', mood:'night'});
const _n = nextStep;
nextStep = function(){
  const s = FLOW[fi + 1];
  if(s && s.t === 'xportrait'){ fi++; setMood('night'); enter(); } else _n();
};
})();
