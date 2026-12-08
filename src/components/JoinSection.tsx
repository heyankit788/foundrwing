"use client";

import { useEffect, useState, type FormEvent } from "react";
import { BRAND, WINGS, type JoinIntent, type WingSlug } from "@/data/wings";

interface JoinSectionProps {
  selectedWing: WingSlug;
  selectedIntent?: JoinIntent;
  onWingChange?: (slug: WingSlug) => void;
}

export function JoinSection({
  selectedWing,
  selectedIntent = "discussions",
  onWingChange,
}: JoinSectionProps) {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [wing, setWing] = useState<WingSlug>(selectedWing);
  const [intent, setIntent] = useState<JoinIntent>(selectedIntent);
  const [note, setNote] = useState("");
  const [helpText, setHelpText] = useState("");
  const [helpState, setHelpState] = useState<"idle" | "error" | "notice">("idle");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    setWing(selectedWing);
  }, [selectedWing]);

  useEffect(() => {
    setIntent(selectedIntent);
  }, [selectedIntent]);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const nameInput = form.elements.namedItem("name") as HTMLInputElement | null;
    const contactInput = form.elements.namedItem("contact") as HTMLInputElement | null;

    const nameOk = Boolean(name.trim());
    const contactOk = Boolean(contact.trim());
    nameInput?.toggleAttribute("aria-invalid", !nameOk);
    contactInput?.toggleAttribute("aria-invalid", !contactOk);

    if (!nameOk || !contactOk) {
      setHelpState("error");
      setHelpText("Complete your name and email or Instagram handle before sending.");
      if (!nameOk) nameInput?.focus();
      else contactInput?.focus();
      return;
    }

    const endpoint = process.env.NEXT_PUBLIC_WEBHOOK_URL;
    if (!endpoint) {
      setHelpState("notice");
      setHelpText(
        "Nothing was sent yet: connect NEXT_PUBLIC_WEBHOOK_URL or reach @foundrwing on Instagram to join."
      );
      return;
    }

    setSubmitting(true);
    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          kind: "wing",
          name: name.trim(),
          contact: contact.trim(),
          wing,
          intent,
          note: note.trim(),
        }),
      });
      setHelpState(response.ok ? "notice" : "error");
      setHelpText(
        response.ok
          ? "Request sent. Watch your inbox or @foundrwing for next steps."
          : "The invite endpoint did not accept the request. Try again or message @foundrwing."
      );
    } catch {
      setHelpState("error");
      setHelpText("Network error. Try again or reach @foundrwing on Instagram.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <section className="join-section" id="join">
      <div className="container join-grid">
        <div>
          <h2>Join FoundrWing</h2>
          <p className="lead">Drop your info and tell us which wing fits you.</p>

          <div className="social-links">
            <a
              className="social-row"
              href={BRAND.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>Instagram</span>
              <span className="social-row__handle">{BRAND.instagramHandle}</span>
            </a>
            <a
              className="social-row"
              href={BRAND.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              <span>GitHub</span>
              <span className="social-row__handle">{BRAND.githubRepo}</span>
            </a>
          </div>
        </div>

        <form className="join-form" onSubmit={handleSubmit} noValidate>
          <div className="form-row-2">
            <div className="field">
              <label className="field-label" htmlFor="member-name">
                Your name
              </label>
              <input
                className="text-input"
                id="member-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Ankit"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
              />
            </div>
            <div className="field">
              <label className="field-label" htmlFor="member-contact">
                Email or Instagram
              </label>
              <input
                className="text-input"
                id="member-contact"
                name="contact"
                type="text"
                placeholder="you@startup.com or @handle"
                value={contact}
                onChange={(e) => setContact(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="field">
            <label className="field-label" htmlFor="member-wing">
              Wing
            </label>
            <select
              className="select-input"
              id="member-wing"
              name="wing"
              value={wing}
              onChange={(e) => {
                const next = e.target.value as WingSlug;
                setWing(next);
                onWingChange?.(next);
              }}
            >
              {WINGS.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.name} ({item.subdomain})
                </option>
              ))}
            </select>
          </div>

          <fieldset className="intent-group">
            <legend className="field-label">What are you here for</legend>
            <div className="intent-pills">
              <input
                type="radio"
                name="intent"
                id="intent-discuss"
                value="discussions"
                checked={intent === "discussions"}
                onChange={() => setIntent("discussions")}
              />
              <label htmlFor="intent-discuss">Discussions</label>

              <input
                type="radio"
                name="intent"
                id="intent-showcase"
                value="showcase"
                checked={intent === "showcase"}
                onChange={() => setIntent("showcase")}
              />
              <label htmlFor="intent-showcase">Project showcase</label>

              <input
                type="radio"
                name="intent"
                id="intent-cofounder"
                value="cofounder"
                checked={intent === "cofounder"}
                onChange={() => setIntent("cofounder")}
              />
              <label htmlFor="intent-cofounder">Co-founder</label>

              <input
                type="radio"
                name="intent"
                id="intent-chapter"
                value="chapter"
                checked={intent === "chapter"}
                onChange={() => setIntent("chapter")}
              />
              <label htmlFor="intent-chapter">Chapter lead</label>
            </div>
          </fieldset>

          <div className="field">
            <label className="field-label" htmlFor="member-note">
              What are you building?
            </label>
            <textarea
              className="textarea-input"
              id="member-note"
              name="note"
              placeholder="Project link, role, or what kind of people you want to meet."
              value={note}
              onChange={(e) => setNote(e.target.value)}
            />
          </div>

          <div>
            <button className="btn" type="submit" aria-busy={submitting}>
              {submitting ? "Sending" : "Send request"}
            </button>
            <p
              className="form-help"
              aria-live="polite"
              data-state={helpState === "idle" ? undefined : helpState}
            >
              {helpText}
            </p>
          </div>
        </form>
      </div>
    </section>
  );
}
