"use client";

import { useEffect, useState } from "react";
import { ArrowRight, FileText } from "lucide-react";
import { callingAt, carriages, coachLabel, links, sectionOf } from "./data";
import { jumpTo } from "./store";

function Clock() {
  const [time, setTime] = useState<string | null>(null);
  useEffect(() => {
    const format = new Intl.DateTimeFormat("en-GB", { hour: "2-digit", minute: "2-digit" });
    const update = () => setTime(format.format(new Date()));
    update();
    const id = setInterval(update, 15000);
    return () => clearInterval(id);
  }, []);
  return <span className="board-clock">{time ?? "--:--"}</span>;
}

function DeparturesBoard() {
  return (
    <div className="board">
      <div className="board-head">
        <span>Departures</span>
        <Clock />
      </div>
      <h1 id="platform-title" className="sr-only">
        Beth Ashcroft, software developer
      </h1>
      <div className="board-hero" aria-hidden="true">
        <span className="board-name led-dots">Beth Ashcroft</span>
        <span className="board-role">Software developer</span>
      </div>
      <div className="board-departures">
        <div className="board-cols" aria-hidden="true">
          <span className="col-time">Time</span>
          <span className="col-dest">Destination</span>
          <span className="col-coach">Coach</span>
          <span className="col-status">Status</span>
        </div>
        <ol className="board-rows" aria-label="Carriages on this train">
          {carriages.map((carriage, i) => (
            <li key={carriage.id}>
              <a
                href={`#${carriage.id}`}
                className="board-row"
                onClick={(e) => {
                  e.preventDefault();
                  jumpTo(i + 1);
                }}
              >
                <span className="sr-only">
                  {coachLabel(carriage)}, {carriage.years}
                </span>
                <span className="col-time" aria-hidden="true">
                  {carriage.board.time}
                </span>
                <span className="col-dest" aria-hidden="true">
                  {carriage.board.destination}
                </span>
                <span className="col-coach" aria-hidden="true">
                  {carriage.coach}
                </span>
                <span className="col-status" aria-hidden="true">
                  {carriage.board.status}
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>
      <div className="board-ticker">
        <span className="ticker-label" aria-hidden="true">
          Calling at
        </span>
        <div className="ticker" aria-hidden="true">
          <span>{callingAt.replace(/^Calling at /, "")}</span>
        </div>
        <p className="sr-only">{callingAt}</p>
      </div>
    </div>
  );
}

export function Platform() {
  return (
    <section id="platform" data-section={0} className="platform" aria-labelledby="platform-title">
      <div className="platform-railings" aria-hidden="true" />
      <div className="platform-wall" aria-hidden="true" />
      <div className="canopy" aria-hidden="true" />
      <span className="column column--left" aria-hidden="true" />
      <span className="column column--right" aria-hidden="true" />
      <div className="station-sign" aria-hidden="true">
        <span className="station-sign-board">Wigan</span>
      </div>
      <div className="platform-content">
        <DeparturesBoard />
        <div className="platform-intro">
          <p className="eyebrow">Platform 1 · The Exhibition Train</p>
          <p className="lede">Hello, I&apos;m Beth: a software developer from Wigan.</p>
          <p className="platform-text">
            C# and SQL by trade, React and TypeScript by choice, and just back from six
            months travelling around Europe. This train is my career so far, laid out like a museum,
            and the view out of the windows is the route I took in 2026.
          </p>
          <div className="cta-row">
            <button type="button" className="btn btn--primary" onClick={() => jumpTo(1)}>
              Board the train <ArrowRight size={16} aria-hidden="true" />
            </button>
            <button type="button" className="btn btn--optional" onClick={() => jumpTo(sectionOf("readers-universe"))}>
              See Readers Universe
            </button>
            <a className="btn" href={links.cv} download>
              <FileText size={15} aria-hidden="true" /> CV
            </a>
          </div>
          <p className="hint">
            <span className="hint-desktop">Scroll or use the arrow keys to walk the train.</span>
            <span className="hint-touch">Swipe to walk the train.</span>
          </p>
        </div>
      </div>
      <div className="platform-floor" aria-hidden="true" />
    </section>
  );
}
