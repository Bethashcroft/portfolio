"use client";

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from "react";
import { ArrowRight, Download, Mail, SendHorizontal, X } from "lucide-react";
import { carriages, coachLabel, links, sectionOf } from "./data";
import {
  decide,
  DOWNLOAD_SIZE,
  downloadAsk,
  downloadNudge,
  fallback,
  greeting,
  intents,
  keywordMatch,
  MODEL,
  suggestions,
  type ConductorLink,
  type Intent,
  type Match,
} from "./conductor-data";
import { ExternalLink } from "./ExternalLink";
import { jumpTo, jumpToExhibit } from "./store";

type Destination = NonNullable<Intent["go"]>;

interface Message {
  id: number;
  from: "visitor" | "conductor";
  text: string;
  intent?: Intent;
  alternatives?: Intent[];
}

type ModelState = "idle" | "asking" | "loading" | "ready" | "keywords";

type QuickMode = "chosen" | "forced" | null;

interface PendingQuestion {
  text: string;
  timer: number;
  since: number;
}

type Connection = { saveData?: boolean; effectiveType?: string; type?: string };

type FromWorker =
  | { type: "progress"; value: number }
  | { type: "ready" }
  | { type: "error"; message: string }
  | { type: "answer"; id: number; similarities: number[] }
  | { type: "failed"; id: number };

const LINKS: Record<ConductorLink, { label: string; href: string; kind?: "download" | "email" }> = {
  cv: { label: "Download her CV", href: links.cv, kind: "download" },
  email: { label: "Email Beth", href: links.email, kind: "email" },
  github: { label: "GitHub", href: links.github },
  linkedin: { label: "LinkedIn", href: links.linkedin },
  readersUniverse: { label: "Visit the Readers Universe", href: links.readersUniverse },
  portfolio: { label: "This train's code", href: `${links.github}/portfolio` },
};

const EXAMPLES = intents.flatMap((intent) => intent.examples);
const OWNERS = intents.flatMap((intent, i) => intent.examples.map(() => i));
const STALL_MS = 15000;
const GIVE_UP_MS = 90000;
const NO_TIMER = 0;

const byKeyword = (text: string): Match => ({ intent: keywordMatch(text), alternatives: [] });

const newQuestion = (text: string, timer: number): PendingQuestion => ({ text, timer, since: performance.now() });

const coachById = new Map(carriages.map((c) => [c.id, c]));
const exhibitTitles = new Map(carriages.flatMap((c) => c.exhibits.map((e) => [e.id, e.title] as const)));

const destinationLabel = (go: Destination) => {
  const coach = coachById.get(go.coach);
  if (!coach) return "";
  const exhibitTitle = go.exhibit ? exhibitTitles.get(go.exhibit) : undefined;
  return coachLabel({ coach: coach.coach, title: exhibitTitle ?? coach.title });
};

const SLOW_NETWORKS = new Set(["slow-2g", "2g", "3g"]);
const MODEL_FILE = `https://huggingface.co/${MODEL.id}/resolve/main/onnx/model_quantized.onnx`;

const canRunModel = () => typeof Worker !== "undefined" && typeof WebAssembly !== "undefined";

const prefersSmallDownloads = () => {
  const connection = (navigator as Navigator & { connection?: Connection }).connection;
  if (connection?.saveData || connection?.type === "cellular") return true;
  if (connection?.effectiveType && SLOW_NETWORKS.has(connection.effectiveType)) return true;
  return window.matchMedia("(pointer: coarse)").matches;
};

const isModelCached = async () => {
  if (typeof caches === "undefined") return false;
  try {
    return Boolean(await caches.match(MODEL_FILE));
  } catch {
    return false;
  }
};

const shouldAskBeforeDownload = async () =>
  canRunModel() && prefersSmallDownloads() && !(await isModelCached());

function Cap({ size = 26 }: { size?: number }) {
  return (
    <svg className="conductor-cap" width={size} height={size} viewBox="0 0 32 32" aria-hidden="true">
      <path d="M4.5 18.5C4.5 11.5 9.6 7 16 7s11.5 4.5 11.5 11.5z" fill="#1d2a4a" />
      <path d="M7 12.5C9 9.6 12.3 8.2 16 8.2s7 1.4 9 4.3" fill="none" stroke="#2c3d68" strokeWidth="1.2" />
      <rect x="3.5" y="18" width="25" height="4" rx="1.2" fill="#c9a45c" />
      <path d="M7.5 22h17c-.6 2.4-3.4 4-8.5 4s-7.9-1.6-8.5-4z" fill="#0f1830" />
      <circle cx="16" cy="14" r="2.6" fill="#f2b544" />
      <circle cx="16" cy="14" r="1.1" fill="#1d2a4a" />
    </svg>
  );
}

