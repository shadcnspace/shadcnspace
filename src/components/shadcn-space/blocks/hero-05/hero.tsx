"use client";

import { useEffect, useRef, useState } from "react";
import { Google_Sans, Great_Vibes } from "next/font/google";
import Image from "next/image";
import { MotionConfig, motion } from "motion/react";
import Navbar, {
  type NavLinkItem,
} from "@/components/shadcn-space/blocks/hero-05/navbar";
import {
  buildTeam,
  CART,
  clamp,
  CONTACTS,
  crystalSprite,
  DUST_LIMIT,
  DUST_RGB,
  type Dust,
  FLIGHT,
  type Flake,
  glide,
  glintSprite,
  gradientSprite,
  LETTER_FLIGHT,
  LETTER_GAP,
  LETTER_GLOW,
  NEAR_DEPTH,
  type PathPoint,
  RUNNER,
  SETTLE,
  SHINE_EVERY,
  smooth,
  SNOW_RGB,
  spline,
  STERN,
  TEAM_HEIGHT,
  TEAM_WIDTH,
} from "@/components/shadcn-space/blocks/hero-05/team";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

const sans = Google_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});
const script = Great_Vibes({
  subsets: ["latin"],
  weight: "400",
});

const EASE = [0.16, 1, 0.3, 1] as const;

export type HeroCopy = {
  title: string;
  /** A line break splits it into two lines from small screens up */
  subline: string;
  /** Read out by screen readers in place of the animated scene */
  sceneLabel: string;
};

export type Hero05Props = {
  links: NavLinkItem[];
  cta: NavLinkItem;
  /** The two buttons under the greeting */
  actions: { primary: NavLinkItem; secondary: NavLinkItem };
  copy: HeroCopy;
  background: { src: string; alt: string };
  /** Transparent cut-outs, facing left: one standing reindeer, and Santa in the sleigh */
  artwork: { reindeer: string; sleigh: string };
};


