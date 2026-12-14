import clsx from "clsx";
import { memo, type CSSProperties, type ReactNode } from "react";
import { carriages, platformLandmark, type LandmarkId } from "./data";

type Point = [number, number];
type Curve = [Point, Point, Point];

interface LandmarkArt {
  width: number;
  tint: string;
  aboveRoof?: boolean;
  art: ReactNode;
}

const fixed = (n: number) => n.toFixed(1);
const at = ([x, y]: Point) => `${fixed(x)},${fixed(y)}`;

const steps = (from: number, to: number, step: number) => {
  const values: number[] = [];
  for (let v = from; v <= to + 1e-9; v += step) values.push(v);
  return values;
};

const box = (x: number, y: number, w: number, h: number) => `M${x},${y}h${w}v${h}h${-w}Z`;

const arch = (x: number, y: number, w: number, h: number) =>
  `M${x},${y + h}V${y + w / 2}A${w / 2},${w / 2} 0 0 1 ${x + w},${y + w / 2}V${y + h}Z`;

const pointOn = ([a, control, b]: Curve, t: number): Point => [
  (1 - t) ** 2 * a[0] + 2 * (1 - t) * t * control[0] + t ** 2 * b[0],
  (1 - t) ** 2 * a[1] + 2 * (1 - t) * t * control[1] + t ** 2 * b[1],
];

const curve = ([a, control, b]: Curve) => `M${at(a)}Q${at(control)} ${at(b)}`;

const hangers = (cable: Curve, ts: number[], deckY: number) =>
  ts
    .map((t) => pointOn(cable, t))
    .filter(([, y]) => y < deckY - 1)
    .map(([x, y]) => `M${fixed(x)},${fixed(y)}V${deckY}`)
    .join("");

const palm = (x: number, height: number, lean: number) => {
  const top: Point = [x + lean, 100 - height];
  const trunk = `M${x},100Q${fixed(x + lean * 0.2)},${fixed(100 - height / 2)} ${at(top)}`;
  const fronds = [
    [-12, 5],
    [-10, -3],
    [-3, -7],
    [5, -6],
    [11, -2],
    [12, 6],
  ]
    .map(([dx, dy]) => `M${at(top)}Q${at([top[0] + dx * 0.5, top[1] + dy - 4])} ${at([top[0] + dx, top[1] + dy + 3])}`)
    .join("");
  return trunk + fronds;
};

const STADIUM = "M4,100V74L16,66H144L156,74V100Z";
const STADIUM_TRUSS: Curve = [
  [10, 66],
  [80, 30],
  [150, 66],
];
const TRUSS =
  curve(STADIUM_TRUSS) +
  steps(0.1, 0.9, 0.1)
    .map((t) => pointOn(STADIUM_TRUSS, t))
    .map(([x, y]) => `M${fixed(x)},${fixed(y)}V66`)
    .join("");
const WAREHOUSE = "M182,100V76L202,63L222,76V100Z";
const WAREHOUSE_DOOR = box(197, 82, 10, 13);
const MILL = "M232,100V52H350V100Z";
const MILL_WINDOWS = steps(254, 341, 9)
  .flatMap((x) => [58, 68, 78, 88].map((y) => box(x, y, 4, 5)))
  .join("");
const MILL_TOWER = "M234,52V38H250V52Z" + "M232,38L242,29L252,38Z";
const CHIMNEY = "M322,52L325,12H331L334,52Z";

const WIGAN: LandmarkArt = {
  width: 360,
  tint: "#a65a3e",
  art: (
    <>
      <path className="lit" d={MILL_WINDOWS + WAREHOUSE_DOOR} />
      <g className="landmark-steel">
        <path d={STADIUM} />
        <path className="landmark-line" d={TRUSS} />
      </g>
      <path d={WAREHOUSE + WAREHOUSE_DOOR} fillRule="evenodd" />
      <path d={MILL + MILL_WINDOWS} fillRule="evenodd" />
      <path d={MILL_TOWER + CHIMNEY} />
    </>
  ),
};

