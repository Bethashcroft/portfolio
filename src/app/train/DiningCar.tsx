"use client";

import { useRef, useState, type FormEvent } from "react";
import emailjs from "emailjs-com";
import { Bay } from "./Carriage";
import { EMAIL, links } from "./data";
import { ExternalLink } from "./ExternalLink";

const REASONS = [
  { value: "permanent", label: "A permanent role", ticket: "Single, no return" },
  { value: "hello", label: "Just saying hello", ticket: "Platform ticket" },
] as const;

type Reason = (typeof REASONS)[number]["value"];
type FieldName = "name" | "email" | "message";

interface Ticket {
  name: string;
  company: string;
  email: string;
  type: string;
  issued: string;
}

const stampFormat = new Intl.DateTimeFormat("en-GB", { day: "2-digit", month: "short", year: "numeric" });

const reasonOf = (value: Reason) => REASONS.find((r) => r.value === value) ?? REASONS[0];

function validate(values: Record<FieldName, string>) {
  const errors: Partial<Record<FieldName, string>> = {};
  if (!values.name.trim()) errors.name = "Please add your name.";
  if (!values.email.trim()) errors.email = "Please add your email so I can reply.";
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim()))
    errors.email = "That email doesn't look quite right.";
  if (!values.message.trim()) errors.message = "Please add a short message.";
  return errors;
}

function HireForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [company, setCompany] = useState("");
  const [reason, setReason] = useState<Reason>("permanent");
  const [message, setMessage] = useState("");
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [status, setStatus] = useState<"idle" | "sending" | "failed">("idle");
  const [ticket, setTicket] = useState<Ticket | null>(null);
  const formRef = useRef<HTMLFormElement>(null);

  async function onSubmit(e: FormEvent) {
    e.preventDefault();
    const found = validate({ name, email, message });
    setErrors(found);
    const first = (Object.keys(found) as FieldName[])[0];
    if (first) {
      formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }

    const service = process.env.NEXT_PUBLIC_EMAIL_SERVICE;
    const template = process.env.NEXT_PUBLIC_EMAIL_TEMPLATE;
    if (!service || !template) {
      setStatus("failed");
      return;
    }

    const chosen = reasonOf(reason);
    setStatus("sending");
    try {
      await emailjs.send(
        service,
        template,
        {
          from_name: name.trim(),
          from_email: email.trim(),
          message: `About: ${chosen.label}\nCompany: ${company.trim() || "Not given"}\n\n${message.trim()}`,
        },
        process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY,
      );
      setTicket({
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        type: chosen.ticket,
        issued: stampFormat.format(new Date()),
      });
      setStatus("idle");
      setName("");
      setEmail("");
      setCompany("");
      setMessage("");
      setReason("permanent");
    } catch {
      setStatus("failed");
    }
  }

  if (ticket) {
    return (
      <div className="slip" role="status">
        <p className="slip-head">The Exhibition Train · Ticket</p>
        <dl className="slip-lines">
          <div>
            <dt>Ticket</dt>
            <dd>{ticket.type}</dd>
          </div>
          <div>
            <dt>Issued to</dt>
            <dd>
              {ticket.name}
              {ticket.company && `, ${ticket.company}`}
            </dd>
          </div>
          <div>
            <dt>Travelling with</dt>
            <dd>Beth Ashcroft, software developer</dd>
          </div>
        </dl>
        <span className="slip-stamp" aria-hidden="true">
          Issued
          <br />
          {ticket.issued}
        </span>
        <p className="slip-note">Thank you! Your message is on its way, and I&apos;ll reply to {ticket.email} soon.</p>
        <button type="button" className="btn" onClick={() => setTicket(null)}>
          Send another
        </button>
      </div>
    );
  }

  const fieldProps = (field: FieldName) => ({
    name: field,
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `${field}-error` : undefined,
  });

  const fieldError = (field: FieldName) =>
    errors[field] ? (
      <span id={`${field}-error`} className="field-error">
        {errors[field]}
      </span>
    ) : null;

  return (
    <form ref={formRef} className="hire-form" noValidate onSubmit={onSubmit}>
      <h3 className="hire-title">Get in touch</h3>
      <p className="hire-sub">Looking for a permanent developer role</p>
      <div className="field-row">
        <label className="field">
          <span className="field-label">Your name</span>
          <input
            {...fieldProps("name")}
            type="text"
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          {fieldError("name")}
        </label>
        <label className="field">
          <span className="field-label">Your email</span>
          <input
            {...fieldProps("email")}
            type="email"
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          {fieldError("email")}
        </label>
      </div>
      <label className="field">
        <span className="field-label">Company (optional)</span>
        <input
          name="company"
          type="text"
          autoComplete="organization"
          value={company}
          onChange={(e) => setCompany(e.target.value)}
        />
      </label>
      <fieldset className="reason">
        <legend className="field-label">What&apos;s it about?</legend>
        <div className="chips">
          {REASONS.map((option) => (
            <label key={option.value} className="chip">
              <input
                type="radio"
                name="reason"
                value={option.value}
                checked={reason === option.value}
                onChange={() => setReason(option.value)}
              />
              <span>{option.label}</span>
            </label>
          ))}
        </div>
      </fieldset>
      <label className="field">
        <span className="field-label">Message</span>
        <textarea
          {...fieldProps("message")}
          rows={3}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />
        {fieldError("message")}
      </label>
      {status === "failed" && (
        <p className="form-error" role="alert">
          That didn&apos;t send. You can email me at <a href={links.email}>{EMAIL}</a> or message me on{" "}
          <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>.
        </p>
      )}
      <button type="submit" className="btn btn--primary btn--block" disabled={status === "sending"}>
        {status === "sending" ? "Stamping your ticket…" : "Send to Beth"}
      </button>
      <p className="hire-alt">
        Rather email? <a href={links.email}>{EMAIL}</a>
      </p>
    </form>
  );
}

export function DiningCar() {
  return (
    <>
      <Bay wide>
        <div className="form-card">
          <HireForm />
        </div>
      </Bay>
      <Bay>
        <div className="menu-card">
          <p className="menu-head">À la carte</p>
          <ul className="menu-list">
            <li>
              <a href={links.email}>Email</a>
              <span>{EMAIL}</span>
            </li>
            <li>
              <ExternalLink href={links.linkedin}>LinkedIn</ExternalLink>
              <span>Say hello</span>
            </li>
            <li>
              <ExternalLink href={links.github}>GitHub</ExternalLink>
              <span>The code behind most of this train</span>
            </li>
            <li>
              <a href={links.cv} download>
                CV
              </a>
              <span>The printed timetable</span>
            </li>
            <li>
              <ExternalLink href={links.readersUniverse}>The Readers Universe</ExternalLink>
              <span>Come and tell me what you&apos;re reading</span>
            </li>
          </ul>
        </div>
      </Bay>
    </>
  );
}
