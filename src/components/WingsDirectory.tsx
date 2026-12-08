"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { BRAND, WING_BY_SLUG, WINGS, type WingSlug } from "@/data/wings";

interface WingsDirectoryProps {
  activeWing: WingSlug;
  onSelectWing: (slug: WingSlug) => void;
}

export function WingsDirectory({ activeWing, onSelectWing }: WingsDirectoryProps) {
  const [query, setQuery] = useState("");
  const current = WING_BY_SLUG[activeWing];

  const filteredWings = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return WINGS;
    return WINGS.filter((wing) => {
      const haystack = `${wing.name} ${wing.subdomain} ${wing.summary} ${wing.keywords.join(" ")}`.toLowerCase();
      return haystack.includes(q);
    });
  }, [query]);

  return (
    <section className="wings-section" id="directory">
      <div className="container wings-layout">
        <div>
          <h2>Pick a wing</h2>
          <p className="lead">Filter by topic or jump straight to a wing domain.</p>

          <div className="wings-filter">
            <label className="field-label" htmlFor="wing-search">
              Filter wings
            </label>
            <input
              className="text-input"
              id="wing-search"
              type="search"
              placeholder="Search discussions, co-founders, chapters"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          <div className="wing-spotlight" aria-live="polite">
            <span className="wing-spotlight__brand">
              <img src={BRAND.markPath} alt="" width={156} height={95} />
              <span>{current.subdomain}</span>
            </span>
            <h3>{current.name}</h3>
            <p>{current.summary}</p>
            <div className="wing-spotlight__actions">
              <a className="btn" href="#join">
                Join {current.name}
              </a>
              <Link className="btn btn--quiet" href={`/wings/${current.slug}`}>
                Open domain page
              </Link>
            </div>
          </div>
        </div>

        <div>
          <ul className="ruled-list">
            {filteredWings.map((wing) => {
              const selected = wing.slug === activeWing;
              return (
                <li key={wing.slug} className="wing-row">
                  <div className="wing-row__main">
                    <div className="wing-row__top">
                      <span className="wing-row__name">{wing.name}</span>
                      <span className="wing-row__domain">{wing.subdomain}</span>
                    </div>
                    <p className="wing-row__desc">{wing.summary}</p>
                  </div>
                  <button
                    className="wing-row__btn"
                    type="button"
                    aria-pressed={selected}
                    onClick={() => onSelectWing(wing.slug)}
                  >
                    {selected ? "Selected" : "Select"}
                  </button>
                </li>
              );
            })}
          </ul>
          {filteredWings.length === 0 ? (
            <p className="wings-empty">
              No matching wing found. Clear search to see all wings.
            </p>
          ) : null}
        </div>
      </div>
    </section>
  );
}
