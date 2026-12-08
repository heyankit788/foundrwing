import { NextResponse } from "next/server";
import { isWingSlug, type JoinIntent, type WingSlug } from "@/data/wings";

interface JoinRequestPayload {
  kind: "waitlist" | "wing";
  email?: string;
  name?: string;
  contact?: string;
  wing?: WingSlug;
  intent?: JoinIntent;
  note?: string;
}

const VALID_INTENTS: ReadonlySet<string> = new Set([
  "discussions",
  "showcase",
  "cofounder",
  "chapter",
]);

function isEmail(value: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON payload." },
      { status: 400 }
    );
  }

  if (!body || typeof body !== "object") {
    return NextResponse.json(
      { ok: false, message: "Request body must be an object." },
      { status: 400 }
    );
  }

  const raw = body as Record<string, unknown>;
  const kind = raw.kind === "waitlist" ? "waitlist" : "wing";

  if (kind === "waitlist") {
    const email = typeof raw.email === "string" ? raw.email.trim() : "";
    if (!isEmail(email)) {
      return NextResponse.json(
        { ok: false, message: "Enter a valid email address such as you@startup.com." },
        { status: 400 }
      );
    }
  } else {
    const name = typeof raw.name === "string" ? raw.name.trim() : "";
    const contact = typeof raw.contact === "string" ? raw.contact.trim() : "";
    if (!name || !contact) {
      return NextResponse.json(
        { ok: false, message: "Complete your name and email or Instagram handle before sending." },
        { status: 400 }
      );
    }
  }

  const wingRaw = typeof raw.wing === "string" ? raw.wing : "founders";
  const wing: WingSlug = isWingSlug(wingRaw) ? wingRaw : "founders";
  const intentRaw = typeof raw.intent === "string" ? raw.intent : "discussions";
  const intent: JoinIntent = VALID_INTENTS.has(intentRaw)
    ? (intentRaw as JoinIntent)
    : "discussions";

  const payload: JoinRequestPayload = {
    kind,
    email: typeof raw.email === "string" ? raw.email.trim() : undefined,
    name: typeof raw.name === "string" ? raw.name.trim() : undefined,
    contact: typeof raw.contact === "string" ? raw.contact.trim() : undefined,
    wing,
    intent,
    note: typeof raw.note === "string" ? raw.note.trim().slice(0, 1000) : undefined,
  };

  const webhookUrl = process.env.FOUNDRWING_WEBHOOK_URL;
  if (!webhookUrl) {
    return NextResponse.json(
      {
        ok: false,
        configured: false,
        message:
          "Nothing was sent yet: connect FOUNDRWING_WEBHOOK_URL or reach @foundrwing on Instagram to join.",
      },
      { status: 501 }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    if (!upstream.ok) {
      return NextResponse.json(
        {
          ok: false,
          message: "The invite service did not accept the request. Try again or message @foundrwing.",
        },
        { status: 502 }
      );
    }

    return NextResponse.json({
      ok: true,
      message: "Request delivered. Watch your inbox or @foundrwing for next steps.",
    });
  } catch {
    return NextResponse.json(
      {
        ok: false,
        message: "Network error reaching the invite endpoint. Try again or reach @foundrwing.",
      },
      { status: 502 }
    );
  }
}
