"use client";

import clsx from "clsx";
import { ChevronLeft, ChevronRight, FileText, Mail, Pause, Play } from "lucide-react";
import { carriages, coachLabel, links, platformOutcome } from "./data";
import { ExternalLink } from "./ExternalLink";
import { GithubIcon, LinkedinIcon } from "./icons";
import { jumpTo, pausedStore, sectionStore, useStore } from "./store";

const sections = [
  { coach: "", title: "Platform 1", outcome: platformOutcome },
  ...carriages.map((c) => ({ coach: c.coach, title: c.title, outcome: c.outcome })),
];

function sentenceCase(text: string) {
  return text.charAt(0) + text.slice(1).toLowerCase();
}

function PauseButton({ className }: { className: string }) {
  const paused = useStore(pausedStore);
  return (
    <button
      type="button"
      className={className}
      aria-pressed={paused}
      onClick={() => pausedStore.set(!paused)}
    >
      {paused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}
      <span className="sr-only">{paused ? "Start the scenery moving" : "Pause the scenery"}</span>
    </button>
  );
}

export function TopBar() {
  return (
    <header className="topbar">
      <button type="button" className="hud-pill brand" onClick={() => jumpTo(0)}>
        <span className="brand-name">Beth Ashcroft</span>
        <span className="brand-role">Software developer</span>
      </button>
      <div className="hud-pill topbar-links">
        <a href={links.email} className="top-link" aria-label="Email Beth">
          <Mail size={16} aria-hidden="true" />
          <span>Email</span>
        </a>
        <a href={links.cv} download className="top-link" aria-label="Download CV">
          <FileText size={16} aria-hidden="true" />
          <span>CV</span>
        </a>
        <ExternalLink href={links.github} className="top-link">
          <GithubIcon size={17} />
          <span className="sr-only">GitHub</span>
        </ExternalLink>
        <ExternalLink href={links.linkedin} className="top-link">
          <LinkedinIcon size={17} />
          <span className="sr-only">LinkedIn</span>
        </ExternalLink>
        <PauseButton className="top-link pause-mobile" />
      </div>
    </header>
  );
}

export function JourneyBar() {
  const current = useStore(sectionStore);
  const section = sections[current];
  const last = sections.length - 1;

  return (
    <nav className="journey" aria-label="Carriages">
      <button
        type="button"
        className="journey-step"
        onClick={() => jumpTo(Math.max(0, current - 1))}
        disabled={current === 0}
      >
        <ChevronLeft size={20} aria-hidden="true" />
        <span className="sr-only">Previous carriage</span>
      </button>
      <div className="ticket">
        <div className="ticket-col ticket-col--coach">
          <span className="ticket-label">Coach</span>
          <span key={current} className="ticket-value ticket-coach" aria-hidden="true">
            {section.coach || "-"}
          </span>
        </div>
        <div className="ticket-col">
          <span className="ticket-label">
            <span className="ticket-label-long">Graduate record · Edge Hill 2020 · </span>Outcome
          </span>
          <span className="ticket-value ticket-outcome" aria-hidden="true">
            {sections.map((s, i) => (
              <span key={s.title} className={clsx(i === current && "ticket-current")}>
                {s.outcome}
              </span>
            ))}
          </span>
        </div>
        <span className="sr-only" aria-live="polite">
          {section.coach ? `Coach ${section.coach}, ${section.title}` : section.title}. Outcome:{" "}
          {sentenceCase(section.outcome)}
        </span>
      </div>
      <ol className="stops">
        {sections.map((s, i) => (
          <li key={s.title}>
            <button
              type="button"
              className="stop"
              aria-current={i === current ? "step" : undefined}
              onClick={() => jumpTo(i)}
            >
              <span aria-hidden="true">{s.coach || "P"}</span>
              <span className="sr-only">{s.coach ? coachLabel(s) : "The platform"}</span>
            </button>
          </li>
        ))}
      </ol>
      <button
        type="button"
        className="journey-step"
        onClick={() => jumpTo(Math.min(last, current + 1))}
        disabled={current === last}
      >
        <ChevronRight size={20} aria-hidden="true" />
        <span className="sr-only">Next carriage</span>
      </button>
      <PauseButton className="journey-step pause-desktop" />
    </nav>
  );
}
