"""3D ASCII Christmas Tree animation rendered at 30 FPS in Pygame."""

import math
import time
import numpy as np
import pygame

# ── Constants & Timing ───────────────────────────────────────────────────────
TAU = 2.0 * math.pi
GROUND = -1.05
Y0 = -0.80
Y1 = 1.46

T_GROW = (0.7, 4.1)
T_STAR = 4.2
T_GARLAND = (4.7, 7.2)
T_BALLS = (7.6, 9.0)
T_LIGHTS = (8.2, 11.6)
T_GIFTS = (10.2, 11.8)
T_MSG = 13.0

ROT_SPEED = 0.31  # rad/s (~17.76 deg/s)
MESSAGE = "M E R R Y   C H R I S T M A S   2 0 2 6"
HANDLE = "@thinnd_alt.ascii"

# Colors (0..1 float RGB for 3D scene)
BG = (3, 7, 11)
WHITE = (1.00, 1.00, 1.00)
GOLD = (1.00, 0.88, 0.30)
BAUBLE_GOLD = (1.00, 0.82, 0.24)
RED = (1.00, 0.18, 0.18)
GREEN_BOX = (0.18, 0.84, 0.34)
BLUE_BOX = (0.22, 0.54, 1.00)
WARM = (1.00, 0.90, 0.58)

# Point kinds
LEAF = 0
SNOW = 1
TRUNK = 2
TINSEL = 3
BALL = 4
LIGHT = 5
GIFT = 6

RAMP = " .:-;~=+*vxoX%&#W@"
RAMP_CODES = np.array([ord(c) for c in RAMP], dtype=np.int32)

# Window & HUD
TITLE = "ASCII Christmas Tree"
CW, CH, FONT_PX = 9, 14, 15
COLS, ROWS = 88, 74
W, H = COLS * CW, ROWS * CH
FPS = 30
MONO = "consolas,menlo,dejavusansmono,couriernew,monospace"
HINT = "Space pause \u00b7 R restart \u00b7 S screenshot \u00b7 Esc quit"
DIM, ACCENT, SIGN = (96, 104, 122), (255, 196, 90), (176, 168, 196)


def unit(v: np.ndarray) -> np.ndarray:
    """Normalize vectors along the last axis."""
    return v / (np.linalg.norm(v, axis=-1, keepdims=True) + 1e-8)