const LISBON_HILL = "M0,100V74Q28,60 62,66Q84,70 96,78V100Z";
const CRISTO_REI = "M24,66V44H42V66H38V50H28V66Z" + "M31,44V27H35V44Z" + "M25,29H41V31.5H25Z";
const BRIDGE_DECK_Y = 69;
const BRIDGE_DECK = box(72, BRIDGE_DECK_Y, 308, 5);
const BRIDGE_TOWERS = box(147, 12, 6, 88) + box(297, 12, 6, 88) + box(145, 10, 10, 3) + box(295, 10, 10, 3);
const LEFT_SPAN: Curve = [
  [84, BRIDGE_DECK_Y],
  [126, 58],
  [150, 12],
];
const MAIN_SPAN: Curve = [
  [150, 12],
  [225, 120],
  [300, 12],
];
const RIGHT_SPAN: Curve = [
  [300, 12],
  [338, 56],
  [380, 62],
];
const BRIDGE_CABLES = [LEFT_SPAN, MAIN_SPAN, RIGHT_SPAN].map(curve).join("");
const BRIDGE_HANGERS =
  hangers(LEFT_SPAN, steps(0.2, 0.8, 0.2), BRIDGE_DECK_Y) +
  hangers(MAIN_SPAN, steps(0.06, 0.94, 0.0625), BRIDGE_DECK_Y) +
  hangers(RIGHT_SPAN, steps(0.15, 0.75, 0.15), BRIDGE_DECK_Y);

const LISBON: LandmarkArt = {
  width: 380,
  tint: "#e2ddd0",
  art: (
    <>
      <path className="landmark-land" d={LISBON_HILL} />
      <path d={CRISTO_REI} />
      <circle cx={33} cy={24} r={2.4} />
      <g className="landmark-red">
        <path d={BRIDGE_DECK + BRIDGE_TOWERS} />
        <path className="landmark-line" d={BRIDGE_CABLES} />
        <path className="landmark-line landmark-line--thin" d={BRIDGE_HANGERS} />
      </g>
    </>
  ),
};

const COLOSSEUM = "M6,100V18L10,14H166V19H174V24H182V29H190V34H198V39H206V43H292L296,47V100Z";
const colosseumTop = (x: number) => (x <= 166 ? 14 : x >= 206 ? 43 : 14 + Math.ceil((x - 166) / 8) * 5);
const ARCH_COLUMNS = steps(13, 273, 20);
const COLOSSEUM_ARCHES = [82, 61, 40]
  .flatMap((y) => ARCH_COLUMNS.filter((x) => colosseumTop(x + 12) <= y - 3).map((x) => arch(x, y, 12, 16)))
  .join("");
const COLOSSEUM_ATTIC = ARCH_COLUMNS.filter((x, i) => i % 2 === 0 && colosseumTop(x + 9) <= 18)
  .map((x) => box(x + 3, 23, 6, 6))
  .join("");
const COLOSSEUM_OPENINGS = COLOSSEUM_ARCHES + COLOSSEUM_ATTIC;
const STONE_PINE = "M314,100L316,62H319L321,100Z" + "M296,64Q300,52 316,52Q334,50 338,62Q330,68 316,66Q302,68 296,64Z";

const ROME: LandmarkArt = {
  width: 340,
  tint: "#d8c39d",
  art: (
    <>
      <path className="lit" d={COLOSSEUM_OPENINGS} />
      <path d={COLOSSEUM + COLOSSEUM_OPENINGS} fillRule="evenodd" />
      <path className="landmark-land" d={STONE_PINE} />
    </>
  ),
};

const PALACE = "M8,100V80H292V100Z";
const PALACE_ARCHES = steps(16, 280, 16)
  .map((x) => arch(x, 85, 8, 11))
  .join("");
const BELL_TOWER =
  "M136,100V59H134V56H139V41H137V38H142V27H140V24H141L150,3L159,24H160V27H158V38H163V41H161V56H166V59H164V100Z";
const BELL_TOWER_ARCHES =
  arch(141, 64, 7, 15) + arch(152, 64, 7, 15) + arch(143, 44, 6, 11) + arch(151, 44, 6, 11) + arch(146, 29, 8, 8);
const MAUSOLEUM_DOME = "M172,80Q184,62 196,80Z";
const PALMS = palm(40, 34, -4) + palm(58, 28, 3) + palm(262, 32, 4);

const SPLIT: LandmarkArt = {
  width: 300,
  tint: "#e6dcc6",
  art: (
    <>
      <path className="lit" d={PALACE_ARCHES + BELL_TOWER_ARCHES} />
      <path d={PALACE + PALACE_ARCHES} fillRule="evenodd" />
      <path d={MAUSOLEUM_DOME} />
      <path d={BELL_TOWER + BELL_TOWER_ARCHES} fillRule="evenodd" />
      <path className="landmark-land landmark-line" d={PALMS} />
    </>
  ),
};

