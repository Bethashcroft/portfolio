"use client";

import { useEffect } from "react";
import { Download, Mail, RotateCcw } from "lucide-react";
import { EMAIL, links } from "./train/data";
import { ExternalLink } from "./train/ExternalLink";
import { GithubIcon, LinkedinIcon } from "./train/icons";

export default function Breakdown({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <main className="breakdown">
      <div className="breakdown-card">
        <p className="breakdown-kicker">Service disruption</p>
        <h1 className="breakdown-title">The train has broken down</h1>
        <p className="breakdown-text">
          Something went wrong while loading the exhibition. You can try again, or skip the journey and get in touch with
          Beth directly.
        </p>
        <button type="button" className="btn btn--primary btn--block" onClick={retry}>
          <RotateCcw size={16} aria-hidden="true" />
          Try again
        </button>
        <ul className="breakdown-links">
          <li>
            <a href={links.email}>
              <Mail size={16} aria-hidden="true" />
              {EMAIL}
            </a>
          </li>
          <li>
            <a href={links.cv} download>
              <Download size={16} aria-hidden="true" />
              Download her CV
            </a>
          </li>
          <li>
            <ExternalLink href={links.linkedin}>
              <LinkedinIcon size={16} />
              LinkedIn
            </ExternalLink>
          </li>
          <li>
            <ExternalLink href={links.github}>
              <GithubIcon size={16} />
              GitHub
            </ExternalLink>
          </li>
        </ul>
      </div>
    </main>
  );
}
