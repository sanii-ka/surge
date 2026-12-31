import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { consumeRateLimit } from "@/lib/rate-limit";
import { analyticsSchema, ctaSchema } from "@/lib/analytics-validation";
import { sanitiseAnalyticsProperties } from "@/lib/analytics";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!consumeRateLimit(`analytics:${ip}`, 120, 60_000)) {
    return NextResponse.json({ error: "Too many requests." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = analyticsSchema.safeParse(json);
  const ctaParsed = ctaSchema.safeParse(json);
  const value = parsed.success ? parsed.data : ctaParsed.success ? ctaParsed.data : null;
  if (!value) {
    return NextResponse.json({ error: "Invalid event." }, { status: 400 });
  }

  try {
    await prisma.analyticsEvent.create({
      data: {
        eventId: value.eventId,
        eventName: value.eventName,
        sessionId: value.sessionId,
        visitorId: value.visitorId,
        pagePath: value.pagePath,
        solutionId: value.solutionId,
        occurredAt: new Date(value.occurredAt),
        properties: sanitiseAnalyticsProperties(value.properties ?? {}),
      },
    });
  } catch (error) {
    const code = error instanceof Error && "code" in error ? String(error.code) : "";
    if (code !== "P2002") {
      console.error("Analytics persistence failed", error);
      return NextResponse.json({ error: "Event could not be saved." }, { status: 503 });
    }
  }

  return NextResponse.json({ saved: true });
}
