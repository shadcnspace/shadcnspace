/**
 * Santa's team, assembled from two cut-outs: one reindeer, repeated six times, and the sleigh.
 * Each reindeer is puppeted so it can gallop, every leg swung from the hip and folded at the knee.
 * The leg outlines are measured in the pixels of reindeer.webp, so new artwork needs new ones.
 * Everything faces left, and positions are in team units with the origin at the top left.
 */

type Ctx = CanvasRenderingContext2D;
type Point = [number, number];

export const TEAM_WIDTH = 1720;
export const TEAM_HEIGHT = 490;

/** Where the runners and the near hooves stand */
const GROUND = 480;
const SLEIGH = { x: 1040, scale: 0.5 };
const NEAR = { x: [0, 285, 570], scale: 0.42, lift: 0 };
const FAR = { x: [120, 405, 690], scale: 0.39, lift: 34 };

/** Points where the team touches the snow, for shadows and the landing puff */
export const CONTACTS: Point[] = [
  ...NEAR.x.flatMap((x): Point[] => [[x + 168, GROUND], [x + 395, GROUND]]),
  // the sleigh is turned towards the viewer, so its far runner stands higher
  [SLEIGH.x + 75, GROUND - 42],
  [SLEIGH.x + 290, GROUND - 5],
  [SLEIGH.x + 500, GROUND - 29],
];
/** The pile of gifts, where the greeting's letters come from */
export const CART: Point = [1615, 98];
/** The back of the sleigh and of its runner, where the dust trails from */
export const STERN: Point = [1710, 383];
export const RUNNER: Point = [1665, 418];

/** Sprites are prepared at this share of their size, close to how large they are ever shown */
const RES = 0.5;

/** Outline below the belly, hip, knee, stride offset, swing and knee fold */
const LEGS: [number[], Point, Point, number, number, number][] = [
  [[370,658, 444,658, 434,690, 422,750, 411,840, 406,880, 416,918, 386,935, 371,948, 304,946, 314,915, 351,882, 374,840, 370,760], [410, 600], [396, 770], 3.5, 0.5, -1.1],
  [[814,670, 876,670, 902,680, 936,712, 934,732, 908,780, 902,870, 906,910, 894,930, 864,935, 856,948, 792,946, 804,920, 846,882, 856,850, 874,760, 864,700], [846, 610], [906, 732], 0.5, 0.42, 0.8],
  [[446,660, 522,660, 516,705, 506,780, 506,850, 526,912, 528,932, 498,944, 488,962, 420,958, 434,925, 466,892, 474,860, 458,760, 450,685], [484, 600], [484, 772], 2.8, 0.5, -1.1],
  [[930,670, 1021,670, 1040,692, 1038,732, 1032,762, 1058,860, 1081,905, 1084,928, 1060,934, 1056,962, 978,960, 994,930, 1011,898, 1004,860, 986,760, 970,712], [956, 610], [1018, 725], 0.0, 0.42, 0.8],
];

const canvas = (width: number, height: number) => {
  const c = document.createElement("canvas");
  c.width = width;
  c.height = height;
  return c;
};

/** A smaller copy of an image, optionally dimmed, so no frame has to scale or filter the original */
const prepare = (art: HTMLImageElement, dim = 0) => {
  const c = canvas(
    Math.round(art.naturalWidth * RES),
    Math.round(art.naturalHeight * RES),
  );
  const g = c.getContext("2d")!;
  g.imageSmoothingQuality = "high";
  g.drawImage(art, 0, 0, c.width, c.height);
  if (dim) {
    g.globalCompositeOperation = "source-atop";
    g.fillStyle = `rgba(6, 10, 30, ${dim})`;
    g.fillRect(0, 0, c.width, c.height);
  }
  return c;
};

const trace = (c: Ctx, outline: number[], grow: number) => {
  c.beginPath();
  for (let i = 0; i < outline.length; i += 2) c.lineTo(outline[i], outline[i + 1]);
  c.closePath();
  c.lineJoin = "round";
  c.lineWidth = grow;
  c.fill();
  c.stroke();
};

