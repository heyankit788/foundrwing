"use client";

import Link from "next/link";
import { BRAND, WINGS, type WingSlug } from "@/data/wings";

interface SubdomainStripProps {
  activeWing: WingSlug;
  onSelectWing?: (slug: WingSlug) => void;
  navigateAsRoute?: boolean;
}

export function SubdomainStrip({
  activeWing,
  onSelectWing,
  navigateAsRoute = false,
}: SubdomainStripProps) {
  return (
    <section className="subdomains-strip" id="wings" aria-label="FoundrWing subdomains">
      <div className="container">
        <p className="subdomains-strip__label">One FoundrWing mark across every wing</p>
        <ul className="subdomains-row" id="subdomain-nav">
          {WINGS.map((wing) => {
            const isCurrent = wing.slug === activeWing;
            if (navigateAsRoute) {
              return (
                <li key={wing.slug}>
                  <Link
                    className="subdomain-link"
                    href={`/wings/${wing.slug}`}
                    aria-current={isCurrent ? "page" : undefined}
                  >
                    <img src={BRAND.markPath} alt="" width={156} height={95} />
                    <span>{wing.subdomain}</span>
                  </Link>
                </li>
              );
            }

            return (
              <li key={wing.slug}>
                <a
                  className="subdomain-link"
                  href={`?wing=${wing.slug}#directory`}
                  aria-current={isCurrent ? "page" : undefined}
                  onClick={(e) => {
                    if (onSelectWing) {
                      e.preventDefault();
                      onSelectWing(wing.slug);
                      document
                        .getElementById("directory")
                        ?.scrollIntoView({ behavior: "smooth" });
                    }
                  }}
                >
                  <img src={BRAND.markPath} alt="" width={156} height={95} />
                  <span>{wing.subdomain}</span>
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
