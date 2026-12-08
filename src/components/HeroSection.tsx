"use client";

import { useState, type FormEvent } from "react";
import { BRAND, WING_BY_SLUG } from "@/data/wings";

export function HeroSection() {
  const [email, setEmail] = useState("");
  const [helpText, setHelpText] = useState("");
  const [helpState, setHelpState] = useState<"idle" | "error" | "notice">("idle");
  const [submitting, setSubmitting] = useState(false);

  const founders = WING_BY_SLUG.founders;
  const cofounders = WING_BY_SLUG.cofounders;
  const builders = WING_BY_SLUG.builders;
  const showcase = WING_BY_SLUG.showcase;
  const chapters = WING_BY_SLUG.chapters;

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const input = form.elements.namedItem("email") as HTMLInputElement | null;
    const trimmed = email.trim();

    if (!input || !input.checkValidity() || !trimmed) {
      input?.setAttribute("aria-invalid", "true");
      setHelpState("error");
      setHelpText("Enter a valid email address such as you@startup.com.");
      input?.focus();
      return;
    }

    input.removeAttribute("aria-invalid");
    const endpoint = process.env.NEXT_PUBLIC_WEBHOOK_URL;
    if (!endpoint) {
      setHelpState("notice");
      setHelpText(
        "Nothing was sent yet: connect NEXT_PUBLIC_WEBHOOK_URL or message @foundrwing on Instagram."
      );
      return;
    }

    setSubmitting(true);

    try {
      const response = await fetch(endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ kind: "waitlist", email: trimmed }),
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
    <section className="hero">
      <div className="container">
        <div className="hero__center">
          <h1 className="hero__title">
            A startup home,
            <br />
            <span className="hero__title-sub">built in wings.</span>
          </h1>
          <p className="lead hero__lead">
            Talk shop, show what you shipped, and meet people worth building with.
          </p>

          <form className="waitlist-form" onSubmit={handleSubmit} noValidate>
            <label className="visually-hidden" htmlFor="hero-email">
              Email address
            </label>
            <div className="waitlist-pill">
              <input
                id="hero-email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="you@startup.com"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  if (helpState === "error") {
                    setHelpState("idle");
                    setHelpText("");
                  }
                }}
                required
              />
              <button className="btn" type="submit" aria-busy={submitting}>
                {submitting ? "Sending" : "Get invited"}
              </button>
            </div>
            <p
              className="form-help"
              aria-live="polite"
              data-state={helpState === "idle" ? undefined : helpState}
            >
              {helpText}
            </p>
          </form>
        </div>

        <div className="hero-mosaic" aria-label="FoundrWing community wings preview">
          <article className="ui-card ui-card--flank-l">
            <div className="ui-card__top">
              <span className="wing-chip">
                <img
                  className="wing-chip__mark"
                  src={BRAND.markPath}
                  alt=""
                  width={156}
                  height={95}
                />
                <span>{founders.name}</span>
              </span>
              <span className="cursor-tag cursor-tag--mint">Founders</span>
            </div>
            <div>
              <h2 className="ui-card__title">{founders.sampleTitle}</h2>
              <p className="ui-card__meta">{founders.sampleLine}</p>
            </div>
            <div className="mini-meter" aria-hidden="true">
              <span className="ui-card__mono">{founders.subdomain}</span>
              <div className="mini-meter__track">
                <span className="mini-seg--mint" />
                <span className="mini-seg--sky" />
                <span className="mini-seg--amber" />
              </div>
            </div>
          </article>

          <article className="ui-card ui-card--flank-r">
            <div className="ui-card__top">
              <span className="wing-chip">
                <img
                  className="wing-chip__mark"
                  src={BRAND.markPath}
                  alt=""
                  width={156}
                  height={95}
                />
                <span>{cofounders.name}</span>
              </span>
              <span className="cursor-tag cursor-tag--sky">Teams</span>
            </div>
            <div>
              <h2 className="ui-card__title">{cofounders.sampleTitle}</h2>
              <p className="ui-card__meta">{cofounders.sampleLine}</p>
            </div>
            <div className="mini-meter" aria-hidden="true">
              <span className="ui-card__mono">{cofounders.subdomain}</span>
              <div className="mini-meter__track">
                <span className="mini-seg--sky" />
                <span className="mini-seg--mint" />
              </div>
            </div>
          </article>

          <article className="ui-card ui-card--wide">
            <div className="ui-card__top">
              <span className="wing-chip">
                <img
                  className="wing-chip__mark"
                  src={BRAND.markPath}
                  alt=""
                  width={156}
                  height={95}
                />
                <span>{builders.name}</span>
              </span>
              <span className="ui-card__mono">{builders.subdomain}</span>
            </div>
            <div>
              <h2 className="ui-card__title">{builders.sampleTitle}</h2>
              <p className="ui-card__meta">{builders.sampleLine}</p>
            </div>
          </article>

          <article className="ui-card ui-card--wide">
            <div className="ui-card__top">
              <span className="wing-chip">
                <img
                  className="wing-chip__mark"
                  src={BRAND.markPath}
                  alt=""
                  width={156}
                  height={95}
                />
                <span>{showcase.name}</span>
              </span>
              <span className="ui-card__mono">{showcase.subdomain}</span>
            </div>
            <div>
              <h2 className="ui-card__title">{showcase.sampleTitle}</h2>
              <p className="ui-card__meta">{showcase.sampleLine}</p>
            </div>
          </article>

          <article className="ui-card ui-card--wide ui-card--dial">
            <div className="ui-card__top">
              <span className="wing-chip">
                <img
                  className="wing-chip__mark"
                  src={BRAND.markPath}
                  alt=""
                  width={156}
                  height={95}
                />
                <span>{chapters.name}</span>
              </span>
              <span className="ui-card__mono">{chapters.subdomain}</span>
            </div>
            <div>
              <h2 className="ui-card__title">{chapters.sampleTitle}</h2>
              <p className="ui-card__meta">{chapters.sampleLine}</p>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