const turn = (c: Ctx, [x, y]: Point, angle: number) => {
  c.translate(x, y);
  c.rotate(angle);
  c.translate(-x, -y);
};

/** Cuts one reindeer into a body and jointed legs, and returns a painter in its own pixels */
const buildReindeer = (art: HTMLCanvasElement) => {
  const { width, height } = art;
  const small = (n: number) => Math.round(n * RES);
  const outlines = LEGS.map(([outline, hip, knee, ...stride]) => [
    outline.map(small),
    hip.map(small) as Point,
    knee.map(small) as Point,
    ...stride,
  ]) as typeof LEGS;

  const body = canvas(width, height);
  const b = body.getContext("2d")!;
  b.drawImage(art, 0, 0);
  b.globalCompositeOperation = "destination-out";
  for (const [outline] of outlines) {
    const top = Math.min(...outline.filter((_, i) => i % 2 === 1));
    b.save();
    b.beginPath();
    b.rect(0, top + 1, width, height);
    b.clip();
    trace(b, outline, 7);
    b.restore();
  }

  const legs = outlines.map(([outline, hip, knee, offset, swing, fold]) => {
    const xs = outline.filter((_, i) => i % 2 === 0);
    const ys = outline.filter((_, i) => i % 2 === 1);
    const top = Math.min(...ys);
    const across = xs.filter((_, i) => ys[i] <= top + 4);
    const left = Math.min(...across);
    const right = Math.max(...across);
    const round = ((right - left) / 2) * 0.8;

    // the leg, carried up to the hip so no gap opens behind the belly as it swings
    const whole = canvas(width, height);
    const w = whole.getContext("2d")!;
    trace(w, outline, 4);
    trace(w, [left, top + 3, right, top + 3, hip[0] + round, hip[1], hip[0] - round, hip[1]], 1);
    w.beginPath();
    w.arc(hip[0], hip[1], round, 0, Math.PI * 2);
    w.fill();
    w.globalCompositeOperation = "source-in";
    w.drawImage(art, 0, 0);

    // split at the knee into two small pieces
    const x = Math.floor(Math.min(...xs, hip[0] - round)) - 6;
    const span = Math.ceil(Math.max(...xs, hip[0] + round)) + 6 - x;
    const cut = (from: number, to: number) => {
      const piece = canvas(span, to - from);
      piece.getContext("2d")!.drawImage(whole, -x, -from);
      return { piece, x, y: from };
    };
    const upper = cut(Math.floor(hip[1] - round) - 2, knee[1] + 10);
    const lower = cut(knee[1] - 10, Math.ceil(Math.max(...ys)) + 6);
    return { hip, knee, offset, swing, fold, upper, lower };
  });

  /** Paints in the pixels of the full size artwork */
  return (c: Ctx, gallop: number, reach: number) => {
    c.save();
    c.scale(1 / RES, 1 / RES);
    if (reach < 0.002) {
      c.drawImage(art, 0, 0);
      c.restore();
      return;
    }
    for (const leg of legs) {
      const phase = gallop + leg.offset;
      c.save();
      turn(c, leg.hip, leg.swing * Math.sin(phase) * reach);
      c.save();
      // the knee folds while the leg comes forward, and straightens to push off
      turn(c, leg.knee, leg.fold * Math.max(0, Math.cos(phase)) * reach);
      c.drawImage(leg.lower.piece, leg.lower.x, leg.lower.y);
      c.restore();
      c.drawImage(leg.upper.piece, leg.upper.x, leg.upper.y);
      c.restore();
    }
    c.drawImage(body, 0, 0);
    c.restore();
  };
};

/**
 * Returns a painter for the whole team.
 * gallop is the stride phase in radians, reach is 1 at full run and 0 standing still.
 */
