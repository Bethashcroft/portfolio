import { forwardRef, memo, type ComponentType, type CSSProperties } from "react";
import { carriages } from "./data";
import { Landmarks } from "./landmarks";

export interface Palette {
  skyTop: string;
  skyMid: string;
  skyLow: string;
  landFar: string;
  landMid: string;
  landNear: string;
  ground: string;
  night: number;
  speed: number;
  sunY: number;
  moonY: number;
}

export const palettes: Palette[] = [
  { skyTop: "#5d9ad6", skyMid: "#a6c8e6", skyLow: "#f1dcb8", landFar: "#93b1a2", landMid: "#6e9a72", landNear: "#41604a", ground: "#7d9a62", night: 0, speed: 0, sunY: 9, moonY: 70 },
  { skyTop: "#4f86c6", skyMid: "#9fbddc", skyLow: "#f2c99a", landFar: "#88a29a", landMid: "#5f8566", landNear: "#36543d", ground: "#6d8a57", night: 0, speed: 1, sunY: 14, moonY: 70 },
  { skyTop: "#34508f", skyMid: "#c98a8a", skyLow: "#f4a261", landFar: "#7a6f87", landMid: "#4f5a60", landNear: "#2e3a3a", ground: "#4f5a45", night: 0.12, speed: 1, sunY: 30, moonY: 60 },
  { skyTop: "#1f2c5c", skyMid: "#5b4a7d", skyLow: "#cf767c", landFar: "#4f4a6e", landMid: "#353a52", landNear: "#1f2535", ground: "#2f3546", night: 0.45, speed: 1, sunY: 48, moonY: 40 },
  { skyTop: "#111a40", skyMid: "#2c2f63", skyLow: "#6b4f80", landFar: "#2f3156", landMid: "#22263f", landNear: "#151a2b", ground: "#1d2236", night: 0.75, speed: 1, sunY: 60, moonY: 16 },
  { skyTop: "#050818", skyMid: "#0c1330", skyLow: "#1c2450", landFar: "#1a1f3d", landMid: "#12162c", landNear: "#0b0e1d", ground: "#0f1325", night: 1, speed: 1, sunY: 60, moonY: 9 },
  { skyTop: "#040714", skyMid: "#0b112b", skyLow: "#191f47", landFar: "#181c38", landMid: "#111429", landNear: "#0a0d1a", ground: "#0e1122", night: 1, speed: 1, sunY: 60, moonY: 8 },
  { skyTop: "#04060f", skyMid: "#0a0f26", skyLow: "#151b3d", landFar: "#161a33", landMid: "#0f1326", landNear: "#090b17", ground: "#0c0f1f", night: 1, speed: 1, sunY: 60, moonY: 7 },
  { skyTop: "#2a3d6e", skyMid: "#8b7ca6", skyLow: "#f4b89a", landFar: "#6c6f8f", landMid: "#4a5270", landNear: "#2b3047", ground: "#3d4560", night: 0.25, speed: 0.55, sunY: 40, moonY: 34 },
];

export const PALETTE_COLOURS = [
  ["skyTop", "--sky-top"],
  ["skyMid", "--sky-mid"],
  ["skyLow", "--sky-low"],
  ["landFar", "--land-far"],
  ["landMid", "--land-mid"],
  ["landNear", "--land-near"],
  ["ground", "--ground"],
] as const;

const startPalette = palettes[0];

const START_STYLE = {
  ...Object.fromEntries(PALETTE_COLOURS.map(([key, variable]) => [variable, startPalette[key]])),
  "--night": String(startPalette.night),
  "--sun-y": `${startPalette.sunY}%`,
  "--moon-y": `${startPalette.moonY}%`,
} as CSSProperties;