function AnswerActions({ intent, onGo }: { intent: Intent; onGo: (go: Destination) => void }) {
  const { go } = intent;
  if (!go && !intent.links?.length) return null;
  return (
    <div className="conductor-actions">
      {go && (
        <button type="button" className="conductor-go" onClick={() => onGo(go)}>
          <span className="conductor-go-main">
            Take me there
            <ArrowRight size={14} aria-hidden="true" />
          </span>
          <span className="conductor-go-where">{destinationLabel(go)}</span>
        </button>
      )}
      {intent.links?.map((key) => {
        const link = LINKS[key];
        if (link.kind === "download") {
          return (
            <a key={key} className="conductor-link" href={link.href} download>
              {link.label}
              <Download size={13} aria-hidden="true" />
            </a>
          );
        }
        if (link.kind === "email") {
          return (
            <a key={key} className="conductor-link" href={link.href}>
              {link.label}
              <Mail size={13} aria-hidden="true" />
            </a>
          );
        }
        return (
          <ExternalLink key={key} className="conductor-link" href={link.href} arrow>
            {link.label}
          </ExternalLink>
        );
      })}
    </div>
  );
}

interface AlternativesProps {
  alternatives: Intent[];
  afterAnswer: boolean;
  onPick: (alternative: Intent) => void;
}

function Alternatives({ alternatives, afterAnswer, onPick }: AlternativesProps) {
  return (
    <div className="conductor-alts">
      <span className="conductor-alts-label">{afterAnswer ? "Or did you mean" : "Did you mean"}</span>
      {alternatives.map((alt) => (
        <button key={alt.id} type="button" className="conductor-chip" onClick={() => onPick(alt)}>
          {alt.topic}
        </button>
      ))}
    </div>
  );
}

function DownloadChoice({ onDownload, onQuick }: { onDownload: () => void; onQuick: () => void }) {
  return (
    <div className="conductor-actions">
      <button type="button" className="conductor-go" onClick={onDownload}>
        <span className="conductor-go-main">
          Download the model
          <Download size={14} aria-hidden="true" />
        </span>
        <span className="conductor-go-where">One-off, {DOWNLOAD_SIZE}</span>
      </button>
      <button type="button" className="conductor-link conductor-quick" onClick={onQuick}>
        Quick answers
      </button>
    </div>
  );
}

interface FootnoteProps {
  quickMode: QuickMode;
  progress: number | null;
  onUseModel: () => void;
}

function Footnote({ quickMode, progress, onUseModel }: FootnoteProps) {
  if (quickMode === "chosen") {
    return (
      <p className="conductor-note">
        Quick answers: I&apos;m matching keywords on your device.{" "}
        <button type="button" className="conductor-note-switch" onClick={onUseModel}>
          Use the AI model instead ({DOWNLOAD_SIZE})
        </button>
      </p>
    );
  }
  if (quickMode === "forced") {
    return (
      <p className="conductor-note">
        Quick answers: the AI model couldn&apos;t load, so I&apos;m matching keywords on your device.
      </p>
    );
  }
  if (progress !== null) {
    return <p className="conductor-note">Fetching the AI model… {progress}%</p>;
  }
  return (
    <p className="conductor-note">
      A small AI model runs in your browser, so your questions never leave your device.
    </p>
  );
}

