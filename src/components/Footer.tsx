import Link from "next/link";
import { BRAND } from "@/data/wings";

interface FooterProps {
  basePath?: string;
}

export function Footer({ basePath = "" }: FooterProps) {
  const isSubpage = basePath === "/";
  const sectionLinks = [
    { label: "Wings", hash: "#wings" },
    { label: "Purpose", hash: "#purpose" },
    { label: "Domains", hash: "#directory" },
    { label: "Chapters", hash: "#chapters" },
  ];

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-top">
          <div>
            <img
              className="brand-logo"
              src={BRAND.logoPath}
              alt={BRAND.name}
              width={509}
              height={111}
            />
            <p className="footer-statement">{BRAND.tagline}</p>
          </div>

          <ul className="footer-links">
            {sectionLinks.map((item) => (
              <li key={item.label}>
                {isSubpage ? (
                  <Link href={`/${item.hash}`}>{item.label}</Link>
                ) : (
                  <a href={item.hash}>{item.label}</a>
                )}
              </li>
            ))}
            <li>
              <a
                href={BRAND.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                {BRAND.instagramHandle}
              </a>
            </li>
            <li>
              <a
                href={BRAND.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
            </li>
          </ul>
        </div>

        <div className="footer-bottom">
          <span>FoundrWing ({BRAND.instagramHandle})</span>
          <span>Independent startup community.</span>
        </div>
      </div>
    </footer>
  );
}
