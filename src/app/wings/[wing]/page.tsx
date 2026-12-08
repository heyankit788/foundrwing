import { notFound } from "next/navigation";
import Link from "next/link";
import type { Metadata } from "next";
import {
  BRAND,
  isWingSlug,
  WING_BY_SLUG,
  WINGS,
} from "@/data/wings";
import { Navbar } from "@/components/Navbar";
import { SubdomainStrip } from "@/components/SubdomainStrip";
import { JoinSection } from "@/components/JoinSection";
import { Footer } from "@/components/Footer";

interface WingPageProps {
  params: Promise<{ wing: string }>;
}

export function generateStaticParams() {
  return WINGS.map((wing) => ({ wing: wing.slug }));
}

export async function generateMetadata({
  params,
}: WingPageProps): Promise<Metadata> {
  const { wing } = await params;
  if (!isWingSlug(wing)) {
    return { title: BRAND.name };
  }
  const item = WING_BY_SLUG[wing];
  return {
    title: `${item.name} (${item.subdomain}): ${BRAND.name}`,
    description: item.summary,
    openGraph: {
      title: `${item.name}: ${BRAND.name}`,
      description: item.summary,
      images: [BRAND.ogPath],
    },
  };
}

export default async function WingSubdomainPage({ params }: WingPageProps) {
  const { wing } = await params;
  if (!isWingSlug(wing)) {
    notFound();
  }

  const current = WING_BY_SLUG[wing];

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Navbar activeSubdomain={current.subdomain} basePath="/" />
      <main id="main">
        <section className="wing-page-hero">
          <div className="container wing-page-head">
            <span className="wing-chip">
              <img
                className="wing-chip__mark"
                src={BRAND.markPath}
                alt=""
                width={156}
                height={95}
              />
              <span>{current.subdomain}</span>
            </span>
            <h1>{current.name}</h1>
            <p className="lead">{current.summary}</p>
            <div className="wing-page-actions">
              <a className="btn" href="#join">
                Join {current.name}
              </a>
              <Link className="btn btn--quiet" href="/">
                Back to parent hub
              </Link>
            </div>
          </div>
        </section>

        <section className="wings-section">
          <div className="container wings-layout">
            <div>
              <h2>Inside {current.name}</h2>
              <p className="lead">{current.sampleLine}</p>
            </div>
            <ul className="ruled-list">
              {current.formats.map((format) => (
                <li key={format} className="wing-row">
                  <div className="wing-row__main">
                    <span className="wing-row__name">{format}</span>
                    <span className="wing-row__domain">{current.subdomain}</span>
                  </div>
                  <span className="status-tag status-tag--active">Wing format</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <SubdomainStrip activeWing={current.slug} navigateAsRoute />
        <JoinSection
          selectedWing={current.slug}
          selectedIntent={
            current.slug === "showcase"
              ? "showcase"
              : current.slug === "cofounders"
              ? "cofounder"
              : current.slug === "chapters"
              ? "chapter"
              : "discussions"
          }
        />
      </main>
      <Footer basePath="/" />
    </>
  );
}