export function Conductor() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([{ id: 0, from: "conductor", text: greeting }]);
  const [asked, setAsked] = useState<string[]>([]);
  const [draft, setDraft] = useState("");
  const [thinking, setThinking] = useState(false);
  const [progress, setProgress] = useState<number | null>(null);
  const [downloadQuestionId, setDownloadQuestionId] = useState<number | null>(null);
  const [quickMode, setQuickMode] = useState<QuickMode>(null);

  const worker = useRef<Worker | null>(null);
  const modelState = useRef<ModelState>("idle");
  const askFirstCheck = useRef<Promise<boolean> | null>(null);
  const nextId = useRef(1);
  const pending = useRef(new Map<number, PendingQuestion>());
  const launcherRef = useRef<HTMLButtonElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const logRef = useRef<HTMLOListElement>(null);
  const returnFocus = useRef(false);

  const addMessage = (message: Omit<Message, "id">) => {
    const id = nextId.current++;
    setMessages((list) => [...list, { ...message, id }]);
    return id;
  };

  const reply = ({ intent, alternatives }: Match) => {
    addMessage({ from: "conductor", text: intent ? intent.answer : fallback, intent: intent ?? undefined, alternatives });
    if (intent) setAsked((list) => (list.includes(intent.id) ? list : [...list, intent.id]));
  };

  const answerPending = (id: number, match: (text: string) => Match) => {
    const question = pending.current.get(id);
    if (!question) return;
    window.clearTimeout(question.timer);
    pending.current.delete(id);
    reply(match(question.text));
    setThinking(pending.current.size > 0);
  };

  const answerAllByKeyword = () => {
    Array.from(pending.current.keys()).forEach((id) => answerPending(id, byKeyword));
  };

  const startStallTimer = (id: number) => window.setTimeout(() => answerPending(id, byKeyword), STALL_MS);

  const keepWaiting = () => {
    pending.current.forEach((question, id) => {
      if (performance.now() - question.since > GIVE_UP_MS) return;
      window.clearTimeout(question.timer);
      question.timer = startStallTimer(id);
    });
  };

  const sendQuestion = (id: number, text: string) => worker.current?.postMessage({ type: "ask", id, text });

  const switchToKeywords = (mode: "chosen" | "forced") => {
    modelState.current = "keywords";
    worker.current?.terminate();
    worker.current = null;
    setProgress(null);
    setQuickMode(mode);
    answerAllByKeyword();
  };

  const giveUpOnModel = () => switchToKeywords("forced");

  const onWorkerMessage = (message: FromWorker) => {
    switch (message.type) {
      case "progress":
        setProgress(Math.round(message.value));
        keepWaiting();
        break;
      case "ready":
        modelState.current = "ready";
        setProgress(null);
        pending.current.forEach((question, id) => sendQuestion(id, question.text));
        break;
      case "answer":
        answerPending(message.id, (text) => decide(message.similarities, text));
        break;
      case "failed":
        answerPending(message.id, byKeyword);
        break;
      case "error":
        giveUpOnModel();
        break;
    }
  };

  const loadModel = () => {
    if (modelState.current !== "idle" && modelState.current !== "asking") return;
    if (!canRunModel()) {
      giveUpOnModel();
      return;
    }
    modelState.current = "loading";
    try {
      const w = new Worker("/conductor-worker.js", { type: "module" });
      worker.current = w;
      w.addEventListener("message", (event: MessageEvent<FromWorker>) => onWorkerMessage(event.data));
      w.addEventListener("error", giveUpOnModel);
      w.postMessage({ type: "load", examples: EXAMPLES, owners: OWNERS, intents: intents.length, model: MODEL });
    } catch {
      giveUpOnModel();
    }
  };

  const answerQueuedWithModel = () => {
    loadModel();
    if (modelState.current === "keywords") {
      answerAllByKeyword();
      return;
    }
    pending.current.forEach((question, id) => {
      if (question.timer !== NO_TIMER) return;
      question.since = performance.now();
      question.timer = startStallTimer(id);
      if (modelState.current === "ready") sendQuestion(id, question.text);
    });
    setThinking(pending.current.size > 0);
  };

  const shouldAskFirst = () => {
    askFirstCheck.current ??= shouldAskBeforeDownload();
    return askFirstCheck.current;
  };

  const showDownloadQuestion = (text: string) => {
    setDownloadQuestionId(addMessage({ from: "conductor", text }));
  };

  const loadOrAskFirst = () => {
    shouldAskFirst().then((askFirst) => {
      if (modelState.current === "asking") return;
      if (askFirst && modelState.current === "idle") {
        modelState.current = "asking";
        setThinking(false);
        showDownloadQuestion(downloadAsk);
      } else {
        answerQueuedWithModel();
      }
    });
  };

  const preloadIfAllowed = () => {
    if (modelState.current !== "idle") return;
    shouldAskFirst().then((askFirst) => {
      if (!askFirst && modelState.current === "idle") loadModel();
    });
  };

  useEffect(() => {
    const waiting = pending.current;
    return () => {
      waiting.forEach((question) => window.clearTimeout(question.timer));
      waiting.clear();
      worker.current?.terminate();
      worker.current = null;
    };
  }, []);

  useEffect(() => {
    if (open) inputRef.current?.focus({ preventScroll: true });
    else if (returnFocus.current) launcherRef.current?.focus({ preventScroll: true });
    returnFocus.current = false;
  }, [open]);

  useEffect(() => {
    const log = logRef.current;
    if (log) log.scrollTop = log.scrollHeight;
  }, [messages, thinking, open]);

  const ask = (text: string) => {
    const id = addMessage({ from: "visitor", text });
    const state = modelState.current;
    if (state === "keywords") {
      reply(byKeyword(text));
      return;
    }
    const modelOnItsWay = state === "loading" || state === "ready";
    pending.current.set(id, newQuestion(text, modelOnItsWay ? startStallTimer(id) : NO_TIMER));
    if (state === "asking") {
      showDownloadQuestion(downloadNudge);
      return;
    }
    setThinking(true);
    if (state === "idle") loadOrAskFirst();
    else if (state === "ready") sendQuestion(id, text);
  };

  const acceptDownload = () => {
    setDownloadQuestionId(null);
    addMessage({ from: "visitor", text: "Download the model" });
    answerQueuedWithModel();
    logRef.current?.focus({ preventScroll: true });
  };

  const declineDownload = () => {
    setDownloadQuestionId(null);
    addMessage({ from: "visitor", text: "Quick answers, please" });
    switchToKeywords("chosen");
    logRef.current?.focus({ preventScroll: true });
  };

  const switchToModel = () => {
    modelState.current = "idle";
    setQuickMode(null);
    loadModel();
    inputRef.current?.focus({ preventScroll: true });
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    const text = draft.trim();
    if (!text) return;
    setDraft("");
    ask(text);
  };

  const pickSuggestion = (text: string, intentId: string) => {
    addMessage({ from: "visitor", text });
    reply({ intent: intents.find((intent) => intent.id === intentId) ?? null, alternatives: [] });
  };

  const close = (focusLauncher: boolean) => {
    returnFocus.current = focusLauncher;
    setOpen(false);
  };

  const takeMeThere = (go: Destination) => {
    const target = go.exhibit ? jumpToExhibit(go.exhibit) : jumpTo(sectionOf(go.coach));
    close(false);
    if (target) {
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    }
  };

  const onPanelKey = (e: KeyboardEvent) => {
    if (e.key === "Escape") {
      e.stopPropagation();
      close(true);
    }
  };

  const shown = suggestions.filter((s) => !asked.includes(s.intent)).slice(0, asked.length ? 3 : 4);

  return (
    <div className="conductor">
      <button
        ref={launcherRef}
        type="button"
        className="conductor-launcher hud-pill"
        aria-expanded={open}
        aria-controls="conductor-panel"
        hidden={open}
        onClick={() => setOpen(true)}
      >
        <Cap size={24} />
        <span className="conductor-launcher-text">Ask the conductor</span>
      </button>

      <section
        id="conductor-panel"
        className="conductor-panel"
        role="dialog"
        aria-modal="false"
        aria-labelledby="conductor-title"
        hidden={!open}
        onKeyDown={onPanelKey}
      >
        <header className="conductor-head">
          <span className="conductor-badge">
            <Cap size={30} />
          </span>
          <div>
            <h2 id="conductor-title" className="conductor-title">
              The Conductor
            </h2>
            <p className="conductor-sub">Ask me about Beth&apos;s work</p>
          </div>
          <button type="button" className="conductor-close" onClick={() => close(true)} aria-label="Close the conductor">
            <X size={18} aria-hidden="true" />
          </button>
        </header>

        <ol
          ref={logRef}
          className="conductor-log"
          role="log"
          aria-live="polite"
          aria-relevant="additions"
          tabIndex={-1}
        >
          {messages.map((m) => (
            <li key={m.id} className={`conductor-msg conductor-msg--${m.from}`}>
              <p>
                <span className="sr-only">{m.from === "visitor" ? "You: " : "Conductor: "}</span>
                {m.text}
              </p>
              {m.intent && <AnswerActions intent={m.intent} onGo={takeMeThere} />}
              {m.alternatives?.length ? (
                <Alternatives
                  alternatives={m.alternatives}
                  afterAnswer={Boolean(m.intent)}
                  onPick={(alt) => pickSuggestion(alt.topic ?? alt.examples[0], alt.id)}
                />
              ) : null}
              {m.id === downloadQuestionId && <DownloadChoice onDownload={acceptDownload} onQuick={declineDownload} />}
            </li>
          ))}
          {thinking && (
            <li className="conductor-msg conductor-msg--conductor conductor-msg--thinking">
              <span className="conductor-dots" aria-hidden="true">
                <span />
                <span />
                <span />
              </span>
              <span className="conductor-status">
                {progress !== null
                  ? `Fetching my notes, first question only… ${progress}%`
                  : "Checking my notes…"}
              </span>
            </li>
          )}
        </ol>

        {shown.length > 0 && (
          <div className="conductor-chips" role="group" aria-label="Suggested questions">
            {shown.map((s) => (
              <button key={s.intent} type="button" className="conductor-chip" onClick={() => pickSuggestion(s.text, s.intent)}>
                {s.text}
              </button>
            ))}
          </div>
        )}

        <form className="conductor-form" onSubmit={onSubmit}>
          <input
            ref={inputRef}
            className="conductor-input"
            type="text"
            value={draft}
            maxLength={200}
            autoComplete="off"
            enterKeyHint="send"
            placeholder="Ask about Beth's work…"
            aria-label="Ask the conductor a question"
            onChange={(e) => {
              setDraft(e.target.value);
              if (e.target.value) preloadIfAllowed();
            }}
          />
          <button type="submit" className="conductor-send" disabled={!draft.trim()} aria-label="Ask">
            <SendHorizontal size={17} aria-hidden="true" />
          </button>
        </form>

        <Footnote quickMode={quickMode} progress={thinking ? null : progress} onUseModel={switchToModel} />
      </section>
    </div>
  );
}
