import { BRAND } from "@/data/wings";

export function ManifestoSection() {
  return (
    <section className="manifesto-section">
      <div className="container manifesto-wrap">
        <div className="spark-badge">
          <span className="spark-icon" aria-hidden="true">
            <img src={BRAND.markPath} alt="" width={156} height={95} />
          </span>
          <span>FoundrWing</span>
        </div>
        <p className="manifesto-statement" data-reveal>
          Most startup chats turn into noise.{" "}
          <span className="is-dim">
            Good questions get buried, demos get ignored, and finding a real co-founder feels like luck.
          </span>{" "}
          That is why FoundrWing runs in focused wings.
        </p>
      </div>
    </section>
  );
}