const Hero05 = ({
  links,
  cta,
  actions,
  copy,
  background,
  artwork,
}: Hero05Props) => {
  const sectionRef = useRef<HTMLElement>(null);
  const backRef = useRef<HTMLCanvasElement>(null);
  const teamRef = useRef<HTMLCanvasElement>(null);
  const frontRef = useRef<HTMLCanvasElement>(null);
  const greetingRef = useRef<HTMLDivElement>(null);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const section = sectionRef.current;
    const back = backRef.current;
    const team = teamRef.current;
    const front = frontRef.current;
    const b = back?.getContext("2d");
    const t2 = team?.getContext("2d");
    const f = front?.getContext("2d");
    if (!section || !back || !team || !front || !b || !t2 || !f) return;

    const dot = gradientSprite(32, SNOW_RGB, [
      [0, 1],
      [0.4, 0.8],
      [1, 0],
    ]);
    const dust = gradientSprite(32, DUST_RGB, [
      [0, 1],
      [0.3, 0.55],
      [1, 0],
    ]);
    const bokeh = gradientSprite(64, SNOW_RGB, [
      [0, 0.5],
      [0.65, 0.34],
      [0.92, 0.12],
      [1, 0],
    ]);
    const crystal = crystalSprite();
    const glint = glintSprite(DUST_RGB);
    const sparkle = glintSprite(SNOW_RGB);

    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const reindeerArt = new window.Image();
    const sleighArt = new window.Image();
    /** The flight waits for the artwork, so he never arrives invisible */
    let ready = false;
    let paint: ReturnType<typeof buildTeam> | null = null;
    let gallop = 0;

    let W = 0;
    let H = 0;
    let ratio = 1;
    /** Pixels per drawing unit when the team is at full size */
    let k = 0;
    let path: PathPoint[] = [];
    let table: { len: number; u: number }[] = [];

    const flakes: Flake[] = Array.from({ length: 210 }, (_, i) => {
      const z = Math.pow(Math.random(), 1.5);
      return {
        x: Math.random(),
        y: Math.random(),
        z: i % 19 === 0 ? 0.9 + Math.random() * 0.1 : z,
        kind: z > 0.55 && z < NEAR_DEPTH && i % 9 === 0 ? "crystal" : "dot",
        phase: Math.random() * Math.PI * 2,
        flutter: 0.5 + Math.random() * 1.2,
        spin: (Math.random() - 0.5) * 1.2,
        alpha: 0.45 + Math.random() * 0.5,
      };
    });

    const stars = Array.from({ length: 120 }, () => ({
      x: Math.random(),
      y: Math.random() * 0.5,
      r: 0.4 + Math.random() * 0.9,
      alpha: 0.25 + Math.random() * 0.6,
      rate: 0.5 + Math.random() * 1.6,
      phase: Math.random() * 10,
    }));
    const glitter = Array.from({ length: 40 }, () => ({
      x: Math.random(),
      y: 0.74 + Math.random() * 0.26,
      size: 4 + Math.random() * 7,
      rate: 0.4 + Math.random() * 1.3,
      phase: Math.random() * 10,
    }));
    const motes: Dust[] = [];
    /** Sparkles that carry the letters, drawn in front of them */
    const sparks: Dust[] = [];
    /** Snow thrown up as the team touches down */
    const puffs: Dust[] = [];
    let touched = false;
    /** The greeting's letters in reading order, moved by hand so they stay in step with their sparkles */
    const letters = Array.from(
      section.querySelectorAll<HTMLElement>("[data-letter]"),
    );
    /** How far through its journey each letter was last frame */
    const progress = letters.map(() => 0);
    const written = (letters.length - 1) * LETTER_GAP + LETTER_FLIGHT;

    /** Where a letter rests, measured from the section and unaffected by its transform */
    const restingBox = (el: HTMLElement) => {
      let x = 0;
      let y = 0;
      let node: HTMLElement | null = el;
      while (node && node !== section) {
        x += node.offsetLeft;
        y += node.offsetTop;
        node = node.offsetParent as HTMLElement | null;
      }
      return { x, y, w: el.offsetWidth, h: el.offsetHeight };
    };

    const fit = (canvas: HTMLCanvasElement) => {
      canvas.width = Math.round(W * ratio);
      canvas.height = Math.round(H * ratio);
    };

    const layout = () => {
      W = section.clientWidth;
      H = section.clientHeight;
      ratio = Math.min(window.devicePixelRatio || 1, 1.5);
      fit(back);
      fit(team);
      fit(front);

      const width = W < 640 ? W * 0.98 : Math.min(W * 0.68, H * 1.35, 1100);
      k = width / TEAM_WIDTH;

      // he lands with his hooves on the snow, below the greeting and never off the bottom
      const greeting = greetingRef.current;
      const textBottom = greeting ? greeting.offsetTop + greeting.offsetHeight : 0;
      const drop = TEAM_HEIGHT * 0.48 * k * 0.95;
      const rest = Math.min(
        Math.max(H * 0.9 - drop, textBottom + drop * 0.8 + 12),
        H - drop - 8,
      );

      // he appears small and far off at the top right and comes down to land in the middle
      path = [
        [W + width * 0.16, H * 0.12, 0.25],
        [W * 0.8, H * 0.24, 0.55],
        [W * 0.62, rest - H * 0.16, 0.8],
        [W * 0.5, rest, 0.95],
      ];

      table = [];
      let len = 0;
      let prev = path[0];
      for (let i = 0; i <= 600; i++) {
        const u = i / 600;
        const p = spline(path, u);
        len += Math.hypot(p[0] - prev[0], p[1] - prev[1]);
        table.push({ len, u });
        prev = p;
      }

    };

    /** Point a share of the way along the path by distance */
    const along = (share: number): PathPoint => {
      const target = clamp(share, 0, 1) * table[table.length - 1].len;
      let lo = 0;
      let hi = table.length - 1;
      while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (table[mid].len < target) lo = mid + 1;
        else hi = mid;
      }
      return spline(path, table[lo].u);
    };

    let elapsed = 0;
    let tilt = 0;
    let shown = false;
    let tail: [number, number] | null = null;

    const emit = (
      from: [number, number],
      to: [number, number],
      count: number,
      spread: number,
      scale: number,
    ) => {
      for (let i = 0; i < count && motes.length < DUST_LIMIT; i++) {
        const q = Math.random();
        const angle = Math.random() * Math.PI * 2;
        const push = 3 + Math.random() * 16 * spread;
        motes.push({
          x: from[0] + (to[0] - from[0]) * q + (Math.random() - 0.5) * 8,
          y: from[1] + (to[1] - from[1]) * q + (Math.random() - 0.5) * 8,
          vx: Math.cos(angle) * push,
          vy: Math.sin(angle) * push + 3,
          age: 0,
          life: 1.4 + Math.random() * 2.2,
          size: (1.6 + Math.random() * 4.5) * (0.5 + scale * 0.5),
          glint: Math.random() < 0.1,
          phase: Math.random() * 10,
        });
      }
    };

    const frame = (dt: number, now: number) => {
      const sec = now / 1000;
      if (ready) elapsed += dt;
      const t = Math.min(elapsed / FLIGHT, 1);
      const settle = smooth((elapsed - FLIGHT) / SETTLE);

      const [px, py, depth] = along(glide(t));
      const [nx, ny] = along(glide(Math.min(t + 0.01, 1)));
      const vx = nx - px;
      const vy = ny - py;

      // banks gently into the descent, then levels out
      const aim =
        t >= 1
          ? 0
          : -clamp(Math.atan2(vy, Math.abs(vx) + 0.001) * 0.42, -0.26, 0.26) *
            Math.pow(1 - t, 0.4);
      tilt += (aim - tilt) * (1 - Math.exp(-dt * 4));

      /** 0 in the air, 1 standing on the snow */
      const landed = smooth((t - 0.6) / 0.4);
      const rot = tilt;
      const cx = px;
      const cy = py;
      const scale = k * depth;

      /** A point of the team, given in its units, as it is on screen */
      const onScreen = ([x, y]: [number, number]): [number, number] => {
        const dx = (x - TEAM_WIDTH / 2) * scale;
        const dy = (y - TEAM_HEIGHT / 2) * scale;
        return [
          cx + Math.cos(rot) * dx - Math.sin(rot) * dy,
          cy + Math.sin(rot) * dx + Math.cos(rot) * dy,
        ];
      };

      // dust leaves the back of the sleigh and the runners
      const strength =
        elapsed < FLIGHT * 0.88
          ? 1
          : Math.max(
              0,
              1 - (elapsed - FLIGHT * 0.88) / (FLIGHT * 0.12 + SETTLE + 0.8),
            );
      const stern = onScreen(STERN);
      if (ready && strength > 0 && !still) {
        emit(
          tail ?? stern,
          stern,
          Math.round((4 * strength + Math.random() * 4 * strength) * (0.4 + depth * 0.6)),
          1,
          depth,
        );
        const runner = onScreen(RUNNER);
        emit(runner, runner, Math.random() < 0.9 * strength ? 2 : 0, 0.6, depth);
      }
      tail = stern;

      b.setTransform(ratio, 0, 0, ratio, 0, 0);
      t2.setTransform(ratio, 0, 0, ratio, 0, 0);
      f.setTransform(ratio, 0, 0, ratio, 0, 0);
      b.clearRect(0, 0, W, H);
      t2.clearRect(0, 0, W, H);
      f.clearRect(0, 0, W, H);

      for (const s of stars) {
        const tw = 0.55 + 0.45 * Math.sin(sec * s.rate + s.phase);
        b.globalAlpha = s.alpha * tw;
        b.drawImage(dot, s.x * W - s.r * 2, s.y * H - s.r * 2, s.r * 4, s.r * 4);
      }

      // glitter on the snow, brief sharp flashes
      b.globalCompositeOperation = "lighter";
      for (const g of glitter) {
        const flash = Math.pow(Math.max(0, Math.sin(sec * g.rate + g.phase)), 16);
        if (flash < 0.02) continue;
        b.globalAlpha = flash * 0.8;
        b.drawImage(sparkle, g.x * W - g.size / 2, g.y * H - g.size / 2, g.size, g.size);
      }
      b.globalCompositeOperation = "source-over";

      // snow: gusts of wind, flutter and depth. The nearest flakes are large, soft and fall in front
      const gust = Math.sin(sec * 0.23) * 0.5 + Math.sin(sec * 0.61 + 2) * 0.3;
      for (const fl of flakes) {
        const near = fl.z >= NEAR_DEPTH;
        const fall = 0.016 + fl.z * 0.09;
        if (!still) {
          fl.y += fall * dt;
          fl.x +=
            ((gust * 14 + Math.sin(sec * fl.flutter + fl.phase) * 8) *
              (0.4 + fl.z) *
              dt) /
            W;
          if (fl.y > 1.04) {
            fl.y = -0.04;
            fl.x = Math.random();
          }
          if (fl.x < -0.04) fl.x += 1.08;
          if (fl.x > 1.04) fl.x -= 1.08;
        }
        const fade = Math.min(1, Math.max(0, fl.y / 0.06), Math.max(0, (1 - fl.y) / 0.1));
        const ctx = near ? f : b;
        if (near) {
          const r = 6 + (fl.z - NEAR_DEPTH) * 90;
          ctx.globalAlpha = fl.alpha * 0.5 * fade;
          ctx.drawImage(bokeh, fl.x * W - r, fl.y * H - r, r * 2, r * 2);
        } else if (fl.kind === "crystal") {
          const r = 3.5 + fl.z * 6;
          ctx.globalAlpha = fl.alpha * 0.7 * fade;
          ctx.save();
          ctx.translate(fl.x * W, fl.y * H);
          ctx.rotate(fl.phase + sec * fl.spin * 0.4);
          ctx.drawImage(crystal, -r, -r, r * 2, r * 2);
          ctx.restore();
        } else {
          const r = 0.6 + fl.z * 2.8;
          ctx.globalAlpha = fl.alpha * (0.45 + fl.z * 0.55) * fade;
          ctx.drawImage(dot, fl.x * W - r, fl.y * H - r, r * 2, r * 2);
        }
      }

      // dust trail, behind the team
      b.globalCompositeOperation = "lighter";
      for (let i = motes.length - 1; i >= 0; i--) {
        const m = motes[i];
        m.age += dt;
        if (m.age >= m.life) {
          motes.splice(i, 1);
          continue;
        }
        m.vx *= 1 - dt * 1.1;
        m.vy = m.vy * (1 - dt * 1.1) + 7 * dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        const life = m.age / m.life;
        const shimmer = 0.65 + 0.35 * Math.sin(m.age * 11 + m.phase);
        b.globalAlpha = Math.min(1, life * 12) * Math.pow(1 - life, 1.6) * shimmer * 0.9;
        const size = m.glint ? m.size * 3.2 : m.size * (1 - life * 0.4);
        b.drawImage(m.glint ? glint : dust, m.x - size / 2, m.y - size / 2, size, size);
      }
      b.globalAlpha = 1;
      b.globalCompositeOperation = "source-over";

      // where each hoof and runner is on screen
      const feet = CONTACTS.map(onScreen);
      const soft = (x: number, y: number, rx: number, ry: number, rgb: string, alpha: number) => {
        t2.save();
        t2.translate(x, y);
        t2.scale(rx, ry);
        const g = t2.createRadialGradient(0, 0, 0, 0, 0, 1);
        g.addColorStop(0, `rgba(${rgb}, ${alpha})`);
        g.addColorStop(1, `rgba(${rgb}, 0)`);
        t2.fillStyle = g;
        t2.fillRect(-1, -1, 2, 2);
        t2.restore();
      };

      // shadows under the team, which is what makes it sit on the ground
      if (paint && landed > 0) {
        for (const [x, y] of feet) soft(x, y, 120 * scale, 22 * scale, "22, 34, 72", 0.7 * landed);
      }

      // the team, facing left as drawn
      // full gallop on the way in, slowing to a stand as he touches down
      const reach = still ? 0 : 1 - smooth((elapsed - FLIGHT * 0.8) / (FLIGHT * 0.2 + SETTLE));
      if (ready) gallop += dt * Math.PI * 2 * (1 + 1.7 * reach);

      if (paint) {
        t2.save();
        t2.translate(cx, cy);
        t2.rotate(rot);
        t2.scale(scale, scale);
        t2.translate(-TEAM_WIDTH / 2, -TEAM_HEIGHT / 2);
        paint(t2, gallop, reach);
        t2.restore();

        // a little loose snow over the hooves and runners, so they press into it
        if (landed > 0) {
          for (const [x, y] of feet) soft(x, y + 2 * scale, 48 * scale, 9 * scale, "178, 196, 236", 0.7 * landed);
        }
      }

      if (!touched && ready && t >= 0.97) {
        touched = true;
        if (!still) {
          for (const [x, y] of feet) {
            for (let n = 0; n < 26; n++) {
              puffs.push({
                x: x + (Math.random() - 0.5) * 60 * scale,
                y,
                vx: (Math.random() - 0.5) * 150,
                vy: -20 - Math.random() * 80,
                age: 0,
                life: 0.6 + Math.random() * 0.9,
                size: 3 + Math.random() * 12,
                glint: false,
                phase: 0,
              });
            }
          }
        }
      }
      for (let i = puffs.length - 1; i >= 0; i--) {
        const m = puffs[i];
        m.age += dt;
        if (m.age >= m.life) {
          puffs.splice(i, 1);
          continue;
        }
        m.vx *= 1 - dt * 2;
        m.vy += 130 * dt;
        m.x += m.vx * dt;
        m.y += m.vy * dt;
        t2.globalAlpha = 1 - m.age / m.life;
        t2.drawImage(dot, m.x - m.size / 2, m.y - m.size / 2, m.size, m.size);
      }
      t2.globalAlpha = 1;

      // the greeting leaves the cart one letter at a time, each riding a comet of sparkles
      const write = elapsed - FLIGHT - SETTLE;
      if (write >= 0) {
        const spark = (x: number, y: number, burst: number, size: number, life = 0.5 + Math.random() * 0.9) => {
          if (still) return;
          const angle = Math.random() * Math.PI * 2;
          const push = Math.random() * burst;
          sparks.push({
            x,
            y,
            vx: Math.cos(angle) * push,
            vy: Math.sin(angle) * push,
            age: 0,
            life,
            size,
            glint: Math.random() < 0.7,
            phase: Math.random() * 10,
          });
        };
        /** The pile of gifts at the back of the sleigh */
        const [cartX, cartY] = onScreen(CART);
        /** Time into the band of light that runs along the finished greeting */
        const shine = (write - written - 0.3) % SHINE_EVERY;

        letters.forEach((el, i) => {
          const since = write - i * LETTER_GAP;
          const p = clamp(since / LETTER_FLIGHT, 0, 1);
          const before = progress[i];
          progress[i] = p;
          if (p <= 0) return;

          const box = restingBox(el);
          const toX = box.x + box.w / 2;
          const toY = box.y + box.h / 2;
          if (p < 1) {
            // lifts out of the cart, swoops high and drops into place with a small overshoot of size
            const e = p * p * (3 - 2 * p);
            const x1 = cartX + (toX - cartX) * 0.1;
            const y1 = cartY - H * 0.3;
            const x2 = toX + (cartX - toX) * 0.12;
            const y2 = toY - H * 0.14;
            const q = 1 - e;
            const x = q * q * q * cartX + 3 * q * q * e * x1 + 3 * q * e * e * x2 + e * e * e * toX;
            const y = q * q * q * cartY + 3 * q * q * e * y1 + 3 * q * e * e * y2 + e * e * e * toY;
            const size = 0.25 + 0.75 * e + 0.45 * Math.sin(Math.PI * e);
            el.style.opacity = String(Math.min(1, p * 4));
            el.style.transform = `translate(${x - toX}px, ${y - toY}px) rotate(${q * q * -28}deg) scale(${size})`;
            el.style.filter = `brightness(1.25) drop-shadow(0 0 14px rgba(${DUST_RGB}, 0.95))`;
            // a bright head on the letter and a fine tail behind it
            spark(x, y, 4, 34 + Math.random() * 22, 0.16);
            for (let n = 0; n < 2; n++) spark(x, y, 26, 7 + Math.random() * 18);
            return;
          }

          if (before < 1) {
            el.style.transform = "";
            el.style.opacity = "1";
            // the letter lands with a star flash and a ring of sparks
            spark(toX, toY, 0, box.h, 0.45);
            for (let n = 0; n < 14; n++) {
              spark(
                toX + (Math.random() - 0.5) * box.w,
                toY + (Math.random() - 0.5) * box.h * 0.7,
                90,
                8 + Math.random() * 24,
              );
            }
          }
          const glow = still ? 0 : 1 - clamp((since - LETTER_FLIGHT) / LETTER_GLOW, 0, 1);
          const pass = still || shine < 0 ? 0 : Math.sin(Math.PI * clamp((shine - i * 0.06) / 0.45, 0, 1));
          const light = Math.max(glow, pass);
          el.style.filter =
            light > 0.01
              ? `brightness(${1 + light * 0.3}) drop-shadow(0 0 ${18 * light}px rgba(${DUST_RGB}, ${light}))`
              : "";
        });

        if (write >= written) {
          if (!shown) {
            shown = true;
            setRevealed(true);
          }
          // once written, a letter catches the light now and then
          if (Math.random() < dt * 8) {
            const box = restingBox(letters[Math.floor(Math.random() * letters.length)]);
            spark(box.x + Math.random() * box.w, box.y + Math.random() * box.h, 6, 14 + Math.random() * 20);
          }
        }
      }

      f.globalCompositeOperation = "lighter";
      for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.age += dt;
        if (s.age >= s.life) {
          sparks.splice(i, 1);
          continue;
        }
        s.vx *= 1 - dt * 2.2;
        s.vy = s.vy * (1 - dt * 2.2) + 14 * dt;
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        const life = s.age / s.life;
        const size = s.size * Math.sin(Math.PI * Math.min(1, life * 0.85 + 0.15));
        f.globalAlpha = Math.pow(1 - life, 0.8) * (0.7 + 0.3 * Math.sin(s.age * 18 + s.phase));
        f.drawImage(
          s.glint ? (s.phase > 5 ? glint : sparkle) : dust,
          s.x - size / 2,
          s.y - size / 2,
          size,
          size,
        );
      }
      f.globalAlpha = 1;
      f.globalCompositeOperation = "source-over";
    };

    layout();

    let waiting = 2;
    const loaded = () => {
      if (--waiting > 0) return;
      if (reindeerArt.naturalWidth && sleighArt.naturalWidth) {
        paint = buildTeam(reindeerArt, sleighArt);
      }
      ready = true;
      if (still) frame(0, 0);
    };
    for (const [img, src] of [
      [reindeerArt, artwork.reindeer],
      [sleighArt, artwork.sleigh],
    ] as const) {
      img.onload = img.onerror = loaded;
      img.src = src;
    }

    let raf = 0;
    let last = performance.now();
    let visible = true;

    const loop = (now: number) => {
      const dt = Math.min((now - last) / 1000, 1 / 15);
      last = now;
      if (visible) frame(dt, now);
      raf = requestAnimationFrame(loop);
    };

    if (still) {
      elapsed = FLIGHT + SETTLE + written + LETTER_GLOW + 1;
      frame(0, 0);
    } else {
      raf = requestAnimationFrame(loop);
    }

    // the flight only runs while the hero is on screen
    const watcher = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
      },
      { threshold: 0.25 },
    );
    watcher.observe(section);

    const resizer = new ResizeObserver(() => {
      layout();
      if (still) frame(0, 0);
    });
    resizer.observe(section);

    return () => {
      for (const img of [reindeerArt, sleighArt]) img.onload = img.onerror = null;
      cancelAnimationFrame(raf);
      watcher.disconnect();
      resizer.disconnect();
    };
  }, [artwork.reindeer, artwork.sleigh, copy.title]);

  return (
    <MotionConfig reducedMotion="user">
      <section
        ref={sectionRef}
        className={cn(
          sans.className,
          "dark @container relative isolate min-h-svh w-full overflow-hidden bg-background text-foreground",
        )}
      >
        {/* the plate, graded down to deep twilight */}
        <Image
          src={background.src}
          alt={background.alt}
          fill
          priority
          sizes="100vw"
          className="-z-30 object-cover object-bottom [filter:brightness(0.78)_saturate(0.85)_contrast(1.08)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_bottom,oklch(0.3_0.09_275/0.6)_0%,oklch(0.38_0.1_272/0.5)_26%,oklch(0.5_0.12_290/0.3)_44%,oklch(0.68_0.12_20/0.1)_54%,transparent_64%)]"
        />
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-20 bg-[linear-gradient(to_top,oklch(0.2_0.07_262/0.55),transparent_42%)]"
        />

        {/* northern lights, kept faint. They hold still, as moving large blurs is costly to draw */}
        {[
          "left-[-10%] top-[2%] h-[34%] w-[70%] opacity-60 bg-[linear-gradient(100deg,transparent,oklch(0.8_0.17_165/0.42),oklch(0.78_0.14_205/0.3),transparent)]",
          "right-[-12%] top-[6%] h-[30%] w-[68%] opacity-50 bg-[linear-gradient(80deg,transparent,oklch(0.68_0.18_300/0.35),oklch(0.78_0.14_190/0.3),transparent)]",
        ].map((band) => (
          <div
            key={band}
            aria-hidden
            className={cn(
              "pointer-events-none absolute -z-10 rounded-[50%] blur-3xl [mask-image:linear-gradient(to_bottom,transparent,black_45%,transparent)]",
              band,
            )}
          />
        ))}

        {/* the moon */}
        <div
          aria-hidden
          className="pointer-events-none absolute top-[13%] left-[7%] max-sm:top-[36%] -z-10 size-32 rounded-full bg-[radial-gradient(circle_at_36%_30%,oklch(0.99_0.01_240),oklch(0.93_0.025_245)_55%,oklch(0.82_0.04_255))] shadow-[0_0_60px_18px_oklch(0.92_0.05_250/0.4),0_0_180px_60px_oklch(0.8_0.08_260/0.22)] max-sm:size-20"
        >
          <span className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_62%_58%,oklch(0.8_0.03_250/0.45)_0_9%,transparent_10%),radial-gradient(circle_at_34%_64%,oklch(0.8_0.03_250/0.35)_0_6%,transparent_7%),radial-gradient(circle_at_58%_26%,oklch(0.8_0.03_250/0.3)_0_5%,transparent_6%)]" />
        </div>

        {/* mist drifting across the valley */}
        {[
          { cls: "top-[50%] -left-[10%] h-[16%] w-[70%]", from: "-4%", to: "8%", time: 38 },
          { cls: "top-[56%] -right-[10%] h-[14%] w-[75%]", from: "5%", to: "-7%", time: 46 },
        ].map((mist) => (
          <motion.div
            key={mist.cls}
            aria-hidden
            animate={{ x: [mist.from, mist.to, mist.from] }}
            transition={{ duration: mist.time, repeat: Infinity, ease: "easeInOut" }}
            className={cn(
              "pointer-events-none absolute -z-10 rounded-[50%] bg-[radial-gradient(closest-side,oklch(0.92_0.03_250/0.3),transparent)] blur-2xl",
              mist.cls,
            )}
          />
        ))}

        {/* edge falloff */}
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_50%_45%,transparent_50%,oklch(0.12_0.05_268/0.65)_100%)]"
        />

        <canvas
          ref={backRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-10 size-full"
        />
        {/* Santa and his team, drawn every frame by the effect above */}
        <canvas
          ref={teamRef}
          role="img"
          aria-label={copy.sceneLabel}
          className="pointer-events-none absolute inset-0 z-20 size-full"
        />

        <Navbar links={links} cta={cta} />

        {/* the greeting waits above, its letters arrive from Santa's cart once he has settled */}
        <div
          ref={greetingRef}
          className="pointer-events-none absolute inset-x-0 top-[max(6rem,13%)] z-30 flex justify-center px-4"
        >
          <motion.div
            initial="hidden"
            animate={revealed ? "shown" : "hidden"}
            className="relative flex flex-col items-center text-center"
          >
            <motion.div
              aria-hidden
              variants={{
                hidden: { opacity: 0, scale: 0.8 },
                shown: { opacity: 1, scale: 1 },
              }}
              transition={{ duration: 2, ease: EASE }}
              className="absolute top-1/2 left-1/2 -z-10 h-[150%] w-[120%] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(closest-side,oklch(0.8_0.08_260/0.22),transparent)] blur-2xl"
            />

            <h1
              className={cn(
                script.className,
                "text-[min(13cqw,10rem)] leading-tight whitespace-nowrap",
              )}
            >
              <span className="sr-only">{copy.title}</span>
              <span aria-hidden>
                {Array.from(copy.title).map((letter, i) =>
                  letter === " " ? (
                    " "
                  ) : (
                    <span
                      key={i}
                      data-letter
                      className="inline-block bg-linear-to-b from-white via-sky-100 to-amber-100 bg-clip-text -mx-[0.3em] -my-[0.15em] px-[0.3em] py-[0.15em] text-transparent opacity-0"
                    >
                      {letter}
                    </span>
                  ),
                )}
              </span>
            </h1>

            <motion.p
              variants={{
                hidden: { opacity: 0, y: 8 },
                shown: { opacity: 1, y: 0 },
              }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.2 }}
              className="mt-4 max-w-xs text-sm leading-relaxed font-normal text-sky-100 sm:max-w-none sm:text-lg sm:whitespace-pre-line"
            >
              {copy.subline}
            </motion.p>

            {/* hidden from pointer and keyboard until the greeting is written */}
            <motion.div
              variants={{
                hidden: { opacity: 0, y: 8, visibility: "hidden" },
                shown: { opacity: 1, y: 0, visibility: "visible" },
              }}
              transition={{ duration: 1.2, ease: EASE, delay: 0.45 }}
              className="pointer-events-auto mt-7 flex flex-wrap items-center justify-center gap-3"
            >
              <a
                href={actions.primary.href}
                className={cn(
                  buttonVariants({ variant: "default" }),
                  "h-11 rounded-full px-6 font-semibold hover:bg-primary/85",
                )}
              >
                {actions.primary.name}
              </a>
              <a
                href={actions.secondary.href}
                className={cn(
                  buttonVariants({ variant: "secondary" }),
                  "h-11 rounded-full border-white/20 bg-white/15 px-6 font-semibold text-white backdrop-blur-md hover:bg-white/25",
                )}
              >
                {actions.secondary.name}
              </a>
            </motion.div>
          </motion.div>
        </div>

        {/* near flakes, large and out of focus, drift in front of everything */}
        <canvas
          ref={frontRef}
          aria-hidden
          className="pointer-events-none absolute inset-0 z-40 size-full"
        />
      </section>
    </MotionConfig>
  );
};

export default Hero05;