export const buildTeam = (reindeer: HTMLImageElement, sleigh: HTMLImageElement) => {
  const near = buildReindeer(prepare(reindeer));
  // the far row is dimmed, which sets it back in the distance
  const far = buildReindeer(prepare(reindeer, 0.34));
  const santa = prepare(sleigh);
  const { naturalWidth: deerW, naturalHeight: deerH } = reindeer;

  const row = (c: Ctx, side: typeof NEAR, gallop: number, reach: number, shift: number) => {
    side.x.forEach((x, i) => {
      const phase = gallop + i * 1.2 + shift;
      const w = deerW * side.scale;
      const h = deerH * side.scale;
      c.save();
      // the whole animal rises and rocks a little with each stride
      c.translate(x + w / 2, GROUND - side.lift - h / 2 - Math.abs(Math.sin(phase)) * 9 * reach);
      c.rotate(Math.sin(phase + 0.8) * 0.035 * reach);
      c.scale(side.scale, side.scale);
      c.translate(-deerW / 2, -deerH / 2);
      (side === FAR ? far : near)(c, phase, reach);
      c.restore();
    });
  };

  /** Slack reins from the front of the sleigh to each harness */
  const reins = (c: Ctx, side: typeof NEAR, gallop: number, reach: number) => {
    c.strokeStyle = side === FAR ? "rgb(104, 14, 22)" : "rgb(150, 20, 30)";
    c.lineWidth = 3;
    c.lineCap = "round";
    side.x.forEach((x, i) => {
      const toX = x + 636 * side.scale;
      const toY = GROUND - side.lift - (deerH - 570) * side.scale;
      const fromX = SLEIGH.x + 6;
      const fromY = GROUND - 267;
      c.beginPath();
      c.moveTo(fromX, fromY);
      c.quadraticCurveTo(
        (fromX + toX) / 2,
        (fromY + toY) / 2 + 26 + Math.sin(gallop * 0.7 + i) * 8 * reach,
        toX,
        toY,
      );
      c.stroke();
    });
  };

  return (c: Ctx, gallop: number, reach: number) => {
    row(c, FAR, gallop, reach, 0.9);
    reins(c, FAR, gallop, reach);
    row(c, NEAR, gallop, reach, 0);
    reins(c, NEAR, gallop, reach);
    c.drawImage(
      santa,
      SLEIGH.x,
      GROUND - sleigh.naturalHeight * SLEIGH.scale + 1,
      sleigh.naturalWidth * SLEIGH.scale,
      sleigh.naturalHeight * SLEIGH.scale,
    );
  };
};

/* Scene helpers: timing, curves, sprites and particle types used by the hero */

/** Seconds in the air, then a short settle before the greeting appears */
export const FLIGHT = 2.5;
export const SETTLE = 0.3;
/** Seconds between one letter leaving the cart and the next */
export const LETTER_GAP = 0.09;
/** Seconds each letter spends travelling from the cart to its place */
export const LETTER_FLIGHT = 0.8;
/** Seconds the gold glow takes to cool once a letter has landed */
export const LETTER_GLOW = 0.8;
/** A band of light runs along the finished greeting this often */
export const SHINE_EVERY = 5;

/** Canvas colours as r, g, b, since gradients need the same colour at both ends */
export const SNOW_RGB = "232, 241, 255";
export const DUST_RGB = "255, 226, 160";

/** x, y and scale. Scale is depth: small is far away, 1 is overhead */
export type PathPoint = [number, number, number];

/** Catmull-Rom curve through the points, u from 0 to 1 */
export const spline = (pts: PathPoint[], u: number): PathPoint => {
  const last = pts.length - 1;
  if (u >= 1) return pts[last];
  const s = Math.max(u, 0) * last;
  const i = Math.floor(s);
  const f = s - i;
  const p0 = pts[Math.max(i - 1, 0)];
  const p1 = pts[i];
  const p2 = pts[i + 1];
  const p3 = pts[Math.min(i + 2, last)];
  const at = (k: 0 | 1 | 2) =>
    0.5 *
    (2 * p1[k] +
      (p2[k] - p0[k]) * f +
      (2 * p0[k] - 5 * p1[k] + 4 * p2[k] - p3[k]) * f * f +
      (3 * p1[k] - p0[k] - 3 * p2[k] + p3[k]) * f * f * f);
  return [at(0), at(1), at(2)];
};

