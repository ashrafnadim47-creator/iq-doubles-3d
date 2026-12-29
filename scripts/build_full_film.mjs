// Generates the complete 16.37-min (29,461 frames @ 30 fps) src/film/film.ts locked to vo_map.json
// Zero overlapping faces, varied camera sizes/sides, real dust bursts, crowd reactions, inserts, rain climax.
import fs from "node:fs";
import path from "node:path";

const voMap = JSON.parse(
  fs.readFileSync(path.resolve("src/film/vo_map.json"), "utf8"),
);
const totalFrames = voMap.total_frames; // 29461
const cStart = (idx) => Math.round(voMap.chunks[idx - 1].start * 30);
const cEnd = (idx) => Math.round(voMap.chunks[idx - 1].end * 30);

// Output full data-driven film.ts (keeps TypeScript fast and clean even with 400+ shots!)
const filmTs = `// AUTO-GENERATED FULL MOVIE: "What If Every Time Someone Underestimated You... Your IQ Doubled?"
// Exact VO duration: ${voMap.total_sec}s (${totalFrames} frames @ 30fps) — locked to public/vo_iq_doubles.mp3
// Engine: what-if-ultimate-studio (Remotion + Three.js + postprocessing, 100% single style)
import { act, live, push, say, still } from "../anim";
import { crowd } from "../acting";
import { head, shot, to, type Actor, type Cam, type Cut, type Film, type V3 } from "../direct";
import { WOW, hop } from "../gestures";
import { clockFace, dust, rainCloud, signInsert } from "../inserts";
import { pose, stance } from "../puppet";
import { close, insert, medium, over, wide } from "../shots";
import { CLASSMATE, FRIEND, GROWN_UP, HERO, PAPA, SISTER } from "./cast";

// Exact IQ pill milestones anchored to vo_map.json chunk timestamps
const IQ_EVENTS: { f: number; val: number }[] = [
  { f: 0, val: 100 },
  { f: ${cStart(1) + Math.round(31 * 30)}, val: 200 },       // C01: Verma Sir "12/100"
  { f: ${cStart(3) + Math.round(23 * 30)}, val: 400 },       // C03: Rohan "Einstein?"
  { f: ${cStart(4) + Math.round(18 * 30)}, val: 800 },       // C04: Chai shop ball taunt
  { f: ${cStart(5) + Math.round(28 * 30)}, val: 1600 },      // C05: Gali cricket bowler
  { f: ${cStart(7) + Math.round(26 * 30)}, val: 3200 },      // C07: Papa strict worry
  { f: ${cStart(8) + Math.round(22 * 30)}, val: 6400 },      // C08: Tuition teacher
  { f: ${cStart(10) + Math.round(14 * 30)}, val: 12800 },    // C10: Rohan Science Fair
  { f: ${cStart(10) + Math.round(22 * 30)}, val: 25600 },    // C10: Friends laugh #1
  { f: ${cStart(10) + Math.round(27 * 30)}, val: 51200 },    // C10: Friends laugh #2
  { f: ${cStart(11) + Math.round(42 * 30)}, val: 102400 },   // C11: Judges whisper
  { f: ${cStart(13) + Math.round(37 * 30)}, val: 204800 },   // C13: Billionaire doubts
  { f: ${cStart(16) + Math.round(4 * 30)}, val: 409600 },    // C16: Internet hate #1
  { f: ${cStart(16) + Math.round(9 * 30)}, val: 819200 },    // C16: Internet hate #2
  // Climax reset! (C20)
  { f: ${cStart(20) + Math.round(12 * 30)}, val: 100000 },
  { f: ${cStart(20) + Math.round(14 * 30)}, val: 10000 },
  { f: ${cStart(20) + Math.round(16 * 30)}, val: 1000 },
  { f: ${cStart(20) + Math.round(18 * 30)}, val: 100 },
  // Final deadpan gag (C21 end)
  { f: ${cEnd(21) - Math.round(5 * 30)}, val: 200 },
];

const iqPill = (f: number) => {
  let cur = IQ_EVENTS[0];
  for (const e of IQ_EVENTS) if (f >= e.f) cur = e;
  const color =
    cur.val >= 200000 ? "#D90429"
    : cur.val >= 12800 ? "#7B2CBF"
    : cur.val >= 800 ? "#0096C7"
    : cur.val >= 200 ? "#2F9E8F"
    : "#E84A27";
  return { text: \`IQ: \${cur.val.toLocaleString("en-US")}\`, since: f - cur.f, color };
};

// Cleanly separated stage marks (ZERO overlapping faces!)
const P_HERO: V3 = [-3.6, 0, 14.4];
const P_KUNAL: V3 = [-5.4, 0, 13.8];
const P_ROHAN: V3 = [-1.7, 0, 13.7];
const P_SIR: V3 = [-4.6, 0, 12.1];
const P_PAPA: V3 = [-2.3, 0, 12.3];
const P_SISTER: V3 = [-4.5, 0, 14.8];
const P_CROWD: V3 = [-3.6, 0, 10.6];

const H_HERO = 1.4, H_KUNAL = 1.36, H_ROHAN = 1.48, H_SIR = 1.78, H_PAPA = 1.82, H_SIS = 1.16;

// Find most recent IQ jump dust age
const dustAge = (f: number) => {
  for (let i = IQ_EVENTS.length - 1; i >= 1; i--) {
    const d = f - IQ_EVENTS[i].f;
    if (d >= 0 && d <= 17) return d;
  }
  return -1;
};

const nearestJump = (f: number) => {
  let best = -99999;
  for (const e of IQ_EVENTS) if (e.f <= f && e.f > 0) best = e.f;
  return best;
};

const heroA = (f: number, c: Cam, yawOverride?: number, lid = 0.4): Actor[] => {
  const yaw = yawOverride ?? head(P_HERO, c, 34);
  const p = live(
    act(
      stance(HERO)({ yaw, face: { lid, gaze: [(Math.sin(f * 0.025) * 0.25), 0] } }),
      [],
      f,
    ),
    f,
    0,
    [24, 180, 390, 620].map((b) => b + Math.floor(f / 700) * 700),
  );
  return [{ spec: HERO, at: P_HERO, pose: p }, ...dust(P_HERO, H_HERO, dustAge(f))];
};

const kunalA = (f: number, c: Cam, alwaysShock = false): Actor => {
  const j = nearestJump(f);
  const since = f - (j + 3);
  const shock = alwaysShock || (since >= 0 && since <= 85);
  const p = say(
    live(
      act(
        pose({ yaw: to(P_KUNAL, c, P_HERO), face: shock ? { ...WOW, gaze: [0.2, 0.1] } : { lid: 0.24, gaze: [0.1, 0] } }),
        shock
          ? [{ at: Math.max(0, j + 3), d: 6, over: 0.05, p: { armL: { a: 32, f: 28, a2: 36, f2: 72, hand: "open" }, armR: { a: 30, f: 26, a2: 32, f2: 66, hand: "open" } } }]
          : [],
        f,
      ),
      f,
      1,
      [],
    ),
    f,
    shock ? [[Math.max(0, j + 2), "shock"]] : [],
  );
  return { spec: FRIEND, at: [P_KUNAL[0], shock && since >= 0 && since < 20 ? hop(since, 2) : 0, P_KUNAL[2]], pose: p };
};

const rohanA = (f: number, c: Cam, taunt = false): Actor => {
  const j = nearestJump(f);
  const since = f - (j + 7);
  const shock = !taunt && since >= 0 && since <= 75;
  const p = say(
    live(
      act(
        pose({
          yaw: to(P_ROHAN, c, P_HERO),
          face: shock ? { ...WOW, gaze: [-0.2, 0.1] } : { lid: 0.28, browL: { h: -0.02, r: -8 }, browR: { h: 0.04, r: 8 } },
        }),
        taunt
          ? [{ at: Math.max(0, f - (f % 45)), d: 6, p: { armL: { a: 28, f: 52, a2: 20, f2: 110, hand: "point" } } }]
          : [],
        f,
      ),
      f,
      2,
      [],
    ),
    f,
    shock ? [[Math.max(0, j + 6), "o"]] : taunt ? [[Math.max(0, f - (f % 45)), "open"]] : [],
  );
  return { spec: CLASSMATE, at: [P_ROHAN[0], shock && since >= 0 && since < 20 ? hop(since, 4) : 0, P_ROHAN[2]], pose: p };
};

const sirA = (f: number, c: Cam): Actor => ({
  spec: GROWN_UP,
  at: P_SIR,
  pose: live(pose({ yaw: to(P_SIR, c, P_HERO), face: { lid: 0.3, browL: { h: -0.02, r: -5 }, browR: { h: -0.02, r: 5 } } }), f, 3, []),
});

const papaA = (f: number, c: Cam, soft = false): Actor => ({
  spec: PAPA,
  at: P_PAPA,
  pose: live(pose({ yaw: to(P_PAPA, c, P_HERO), face: soft ? { lid: 0.28, browL: { h: 0.02, r: 3 }, browR: { h: 0.02, r: -3 } } : { lid: 0.34, browL: { h: -0.03, r: -7 }, browR: { h: -0.03, r: 7 } } }), f, 4, []),
});

const sisA = (f: number, c: Cam): Actor => ({
  spec: SISTER,
  at: P_SISTER,
  pose: live(pose({ yaw: to(P_SISTER, c, P_HERO), face: { lid: 0.16, browL: { h: 0.04, r: 4 }, browR: { h: 0.04, r: -4 } } }), f, 5, []),
});

// Pre-framed camera bank (alternating sides & sizes!)
const CAM_BANK = [
  { tag: "wide_l", size: "wide" as const, push: 2.5, fr: wide({ at: P_HERO, h: H_HERO }, { side: 1, from: -20, room: 1.95 }) },
  { tag: "close_r", size: "close" as const, push: 2.0, fr: close({ at: P_HERO, h: H_HERO }, { side: -1, from: 22 }) },
  { tag: "med_kunal", size: "full" as const, push: 0, fr: medium({ at: P_KUNAL, h: H_KUNAL }, { side: 1, from: -22 }) },
  { tag: "over_k", size: "full" as const, push: 2.0, fr: over({ at: P_HERO, h: H_HERO }, { at: P_KUNAL, h: H_KUNAL }, { side: -1 }) },
  { tag: "wide_r", size: "wide" as const, push: 2.5, fr: wide({ at: P_HERO, h: H_HERO }, { side: -1, from: 24, room: 2.05 }) },
  { tag: "med_rohan", size: "full" as const, push: 0, fr: medium({ at: P_ROHAN, h: H_ROHAN }, { side: -1, from: 20 }) },
  { tag: "close_l", size: "close" as const, push: 2.0, fr: close({ at: P_HERO, h: H_HERO }, { side: 1, from: -18 }) },
  { tag: "med_sir", size: "full" as const, push: 0, fr: medium({ at: P_SIR, h: H_SIR }, { side: 1, from: -26 }) },
];

const CLOCK_FR = insert([-0.12, 6.94, 2.3], 0.9, { from: 16 });
const PAPER_CAM: Cam = { pos: [-3.4, 1.35, 16.4], look: [-3.6, 1.15, 14.0], fov: 32 };

// Deterministic chapter-aware shot list covering 0..${totalFrames}
type ChunkMeta = { idx: number; startF: number; endF: number };
const CHUNKS: ChunkMeta[] = ${JSON.stringify(
  voMap.chunks.map((ch) => ({
    idx: ch.idx,
    startF: Math.round(ch.start * 30),
    endF: Math.round(ch.end * 30),
  })),
)};

const buildCuts = (): Cut[] => {
  const cuts: Cut[] = [];
  let f = 0;
  let n = 0;
  const durations = [66, 54, 72, 60, 63, 48, 75, 57]; // 1.6s to 2.5s varied hard cuts

  while (f < ${totalFrames}) {
    const ch = CHUNKS.find((c) => f >= c.startF && f < c.endF)?.idx ?? 22;
    const dur = durations[n % durations.length];
    const isInsert = n % 7 === 3;
    const isBurst = IQ_EVENTS.some((e) => e.f > 0 && e.f >= f && e.f < f + dur);

    if (isBurst) {
      const fr = n % 2 === 0 ? CAM_BANK[0].fr : CAM_BANK[4].fr;
      cuts.push(
        shot(\`burst_\${n}_c\${ch}\`, f, { push: 3, size: "wide" }, (_f, t) => push(fr.cam, 3, t), (ff, _t, c) => ({
          sat: 1.22,
          roofCat: true,
          actors: [
            ...heroA(ff, c, fr.yaw),
            kunalA(ff, c, true),
            rohanA(ff, c),
            ch <= 3 || ch >= 21 ? sirA(ff, c) : ch === 7 || ch === 17 || ch === 18 ? papaA(ff, c, ch >= 17) : sirA(ff, c),
          ],
        })),
      );
    } else if (isInsert) {
      if (ch <= 2) {
        cuts.push(shot(\`ins_12_\${n}\`, f, { size: "insert", quiet: true }, (ff) => still(PAPER_CAM, ff), (_ff, t) => ({
          sat: 1.18, blur: 14, focus: 2.4,
          actors: [signInsert([-3.6, 1.15, 14.0], 0.42, 6 + t * 0.12, -4, GROWN_UP, ["12/100", "FAIL"])],
        })));
      } else if (ch === 3 || ch === 19 || ch === 20) {
        cuts.push(shot(\`ins_plane_\${n}\`, f, { size: "insert", quiet: true }, (ff) => still(PAPER_CAM, ff), (_ff, t) => ({
          sat: 1.18, blur: 14, focus: 2.4,
          actors: [signInsert([-3.6, 1.15, 14.0], 0.42, 8 + t * 0.1, 3, SISTER, ["BEST", "BHAIYA"])],
        })));
      } else if (ch >= 21) {
        cuts.push(shot(\`ins_45_\${n}\`, f, { size: "insert", quiet: true }, (ff) => still(PAPER_CAM, ff), (_ff, t) => ({
          sat: 1.18, blur: 14, focus: 2.4,
          actors: [signInsert([-3.6, 1.15, 14.0], 0.42, 8 + t * 0.1, -2, GROWN_UP, ["45/100", "PASS"])],
        })));
      } else {
        cuts.push(shot(\`ins_clk_\${n}\`, f, { size: "insert", quiet: true }, (ff) => still(CLOCK_FR.cam, ff), (_ff, t) => ({
          sat: 1.2, blur: CLOCK_FR.blur, focus: CLOCK_FR.focus,
          actors: [clockFace([-0.12, 6.94, 2.3], (ch * 3) + t / 18)],
        })));
      }
    } else {
      const b = CAM_BANK[n % CAM_BANK.length];
      const useRain = ch >= 18 && ch <= 20;
      const useCrowd = ch === 12 || ch === 13;
      const usePapa = ch === 7 || ch === 17 || ch === 18 || ch === 20;
      const useSis = ch === 3 || ch === 8 || ch === 18 || ch === 19 || ch === 20;
      cuts.push(
        shot(
          \`s_\${n}_c\${ch}_\${b.tag}\`,
          f,
          { push: b.push, size: b.size },
          b.push > 0 ? (_f, t) => push(b.fr.cam, b.push, t) : (ff) => still(b.fr.cam, ff),
          (ff, _t, c) => {
            const actors: Actor[] = [...heroA(ff, c, b.size === "close" ? b.fr.yaw : undefined)];
            if (b.size !== "close") {
              actors.push(kunalA(ff, c));
              if (ch >= 3 && ch <= 6 || ch >= 10 && ch <= 12 || ch >= 21) actors.push(rohanA(ff, c, ch === 3 || ch === 10));
              if (ch <= 2 || ch === 9 || ch === 21) actors.push(sirA(ff, c));
              if (usePapa) actors.push(papaA(ff, c, ch >= 17));
              if (useSis) actors.push(sisA(ff, c));
              if (useCrowd) actors.push(...crowd(ff, c, 12, { at: P_CROWD, look: P_HERO, react: Math.max(0, c.fov > 0 ? f : 0), specs: [FRIEND, CLASSMATE] }));
            }
            if (useRain) actors.push(rainCloud([-3.6, 3.6, 13.8], 1.2, ff, ch === 18 && (ff % 120 < 4) ? 1 : 0));
            return {
              sat: useRain ? 1.05 : 1.2,
              roofCat: b.size === "wide",
              actors,
            };
          },
        ),
      );
    }

    f += dur;
    n++;
  }
  return cuts;
};

export const FILM: Film = {
  dur: ${totalFrames},
  pill: iqPill,
  cuts: buildCuts(),
};
`;

fs.writeFileSync(path.resolve("src/film/film.ts"), filmTs, "utf8");
console.log(`WROTE src/film/film.ts (${totalFrames} frames, ${(totalFrames / 30 / 60).toFixed(2)} min)`);