def smooth(x: np.ndarray | float) -> np.ndarray | float:
    """Smoothstep curve clamped to [0, 1]."""
    t = np.clip(x, 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def envelope(y: np.ndarray | float) -> np.ndarray | float:
    """Outer cone radius at height y."""
    u = np.clip((y - Y0) / (Y1 - Y0), 0.0, 1.0)
    return 1.02 * (1.0 - u) ** 0.88 + 0.03


def grow_time(y: np.ndarray | float) -> np.ndarray | float:
    """Reveal timestamp (bottom-up) for height y."""
    return T_GROW[0] + (T_GROW[1] - T_GROW[0]) * np.clip((y - GROUND) / (Y1 - GROUND), 0.0, 1.0)


def fib_sphere(n: int) -> np.ndarray:
    """Uniformly distributed unit sphere directions."""
    i = np.arange(n, dtype=np.float64) + 0.5
    phi = np.arccos(1.0 - 2.0 * i / n)
    theta = math.pi * (1.0 + math.sqrt(5.0)) * i
    return np.stack(
        [np.sin(phi) * np.cos(theta), np.cos(phi), np.sin(phi) * np.sin(theta)],
        axis=1,
    )


class Parts:
    """Accumulator for 3D scene points and per-point animation attributes."""

    def __init__(self):
        self._pos = []
        self._nrm = []
        self._col = []
        self._kind = []
        self._t0 = []
        self._phase = []
        self._base = []
        self._centre = []
        self._pop = []

    def add(
        self,
        pos,
        nrm,
        col,
        kind,
        t0,
        phase=0.0,
        base=1.0,
        centre=None,
        pop=False,
    ):
        pos = np.asarray(pos, dtype=np.float64)
        n = len(pos)
        nrm_arr = np.broadcast_to(np.asarray(nrm, dtype=np.float64), (n, 3))
        col_arr = np.broadcast_to(np.asarray(col, dtype=np.float64), (n, 3))
        kind_arr = np.broadcast_to(np.asarray(kind, dtype=np.int32), (n,))
        t0_arr = np.broadcast_to(np.asarray(t0, dtype=np.float64), (n,))
        phase_arr = np.broadcast_to(np.asarray(phase, dtype=np.float64), (n,))
        base_arr = np.broadcast_to(np.asarray(base, dtype=np.float64), (n,))
        centre_arr = pos if centre is None else np.broadcast_to(np.asarray(centre, dtype=np.float64), (n, 3))
        pop_arr = np.full(n, pop, dtype=bool)

        self._pos.append(pos)
        self._nrm.append(nrm_arr)
        self._col.append(col_arr)
        self._kind.append(kind_arr)
        self._t0.append(t0_arr)
        self._phase.append(phase_arr)
        self._base.append(base_arr)
        self._centre.append(centre_arr)
        self._pop.append(pop_arr)

    def finalize(self) -> dict[str, np.ndarray]:
        return {
            "pos": np.concatenate(self._pos, axis=0),
            "nrm": np.concatenate(self._nrm, axis=0),
            "col": np.concatenate(self._col, axis=0),
            "kind": np.concatenate(self._kind, axis=0),
            "t0": np.concatenate(self._t0, axis=0),
            "phase": np.concatenate(self._phase, axis=0),
            "base": np.concatenate(self._base, axis=0),
            "centre": np.concatenate(self._centre, axis=0),
            "pop": np.concatenate(self._pop, axis=0),
        }


def build():
    rng = np.random.default_rng(7)
    q = Parts()
    tips = []

    # needles: whorls of drooping branches, denser and longer at the bottom
    for i, y in enumerate(np.linspace(Y0 + 0.02, Y1 - 0.06, 24)):
        u = (y - Y0) / (Y1 - Y0)
        R = envelope(y) + 0.05
        nb = int(6 + 12 * (1 - u))
        for b in range(nb):
            a = TAU * (b + 0.5 * rng.random()) / nb + i * 0.77
            L = R * rng.uniform(0.85, 1.08)
            n = int(25 + 270 * L)
            s = rng.random(n) ** 0.65            # 0 trunk .. 1 tip
            d = np.array([np.cos(a), 0, np.sin(a)])
            side = np.array([-np.sin(a), 0, np.cos(a)])
            spread = (0.025 + 0.09 * s) * rng.normal(0, 1, n)
            sl = s * L
            p = d * sl[:, None] + side * spread[:, None]
            p[:, 1] = y + 0.06 * sl - 0.20 * sl ** 2 + 0.012 * rng.normal(0, 1, n)
            nrm = unit(d * 0.75 + np.array([0, 0.55, 0]) + 0.3 * rng.normal(0, 1, (n, 3)))
            ao = (0.30 + 0.70 * s ** 1.3) * rng.uniform(0.75, 1.1, n)
            snow = (s > 0.5) & (rng.random(n) < 0.06 * s) & (nrm[:, 1] > 0.5)
            green = np.array([0.14, 0.56, 0.22]) + np.array([0.16, 0.42, 0.16]) * rng.random((n, 1))
            q.add(
                p,
                nrm,
                np.where(snow[:, None], WHITE, green),
                np.where(snow, SNOW, LEAF),
                grow_time(y) + 0.45 * s,
                base=np.where(snow, 1.0, ao),
            )
            tl = 0.93 * L
            tips.append(d * tl + [0, y + 0.06 * tl - 0.20 * tl ** 2, 0])

    # dark inner cone so nothing shows through the branches
    m = 6000
    y = Y0 + (Y1 - 0.1 - Y0) * rng.random(m)
    phi = rng.random(m) * TAU
    out = np.stack([np.cos(phi), np.full(m, 0.3), np.sin(phi)], 1)
    r = 0.6 * envelope(y)
    q.add(
        np.stack([np.cos(phi) * r, y, np.sin(phi) * r], 1),
        out,
        (0.10, 0.42, 0.16),
        LEAF,
        grow_time(y),
        base=0.75,
    )

    # trunk
    m = 1500
    y, phi = GROUND + rng.random(m) * (Y0 + 0.1 - GROUND), rng.random(m) * TAU
    n = np.stack([np.cos(phi), np.zeros(m), np.sin(phi)], 1)
    bark = 0.75 + 0.25 * np.sign(np.sin(phi * 30 + y * 5))
    q.add(
        n * 0.08 + np.stack([np.zeros(m), y, np.zeros(m)], 1),
        n,
        np.array([0.42, 0.25, 0.12]) * bark[:, None],
        TRUNK,
        grow_time(y),
    )

    # tinsel garland: a gold spiral drooping in swags between hanging points
    u = np.linspace(0, 1, 2600)
    turns = 3.6
    yg = Y0 + 0.15 + (Y1 - Y0 - 0.45) * u
    ag = TAU * turns * u + 0.9
    swag = -0.07 * np.abs(np.sin(ag * 2.5))
    rg = envelope(yg) + 0.07
    line = np.stack([np.cos(ag) * rg, yg + swag, np.sin(ag) * rg], 1)
    for _ in range(4):
        nrm = np.stack([np.cos(ag), np.full_like(u, 0.3), np.sin(ag)], 1) + 0.6 * rng.normal(0, 1, (len(u), 3))
        q.add(
            line + 0.016 * rng.normal(0, 1, line.shape),
            nrm,
            GOLD,
            TINSEL,
            T_GARLAND[0] + u * (T_GARLAND[1] - T_GARLAND[0]),
            phase=rng.random(len(u)),
        )

    # baubles: mostly red, some gold and silver
    sphere = fib_sphere(160)
    for k in range(34):
        u = (k + rng.random()) / 34
        y = Y0 + 0.08 + u * (Y1 - Y0 - 0.38)
        a = k * 2.39996 + rng.random() * 0.4
        c = np.array([np.cos(a), 0, np.sin(a)]) * (envelope(y) + 0.03) + [0, y - 0.03, 0]
        rad = 0.058 + 0.032 * (1 - u)
        col = RED if k % 2 == 0 else BAUBLE_GOLD
        q.add(
            c + sphere * rad,
            sphere,
            col,
            BALL,
            T_BALLS[0] + rng.random() * (T_BALLS[1] - T_BALLS[0]),
            centre=c,
            pop=True,
        )

    # fairy lights on the branch tips
    tips = np.array(tips)
    pick = rng.choice(len(tips), min(170, len(tips)), replace=False)
    bulb = fib_sphere(16)
    light_t0 = T_LIGHTS[0] + rng.random(len(pick)) * (T_LIGHTS[1] - T_LIGHTS[0])
    for c, t0 in zip(tips[pick], light_t0):
        col = WARM if rng.random() < 0.8 else (1.0, 0.95, 0.85)
        q.add(c + bulb * 0.03, bulb, col, LIGHT, t0, centre=c, phase=rng.random() * TAU)

    # presents: boxes with a crossed ribbon and a bow
    gifts = [
        (0.3, 1.12, 0.30, 0.24, 0.28, 0.4, RED, GOLD),
        (1.5, 1.18, 0.26, 0.30, 0.26, 0.9, BLUE_BOX, GOLD),
        (2.6, 1.10, 0.34, 0.18, 0.26, 1.0, GOLD, RED),
        (3.7, 1.18, 0.24, 0.26, 0.24, 0.3, RED, WHITE),
        (4.7, 1.12, 0.30, 0.22, 0.30, 0.1, GREEN_BOX, RED),
        (5.6, 1.22, 0.22, 0.26, 0.24, 1.2, BLUE_BOX, RED),
    ]
    loop = fib_sphere(80)
    for g, (a, dist, w, h, d, rot, body, rib) in enumerate(gifts):
        areas = np.array([w * d, h * d, h * d, h * w, h * w])
        m = int(5000 * areas.sum())
        face = rng.choice(5, m, p=areas / areas.sum())
        fa, fb = rng.random(m) - 0.5, rng.random(m) - 0.5
        lx = np.select([face == 0, face == 1, face == 2], [fa * w, np.full(m, w / 2), np.full(m, -w / 2)], fa * w)
        ly = np.where(face == 0, h, (fb + 0.5) * h)
        lz = np.select([face == 0, face <= 2, face == 3], [fb * d, fa * d, np.full(m, d / 2)], -d / 2)
        n = np.array([[0, 1, 0], [1, 0, 0], [-1, 0, 0], [0, 0, 1], [0, 0, -1.0]])[face]
        on_x, on_z = np.abs(lx) < 0.032, np.abs(lz) < 0.032
        ribbon = np.select([face == 0, face <= 2], [on_x | on_z, on_z], on_x)
        bow = np.concatenate([loop * [0.05, 0.03, 0.025] + [sx * 0.045, h + 0.025, 0] for sx in (-1, 1)])
        bow_n = np.concatenate([loop, loop])
        pts = np.concatenate([np.stack([lx, ly, lz], 1), bow])
        nrms = np.concatenate([n, bow_n])
        cols = np.concatenate([np.where(ribbon[:, None], rib, body), np.broadcast_to(rib, bow.shape)])

        cr, sr = math.cos(rot), math.sin(rot)
        ry_mat = np.array([[cr, 0.0, sr], [0.0, 1.0, 0.0], [-sr, 0.0, cr]])
        centre = np.array([dist * math.cos(a), GROUND, dist * math.sin(a)])
        tg = T_GIFTS[0] + (T_GIFTS[1] - T_GIFTS[0]) * (g / max(len(gifts) - 1, 1))
        q.add(pts @ ry_mat.T + centre, nrms @ ry_mat.T, cols, GIFT, tg, centre=centre + [0, h * 0.5, 0], pop=True)

    return q.finalize()


def project(pts: np.ndarray, cols: int, rows: int, aspect: float):
    """Project 3D points into integer grid coordinates (sx, sy) and camera depth."""
    cam_z = 4.6
    scale = 114.0
    depth = cam_z - pts[:, 2]
    sx = np.rint(cols * 0.5 + pts[:, 0] * scale / depth).astype(np.int32)
    sy = np.rint(rows * 0.49 - pts[:, 1] * scale * aspect / depth).astype(np.int32)
    return sx, sy, depth


def put(char: np.ndarray, col: np.ndarray, y: int, x: int, text: str, rgb, mul: float = 1.0):
    """Write ASCII text into character and color buffers."""
    if not (0 <= y < char.shape[0]):
        return
    c = np.clip(np.asarray(rgb, dtype=np.float64) * mul, 0.0, 1.0)
    for i, ch in enumerate(text):
        px = x + i
        if 0 <= px < char.shape[1]:
            code = ord(ch)
            if 32 <= code < 127:
                char[y, px] = 0 if code == 32 else code
                col[y, px] = c


def point_in_poly(px: np.ndarray, py: np.ndarray, verts: list[tuple[float, float]]) -> np.ndarray:
    """Vectorized even-odd polygon inclusion test."""
    res = np.zeros_like(px, dtype=bool)
    n = len(verts)
    for i in range(n):
        x1, y1 = verts[i]
        x2, y2 = verts[(i + 1) % n]
        res ^= ((y1 > py) != (y2 > py)) & (px < (x2 - x1) * (py - y1) / (y2 - y1 + 1e-12) + x1)
    return res


def star(char, col, cx, cy, size, t, power, cell, flash=0.0):
    # thin rays first, then a filled five-pointed star on top;
    # when it lights up it bursts white with long rays, then settles to gold
    tint = np.array(GOLD) + (1 - np.array(GOLD)) * flash
    power = power * (1 + 1.6 * flash)
    for k in range(8):
        ang = k * TAU / 8 + 0.10 * np.sin(t * 0.7)
        if np.sin(ang) < -0.3:                         # no rays down into the tree
            continue
        reach = size * (3.0 + 0.8 * np.sin(t * 3 + k * 1.3)) * (1.0 if k % 2 == 0 else 0.78) * (1 + 0.8 * flash)
        ch = "-|/\\"[[0, 2, 1, 3][int(round((np.degrees(ang) % 180) / 45)) % 4]]
        for s in np.arange(size * 1.1, reach, 0.5):
            y, x = int(round(cy - np.sin(ang) * s)), int(round(cx + np.cos(ang) * s / cell))
            if 0 <= y < char.shape[0] and 0 <= x < char.shape[1] and col[y, x].max() < 0.75:
                put(char, col, y, x, ch, tint, power * 0.6 * (1 - s / reach))

    # Filled 5-pointed star polygon
    verts = []
    for k in range(10):
        a = math.pi * 0.5 + k * math.pi / 5.0
        r = size if k % 2 == 0 else size * 0.42
        verts.append((cx + math.cos(a) * r / cell, cy - math.sin(a) * r))

    x0 = max(0, int(math.floor(cx - size / cell)) - 1)
    x1 = min(char.shape[1], int(math.ceil(cx + size / cell)) + 2)
    y0 = max(0, int(math.floor(cy - size)) - 1)
    y1 = min(char.shape[0], int(math.ceil(cy + size)) + 2)
    if x1 <= x0 or y1 <= y0:
        return

    gx, gy = np.meshgrid(np.arange(x0, x1), np.arange(y0, y1))
    inside = point_in_poly(gx.astype(np.float64), gy.astype(np.float64), verts)
    dist = np.hypot((gx - cx) * cell, gy - cy) / max(size, 1e-6)
    ys, xs = gy[inside], gx[inside]
    ds = dist[inside]
    for py, px, d in zip(ys, xs, ds):
        ch = "@" if d < 0.35 else ("#" if d < 0.62 else ("*" if d < 0.84 else "+"))
        char[py, px] = ord(ch)
        col[py, px] = np.clip(tint * power * (0.90 + 0.35 * (1.0 - d)), 0.0, 1.0)


def make_ground(cols: int, rows: int, seed: int = 17) -> tuple[np.ndarray, np.ndarray, np.ndarray]:
    """Precompute perspective snowy ground plane rows."""
    rng = np.random.default_rng(seed)
    horizon = int(rows * 0.54)
    gy, gx = np.mgrid[horizon:rows, 0:cols]
    d = (gy - horizon) / max(1, rows - horizon)
    wave = np.sin(gx * 0.19 + gy * 0.65) + 0.6 * np.cos(gx * 0.08 - gy * 0.42)
    noise = rng.random(gy.shape)

    gchar = np.full(gy.shape, ord("."), dtype=np.int32)
    dash = (d > 0.22) & ((wave + noise * 0.9) > 1.15 - 0.55 * d)
    eq = (d > 0.58) & ((wave + noise * 0.7) > 1.55 - 0.35 * d)
    gchar[dash] = ord("-")
    gchar[eq] = ord("=")
    # Occasional sparse gaps near horizon for natural shimmer
    gchar[(d < 0.25) & (noise < 0.15)] = 0

    bright = (0.13 + 0.19 * d) * (0.75 + 0.25 * rng.random(gy.shape))
    gcol = np.stack([bright * 0.80, bright * 0.88, bright * 1.05], axis=-1)
    return horizon, gchar, gcol


class Snowfield:
    """Drifting background snowfall across the night sky."""

    def __init__(self, cols: int = COLS, rows: int = ROWS, n: int = 340, seed: int = 19):
        rng = np.random.default_rng(seed)
        self.cols = cols
        self.rows = rows
        self.x = rng.uniform(0.0, cols, n)
        self.y = rng.uniform(0.0, rows, n)
        self.vy = rng.uniform(1.8, 5.4, n)
        self.vx = rng.uniform(-0.8, -0.1, n)
        self.sway = rng.uniform(0.3, 1.4, n)
        self.phase = rng.uniform(0.0, TAU, n)
        self.bright = rng.uniform(0.35, 0.95, n)
        self.glyph = rng.choice(np.array([ord("."), ord("+"), ord("*")]), n, p=[0.46, 0.34, 0.20])

    def draw(self, char: np.ndarray, col: np.ndarray, t: float):
        ys = np.mod(self.y + self.vy * t, self.rows).astype(np.int32)
        xs = np.mod(self.x + self.vx * t + self.sway * np.sin(t * 0.8 + self.phase), self.cols).astype(np.int32)
        for x, y, b, g in zip(xs, ys, self.bright, self.glyph):
            if 0 <= y < self.rows and 0 <= x < self.cols:
                char[y, x] = g
                col[y, x] = (b * 0.88, b * 0.92, b)


def frame(scene, snow, ground, t, cols=COLS, rows=ROWS):
    """Render one frame of the ASCII scene and return (char, col, info)."""
    aspect = CW / CH
    char = np.zeros((rows, cols), dtype=np.int32)
    col = np.zeros((rows, cols, 3), dtype=np.float64)
    info = {"lights": 0, "letters": 0}

    # 1. Ground plane & snowfall
    horizon, gchar, gcol = ground
    char[horizon:, :] = gchar
    col[horizon:, :] = gcol
    snow.draw(char, col, t)

    # 2. 3D tree, ornaments, lights, presents
    pos = scene["pos"]
    nrm = scene["nrm"]
    base_col = scene["col"]
    kind = scene["kind"]
    t0 = scene["t0"]
    phase = scene["phase"]
    base = scene["base"]
    centre = scene["centre"]
    pop = scene["pop"]

    vis = t >= t0
    if np.any(vis):
        p = pos[vis].copy()
        n = nrm[vis].copy()
        c = base_col[vis].copy()
        k = kind[vis]
        dt = t - t0[vis]
        ph = phase[vis]
        b = base[vis]
        ctr = centre[vis]
        is_pop = pop[vis]

        if np.any(is_pop):
            s = np.clip(dt[is_pop] / 0.35, 0.0, 1.0)
            ease = 1.0 - (1.0 - s) ** 3 + 0.16 * np.sin(s * math.pi) * (1.0 - s)
            p[is_pop] = ctr[is_pop] + (p[is_pop] - ctr[is_pop]) * ease[:, None]

        # Rotate around vertical Y axis
        theta = ROT_SPEED * t
        ct, st = math.cos(theta), math.sin(theta)
        px = p[:, 0] * ct + p[:, 2] * st
        pz = -p[:, 0] * st + p[:, 2] * ct
        py = p[:, 1]
        nx = n[:, 0] * ct + n[:, 2] * st
        nz = -n[:, 0] * st + n[:, 2] * ct
        ny = n[:, 1]

        pts_rot = np.stack([px, py, pz], axis=1)
        sx, sy, depth = project(pts_rot, cols, rows, aspect)
        valid = (depth > 0.5) & (sx >= 0) & (sx < cols) & (sy >= 0) & (sy < rows)

        if np.any(valid):
            sx, sy, pz = sx[valid], sy[valid], pz[valid]
            nx, ny, nz = nx[valid], ny[valid], nz[valid]
            c, k, ph, b = c[valid], k[valid], ph[valid], b[valid]
            dt_v = dt[valid]

            # Directional lighting (richer ambient + highlight)
            ndotl = np.clip(nx * (-0.42) + ny * 0.58 + nz * 0.69, 0.0, 1.0)
            lit = (0.42 + 0.78 * ndotl) * b

            # Bright white growing leading edge as the tree builds bottom-up
            grow_mask = (k == LEAF) | (k == TRUNK) | (k == SNOW)
            if np.any(grow_mask):
                w_front = np.clip(1.0 - dt_v[grow_mask] / 0.42, 0.0, 1.0) ** 1.4
                c[grow_mask] = c[grow_mask] * (1.0 - w_front[:, None]) + np.array(WHITE) * w_front[:, None]
                lit[grow_mask] += 0.75 * w_front

            is_light = k == LIGHT
            if np.any(is_light):
                twinkle = 0.65 + 0.55 * np.sin(t * 4.8 + ph[is_light] * 3.0)
                lit[is_light] = 0.95 + 0.65 * twinkle

            is_tinsel = k == TINSEL
            if np.any(is_tinsel):
                sparkle = np.clip(np.sin(t * 6.0 + ph[is_tinsel] * TAU * 6.0), 0.0, 1.0) ** 4
                lit[is_tinsel] = 0.75 + 0.60 * ndotl[is_tinsel] + 0.65 * sparkle

            is_ball = k == BALL
            if np.any(is_ball):
                spec = np.clip(nz[is_ball], 0.0, 1.0) ** 5
                lit[is_ball] = 0.52 + 0.75 * ndotl[is_ball] + 0.70 * spec

            is_gift = k == GIFT
            if np.any(is_gift):
                lit[is_gift] = 0.54 + 0.72 * ndotl[is_gift]

            # Depth sort: far -> near
            order = np.argsort(pz, kind="mergesort")
            sx, sy = sx[order], sy[order]
            lit = lit[order]
            c = c[order]
            k = k[order]

            lum = np.clip(lit, 0.12, 1.45)
            idx = np.clip((lum / 1.25 * (len(RAMP_CODES) - 1)).astype(np.int32), 1, len(RAMP_CODES) - 1)
            codes = RAMP_CODES[idx]
            codes[k == LIGHT] = ord("*")
            codes[k == SNOW] = ord("*")

            char[sy, sx] = codes
            col[sy, sx] = np.clip(c * lit[:, None], 0.0, 1.0)

    # Count lit fairy lights (170 total)
    light_mask = (kind == LIGHT) & vis
    if np.any(light_mask):
        # Each bulb has 16 vertices
        info["lights"] = int(light_mask.sum()) // 16

    # 3. Apex star
    if t >= T_STAR:
        on = float(smooth((t - T_STAR) / 0.3))
        flash = float(np.clip(1.0 - (t - T_STAR) / 1.0, 0.0, 1.0) ** 2)
        tx, ty, _ = project(np.array([[0.0, Y1 + 0.09, 0.0]]), cols, rows, aspect)
        star(
            char,
            col,
            int(tx[0]),
            int(ty[0]),
            (2.0 + 2.0 * on) * (1.0 + 0.05 * math.sin(t * 2.5)),
            t,
            1.05,
            aspect,
            flash=flash,
        )

    # 4. Holiday banner
    if t > T_MSG:
        row, x0 = rows - 9, (cols - len(MESSAGE)) // 2
        shown = min(len(MESSAGE), int((t - T_MSG) * 10))
        char[row - 1 : row + 2, max(x0 - 3, 0) : x0 + shown + 3] = 0   # clear a band
        for i, ch in enumerate(MESSAGE[:shown]):
            if ch != " ":
                tint = (RED, GOLD, GREEN_BOX)[(i // 2 + int(t * 1.5)) % 3]
                put(char, col, row, x0 + i, ch, tint, 0.85 + 0.25 * np.sin(t * 5 + i))

    info["letters"] = int((char > 0).sum())
    return char, col, info


# window

class Renderer:
    def __init__(self, cols=COLS, rows=ROWS, cw=CW, ch=CH, font_px=FONT_PX, hud_px=15):
        self.cols, self.rows, self.cw, self.ch = cols, rows, cw, ch
        self.w, self.h = cols * cw, rows * ch
        font = pygame.font.SysFont(MONO, font_px)
        atlas = []
        for code in range(32, 127):
            s = pygame.Surface((cw, ch))
            g = font.render(chr(code), True, (255, 255, 255))
            s.blit(g, ((cw - g.get_width()) // 2, (ch - g.get_height()) // 2))
            atlas.append(pygame.surfarray.array3d(s).transpose(1, 0, 2))
        self.atlas = np.stack(atlas).astype(np.float32) / 255.0   # glyph, CH, CW, 3
        self.art = pygame.Surface((self.w, self.h))
        self.hud_font = pygame.font.SysFont(MONO, hud_px)

    def render(self, screen: pygame.Surface, char: np.ndarray, col: np.ndarray, t: float, info: dict[str, int]):
        idx = np.where(char >= 32, np.clip(char - 32, 0, 94), 0)
        glyphs = self.atlas[idx]                                  # (rows, cols, CH, CW, 3)
        rgb = (col * 255.0).astype(np.float32)[:, :, None, None, :]
        bg = np.array(BG, dtype=np.float32)
        pixels = np.clip(bg + glyphs * (rgb - bg), 0, 255).astype(np.uint8)
        buf = pixels.transpose(1, 3, 0, 2, 4).reshape(self.w, self.h, 3)
        pygame.surfarray.blit_array(self.art, buf)

        # Two-pass additive bloom for vibrant glow
        screen.blit(self.art, (0, 0))
        small1 = pygame.transform.smoothscale(self.art, (self.w // 4, self.h // 4))
        glow1 = pygame.transform.smoothscale(small1, (self.w, self.h))
        glow1.set_alpha(120)
        screen.blit(glow1, (0, 0), special_flags=pygame.BLEND_RGB_ADD)

        small2 = pygame.transform.smoothscale(self.art, (self.w // 10, self.h // 10))
        glow2 = pygame.transform.smoothscale(small2, (self.w, self.h))
        glow2.set_alpha(140)
        screen.blit(glow2, (0, 0), special_flags=pygame.BLEND_RGB_ADD)

        # Crisp HUD overlay
        timer_surf = self.hud_font.render(f"t {t:05.2f}s", True, SIGN)
        dot_x = self.w - timer_surf.get_width() - 28
        pygame.draw.circle(screen, ACCENT, (dot_x, 22), 3)
        screen.blit(timer_surf, (dot_x + 10, 14))

        deg = math.degrees(ROT_SPEED * t) % 360.0
        base_y = self.h - 118
        screen.blit(self.hud_font.render(HANDLE, True, SIGN), (18, base_y))
        screen.blit(self.hud_font.render(f"rotation {deg:06.2f}\u00b0", True, DIM), (18, base_y + 28))
        screen.blit(self.hud_font.render(f"lights {info['lights']:>4}", True, DIM), (188, base_y + 28))
        screen.blit(self.hud_font.render(f"letters {info['letters']:,}", True, DIM), (18, base_y + 52))

        hint_surf = self.hud_font.render(HINT, True, DIM)
        screen.blit(hint_surf, ((self.w - hint_surf.get_width()) // 2, self.h - 24))


def main():
    pygame.init()
    screen = pygame.display.set_mode((W, H))
    pygame.display.set_caption(TITLE)
    clock = pygame.time.Clock()

    renderer = Renderer()
    scene = build()
    snow = Snowfield()
    ground = make_ground(COLS, ROWS)

    t = 0.0
    paused = False
    running = True

    while running:
        dt = clock.tick(FPS) / 1000.0
        for event in pygame.event.get():
            if event.type == pygame.QUIT:
                running = False
            elif event.type == pygame.KEYDOWN:
                if event.key == pygame.K_ESCAPE:
                    running = False
                elif event.key == pygame.K_SPACE:
                    paused = not paused
                elif event.key == pygame.K_r:
                    t = 0.0
                    paused = False
                elif event.key == pygame.K_s:
                    pygame.image.save(screen, f"christmas_tree_{int(time.time())}.png")

        if not paused:
            t += dt

        char, col, info = frame(scene, snow, ground, t)
        renderer.render(screen, char, col, t, info)
        pygame.display.flip()

    pygame.quit()


if __name__ == "__main__":
    main()