export const clamp = (v: number, lo: number, hi: number) =>
  Math.min(Math.max(v, lo), hi);
export const smooth = (t: number) => {
  const x = clamp(t, 0, 1);
  return x * x * (3 - 2 * x);
};
/** Runs at a steady speed and only pulls up over the last stretch */
export const glide = (t: number) => {
  const x = clamp(t, 0, 1);
  return x < 0.7 ? x / 0.85 : 1 - Math.pow(1 - x, 2) / 0.51;
};

export const gradientSprite = (
  size: number,
  rgb: string,
  stops: [number, number][],
) => {
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  const half = size / 2;
  const grad = g.createRadialGradient(half, half, 0, half, half, half);
  for (const [at, alpha] of stops) grad.addColorStop(at, `rgba(${rgb}, ${alpha})`);
  g.fillStyle = grad;
  g.fillRect(0, 0, size, size);
  return c;
};

/** A fine six armed crystal, used sparingly in the mid distance */
export const crystalSprite = () => {
  const size = 96;
  const c = document.createElement("canvas");
  c.width = c.height = size;
  const g = c.getContext("2d")!;
  g.translate(size / 2, size / 2);
  g.lineCap = "round";
  if ("filter" in g) g.filter = "blur(0.8px)";
  g.strokeStyle = `rgba(${SNOW_RGB}, 0.9)`;
  for (let arm = 0; arm < 6; arm++) {
    g.lineWidth = 1.8;
    g.beginPath();
    g.moveTo(0, 0);
    g.lineTo(0, -40);
    g.stroke();
    g.lineWidth = 1.1;
    for (const [from, len] of [
      [15, 11],
      [26, 8],
    ]) {
      g.beginPath();
      g.moveTo(-len * 0.8, -from - len);
      g.lineTo(0, -from);
      g.lineTo(len * 0.8, -from - len);
      g.stroke();
    }
    g.rotate(Math.PI / 3);
  }
  return c;
};

/** A tiny glint, a soft point with a thin cross */
export const glintSprite = (rgb: string) => {
  const c = document.createElement("canvas");
  c.width = c.height = 64;
  const g = c.getContext("2d")!;
  const halo = g.createRadialGradient(32, 32, 0, 32, 32, 14);
  halo.addColorStop(0, `rgba(${rgb}, 1)`);
  halo.addColorStop(1, `rgba(${rgb}, 0)`);
  g.fillStyle = halo;
  g.fillRect(0, 0, 64, 64);
  for (const [w, h] of [
    [62, 1.4],
    [1.4, 62],
  ]) {
    const line = g.createLinearGradient(32 - w / 2, 32 - h / 2, 32 + w / 2, 32 + h / 2);
    line.addColorStop(0, `rgba(${rgb}, 0)`);
    line.addColorStop(0.5, `rgba(${rgb}, 0.9)`);
    line.addColorStop(1, `rgba(${rgb}, 0)`);
    g.fillStyle = line;
    g.fillRect(32 - w / 2, 32 - h / 2, w, h);
  }
  return c;
};

export type Flake = {
  x: number;
  y: number;
  /** Depth: 0 far away, 1 right in front of the lens */
  z: number;
  kind: "dot" | "crystal";
  phase: number;
  flutter: number;
  spin: number;
  alpha: number;
};

export type Dust = {
  x: number;
  y: number;
  vx: number;
  vy: number;
  age: number;
  life: number;
  size: number;
  glint: boolean;
  phase: number;
};

export const DUST_LIMIT = 900;
/** Flakes at or beyond this depth are drawn in front of everything */
export const NEAR_DEPTH = 0.86;
