export type WingSlug =
  | "founders"
  | "builders"
  | "showcase"
  | "cofounders"
  | "growth"
  | "chapters";

export type JoinIntent =
  | "discussions"
  | "showcase"
  | "cofounder"
  | "chapter";

export interface WingDefinition {
  readonly slug: WingSlug;
  readonly name: string;
  readonly shortName: string;
  readonly subdomain: `${WingSlug}.foundrwing`;
  readonly summary: string;
  readonly sampleTitle: string;
  readonly sampleLine: string;
  readonly keywords: readonly string[];
  readonly formats: readonly string[];
}

export interface RoadmapMilestone {
  readonly title: string;
  readonly detail: string;
  readonly status: "Active" | "Upcoming" | "Roadmap";
}

const BASE_PATH = process.env.NEXT_PUBLIC_BASE_PATH || "";

export const BRAND = {
  name: "FoundrWing",
  tagline: "One home, built in wings.",
  instagramHandle: "@foundrwing",
  instagramUrl: "https://www.instagram.com/foundrwing/",
  githubRepo: "heyankit788/foundrwing",
  githubUrl: "https://github.com/heyankit788/foundrwing",
  logoPath: `${BASE_PATH}/assets/foundrwing-logo.svg`,
  markPath: `${BASE_PATH}/assets/foundrwing-mark.svg`,
  ogPath: `${BASE_PATH}/assets/foundrwing-logo.svg`,
  faviconPath: `${BASE_PATH}/assets/favicon.svg`,
} as const;

export const WINGS: readonly WingDefinition[] = [
  {
    slug: "founders",
    name: "Founders Wing",
    shortName: "Founders",
    subdomain: "founders.foundrwing",
    summary: "Honest founder talk on product choices, pricing, and early traction.",
    sampleTitle: "Pricing review",
    sampleLine: "Should we launch paid plans on day one or stay free?",
    keywords: ["founders", "discussions", "strategy", "knowledge", "validation"],
    formats: [
      "Direct product and pricing debates",
      "First-user outreach notes",
      "Real lessons from early mistakes",
    ],
  },
  {
    slug: "builders",
    name: "Builders Wing",
    shortName: "Builders",
    subdomain: "builders.foundrwing",
    summary: "Code, design, and shipping feedback from people making software.",
    sampleTitle: "Shipping log",
    sampleLine: "Cutting scope to ship v1 this weekend.",
    keywords: ["builders", "engineering", "product", "design", "craft", "code"],
    formats: [
      "Stack and architecture trade-offs",
      "UI and onboarding teardowns",
      "Weekly build check-ins",
    ],
  },
  {
    slug: "showcase",
    name: "Showcase Wing",
    shortName: "Showcase",
    subdomain: "showcase.foundrwing",
    summary: "Live demos, v1 launches, and practical notes on what you built.",
    sampleTitle: "Project showcase",
    sampleLine: "Dropped our beta link for blunt feedback.",
    keywords: ["showcase", "demo", "project", "launch", "critique", "feedback"],
    formats: [
      "Weekly demo drops with direct Q&A",
      "Landing page and pitch reviews",
      "Public release notes",
    ],
  },
  {
    slug: "cofounders",
    name: "Co-Founder Wing",
    shortName: "Teams",
    subdomain: "cofounders.foundrwing",
    summary: "Meet technical partners, designers, and early teammates to ship with.",
    sampleTitle: "Co-founder call",
    sampleLine: "Building developer tools, looking for a GTM partner.",
    keywords: ["cofounders", "teammates", "hiring", "networking", "collaborations"],
    formats: [
      "Role-based co-founder intros",
      "Weekend trial collabs before committing",
      "Early team matching across skills",
    ],
  },
  {
    slug: "growth",
    name: "Growth Wing",
    shortName: "Growth",
    subdomain: "growth.foundrwing",
    summary: "Distribution tests, cold outreach, and joint launches across teams.",
    sampleTitle: "Launch notes",
    sampleLine: "What brought our first 40 users without ads.",
    keywords: ["growth", "marketing", "distribution", "community", "sales", "launch"],
    formats: [
      "Distribution channel breakdowns",
      "Joint startup launch threads",
      "Outreach copy feedback",
    ],
  },
  {
    slug: "chapters",
    name: "Chapters Wing",
    shortName: "Chapters",
    subdomain: "chapters.foundrwing",
    summary: "Local city meetups, college chapters, and small founder tables ahead.",
    sampleTitle: "City chapters",
    sampleLine: "Independent local founder meetups starting soon.",
    keywords: ["chapters", "events", "initiatives", "meetups", "cities", "campus"],
    formats: [
      "City and campus founder tables",
      "Offline demo nights",
      "Member-led community initiatives",
    ],
  },
] as const;

export const WING_BY_SLUG: Record<WingSlug, WingDefinition> = Object.fromEntries(
  WINGS.map((wing) => [wing.slug, wing])
) as Record<WingSlug, WingDefinition>;

export function isWingSlug(value: string): value is WingSlug {
  return value in WING_BY_SLUG;
}

export const PURPOSE_PILLS: readonly string[] = [
  "Startup discussions",
  "Project showcases",
  "Co-founder search",
  "Networking",
  "Shared notes",
  "City chapters",
  "Founder events",
] as const;

export const ROADMAP_ITEMS: readonly RoadmapMilestone[] = [
  {
    title: "Parent Hub",
    detail: "Main online home connecting all six wings.",
    status: "Active",
  },
  {
    title: "Demo Nights",
    detail: "Live product walkthroughs and Q&A.",
    status: "Upcoming",
  },
  {
    title: "City Chapters",
    detail: "Member-run local meetups under FoundrWing.",
    status: "Roadmap",
  },
  {
    title: "Open Sprints",
    detail: "Weekend build sprints and group initiatives.",
    status: "Roadmap",
  },
] as const;