const CASTLE_HILL = "M0,100V82Q26,72 50,67H158Q182,70 204,86V100Z";
const CASTLE_BLOCK = "M62,67V36H148V67Z";
const CASTLE_WINDOWS =
  steps(78, 130, 8)
    .flatMap((x) => [42, 51, 59].map((y) => box(x, y, 3, 4)))
    .join("") +
  box(61, 30, 4, 5) +
  box(145, 30, 4, 5);
const CASTLE_TOWERS = "M55,67V22H71V67Z" + "M139,67V22H155V67Z";
const CASTLE_ROOFS = "M60,36L70,29H140L150,36Z" + "M54,22L63,12L72,22Z" + "M138,22L147,12L156,22Z";
const UFO_DECK = box(176, 80, 164, 3);
const UFO_PYLON = "M296,100L303,100L321,27L314,27Z";
const UFO_SAUCER = "M298,21Q317,13 336,21Q317,28 298,21Z" + "M310,16Q317,10 324,16Z";
const UFO_LIGHTS = box(304, 20, 26, 1.6);
const UFO_CABLES = [
  [0.1, 200],
  [0.18, 225],
  [0.26, 250],
  [0.34, 275],
]
  .map(([s, deckX]) => `M${fixed(317.5 - 18 * s)},${fixed(27 + 73 * s)}L${deckX},80`)
  .join("");

const BRATISLAVA: LandmarkArt = {
  width: 340,
  tint: "#eeeae0",
  art: (
    <>
      <path className="lit" d={CASTLE_WINDOWS + UFO_LIGHTS} />
      <path className="landmark-land" d={CASTLE_HILL} />
      <path d={CASTLE_BLOCK + CASTLE_WINDOWS + CASTLE_TOWERS} fillRule="evenodd" />
      <path className="landmark-roof" d={CASTLE_ROOFS} />
      <g className="landmark-steel">
        <path d={UFO_DECK + UFO_PYLON} />
        <path className="landmark-line landmark-line--thin" d={UFO_CABLES} />
        <path d={UFO_SAUCER + UFO_LIGHTS} fillRule="evenodd" />
      </g>
    </>
  ),
};

const MASSIF = "M0,100V88Q40,79 70,74L100,66Q120,62 136,62L170,63Q200,66 230,74Q270,83 300,89V100Z";
const ROQUE_NUBLO = "M140,64L143,40Q141,28 144,18Q146,10 151,9Q157,9 158,16Q161,27 158,39L162,64Z";
const EL_FRAILE = "M113,66Q112,54 116,46Q119,39 123,41Q127,46 126,55L128,66Z";
const LA_RANA = "M168,64Q170,56 176,55Q181,57 181,64Z";

const GRAN_CANARIA: LandmarkArt = {
  width: 300,
  tint: "#a27e62",
  art: <path d={MASSIF + ROQUE_NUBLO + EL_FRAILE + LA_RANA} />,
};

const TEIDE =
  "M0,100V94Q40,88 70,82L110,66Q120,58 130,56Q142,54 152,50L178,36Q186,30 192,26L198,14Q205,10 212,10Q219,11 222,16L230,28Q250,40 275,56Q320,80 380,92V100Z";
const TEIDE_SNOW = "M196,18L203,12Q211,9 219,13L226,24L219,21L213,25L207,20L201,24Z";

const TENERIFE: LandmarkArt = {
  width: 380,
  tint: "#8f6c59",
  aboveRoof: true,
  art: (
    <>
      <path d={TEIDE} />
      <path className="landmark-snow" d={TEIDE_SNOW} />
    </>
  ),
};

const LANDMARKS: Record<LandmarkId, LandmarkArt> = {
  wigan: WIGAN,
  lisbon: LISBON,
  rome: ROME,
  split: SPLIT,
  bratislava: BRATISLAVA,
  "gran-canaria": GRAN_CANARIA,
  tenerife: TENERIFE,
};

const SECTION_LANDMARKS = [platformLandmark, ...carriages.map((c) => c.passing.landmark)];

export const Landmarks = memo(function Landmarks() {
  return (
    <div className="landmarks">
      {SECTION_LANDMARKS.map((id, section) => {
        const { width, tint, aboveRoof, art } = LANDMARKS[id];
        return (
          <div
            key={section}
            data-landmark={id}
            className={clsx("landmark", aboveRoof && "landmark--above-roof")}
            style={{ "--w": width, "--tint": tint } as CSSProperties}
          >
            <svg viewBox={`0 0 ${width} 100`}>{art}</svg>
          </div>
        );
      })}
    </div>
  );
});
