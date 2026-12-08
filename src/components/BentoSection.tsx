import { BRAND, PURPOSE_PILLS, WINGS } from "@/data/wings";

const TILE_ACCENTS = [
  "wing-tile__dot--mint",
  "wing-tile__dot--sky",
  "wing-tile__dot--volt",
  "wing-tile__dot--coral",
  "wing-tile__dot--amber",
  "wing-tile__dot--indigo",
] as const;

export function BentoSection() {
  return (
    <section className="bento-section" id="purpose">
      <div className="container">
        <div className="section-head">
          <div className="spark-badge">
            <span className="spark-icon" aria-hidden="true">
              <img src={BRAND.markPath} alt="" width={156} height={95} />
            </span>
            <span>Inside the community</span>
          </div>
          <h2>
            Made for people <span className="hero__title-sub">shipping early products.</span>
          </h2>
          <p>
            Dedicated wings for straight talk, product demos, teammate matching, and shared lessons.
          </p>
        </div>

        <div className="bento-grid">
          <article className="bento-card">
            <div className="bento-visual">
              <svg
                className="signal-svg signal-svg--emerald"
                viewBox="0 0 240 112"
                fill="none"
                aria-hidden="true"
              >
                <rect x="20" y="64" width="12" height="36" rx="6" fill="currentColor" opacity="0.28" />
                <rect x="44" y="42" width="12" height="58" rx="6" fill="currentColor" opacity="0.48" />
                <rect x="68" y="54" width="12" height="46" rx="6" fill="currentColor" opacity="0.35" />
                <rect x="92" y="24" width="12" height="76" rx="6" fill="currentColor" opacity="0.88" />
                <rect x="116" y="46" width="12" height="54" rx="6" fill="currentColor" opacity="0.52" />
                <rect x="140" y="34" width="12" height="66" rx="6" fill="currentColor" opacity="0.72" />
                <rect x="164" y="16" width="12" height="84" rx="6" fill="currentColor" />
                <rect x="188" y="48" width="12" height="52" rx="6" fill="currentColor" opacity="0.42" />
                <rect x="212" y="58" width="12" height="42" rx="6" fill="currentColor" opacity="0.3" />
              </svg>
            </div>
            <div className="bento-card__copy">
              <h3>Startup discussions</h3>
              <p>Ask blunt questions on pricing, users, and what to cut next.</p>
            </div>
          </article>

          <article className="bento-card">
            <div className="bento-visual">
              <div className="showcase-notify">
                <span className="spark-icon" aria-hidden="true">
                  <img src={BRAND.markPath} alt="" width={156} height={95} />
                </span>
                <div className="showcase-notify__text">
                  <span className="showcase-notify__title">Showcase Wing</span>
                  <span className="showcase-notify__sub">New build posted</span>
                </div>
              </div>
            </div>
            <div className="bento-card__copy">
              <h3>Project showcases</h3>
              <p>Post what you built this week and get real notes back.</p>
            </div>
          </article>

          <article className="bento-card">
            <div className="bento-visual">
              <svg
                className="signal-svg signal-svg--volt"
                viewBox="0 0 240 112"
                fill="none"
                aria-hidden="true"
              >
                <path
                  d="M16 92C54 88 74 62 110 66C146 70 166 28 224 22"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
                <circle cx="152" cy="48" r="7" fill="currentColor" />
                <circle
                  cx="152"
                  cy="48"
                  r="16"
                  stroke="currentColor"
                  strokeOpacity="0.3"
                  strokeWidth="1.5"
                />
              </svg>
            </div>
            <div className="bento-card__copy">
              <h3>Shared experience</h3>
              <p>Read what worked and what broke from people building right now.</p>
            </div>
          </article>

          <article className="bento-card bento-card--wide">
            <div className="bento-card__copy">
              <h3>One parent, multiple wings</h3>
              <p>One parent community split into wings so every topic stays useful.</p>
            </div>
            <div className="bento-visual">
              <div className="wing-matrix" aria-hidden="true">
                {WINGS.map((wing, idx) => (
                  <div key={wing.slug} className="wing-tile">
                    <span className={`wing-tile__dot ${TILE_ACCENTS[idx % TILE_ACCENTS.length]}`}>
                      <img src={BRAND.markPath} alt="" width={156} height={95} />
                    </span>
                    <span>{wing.shortName}</span>
                  </div>
                ))}
              </div>
            </div>
          </article>

          <article className="bento-card bento-card--wide">
            <div className="bento-card__copy">
              <h3>Co-founders and teams</h3>
              <p>Meet builders, designers, and operators ready to ship together.</p>
            </div>
            <div className="bento-visual">
              <div className="orbit-box" aria-hidden="true">
                <span className="orbit-ring orbit-ring--lg" />
                <span className="orbit-ring orbit-ring--sm" />
                <div className="avatar-cluster">
                  <span className="avatar-node avatar-node--coral">Dev</span>
                  <span className="avatar-node avatar-node--sky">UX</span>
                  <span className="avatar-node avatar-node--volt">
                    <img src={BRAND.markPath} alt="" width={156} height={95} />
                  </span>
                </div>
                <span className="cursor-tag cursor-tag--volt orbit-cursor">Team up</span>
              </div>
            </div>
          </article>
        </div>

        <ul className="purpose-pills" aria-label="Core activities">
          {PURPOSE_PILLS.map((label) => (
            <li key={label} className="purpose-pill">
              <span className="spark-icon" aria-hidden="true">
                <img src={BRAND.markPath} alt="" width={156} height={95} />
              </span>
              <span>{label}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
