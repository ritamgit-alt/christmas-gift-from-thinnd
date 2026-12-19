(() => {
  "use strict";

  // ── Constants & Timing (matched to christmas_tree.py) ────────────────────
  const TAU = Math.PI * 2;
  const GROUND = -1.05;
  const Y0 = -0.80;
  const Y1 = 1.60;

  const T_GROW = [0.7, 4.1];
  const T_STAR = 4.2;
  const T_GARLAND = [4.7, 7.2];
  const T_BALLS = [7.6, 9.0];
  const T_LIGHTS = [8.2, 11.6];
  const T_GIFTS = [9.2, 10.8];
  const T_MSG = 13.0;

  const ROT_SPEED = 0.31; // rad/s (~17.76 deg/s)
  const MESSAGE = "M E R R Y   C H R I S T M A S   2 0 2 6";
  const HANDLE = "@thinnd_alt.ascii";

  // ── Personalization (?to=Name) & gift notes ─────────────────────────────
  const urlParams = new URLSearchParams(window.location.search);
  const FROM_DUDU = urlParams.get("from") === "dudu";
  const TO_NAME = (urlParams.get("to") || "")
    .replace(/[^a-zA-Z0-9 '&-]/g, "")
    .trim()
    .slice(0, 18);
  const GREETING = TO_NAME
    ? "M E R R Y   C H R I S T M A S ,   " + TO_NAME.toUpperCase().split("").join(" ")
    : MESSAGE;
  if (TO_NAME) {
    document.title = `Merry Christmas, ${TO_NAME} · ASCII Tree`;
  }

  // Pool of short notes — a random one is revealed each time a gift is popped
  // (edit freely; keep each under ~18 chars so it fits on screen)
  const NOTES = [
    "miss u!",
    "stay wild!",
    "hugs & joy",
    "you glow!",
    "xoxo xoxo",
    "no place like home",
    "team us!",
    "still thinking 'bout that trip",
    "you always get me",
    "remember the cake?",
    "best decision ever",
    "save me a dance",
    "my favorite person",
    "we did it!",
    "thank u for everything",
    "new year, same us",
    "legend behavior",
    "can't wait to see u",
    "you make it better",
    "forever grateful",
  ];

  // Colors (0..1 float RGB)
  const BG = [3, 7, 11];
  const WHITE = [1.0, 1.0, 1.0];
  const GOLD = [1.0, 0.88, 0.30];
  const BAUBLE_GOLD = [1.0, 0.82, 0.24];
  const RED = [1.0, 0.18, 0.18];
  const GREEN_BOX = [0.18, 0.84, 0.34];
  const BLUE_BOX = [0.22, 0.54, 1.0];
  const WARM = [1.0, 0.90, 0.58];
  const LIGHT_ALT = [1.0, 0.95, 0.85];

  // Point kinds
  const LEAF = 0;
  const SNOW = 1;
  const TRUNK = 2;
  const TINSEL = 3;
  const BALL = 4;
  const LIGHT = 5;
  const GIFT = 6;

  const RAMP = " .:-;~=+*vxoX%&#W@";
  const RAMP_CODES = new Int32Array(RAMP.length);
  for (let i = 0; i < RAMP.length; i++) RAMP_CODES[i] = RAMP.charCodeAt(i);

  // Grid & Window
  const CW = 9;
  const CH = 14;
  const FONT_PX = 15;
  const COLS = 88;
  const ROWS = 74;
  const W = COLS * CW; // 792
  const H = ROWS * CH; // 1036
  const FPS = 30;
  const ASPECT = CW / CH;
  const MONO_STACK = 'Menlo, Consolas, "DejaVu Sans Mono", "Courier New", monospace';

  const DIM = "rgb(96, 104, 122)";
  const ACCENT = "rgb(255, 196, 90)";
  const SIGN = "rgb(176, 168, 196)";

  // ── Deterministic PRNG ───────────────────────────────────────────────────
  function createRng(seed) {
    let a = seed >>> 0;
    function random() {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    }
    function uniform(lo, hi) {
      return lo + (hi - lo) * random();
    }
    let spare = null;
    function normal(mean = 0, std = 1) {
      if (spare !== null) {
        const v = spare;
        spare = null;
        return mean + std * v;
      }
      let u = 0;
      let v = 0;
      while (u <= 1e-12) u = random();
      v = random();
      const mag = Math.sqrt(-2.0 * Math.log(u));
      spare = mag * Math.sin(TAU * v);
      return mean + std * mag * Math.cos(TAU * v);
    }
    return { random, uniform, normal };
  }

  function clip(x, lo, hi) {
    return x < lo ? lo : x > hi ? hi : x;
  }

  function smooth(x) {
    const t = clip(x, 0, 1);
    return t * t * (3 - 2 * t);
  }

  function envelope(y) {
    const u = clip((y - Y0) / (Y1 - Y0), 0, 1);
    return 1.02 * Math.pow(1 - u, 0.88) + 0.03;
  }

  function growTime(y) {
    return T_GROW[0] + (T_GROW[1] - T_GROW[0]) * clip((y - GROUND) / (Y1 - GROUND), 0, 1);
  }

  function fibSphere(n) {
    const out = new Float32Array(n * 3);
    const golden = Math.PI * (1 + Math.sqrt(5));
    for (let i = 0; i < n; i++) {
      const idx = i + 0.5;
      const phi = Math.acos(1 - (2 * idx) / n);
      const theta = golden * idx;
      const sp = Math.sin(phi);
      out[i * 3] = sp * Math.cos(theta);
      out[i * 3 + 1] = Math.cos(phi);
      out[i * 3 + 2] = sp * Math.sin(theta);
    }
    return out;
  }

  // ── Scene Builder ────────────────────────────────────────────────────────
  function build() {
    const rng = createRng(7);
    const chunks = [];
    let total = 0;

    function pushChunk(count, fillFn) {
      const c = {
        n: count,
        pos: new Float32Array(count * 3),
        nrm: new Float32Array(count * 3),
        col: new Float32Array(count * 3),
        kind: new Uint8Array(count),
        t0: new Float32Array(count),
        phase: new Float32Array(count),
        base: new Float32Array(count),
        centre: new Float32Array(count * 3),
        pop: new Uint8Array(count),
        giftId: new Uint8Array(count).fill(255),
      };
      fillFn(c);
      chunks.push(c);
      total += count;
    }

    const tips = [];

    // 1. Needles: 24 whorls of drooping branches
    for (let i = 0; i < 24; i++) {
      const y = Y0 + 0.02 + ((Y1 - 0.06 - (Y0 + 0.02)) * i) / 23;
      const u = (y - Y0) / (Y1 - Y0);
      const R = envelope(y) + 0.05;
      const nb = Math.floor(6 + 12 * (1 - u));
      const gt = growTime(y);

      for (let b = 0; b < nb; b++) {
        const a = (TAU * (b + 0.5 * rng.random())) / nb + i * 0.77;
        const L = R * rng.uniform(0.85, 1.08);
        const n = Math.floor(25 + 270 * L);
        const dx = Math.cos(a);
        const dz = Math.sin(a);
        const sx = -dz;
        const sz = dx;

        pushChunk(n, (c) => {
          for (let j = 0; j < n; j++) {
            const s = Math.pow(rng.random(), 0.65);
            const spread = (0.025 + 0.09 * s) * rng.normal(0, 1);
            const sl = s * L;
            const px = dx * sl + sx * spread;
            const pz = dz * sl + sz * spread;
            const py = y + 0.06 * sl - 0.20 * sl * sl + 0.012 * rng.normal(0, 1);

            let nx = dx * 0.75 + 0.3 * rng.normal(0, 1);
            let ny = 0.55 + 0.3 * rng.normal(0, 1);
            let nz = dz * 0.75 + 0.3 * rng.normal(0, 1);
            const inv = 1 / (Math.hypot(nx, ny, nz) + 1e-8);
            nx *= inv;
            ny *= inv;
            nz *= inv;

            const ao = (0.36 + 0.68 * Math.pow(s, 1.3)) * rng.uniform(0.78, 1.12);
            const isSnow = s > 0.5 && rng.random() < 0.06 * s && ny > 0.5;
            const tone = rng.random();

            const i3 = j * 3;
            c.pos[i3] = px;
            c.pos[i3 + 1] = py;
            c.pos[i3 + 2] = pz;
            c.nrm[i3] = nx;
            c.nrm[i3 + 1] = ny;
            c.nrm[i3 + 2] = nz;

            if (isSnow) {
              c.col[i3] = WHITE[0];
              c.col[i3 + 1] = WHITE[1];
              c.col[i3 + 2] = WHITE[2];
              c.kind[j] = SNOW;
              c.base[j] = 1.0;
            } else {
              c.col[i3] = 0.14 + 0.16 * tone;
              c.col[i3 + 1] = 0.56 + 0.42 * tone;
              c.col[i3 + 2] = 0.22 + 0.16 * tone;
              c.kind[j] = LEAF;
              c.base[j] = ao;
            }
            c.t0[j] = gt + 0.45 * s;
          }
        });

        const tl = 0.93 * L;
        tips.push([dx * tl, y + 0.06 * tl - 0.20 * tl * tl, dz * tl]);
      }
    }

    // 2. Dark inner cone so background snow does not show through
    pushChunk(6000, (c) => {
      for (let j = 0; j < 6000; j++) {
        const y = Y0 + (Y1 - 0.1 - Y0) * rng.random();
        const phi = rng.random() * TAU;
        const cp = Math.cos(phi);
        const sp = Math.sin(phi);
        const r = 0.6 * envelope(y);
        const i3 = j * 3;
        c.pos[i3] = cp * r;
        c.pos[i3 + 1] = y;
        c.pos[i3 + 2] = sp * r;
        c.nrm[i3] = cp;
        c.nrm[i3 + 1] = 0.3;
        c.nrm[i3 + 2] = sp;
        c.col[i3] = 0.10;
        c.col[i3 + 1] = 0.42;
        c.col[i3 + 2] = 0.16;
        c.kind[j] = LEAF;
        c.t0[j] = growTime(y);
        c.base[j] = 0.75;
      }
    });

    // 3. Trunk
    pushChunk(1500, (c) => {
      for (let j = 0; j < 1500; j++) {
        const y = GROUND + rng.random() * (Y0 + 0.1 - GROUND);
        const phi = rng.random() * TAU;
        const cp = Math.cos(phi);
        const sp = Math.sin(phi);
        const s = Math.sin(phi * 30 + y * 5);
        const bark = 0.75 + 0.25 * (s > 0 ? 1 : s < 0 ? -1 : 0);
        const i3 = j * 3;
        c.pos[i3] = cp * 0.08;
        c.pos[i3 + 1] = y;
        c.pos[i3 + 2] = sp * 0.08;
        c.nrm[i3] = cp;
        c.nrm[i3 + 1] = 0;
        c.nrm[i3 + 2] = sp;
        c.col[i3] = 0.42 * bark;
        c.col[i3 + 1] = 0.25 * bark;
        c.col[i3 + 2] = 0.12 * bark;
        c.kind[j] = TRUNK;
        c.t0[j] = growTime(y);
        c.base[j] = 1.0;
      }
    });

    // 4. Tinsel garland: clean spiral wraps (2 thin passes)
    const gLen = 2600;
    const turns = 3.6;
    for (let pass = 0; pass < 2; pass++) {
      pushChunk(gLen, (c) => {
        for (let j = 0; j < gLen; j++) {
          const u = j / (gLen - 1);
          const yg = Y0 + 0.15 + (Y1 - Y0 - 0.45) * u;
          const ag = TAU * turns * u + 0.9 + pass * Math.PI;
          const swag = -0.07 * Math.abs(Math.sin(ag * 2.5));
          const rg = envelope(yg) + 0.07;
          const ca = Math.cos(ag);
          const sa = Math.sin(ag);
          const i3 = j * 3;
          c.pos[i3] = ca * rg + 0.012 * rng.normal(0, 1);
          c.pos[i3 + 1] = yg + swag + 0.012 * rng.normal(0, 1);
          c.pos[i3 + 2] = sa * rg + 0.012 * rng.normal(0, 1);
          c.nrm[i3] = ca + 0.6 * rng.normal(0, 1);
          c.nrm[i3 + 1] = 0.3 + 0.6 * rng.normal(0, 1);
          c.nrm[i3 + 2] = sa + 0.6 * rng.normal(0, 1);
          c.col[i3] = 0.82;
          c.col[i3 + 1] = 0.66;
          c.col[i3 + 2] = 0.24;
          c.kind[j] = TINSEL;
          c.t0[j] = T_GARLAND[0] + u * (T_GARLAND[1] - T_GARLAND[0]);
          c.phase[j] = rng.random();
          c.base[j] = 1.0;
        }
      });
    }

    // 5. Baubles: 34 spheres of 160 points
    const sphere = fibSphere(160);
    for (let k = 0; k < 34; k++) {
      const u = (k + rng.random()) / 34;
      const y = Y0 + 0.08 + u * (Y1 - Y0 - 0.38);
      const a = k * 2.39996 + rng.random() * 0.4;
      const rEnv = envelope(y) + 0.03;
      const cx = Math.cos(a) * rEnv;
      const cy = y - 0.03;
      const cz = Math.sin(a) * rEnv;
      const rad = 0.058 + 0.032 * (1 - u);
      const col = [RED, BAUBLE_GOLD, BLUE_BOX, BAUBLE_GOLD][k % 4];
      const tb = T_BALLS[0] + rng.random() * (T_BALLS[1] - T_BALLS[0]);

      pushChunk(160, (c) => {
        for (let j = 0; j < 160; j++) {
          const i3 = j * 3;
          const sx = sphere[i3];
          const sy = sphere[i3 + 1];
          const sz = sphere[i3 + 2];
          c.pos[i3] = cx + sx * rad;
          c.pos[i3 + 1] = cy + sy * rad;
          c.pos[i3 + 2] = cz + sz * rad;
          c.nrm[i3] = sx;
          c.nrm[i3 + 1] = sy;
          c.nrm[i3 + 2] = sz;
          c.col[i3] = col[0];
          c.col[i3 + 1] = col[1];
          c.col[i3 + 2] = col[2];
          c.kind[j] = BALL;
          c.t0[j] = tb;
          c.base[j] = 1.0;
          c.centre[i3] = cx;
          c.centre[i3 + 1] = cy;
          c.centre[i3 + 2] = cz;
          c.pop[j] = 1;
        }
      });
    }

    // 6. Fairy lights on branch tips (170 bulbs x 16 pts)
    const tipIndices = new Int32Array(tips.length);
    for (let i = 0; i < tips.length; i++) tipIndices[i] = i;
    const nLights = Math.min(220, tips.length);
    for (let i = 0; i < nLights; i++) {
      const rIdx = i + Math.floor(rng.random() * (tips.length - i));
      const tmp = tipIndices[i];
      tipIndices[i] = tipIndices[rIdx];
      tipIndices[rIdx] = tmp;
    }

    const bulb = fibSphere(16);
    const lightT0 = new Float32Array(nLights);
    for (let i = 0; i < nLights; i++) {
      lightT0[i] = T_LIGHTS[0] + rng.random() * (T_LIGHTS[1] - T_LIGHTS[0]);
    }
    for (let i = 0; i < nLights; i++) {
      const [cx, cy, cz] = tips[tipIndices[i]];
      const t0 = lightT0[i];
      const col = rng.random() < 0.8 ? WARM : LIGHT_ALT;
      const ph = rng.random() * TAU;

      pushChunk(16, (c) => {
        for (let j = 0; j < 16; j++) {
          const i3 = j * 3;
          const bx = bulb[i3];
          const by = bulb[i3 + 1];
          const bz = bulb[i3 + 2];
          c.pos[i3] = cx + bx * 0.03;
          c.pos[i3 + 1] = cy + by * 0.03;
          c.pos[i3 + 2] = cz + bz * 0.03;
          c.nrm[i3] = bx;
          c.nrm[i3 + 1] = by;
          c.nrm[i3 + 2] = bz;
          c.col[i3] = col[0];
          c.col[i3 + 1] = col[1];
          c.col[i3 + 2] = col[2];
          c.kind[j] = LIGHT;
          c.t0[j] = t0;
          c.phase[j] = ph;
          c.base[j] = 1.0;
          c.centre[i3] = cx;
          c.centre[i3 + 1] = cy;
          c.centre[i3 + 2] = cz;
        }
      });
    }

    // 7. Presents: 6 boxes with crossed ribbon & 2-loop bow
    const giftMeta = [];
    const gifts = [
      [0.3, 1.12, 0.30, 0.24, 0.28, 0.4, RED, GOLD],
      [1.5, 1.18, 0.26, 0.30, 0.26, 0.9, BLUE_BOX, GOLD],
      [2.6, 1.10, 0.34, 0.18, 0.26, 1.0, GOLD, RED],
      [3.7, 1.18, 0.24, 0.26, 0.24, 0.3, RED, WHITE],
      [4.7, 1.12, 0.30, 0.22, 0.30, 0.1, GREEN_BOX, RED],
      [5.6, 1.22, 0.22, 0.26, 0.24, 1.2, BLUE_BOX, RED],
    ];
    const loop = fibSphere(80);
    const faceNrm = [
      [0, 1, 0],
      [1, 0, 0],
      [-1, 0, 0],
      [0, 0, 1],
      [0, 0, -1],
    ];

    for (let g = 0; g < gifts.length; g++) {
      const [ang, dist, w, h, d, rot, body, rib] = gifts[g];
      const areas = [w * d, h * d, h * d, h * w, h * w];
      const areaSum = areas[0] + areas[1] + areas[2] + areas[3] + areas[4];
      const m = Math.floor(5000 * areaSum);
      const cdf = [
        areas[0] / areaSum,
        (areas[0] + areas[1]) / areaSum,
        (areas[0] + areas[1] + areas[2]) / areaSum,
        (areas[0] + areas[1] + areas[2] + areas[3]) / areaSum,
        1.0,
      ];

      const cr = Math.cos(rot);
      const sr = Math.sin(rot);
      const gx = dist * Math.cos(ang);
      const gy = GROUND;
      const gz = dist * Math.sin(ang);
      const tg = T_GIFTS[0] + ((T_GIFTS[1] - T_GIFTS[0]) * g) / (gifts.length - 1);
      giftMeta.push({ x: gx, y: gy + h * 0.5, z: gz, tg });

      pushChunk(m + 160, (c) => {
        for (let j = 0; j < m; j++) {
          const r = rng.random();
          let face = 4;
          if (r < cdf[0]) face = 0;
          else if (r < cdf[1]) face = 1;
          else if (r < cdf[2]) face = 2;
          else if (r < cdf[3]) face = 3;

          const fa = rng.random() - 0.5;
          const fb = rng.random() - 0.5;
          const lx = face === 1 ? w / 2 : face === 2 ? -w / 2 : fa * w;
          const ly = face === 0 ? h : (fb + 0.5) * h;
          const lz = face === 0 ? fb * d : face <= 2 ? fa * d : face === 3 ? d / 2 : -d / 2;

          const onX = Math.abs(lx) < 0.032;
          const onZ = Math.abs(lz) < 0.032;
          const isRib = face === 0 ? onX || onZ : face <= 2 ? onZ : onX;
          const col = isRib ? rib : body;
          const fn = faceNrm[face];

          const i3 = j * 3;
          c.pos[i3] = lx * cr + lz * sr + gx;
          c.pos[i3 + 1] = ly + gy;
          c.pos[i3 + 2] = -lx * sr + lz * cr + gz;
          c.nrm[i3] = fn[0] * cr + fn[2] * sr;
          c.nrm[i3 + 1] = fn[1];
          c.nrm[i3 + 2] = -fn[0] * sr + fn[2] * cr;
          c.col[i3] = col[0];
          c.col[i3 + 1] = col[1];
          c.col[i3 + 2] = col[2];
          c.kind[j] = GIFT;
          c.giftId[j] = g;
          c.t0[j] = tg;
          c.base[j] = 1.0;
          c.phase[j] = rng.random();
          c.centre[i3] = gx;
          c.centre[i3 + 1] = gy + h * 0.5;
          c.centre[i3 + 2] = gz;
          c.pop[j] = 1;
        }

        // 2-loop bow on top
        let idx = m;
        for (const sx of [-1, 1]) {
          for (let k = 0; k < 80; k++) {
            const k3 = k * 3;
            const bx = loop[k3] * 0.05 + sx * 0.045;
            const by = loop[k3 + 1] * 0.03 + h + 0.025;
            const bz = loop[k3 + 2] * 0.025;
            const nx = loop[k3];
            const ny = loop[k3 + 1];
            const nz = loop[k3 + 2];

            const i3 = idx * 3;
            c.pos[i3] = bx * cr + bz * sr + gx;
            c.pos[i3 + 1] = by + gy;
            c.pos[i3 + 2] = -bx * sr + bz * cr + gz;
            c.nrm[i3] = nx * cr + nz * sr;
            c.nrm[i3 + 1] = ny;
            c.nrm[i3 + 2] = -nx * sr + nz * cr;
            c.col[i3] = rib[0];
            c.col[i3 + 1] = rib[1];
            c.col[i3 + 2] = rib[2];
            c.kind[idx] = GIFT;
            c.giftId[idx] = g;
            c.t0[idx] = tg;
            c.base[idx] = 1.0;
            c.phase[idx] = rng.random();
            c.centre[i3] = gx;
            c.centre[i3 + 1] = gy + h * 0.5;
            c.centre[i3 + 2] = gz;
            c.pop[idx] = 1;
            idx++;
          }
        }
      });
    }

    // Merge into contiguous TypedArrays for zero-GC 60fps iteration
    const scene = {
      n: total,
      pos: new Float32Array(total * 3),
      nrm: new Float32Array(total * 3),
      col: new Float32Array(total * 3),
      kind: new Uint8Array(total),
      t0: new Float32Array(total),
      phase: new Float32Array(total),
      base: new Float32Array(total),
      centre: new Float32Array(total * 3),
      pop: new Uint8Array(total),
      giftId: new Uint8Array(total),
    };
    let offset = 0;
    for (const c of chunks) {
      scene.pos.set(c.pos, offset * 3);
      scene.nrm.set(c.nrm, offset * 3);
      scene.col.set(c.col, offset * 3);
      scene.kind.set(c.kind, offset);
      scene.t0.set(c.t0, offset);
      scene.phase.set(c.phase, offset);
      scene.base.set(c.base, offset);
      scene.centre.set(c.centre, offset * 3);
      scene.pop.set(c.pop, offset);
      scene.giftId.set(c.giftId, offset);
      offset += c.n;
    }
    scene.gifts = giftMeta;
    return scene;
  }

  // ── Ground Plane & Snowfield ─────────────────────────────────────────────
  function makeGround() {
    const rng = createRng(17);
    const horizon = Math.floor(ROWS * 0.54);
    const gRows = ROWS - horizon;
    const gchar = new Int32Array(gRows * COLS);
    const gcol = new Float32Array(gRows * COLS * 3);
    const dotCode = ".".charCodeAt(0);
    const dashCode = "-".charCodeAt(0);
    const eqCode = "=".charCodeAt(0);

    for (let ry = 0; ry < gRows; ry++) {
      const y = horizon + ry;
      const d = ry / Math.max(1, gRows);
      for (let x = 0; x < COLS; x++) {
        const wave = Math.sin(x * 0.19 + y * 0.65) + 0.6 * Math.cos(x * 0.08 - y * 0.42);
        const n = rng.random();
        let ch = dotCode;
        if (d > 0.58 && wave + n * 0.7 > 1.55 - 0.35 * d) ch = eqCode;
        else if (d > 0.22 && wave + n * 0.9 > 1.15 - 0.55 * d) ch = dashCode;
        else if (d < 0.25 && n < 0.15) ch = 0;

        const bright = (0.13 + 0.19 * d) * (0.75 + 0.25 * rng.random());
        const idx = ry * COLS + x;
        gchar[idx] = ch;
        gcol[idx * 3] = bright * 0.80;
        gcol[idx * 3 + 1] = bright * 0.88;
        gcol[idx * 3 + 2] = bright * 1.05;
      }
    }
    return { horizon, gchar, gcol };
  }

  function makeSnowfield(n = 340) {
    const rng = createRng(19);
    const x = new Float32Array(n);
    const y = new Float32Array(n);
    const vy = new Float32Array(n);
    const vx = new Float32Array(n);
    const sway = new Float32Array(n);
    const phase = new Float32Array(n);
    const bright = new Float32Array(n);
    const glyph = new Int32Array(n);
    const dotC = ".".charCodeAt(0);
    const plusC = "+".charCodeAt(0);
    const starC = "*".charCodeAt(0);

    for (let i = 0; i < n; i++) {
      x[i] = rng.uniform(0, COLS);
      y[i] = rng.uniform(0, ROWS);
      vy[i] = rng.uniform(1.1, 3.4);
      vx[i] = rng.uniform(-0.8, -0.1);
      sway[i] = rng.uniform(0.3, 1.4);
      phase[i] = rng.uniform(0, TAU);
      bright[i] = rng.uniform(0.35, 0.95);
      const r = rng.random();
      glyph[i] = r < 0.46 ? dotC : r < 0.80 ? plusC : starC;
    }
    return { n, x, y, vy, vx, sway, phase, bright, glyph };
  }

  function posMod(a, b) {
    return ((a % b) + b) % b;
  }

  // ── Star & Helpers ───────────────────────────────────────────────────────
  function projectPoint(px, py, pz) {
    const camZ = 4.6;
    const scale = 114.0;
    const depth = camZ - pz;
    const sx = Math.round(COLS * 0.5 + (px * scale) / depth);
    const sy = Math.round(ROWS * 0.49 - (py * scale * ASPECT) / depth);
    return [sx, sy, depth];
  }

  function putText(charBuf, colBuf, y, x, text, rgb, mul = 1.0) {
    if (y < 0 || y >= ROWS) return;
    const r = clip(rgb[0] * mul, 0, 1);
    const g = clip(rgb[1] * mul, 0, 1);
    const b = clip(rgb[2] * mul, 0, 1);
    for (let i = 0; i < text.length; i++) {
      const px = x + i;
      if (px >= 0 && px < COLS) {
        const code = text.charCodeAt(i);
        if (code >= 32 && code < 127) {
          const cell = y * COLS + px;
          charBuf[cell] = code === 32 ? 0 : code;
          colBuf[cell * 3] = r;
          colBuf[cell * 3 + 1] = g;
          colBuf[cell * 3 + 2] = b;
        }
      }
    }
  }

  function drawStar(charBuf, colBuf, cx, cy, size, t, power, flash) {
    const tint = [
      GOLD[0] + (1 - GOLD[0]) * flash,
      GOLD[1] + (1 - GOLD[1]) * flash,
      GOLD[2] + (1 - GOLD[2]) * flash,
    ];
    const pwr = power * (1 + 1.6 * flash);
    const rayChars = "-|/\\";
    const rayMap = [0, 2, 1, 3];

    for (let k = 0; k < 8; k++) {
      const ang = (k * TAU) / 8 + 0.05 * Math.sin(t * 0.3);
      if (Math.sin(ang) < -0.3) continue;
      const reach =
        size *
        (3.0 + 0.7 * Math.sin(t * 1.1 + k * 1.3)) *
        (k % 2 === 0 ? 1.0 : 0.78) *
        (1 + 0.8 * flash);
      const deg = ((ang * 180) / Math.PI % 180 + 180) % 180;
      const ch = rayChars[rayMap[Math.round(deg / 45) % 4]];
      const cosA = Math.cos(ang);
      const sinA = Math.sin(ang);
      for (let s = size * 1.1; s < reach; s += 0.5) {
        const y = Math.round(cy - sinA * s);
        const x = Math.round(cx + (cosA * s) / ASPECT);
        if (y >= 0 && y < ROWS && x >= 0 && x < COLS) {
          const cell = y * COLS + x;
          const maxC = Math.max(colBuf[cell * 3], colBuf[cell * 3 + 1], colBuf[cell * 3 + 2]);
          if (maxC < 0.75) {
            putText(charBuf, colBuf, y, x, ch, tint, pwr * 0.6 * (k % 2 === 0 ? 1 : 0.6) * (1 - s / reach));
          }
        }
      }
    }

    // 5-pointed star polygon
    const verts = [];
    for (let k = 0; k < 10; k++) {
      const a = Math.PI * 0.5 + (k * Math.PI) / 5;
      const r = k % 2 === 0 ? size : size * 0.42;
      verts.push([cx + (Math.cos(a) * r) / ASPECT, cy - Math.sin(a) * r]);
    }

    const x0 = Math.max(0, Math.floor(cx - size / ASPECT) - 1);
    const x1 = Math.min(COLS, Math.ceil(cx + size / ASPECT) + 2);
    const y0 = Math.max(0, Math.floor(cy - size) - 1);
    const y1 = Math.min(ROWS, Math.ceil(cy + size) + 2);

    const atC = "@".charCodeAt(0);
    const hashC = "#".charCodeAt(0);
    const starC = "*".charCodeAt(0);
    const plusC = "+".charCodeAt(0);

    for (let py = y0; py < y1; py++) {
      for (let px = x0; px < x1; px++) {
        let inside = false;
        for (let i = 0; i < 10; i++) {
          const [xA, yA] = verts[i];
          const [xB, yB] = verts[(i + 1) % 10];
          if ((yA > py) !== (yB > py) && px < ((xB - xA) * (py - yA)) / (yB - yA + 1e-12) + xA) {
            inside = !inside;
          }
        }
        if (inside) {
          const d = Math.hypot((px - cx) * ASPECT, py - cy) / Math.max(size, 1e-6);
          const code = d < 0.35 ? atC : d < 0.62 ? hashC : d < 0.84 ? starC : plusC;
          const mul = pwr * (1.35 - 0.75 * d);
          const cell = py * COLS + px;
          charBuf[cell] = code;
          colBuf[cell * 3] = clip(tint[0] * mul, 0, 1);
          colBuf[cell * 3 + 1] = clip(tint[1] * mul, 0, 1);
          colBuf[cell * 3 + 2] = clip(tint[2] * mul, 0, 1);
        }
      }
    }
  }

  // ── Renderer & Glyph Atlas ───────────────────────────────────────────────
  function createRenderer(displayCanvas) {
    displayCanvas.width = W;
    displayCanvas.height = H;
    const dctx = displayCanvas.getContext("2d", { alpha: false });

    const artCanvas = document.createElement("canvas");
    artCanvas.width = W;
    artCanvas.height = H;
    const actx = artCanvas.getContext("2d", { alpha: false });
    const artImageData = actx.createImageData(W, H);
    const pixels = artImageData.data;

    // Two-pass downsampled bloom buffers
    const bloom1 = document.createElement("canvas");
    bloom1.width = Math.floor(W / 4);
    bloom1.height = Math.floor(H / 4);
    const bctx1 = bloom1.getContext("2d");

    const bloom2 = document.createElement("canvas");
    bloom2.width = Math.floor(W / 10);
    bloom2.height = Math.floor(H / 10);
    const bctx2 = bloom2.getContext("2d");

    // Pre-render ASCII 32..126 into Uint8Array grayscale atlas
    const gCanvas = document.createElement("canvas");
    gCanvas.width = CW;
    gCanvas.height = CH;
    const gctx = gCanvas.getContext("2d", { willReadFrequently: true });
    gctx.font = `${FONT_PX}px ${MONO_STACK}`;
    gctx.textAlign = "center";
    gctx.textBaseline = "middle";

    const atlas = new Float32Array(95 * CW * CH);
    for (let code = 32; code < 127; code++) {
      gctx.fillStyle = "#000000";
      gctx.fillRect(0, 0, CW, CH);
      gctx.fillStyle = "#ffffff";
      gctx.fillText(String.fromCharCode(code), CW * 0.5, CH * 0.52);
      const data = gctx.getImageData(0, 0, CW, CH).data;
      const base = (code - 32) * CW * CH;
      for (let p = 0; p < CW * CH; p++) {
        atlas[base + p] = data[p * 4] / 255.0;
      }
    }

    const bgR = BG[0];
    const bgG = BG[1];
    const bgB = BG[2];

    function render(charBuf, colBuf, t, info, isTouch) {
      // Fill background first
      for (let i = 0; i < pixels.length; i += 4) {
        pixels[i] = bgR;
        pixels[i + 1] = bgG;
        pixels[i + 2] = bgB;
        pixels[i + 3] = 255;
      }

      // Composite visible glyphs
      for (let row = 0; row < ROWS; row++) {
        const rowBaseY = row * CH;
        for (let col = 0; col < COLS; col++) {
          const cell = row * COLS + col;
          const ch = charBuf[cell];
          if (ch < 33 || ch > 126) continue;

          const gBase = (ch - 32) * CW * CH;
          const c3 = cell * 3;
          const dr = colBuf[c3] * 255 - bgR;
          const dg = colBuf[c3 + 1] * 255 - bgG;
          const db = colBuf[c3 + 2] * 255 - bgB;
          const colBaseX = col * CW;

          for (let gy = 0; gy < CH; gy++) {
            const pRow = ((rowBaseY + gy) * W + colBaseX) * 4;
            const gRow = gBase + gy * CW;
            for (let gx = 0; gx < CW; gx++) {
              const a = atlas[gRow + gx];
              if (a <= 0) continue;
              const pIdx = pRow + gx * 4;
              pixels[pIdx] = clip(bgR + a * dr, 0, 255);
              pixels[pIdx + 1] = clip(bgG + a * dg, 0, 255);
              pixels[pIdx + 2] = clip(bgB + a * db, 0, 255);
            }
          }
        }
      }

      actx.putImageData(artImageData, 0, 0);

      // Draw crisp base + two-pass additive bloom
      dctx.globalCompositeOperation = "source-over";
      dctx.globalAlpha = 1.0;
      dctx.drawImage(artCanvas, 0, 0);

      bctx1.clearRect(0, 0, bloom1.width, bloom1.height);
      bctx1.drawImage(artCanvas, 0, 0, bloom1.width, bloom1.height);
      bctx2.clearRect(0, 0, bloom2.width, bloom2.height);
      bctx2.drawImage(artCanvas, 0, 0, bloom2.width, bloom2.height);

      dctx.globalCompositeOperation = "lighter";
      dctx.globalAlpha = 125 / 255;
      dctx.drawImage(bloom1, 0, 0, W, H);
      dctx.globalAlpha = 150 / 255;
      dctx.drawImage(bloom2, 0, 0, W, H);

      dctx.globalCompositeOperation = "source-over";
      dctx.globalAlpha = 1.0;

      // Crisp HUD overlay
      dctx.font = `15px ${MONO_STACK}`;
      dctx.textBaseline = "top";
      dctx.textAlign = "left";

      const timerText = `t ${t.toFixed(2).padStart(5, "0")}s`;
      const timerW = dctx.measureText(timerText).width;
      const dotX = W - timerW - 28;
      dctx.fillStyle = ACCENT;
      dctx.beginPath();
      dctx.arc(dotX, 22, 3, 0, TAU);
      dctx.fill();
      dctx.fillStyle = SIGN;
      dctx.fillText(timerText, dotX + 10, 14);

      const deg = (((ROT_SPEED * t * 180) / Math.PI) % 360 + 360) % 360;
      const baseY = H - 118;
      dctx.fillStyle = SIGN;
      dctx.fillText(HANDLE, 18, baseY);

      dctx.fillStyle = DIM;
      dctx.fillText(`rotation ${deg.toFixed(2).padStart(6, "0")}\u00b0`, 18, baseY + 28);
      dctx.fillText(`lights ${String(info.lights).padStart(4, " ")}`, 188, baseY + 28);
      dctx.fillText(`letters ${info.letters.toLocaleString("en-US")}`, 18, baseY + 52);

      const hintText = isTouch
        ? "Tap star · sky · gift · bottom: restart/save"
        : "R restart · S screenshot · tap star/sky/gift";
      dctx.textAlign = "center";
      dctx.fillText(hintText, W * 0.5, H - 24);
    }

    return { render };
  }

  // ── Festive audio: procedural music-box melody (no audio files) ──────────
  const audio = { ctx: null, master: null, on: false, step: 0, nextT: 0, timer: null };
  const STEP = 0.22; // seconds per eighth note
  const midiFreq = (m) => 440 * Math.pow(2, (m - 69) / 12);

  // Jingle Bells lead: [midi note, length in eighth-steps]
  const MELODY = [
    [64, 2], [64, 2], [64, 2], [64, 2], [64, 2], [64, 2],
    [64, 2], [67, 1], [60, 1], [62, 2], [64, 4],
    [65, 2], [65, 2], [65, 2], [65, 2], [65, 2], [64, 2],
    [64, 2], [64, 2], [64, 2], [62, 2], [62, 2], [62, 2],
    [62, 2], [60, 2], [60, 2], [62, 1], [64, 1], [67, 4],
    [62, 2], [62, 2], [62, 2], [62, 2], [62, 2], [60, 2],
    [60, 2], [62, 1], [64, 1], [65, 4], [64, 2], [64, 2],
  ];
  const EIGHTHS = [];
  for (const [m, len] of MELODY) for (let i = 0; i < len; i++) EIGHTHS.push(m);
  const BASS = [48, 48, 55, 48, 53, 55, 48, 55];

  function playNote(freq, when, dur, vol) {
    const ctx = audio.ctx;
    const g = ctx.createGain();
    g.gain.setValueAtTime(0, when);
    g.gain.linearRampToValueAtTime(vol, when + 0.008);
    g.gain.exponentialRampToValueAtTime(0.0008, when + dur);
    const o1 = ctx.createOscillator();
    o1.type = "sine";
    o1.frequency.value = freq;
    const o2 = ctx.createOscillator();
    o2.type = "sine";
    o2.frequency.value = freq * 3.01;
    const g2 = ctx.createGain();
    g2.gain.value = 0.22;
    o1.connect(g);
    o2.connect(g2);
    g2.connect(g);
    g.connect(audio.master);
    o1.start(when);
    o2.start(when);
    o1.stop(when + dur + 0.1);
    o2.stop(when + dur + 0.1);
  }

  function scheduleLoop() {
    const ctx = audio.ctx;
    if (!ctx || ctx.state !== "running") return;
    while (audio.nextT < ctx.currentTime + 0.4) {
      const m = EIGHTHS[audio.step % EIGHTHS.length];
      if (m > 0) playNote(midiFreq(m), audio.nextT, 1.6, 0.40);
      if (audio.step % 8 === 0) {
        playNote(midiFreq(BASS[(audio.step / 8) % BASS.length | 0]), audio.nextT, 2.2, 0.26);
      }
      audio.nextT += STEP;
      audio.step++;
    }
  }

  function startAudio() {
    if (audio.ctx) {
      audio.ctx.resume();
      return;
    }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    audio.ctx = new AC();
    audio.master = audio.ctx.createGain();
    audio.master.gain.value = 0.38;
    audio.master.connect(audio.ctx.destination);
    audio.on = true;
    audio.nextT = audio.ctx.currentTime + 0.1;
    audio.timer = setInterval(scheduleLoop, 90);
    syncMusicBtn();
  }

  function toggleAudio() {
    if (!audio.ctx) {
      startAudio();
      return;
    }
    audio.on = !audio.on;
    if (audio.on) audio.ctx.resume();
    else audio.ctx.suspend();
    syncMusicBtn();
  }

  const musicBtn = document.getElementById("music-btn");
  function syncMusicBtn() {
    musicBtn.textContent = audio.on ? "\u266a Music: On" : "\u266a Music: Off";
    musicBtn.setAttribute("aria-pressed", String(audio.on));
  }
  musicBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleAudio();
  });

  // ── Main Simulation & Loop ───────────────────────────────────────────────
  const canvas = document.getElementById("tree-canvas");
  const scene = build();
  const ground = makeGround();
  const snow = makeSnowfield(560);
  const renderer = createRenderer(canvas);

  const charBuf = new Int32Array(ROWS * COLS);
  const colBuf = new Float32Array(ROWS * COLS * 3);
  const zBuf = new Float32Array(ROWS * COLS);
  const info = { lights: 0, letters: 0 };

  // Gift unwrap state
  const giftScreen = scene.gifts.map(() => [0, 0]);
  const giftState = scene.gifts.map(() => ({ open: false, t: -1, note: "" }));
  const sparkles = [];
  const skyFx = [];
  let starTapT = -10;
  let starScreen = [0, 0];
  let lastNote = -1;

  const starCode = "*".charCodeAt(0);
  const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;

  let t = 0.0;
  let paused = false;
  let started = false;
  let lastNow = performance.now();
  let accum = 0;
  let ambienceT = 0.0;

  function stepAndRender(timeSec, ambienceTime = timeSec) {
    // 1. Ground plane
    charBuf.fill(0);
    colBuf.fill(0);
    const gStart = ground.horizon * COLS;
    charBuf.set(ground.gchar, gStart);
    colBuf.set(ground.gcol, gStart * 3);

    // 2. Drifting snowfield
    for (let i = 0; i < snow.n; i++) {
      const sy = Math.floor(posMod(snow.y[i] + snow.vy[i] * ambienceTime, ROWS));
      const sx = Math.floor(
        posMod(
          snow.x[i] + snow.vx[i] * ambienceTime + snow.sway[i] * Math.sin(ambienceTime * 0.8 + snow.phase[i]),
          COLS
        )
      );
      if (sy >= 0 && sy < ROWS && sx >= 0 && sx < COLS) {
        const cell = sy * COLS + sx;
        const b = snow.bright[i];
        charBuf[cell] = snow.glyph[i];
        colBuf[cell * 3] = b * 0.88;
        colBuf[cell * 3 + 1] = b * 0.92;
        colBuf[cell * 3 + 2] = b;
      }
    }

    // 3. Project & depth-buffer 3D point cloud
    zBuf.fill(-1e9);
    const theta = ROT_SPEED * timeSec;
    const ct = Math.cos(theta);
    const st = Math.sin(theta);
    const camZ = 4.6;
    const scale = 114.0;
    const halfCols = COLS * 0.5;
    const midRow = ROWS * 0.49;

    const { pos, nrm, col, kind, t0, phase, base, centre, pop, n, giftId } = scene;
    let litLightPts = 0;

    for (let i = 0; i < n; i++) {
      const ti = t0[i];
      if (timeSec < ti) continue;
      const k = kind[i];
      if (k === LIGHT) litLightPts++;

      const i3 = i * 3;
      let px0 = pos[i3];
      let py0 = pos[i3 + 1];
      let pz0 = pos[i3 + 2];

      const dt = timeSec - ti;
      let giftP = 0;
      if (pop[i]) {
        const s = clip(dt / 0.35, 0, 1);
        const ease = 1 - Math.pow(1 - s, 3) + 0.16 * Math.sin(s * Math.PI) * (1 - s);
        const cx = centre[i3];
        const cy = centre[i3 + 1];
        const cz = centre[i3 + 2];
        px0 = cx + (px0 - cx) * ease;
        py0 = cy + (py0 - cy) * ease;
        pz0 = cz + (pz0 - cz) * ease;
      }

      // Unwrapped gift: wrapping-paper burst — staggered, arcing, fluttering
      if (k === GIFT) {
        const gid = giftId[i];
        if (gid < scene.gifts.length) {
          const gs = giftState[gid];
          if (gs.open) {
            giftP = clip((timeSec - gs.t - phase[i] * 0.22) / 0.75, 0, 1);
            if (giftP > 0) {
              const cx = centre[i3];
              const cy = centre[i3 + 1];
              const cz = centre[i3 + 2];
              let dx = px0 - cx;
              let dy = (py0 - cy) * 1.5;
              let dz = pz0 - cz;
              const dl = Math.hypot(dx, dy, dz) + 1e-6;
              dx /= dl;
              dy /= dl;
              dz /= dl;
              const ease = 1 - Math.pow(1 - giftP, 2.4);
              const off = (0.30 + phase[i] * 0.55) * ease;
              const fl = Math.sin(giftP * 8 + phase[i] * 24) * 0.10 * (1 - giftP);
              px0 += dx * off + fl * dz;
              py0 += dy * off + 0.42 * giftP - 0.75 * giftP * giftP + fl * 0.6;
              pz0 += dz * off - fl * dx;
            }
          }
        }
      }

      const px = px0 * ct + pz0 * st;
      const pz = -px0 * st + pz0 * ct;
      const depth = camZ - pz;
      if (depth <= 0.5) continue;

      const sx = Math.round(halfCols + (px * scale) / depth);
      if (sx < 0 || sx >= COLS) continue;
      const sy = Math.round(midRow - (py0 * scale * ASPECT) / depth);
      if (sy < 0 || sy >= ROWS) continue;

      const cell = sy * COLS + sx;
      if (giftP >= 1) continue;
      if (pz < zBuf[cell]) continue;
      zBuf[cell] = pz;

      const nx0 = nrm[i3];
      const ny0 = nrm[i3 + 1];
      const nz0 = nrm[i3 + 2];
      const nx = nx0 * ct + nz0 * st;
      const nz = -nx0 * st + nz0 * ct;

      const ndotl = clip(nx * -0.42 + ny0 * 0.58 + nz * 0.69, 0, 1);
      let lit = (0.46 + 0.80 * ndotl) * base[i];

      let r = col[i3];
      let g = col[i3 + 1];
      let b = col[i3 + 2];

      if (k === LEAF || k === TRUNK || k === SNOW) {
        const w = Math.pow(clip(1 - dt / 0.42, 0, 1), 1.4);
        if (w > 0) {
          r = r * (1 - w) + w;
          g = g * (1 - w) + w;
          b = b * (1 - w) + w;
          lit += 0.75 * w;
        }
      } else if (k === LIGHT) {
        const twinkle = 0.65 + 0.55 * Math.sin(timeSec * 4.8 + phase[i] * 3.0);
        lit = 1.05 + 0.70 * twinkle;
      } else if (k === TINSEL) {
        const sp = Math.pow(clip(Math.sin(timeSec * 6.0 + phase[i] * TAU * 6.0), 0, 1), 4);
        lit = 0.70 + 0.55 * ndotl + 0.60 * sp;
      } else if (k === BALL) {
        const spec = Math.pow(clip(nz, 0, 1), 5);
        lit = 0.52 + 0.75 * ndotl + 0.70 * spec;
      } else if (k === GIFT) {
        lit = 0.54 + 0.72 * ndotl;
        if (giftP > 0) {
          lit *= 1 - giftP;
          r += (GOLD[0] - r) * giftP * 0.8;
          g += (GOLD[1] - g) * giftP * 0.8;
          b += (GOLD[2] - b) * giftP * 0.8;
        }
      }

      if (k === LIGHT || k === SNOW) {
        charBuf[cell] = starCode;
      } else {
        const lum = clip(lit, 0.14, 1.5);
        const rIdx = clip(Math.floor((lum / 1.25) * (RAMP_CODES.length - 1)), 1, RAMP_CODES.length - 1);
        charBuf[cell] = RAMP_CODES[rIdx];
      }
      const c3 = cell * 3;
      colBuf[c3] = clip(r * lit, 0, 1);
      colBuf[c3 + 1] = clip(g * lit, 0, 1);
      colBuf[c3 + 2] = clip(b * lit, 0, 1);
    }

    info.lights = Math.floor(litLightPts / 16);

    // 4. Apex star
    if (timeSec >= T_STAR) {
      const on = smooth((timeSec - T_STAR) / 0.3);
      const flash = Math.pow(clip(1 - (timeSec - T_STAR) / 1.0, 0, 1), 2);
      const [tx, ty] = projectPoint(0, Y1 + 0.09, 0);
      starScreen[0] = tx;
      starScreen[1] = ty;
      const tapFlash = clip(1 - (timeSec - starTapT) / 0.9, 0, 1);
      drawStar(
        charBuf,
        colBuf,
        tx,
        ty,
        (2.0 + 2.0 * on) * (1 + 0.04 * Math.sin(timeSec * 0.85)),
        timeSec,
        1.05 + 0.10 * Math.sin(timeSec * 0.7),
        Math.max(flash, tapFlash * tapFlash)
      );
    }

    // 5. Holiday banner
    if (timeSec > T_MSG) {
      const row = ROWS - 9;
      const x0 = Math.floor((COLS - GREETING.length) / 2);
      const shown = Math.min(GREETING.length, Math.floor((timeSec - T_MSG) * 10));
      const cStart = Math.max(x0 - 3, 0);
      const cEnd = Math.min(COLS, x0 + shown + 3);
      for (let ry = row - 1; ry <= row + 1; ry++) {
        for (let cx = cStart; cx < cEnd; cx++) {
          charBuf[ry * COLS + cx] = 0;
        }
      }
      const pal = [RED, GOLD, GREEN_BOX];
      for (let i = 0; i < shown; i++) {
        const ch = GREETING[i];
        if (ch !== " ") {
          const tint = pal[(Math.floor(i / 2) + Math.floor(timeSec * 1.5)) % 3];
          putText(charBuf, colBuf, row, x0 + i, ch, tint, 0.85 + 0.25 * Math.sin(timeSec * 5 + i));
        }
      }
    }

    // 6. Gift screen positions (hit-testing & note placement)
    for (let g = 0; g < scene.gifts.length; g++) {
      const gc = scene.gifts[g];
      const gx = gc.x * ct + gc.z * st;
      const gz = -gc.x * st + gc.z * ct;
      const [sx, sy] = projectPoint(gx, gc.y, gz);
      giftScreen[g][0] = sx;
      giftScreen[g][1] = sy;
    }

    // Unwrapped gifts respawn after 10s so they can be popped again
    for (let g = 0; g < giftState.length; g++) {
      const gs = giftState[g];
      if (gs.open && timeSec - gs.t > 10) {
        gs.open = false;
        gs.t = -1;
        for (let i = 0; i < n; i++) {
          if (giftId[i] === g) t0[i] = timeSec;
        }
      }
    }

    // 7. Sparkle bursts from unwrapped gifts
    for (let i = sparkles.length - 1; i >= 0; i--) {
      const s = sparkles[i];
      const age = timeSec - s.t0;
      if (age > s.life) {
        sparkles.splice(i, 1);
        continue;
      }
      const fade = 1 - age / s.life;
      const wx = s.x + s.vx * age;
      const wy = s.y + s.vy * age - 2.8 * age * age;
      const wz = s.z + s.vz * age;
      const rx = wx * ct + wz * st;
      const rz = -wx * st + wz * ct;
      const [sx, sy] = projectPoint(rx, wy, rz);
      if (sx < 0 || sx >= COLS || sy < 0 || sy >= ROWS) continue;
      const cell = sy * COLS + sx;
      const tw = 0.7 + 0.3 * Math.sin(timeSec * 9 + s.ph);
      const m = clip(fade * tw * 1.4, 0, 1.3);
      charBuf[cell] = s.ch;
      colBuf[cell * 3] = clip(s.col[0] * m, 0, 1);
      colBuf[cell * 3 + 1] = clip(s.col[1] * m, 0, 1);
      colBuf[cell * 3 + 2] = clip(s.col[2] * m, 0, 1);
    }

    // 8. Personal notes revealed inside unwrapped gifts
    for (let g = 0; g < scene.gifts.length; g++) {
      const gs = giftState[g];
      if (!gs.open || timeSec < gs.t + 1.15 || !gs.note) continue;
      const text = `"${gs.note}"`;
      const [sx, sy] = giftScreen[g];
      const nx = clip(Math.round(sx - text.length / 2), 1, COLS - text.length - 1);
      const ny = clip(sy + 5, 0, ROWS - 1);
      const pulse = 0.8 + 0.2 * Math.sin(timeSec * 3 + g * 1.7);
      putText(charBuf, colBuf, ny, nx, text, GOLD, pulse);
    }

    // 9. Sky effects: star fireworks, shooting stars, snow gusts
    for (let i = skyFx.length - 1; i >= 0; i--) {
      const s = skyFx[i];
      const age = timeSec - s.t0;
      if (age > s.life) {
        skyFx.splice(i, 1);
        continue;
      }
      const fade = 1 - age / s.life;
      if (s.type === 1) {
        // Shooting star: big bright head + long fading tail
        for (let k = 0; k < 22; k++) {
          const ta = age - k * 0.045;
          if (ta < 0) break;
          const mx = Math.round(s.x + s.vx * ta);
          const my = Math.round(s.y + s.vy * ta);
          if (mx < 0 || mx >= COLS || my < 0 || my >= ROWS) continue;
          const cell = my * COLS + mx;
          const b = fade * (1 - k / 23) * 1.6;
          charBuf[cell] = starCode;
          colBuf[cell * 3] = clip(0.72 * b, 0, 1);
          colBuf[cell * 3 + 1] = clip(0.82 * b, 0, 1);
          colBuf[cell * 3 + 2] = clip(b, 0, 1);
        }
      } else {
        const px = s.x + s.vx * age + (s.type === 2 ? Math.sin(age * 6 + s.ph) * 0.9 : 0);
        const py =
          s.y +
          s.vy * age +
          (s.type === 0 ? 5.0 * age * age : s.type === 2 ? 2.0 * age * age : 0);
        const sx = Math.round(px);
        const sy = Math.round(py);
        if (sx < 0 || sx >= COLS || sy < 0 || sy >= ROWS) continue;
        const cell = sy * COLS + sx;
        const tw = 0.7 + 0.3 * Math.sin(timeSec * 8 + s.ph);
        const b = clip(fade * tw * 1.35, 0, 1.3);
        charBuf[cell] = s.ch;
        colBuf[cell * 3] = clip(s.col[0] * b, 0, 1);
        colBuf[cell * 3 + 1] = clip(s.col[1] * b, 0, 1);
        colBuf[cell * 3 + 2] = clip(s.col[2] * b, 0, 1);
      }
    }

    let letterCount = 0;
    for (let i = 0; i < charBuf.length; i++) {
      if (charBuf[i] > 0) letterCount++;
    }
    info.letters = letterCount;

    renderer.render(charBuf, colBuf, timeSec, info, isTouch);
  }

  function saveScreenshot() {
    const a = document.createElement("a");
    a.download = `christmas_tree_${Math.floor(Date.now() / 1000)}.png`;
    a.href = canvas.toDataURL("image/png");
    a.click();
  }

  function restart() {
    t = 0.0;
    paused = false;
    sparkles.length = 0;
    skyFx.length = 0;
    lastNote = -1;
    for (const gs of giftState) {
      gs.open = false;
      gs.t = -1;
      gs.note = "";
    }
    // Restore gift points' spawn times (respawns overwrite them with wall-clock t)
    for (let g = 0; g < scene.gifts.length; g++) {
      const tg = scene.gifts[g].tg;
      for (let i = 0; i < scene.n; i++) {
        if (scene.giftId[i] === g) scene.t0[i] = tg;
      }
    }
    stepAndRender(t);
  }

  function unwrapGift(g) {
    const gs = giftState[g];
    if (gs.open) return;
    gs.open = true;
    gs.t = t;
    let ni = Math.floor(Math.random() * NOTES.length);
    if (NOTES.length > 1 && ni === lastNote) ni = (ni + 1) % NOTES.length;
    lastNote = ni;
    gs.note = NOTES[ni];
    const gc = scene.gifts[g];
    const chs = ["*".charCodeAt(0), "+".charCodeAt(0), ".".charCodeAt(0)];
    const paper = [RED, GOLD, BLUE_BOX, GREEN_BOX, WHITE];
    for (let i = 0; i < 60; i++) {
      const u = Math.random() * 2 - 1;
      const ph = Math.random() * TAU;
      const rr = Math.sqrt(Math.max(0, 1 - u * u));
      const sp = 1.0 + Math.random() * 2.8;
      sparkles.push({
        x: gc.x,
        y: gc.y + 0.15,
        z: gc.z,
        vx: rr * Math.cos(ph) * sp,
        vy: Math.abs(u) * sp * 0.9 + 0.8,
        vz: rr * Math.sin(ph) * sp,
        t0: t,
        life: 0.9 + Math.random() * 0.7,
        ph: Math.random() * TAU,
        ch: chs[i % 3],
        col: paper[Math.floor(Math.random() * paper.length)],
      });
    }
  }

  function burstStar() {
    starTapT = t;
    const [sx, sy] = starScreen;
    const chs = ["*".charCodeAt(0), "+".charCodeAt(0), ".".charCodeAt(0)];
    for (let i = 0; i < 48; i++) {
      const a = Math.random() * TAU;
      const sp = 2.2 + Math.random() * 5.2;
      skyFx.push({
        type: 0,
        x: sx,
        y: sy,
        vx: Math.cos(a) * sp,
        vy: Math.sin(a) * sp - 1.2,
        t0: t,
        life: 0.9 + Math.random() * 0.6,
        ph: Math.random() * TAU,
        ch: chs[i % 3],
        col: Math.random() < 0.7 ? GOLD : [1.0, 0.97, 0.85],
      });
    }
  }

  let skyTaps = 0;

  function skyTap(gx) {
    skyTaps++;
    // Every 2nd sky tap blows a snow gust; others get shooting star(s)
    if (skyTaps % 2 === 1) {
      // Shooting star(s): 1-2 big streaks crossing sideways, shallow angle
      const count = Math.random() < 0.7 ? 1 : 2;
      for (let i = 0; i < count; i++) {
        const dir = Math.random() < 0.5 ? 1 : -1;
        const vxMag = 7 + Math.random() * 4;
        const ang = Math.random() < 0.5 ? Math.PI / 6 : Math.PI / 3; // 30° or 60°
        const cellAspect = CW / CH; // cells are taller than wide
        skyFx.push({
          type: 1,
          x: dir > 0 ? -10 : COLS + 10,
          y: 1 + Math.random() * ROWS * 0.22,
          vx: dir * vxMag,
          vy: vxMag * Math.tan(ang) * cellAspect * (0.9 + Math.random() * 0.2),
          t0: t + i * 0.35,
          life: 2.6,
          ph: 0,
          ch: 0,
          col: null,
        });
      }
    } else {
      // Snow flurry gust blowing sideways
      const chs = [".".charCodeAt(0), "+".charCodeAt(0), "*".charCodeAt(0)];
      for (let i = 0; i < 42; i++) {
        const gust = Math.random() < 0.7 ? 1 : -1;
        skyFx.push({
          type: 2,
          x: Math.random() * COLS,
          y: -2 - Math.random() * 6,
          vx: gust * (3.5 + Math.random() * 4.5),
          vy: 4 + Math.random() * 5,
          t0: t,
          life: 1.4 + Math.random() * 0.5,
          ph: Math.random() * TAU,
          ch: chs[i % 3],
          col: [0.82, 0.88, 1.0],
        });
      }
    }
  }

  // ── Tap-to-start intro overlay ──────────────────────────────────────────
  const intro = document.getElementById("intro");
  const introSub = document.getElementById("intro-sub");
  if (TO_NAME) {
    introSub.textContent = FROM_DUDU
      ? `the stars brought you here — tap to open ${TO_NAME}'s gift`
      : `Tap to open ${TO_NAME}'s gift`;
  }

  function startExperience(playAudio = true) {
    if (started) return;
    started = true;
    intro.classList.add("hide");
    setTimeout(() => intro.remove(), 700);
    musicBtn.hidden = false;
    if (playAudio) startAudio();
    else syncMusicBtn();
  }

  intro.addEventListener("pointerdown", startExperience);
  intro.addEventListener("click", startExperience);
  window.addEventListener("keydown", (e) => {
    if (!started && (e.key === "Enter" || e.key === " ")) {
      e.preventDefault();
      startExperience();
    }
  });

  // The public link begins immediately. Its music stays opt-in so browsers do
  // not block audio autoplay; the existing button starts it on the first tap.
  if (!FROM_DUDU) startExperience(false);

  // Controls: keyboard + click/tap actions
  window.addEventListener("keydown", (e) => {
    if (e.key === "r" || e.key === "R") {
      restart();
    } else if (e.key === "s" || e.key === "S") {
      saveScreenshot();
    }
  });

  function handleCanvasTap(e) {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * W;
    const y = ((e.clientY - rect.top) / rect.height) * H;
    const gx = x / CW;
    const gy = y / CH;
    // Tap the star → golden firework; tap the sky → shooting star / snow gust
    if (t > T_STAR + 0.5) {
      const dx = gx - starScreen[0];
      const dy = gy - starScreen[1];
      const starHitRadius = isTouch ? 8 : Math.sqrt(20);
      if (dx * dx + dy * dy <= starHitRadius * starHitRadius) {
        burstStar();
        return;
      }
    }
    if (gy < ROWS * 0.42) {
      skyTap(gx);
      return;
    }
    // Tap on a present unwraps it (checked before pause/hint zones)
    if (t > T_GIFTS[1] + 0.4) {
      const giftHitScale = isTouch ? 1.7 : 1;
      for (let g = 0; g < giftScreen.length; g++) {
        if (giftState[g].open) continue;
        const dx = gx - giftScreen[g][0];
        const dy = gy - giftScreen[g][1];
        if ((dx / (5.5 * giftHitScale)) ** 2 + (dy / (4.5 * giftHitScale)) ** 2 <= 1) {
          unwrapGift(g);
          return;
        }
      }
    }
    // Bottom hint hit targets (Restart / Save) so mobile users can trigger them too
    if (y > H - (isTouch ? 60 : 44)) {
      if (x >= W * 0.58) saveScreenshot();
      else restart();
    }
  }

  canvas.addEventListener("pointerup", handleCanvasTap);

  // Expose helper for headless verification
  window.__christmasTree = {
    renderAt(sec) {
      paused = true;
      t = sec;
      stepAndRender(t);
      return { ...info };
    },
    restart,
    unwrapGift,
    burstStar,
    skyTap,
    giftScreen,
    giftState,
    starScreen,
    skyFx,
  };

  function loop(now) {
    const dt = Math.min((now - lastNow) / 1000, 0.1);
    lastNow = now;
    accum += dt;
    const frameInterval = 1 / FPS;
    if (accum >= frameInterval) {
      if (!paused) {
        ambienceT += accum;
        if (started) t += accum;
      }
      accum = 0;
      stepAndRender(t, ambienceT);
    }
    requestAnimationFrame(loop);
  }

  stepAndRender(0);
  requestAnimationFrame(loop);
})();
