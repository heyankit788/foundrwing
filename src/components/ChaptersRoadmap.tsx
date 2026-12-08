"use client";

import { ROADMAP_ITEMS } from "@/data/wings";

interface ChaptersRoadmapProps {
  onProposeChapter?: () => void;
}

export function ChaptersRoadmap({ onProposeChapter }: ChaptersRoadmapProps) {
  return (
    <section className="roadmap-section" id="chapters">
      <div className="container roadmap-grid">
        <div>
          <h2>Where FoundrWing goes next</h2>
          <p className="lead">
            Starting online first, then opening local chapters and real-world events.
          </p>
          <div className="roadmap-actions">
            <a
              className="btn btn--quiet"
              href="#join"
              onClick={() => onProposeChapter?.()}
            >
              Start a chapter
            </a>
          </div>
        </div>

        <ul className="roadmap-rows">
          {ROADMAP_ITEMS.map((item) => (
            <li key={item.title} className="roadmap-row">
              <span className="roadmap-row__title">{item.title}</span>
              <span className="roadmap-row__detail">{item.detail}</span>
              <span
                className={
                  item.status === "Active"
                    ? "status-tag status-tag--active"
                    : "status-tag"
                }
              >
                {item.status}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