function seeded(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const FAR_W = 1600;
const FAR_H = 150;
const MID_W = 1200;
const MID_H = 130;
const NEAR_W = 1040;

interface Drift {
  tile: number;
  seconds: number;
}

export const DRIFT = {
  far: { tile: FAR_W, seconds: 44 },
  mid: { tile: MID_W, seconds: 12 },
  near: { tile: NEAR_W, seconds: 3.2 },
} satisfies Record<string, Drift>;

const driftStyle = ({ tile, seconds }: Drift) =>
  ({ "--tile": `${tile}px`, "--seconds": `${seconds}s` }) as CSSProperties;

function farHills() {
  const points: string[] = [];
  for (let x = 0; x <= FAR_W; x += 20) {
    const u = (x / FAR_W) * Math.PI * 2;
    const h = 62 + 26 * Math.sin(2 * u + 1.3) + 17 * Math.sin(5 * u + 0.4) + 8 * Math.sin(11 * u + 2.1);
    points.push(`${x},${(FAR_H - h).toFixed(1)}`);
  }
  return `M0,${FAR_H} L${points.join(" L")} L${FAR_W},${FAR_H} Z`;
}

function midHeight(x: number) {
  const u = (x / MID_W) * Math.PI * 2;
  return 24 + 10 * Math.sin(3 * u + 0.7) + 6 * Math.sin(7 * u + 2.2);
}

function midScene() {
  const rand = seeded(11);
  const points: string[] = [];
  for (let x = 0; x <= MID_W; x += 20) points.push(`${x},${(MID_H - midHeight(x)).toFixed(1)}`);
  const hill = `M0,${MID_H} L${points.join(" L")} L${MID_W},${MID_H} Z`;

  const shapes: string[] = [];
  const windows: { x: number; y: number }[] = [];

  let x = 700;
  while (x < 960) {
    const w = 16 + rand() * 16;
    const h = 14 + rand() * 18;
    const base = MID_H - midHeight(x + w / 2) + 3;
    const roof = 6 + rand() * 6;
    shapes.push(
      `M${x.toFixed(1)},${base.toFixed(1)} V${(base - h).toFixed(1)} L${(x + w / 2).toFixed(1)},${(base - h - roof).toFixed(1)} L${(x + w).toFixed(1)},${(base - h).toFixed(1)} V${base.toFixed(1)} Z`,
    );
    for (let wx = x + 4; wx < x + w - 5; wx += 8) {
      if (rand() > 0.35) windows.push({ x: wx, y: base - h + 5 + rand() * (h - 12) });
    }
    x += w + 2 + rand() * 6;
  }
  const tx = 826;
  const tb = MID_H - midHeight(tx + 6) + 3;
  shapes.push(`M${tx},${tb.toFixed(1)} V${(tb - 46).toFixed(1)} L${tx + 6},${(tb - 74).toFixed(1)} L${tx + 12},${(tb - 46).toFixed(1)} V${tb.toFixed(1)} Z`);
  windows.push({ x: tx + 4.5, y: tb - 38 });

  for (let i = 0; i < 18; i++) {
    const tx = i < 13 ? 30 + rand() * 640 : 1000 + rand() * 170;
    const base = MID_H - midHeight(tx) + 4;
    const r = 7 + rand() * 9;
    if (rand() > 0.5) {
      shapes.push(`M${(tx - r * 0.75).toFixed(1)},${base.toFixed(1)} L${tx.toFixed(1)},${(base - r * 3.2).toFixed(1)} L${(tx + r * 0.75).toFixed(1)},${base.toFixed(1)} Z`);
    } else {
      const cy = base - r * 1.6;
      shapes.push(
        `M${(tx - 1.5).toFixed(1)},${base.toFixed(1)} V${cy.toFixed(1)} H${(tx + 1.5).toFixed(1)} V${base.toFixed(1)} Z`,
        `M${(tx - r).toFixed(1)},${cy.toFixed(1)} a${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(2 * r).toFixed(1)},0 a${r.toFixed(1)},${r.toFixed(1)} 0 1,0 ${(-2 * r).toFixed(1)},0 Z`,
      );
    }
  }

  return { hill, shapes: shapes.join(" "), windows };
}

function starField(seed: number, count: number) {
  const rand = seeded(seed);
  const stars: string[] = [];
  for (let i = 0; i < count; i++) {
    const x = (rand() * 100).toFixed(2);
    const y = (rand() * 44).toFixed(2);
    const alpha = (0.45 + rand() * 0.55).toFixed(2);
    stars.push(`${x}vw ${y}vh 0 ${rand() > 0.85 ? 1 : 0}px rgba(255,250,235,${alpha})`);
  }
  return stars.join(",");
}

const FAR = farHills();
const MID = midScene();
const STARS_A = starField(3, 110);
const STARS_B = starField(9, 50);
const POLES = [140, 660];

const FarTile = memo(function FarTile() {
  return (
    <svg viewBox={`0 0 ${FAR_W} ${FAR_H}`} width={FAR_W} height={FAR_H}>
      <path d={FAR} />
    </svg>
  );
});

const MidTile = memo(function MidTile() {
  return (
    <svg viewBox={`0 0 ${MID_W} ${MID_H}`} width={MID_W} height={MID_H}>
      <path d={MID.hill} />
      <path d={MID.shapes} />
      <g className="lit">
        {MID.windows.map((w, i) => (
          <rect key={i} x={w.x.toFixed(1)} y={w.y.toFixed(1)} width="3" height="4" />
        ))}
      </g>
    </svg>
  );
});

const NearTile = memo(function NearTile() {
  return (
    <div className="near-tile">
      {POLES.map((x) => (
        <span key={x} className="pole" style={{ left: x }} />
      ))}
      <svg className="wires" viewBox={`0 0 ${NEAR_W} 40`} preserveAspectRatio="none">
        <path d={`M${POLES[1] - NEAR_W},3 Q${(POLES[1] - NEAR_W + POLES[0]) / 2},36 ${POLES[0]},3 Q${(POLES[0] + POLES[1]) / 2},36 ${POLES[1]},3 Q${(POLES[1] + POLES[0] + NEAR_W) / 2},36 ${POLES[0] + NEAR_W},3`} />
      </svg>
    </div>
  );
});

const repeat = (n: number, Tile: ComponentType) =>
  Array.from({ length: n }, (_, i) => <Tile key={i} />);

export const World = memo(
  forwardRef<HTMLDivElement>(function World(_, ref) {
    return (
      <div ref={ref} className="world" style={START_STYLE} aria-hidden="true">
        <div className="sky" />
        <div className="stars" style={{ boxShadow: STARS_A }} />
        <div className="stars stars-twinkle" style={{ boxShadow: STARS_B }} />
        <div className="sun" />
        <div className="moon" />
        <div className="land land-far">
          <div className="drift" style={driftStyle(DRIFT.far)}>
            {repeat(4, FarTile)}
          </div>
        </div>
        <Landmarks />
        <div className="ground" />
        <div className="land land-mid">
          <div className="drift" style={driftStyle(DRIFT.mid)}>
            {repeat(5, MidTile)}
          </div>
        </div>
        <div className="land land-near">
          <div className="drift" style={driftStyle(DRIFT.near)}>
            {repeat(6, NearTile)}
          </div>
        </div>
        <div className="passing">
          {carriages.map((carriage) => (
            <div key={carriage.id} className="passing-sign">
              <span className="passing-board">{carriage.passing.place}</span>
            </div>
          ))}
        </div>
        <div className="trackbed">
          <div className="drift sleepers" />
          <div className="rail" />
        </div>
      </div>
    );
  }),
);
