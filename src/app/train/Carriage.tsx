import { memo, type CSSProperties, type ReactNode } from "react";
import clsx from "clsx";
import { worlds, type Carriage as CarriageData } from "./data";
import { Exhibit } from "./Exhibit";

export function Bogie({ side }: { side: "left" | "right" }) {
  return (
    <div className={`bogie bogie--${side}`} aria-hidden="true">
      <span className="bogie-frame" />
      <span className="wheel" />
      <span className="wheel" />
    </div>
  );
}

export function Bay({ children, wide = false }: { children: ReactNode; wide?: boolean }) {
  return (
    <div className={clsx("bay", wide && "bay--wide")}>
      <div className="bay-wall" aria-hidden="true">
        <div className="bay-cove">
          <span className="lamp" />
        </div>
        <div className="bay-window">
          <span className="window-hole" />
        </div>
        <div className="bay-wainscot" />
      </div>
      {children}
    </div>
  );
}

const PLANET_TOPS = [5, 19, 2, 12, 24, 7, 17, 3, 22, 10, 1, 20, 8, 15, 4];
const PLANET_SIZES = [44, 30, 58, 24, 36, 50, 28, 40, 22, 54, 32, 26, 46, 34, 38];

function Planets() {
  return (
    <div className="planets" aria-hidden="true">
      {worlds.map((world, i) => {
        const size = PLANET_SIZES[i];
        const style = {
          left: `${3 + i * 6.6}%`,
          top: `${PLANET_TOPS[i]}%`,
          width: size,
          height: size,
          "--planet": world.colour,
          animationDelay: `${-i * 0.7}s`,
          ...(world.stripes
            ? { backgroundImage: `linear-gradient(${world.stripes.join(", ")})` }
            : {}),
        } as CSSProperties;
        return (
          <span
            key={world.name}
            className={clsx("planet", world.ring && "planet--ring")}
            style={style}
            title={world.name}
          />
        );
      })}
    </div>
  );
}

interface CarriageProps {
  carriage: CarriageData;
  index: number;
  last?: boolean;
  children?: ReactNode;
}

export const Carriage = memo(function Carriage({ carriage, index, last = false, children }: CarriageProps) {
  const titleId = `${carriage.id}-title`;
  return (
    <section
      id={carriage.id}
      data-section={index}
      className={`car car--${carriage.kind}`}
      aria-labelledby={titleId}
      style={{ "--wall": carriage.wall } as CSSProperties}
    >
      {carriage.kind === "dome" && <Planets />}
      <div className="car-roof" aria-hidden="true">
        <span className="car-plate">
          Coach {carriage.coach} · {carriage.title}
        </span>
      </div>
      <div className="car-end car-end--left" aria-hidden="true" />
      <div className="car-end car-end--right" aria-hidden="true" />
      <div className="car-interior">
        <div className="intro-wall">
          <p className="pis">
            <span className="pis-label">Now passing</span>
            <span className="pis-when">{carriage.passing.when}</span>
            <span className="pis-place led-dots">{carriage.passing.place}</span>
          </p>
          <p className="intro-coach">Coach {carriage.coach}</p>
          <h2 id={titleId} className="intro-title">
            {carriage.title}
          </h2>
          <p className="intro-years">{carriage.years}</p>
          {carriage.intro.map((paragraph) => (
            <p key={paragraph} className="intro-text">
              {paragraph}
            </p>
          ))}
        </div>
        {children ??
          carriage.exhibits.map((exhibit) => (
            <Bay key={exhibit.id}>
              <Exhibit exhibit={exhibit} />
            </Bay>
          ))}
      </div>
      <div className="car-floor" aria-hidden="true" />
      <Bogie side="left" />
      <Bogie side="right" />
      {last ? <span className="tail-lamp" aria-hidden="true" /> : <span className="gangway" aria-hidden="true" />}
    </section>
  );
});
