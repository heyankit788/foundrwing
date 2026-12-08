"use client";

import { useState } from "react";
import Link from "next/link";
import { BRAND } from "@/data/wings";

interface NavbarProps {
  activeSubdomain?: string | null;
  onResetWing?: () => void;
  basePath?: string;
}

export function Navbar({ activeSubdomain, onResetWing, basePath = "" }: NavbarProps) {
  const [drawerOpen, setDrawerOpen] = useState(false);

  const isSubpage = basePath === "/";
  const navItems = [
    { label: "Wings", hash: "#wings" },
    { label: "Purpose", hash: "#purpose" },
    { label: "Domains", hash: "#directory" },
    { label: "Chapters", hash: "#chapters" },
  ];

  return (
    <>
      {activeSubdomain ? (
        <div className="subdomain-bar">
          <div className="container subdomain-bar__inner">
            <span className="subdomain-bar__brand">
              <img
                src={BRAND.markPath}
                alt=""
                width={156}
                height={95}
                className="wing-chip__mark"
              />
              <span>Active wing domain:</span>
              <span className="subdomain-bar__host">{activeSubdomain}</span>
            </span>
            {onResetWing ? (
              <button className="wing-row__btn" type="button" onClick={onResetWing}>
                Show all wings
              </button>
            ) : (
              <Link className="wing-row__btn" href="/">
                Parent hub
              </Link>
            )}
          </div>
        </div>
      ) : null}

      <header className="site-header">
        <div className="container site-nav">
          <Link className="brand-link" href="/" aria-label="FoundrWing home">
            <img
              className="brand-logo"
              src={BRAND.logoPath}
              alt={BRAND.name}
              width={509}
              height={111}
            />
          </Link>

          <nav className="nav-pill" aria-label="Primary">
            {navItems.map((item) =>
              isSubpage ? (
                <Link key={item.label} href={`/${item.hash}`}>
                  {item.label}
                </Link>
              ) : (
                <a key={item.label} href={item.hash}>
                  {item.label}
                </a>
              )
            )}
          </nav>

          <div className="nav-actions">
            {isSubpage ? (
              <Link className="btn btn--quiet nav-cta" href="/#join">
                Join Wing
              </Link>
            ) : (
              <a className="btn btn--quiet nav-cta" href="#join">
                Join Wing
              </a>
            )}
            <button
              className="nav-toggle"
              type="button"
              aria-expanded={drawerOpen}
              aria-controls="mobile-drawer"
              aria-label={drawerOpen ? "Close menu" : "Open menu"}
              onClick={() => setDrawerOpen((prev) => !prev)}
            >
              <svg
                width={20}
                height={20}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.75}
                strokeLinecap="round"
                aria-hidden="true"
              >
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </button>
          </div>
        </div>

        <div className="mobile-drawer" id="mobile-drawer" hidden={!drawerOpen}>
          <div className="container">
            <ul className="mobile-drawer__list">
              {navItems.map((item) => (
                <li key={item.label}>
                  {isSubpage ? (
                    <Link
                      href={`/${item.hash}`}
                      onClick={() => setDrawerOpen(false)}
                    >
                      {item.label}
                    </Link>
                  ) : (
                    <a
                      href={item.hash}
                      onClick={() => setDrawerOpen(false)}
                    >
                      {item.label}
                    </a>
                  )}
                </li>
              ))}
              <li>
                {isSubpage ? (
                  <Link href="/#join" onClick={() => setDrawerOpen(false)}>
                    Join FoundrWing
                  </Link>
                ) : (
                  <a href="#join" onClick={() => setDrawerOpen(false)}>
                    Join FoundrWing
                  </a>
                )}
              </li>
            </ul>
          </div>
        </div>
      </header>
    </>
  );
}
