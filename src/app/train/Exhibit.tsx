"use client";

import { memo, useEffect, useRef } from "react";
import { X } from "lucide-react";
import clsx from "clsx";
import type { Exhibit as ExhibitData } from "./data";
import { ExternalLink } from "./ExternalLink";
import { ExhibitObject } from "./objects";
import { exhibitStore, useStore } from "./store";

function ExhibitLinks({ exhibit }: { exhibit: ExhibitData }) {
  if (!exhibit.links?.length) return null;
  return (
    <>
      {exhibit.links.map((link) => (
        <ExternalLink key={link.href} href={link.href} className="placard-link" arrow>
          {link.label}
        </ExternalLink>
      ))}
    </>
  );
}

export const Exhibit = memo(function Exhibit({ exhibit }: { exhibit: ExhibitData }) {
  const titleId = `exhibit-${exhibit.id}`;
  const hasMore = Boolean(exhibit.more?.length);
  const hasLinks = Boolean(exhibit.links?.length);
  const isPortrait = exhibit.object === "portrait";

  return (
    <article
      className={clsx("exhibit", exhibit.star && "exhibit--star", isPortrait && "exhibit--portrait")}
      aria-labelledby={titleId}
      data-exhibit={exhibit.id}
    >
      <div className="vitrine" aria-hidden={isPortrait ? undefined : true}>
        {isPortrait ? (
          <ExhibitObject exhibit={exhibit} />
        ) : (
          <>
            <div className="vitrine-glass">
              <ExhibitObject exhibit={exhibit} />
            </div>
            <div className="vitrine-base" />
          </>
        )}
      </div>
      <div className="placard">
        {exhibit.star && <p className="placard-star">★ Star exhibit</p>}
        <p className="placard-meta">{exhibit.date}</p>
        <h3 id={titleId} className="placard-title">
          {exhibit.title}
        </h3>
        <p className="placard-medium">{exhibit.medium}</p>
        <p className="placard-label">{exhibit.label}</p>
        <div className={clsx("placard-actions", !hasMore && !hasLinks && "placard-actions--optional")}>
          <ExhibitLinks exhibit={exhibit} />
          <button
            type="button"
            className={clsx("placard-more", !hasMore && "placard-more--optional")}
            onClick={() => exhibitStore.set(exhibit)}
          >
            Read more<span className="sr-only"> about {exhibit.title}</span>
          </button>
        </div>
      </div>
    </article>
  );
});

export function ExhibitDialog() {
  const exhibit = useStore(exhibitStore);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const opener = useRef<Element | null>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (exhibit && !dialog.open) {
      opener.current = document.activeElement;
      dialog.showModal();
    } else if (!exhibit && dialog.open) {
      dialog.close();
    }
  }, [exhibit]);

  return (
    <dialog
      ref={dialogRef}
      className="exhibit-dialog"
      aria-labelledby="exhibit-dialog-title"
      onClose={() => {
        exhibitStore.set(null);
        if (opener.current instanceof HTMLElement) opener.current.focus({ preventScroll: true });
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) e.currentTarget.close();
      }}
    >
      {exhibit && (
        <div className="exhibit-dialog-card">
          <button
            type="button"
            className="exhibit-dialog-close"
            onClick={() => dialogRef.current?.close()}
            aria-label="Close"
          >
            <X size={18} aria-hidden="true" />
          </button>
          <div
            className={clsx("exhibit-dialog-object", exhibit.object === "portrait" && "exhibit-dialog-object--photo")}
            aria-hidden="true"
          >
            <ExhibitObject exhibit={exhibit} size={34} tile />
          </div>
          <p className="placard-meta">{exhibit.date}</p>
          <h2 id="exhibit-dialog-title" className="exhibit-dialog-title">
            {exhibit.title}
          </h2>
          <p className="placard-medium">{exhibit.medium}</p>
          <p className="exhibit-dialog-text">{exhibit.label}</p>
          {exhibit.more?.map((p) => (
            <p key={p} className="exhibit-dialog-text">
              {p}
            </p>
          ))}
          {exhibit.links?.length ? (
            <div className="placard-actions">
              <ExhibitLinks exhibit={exhibit} />
            </div>
          ) : null}
        </div>
      )}
    </dialog>
  );
}
