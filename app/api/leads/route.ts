import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { consumeRateLimit } from "@/lib/rate-limit";
import { leadSchema } from "@/lib/validation";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "local";
  if (!consumeRateLimit(`lead:${ip}`)) {
    return NextResponse.json({ error: "Too many requests. Please try again shortly." }, { status: 429 });
  }

  let json: unknown;
  try {
    json = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const parsed = leadSchema.safeParse(json);
  if (!parsed.success) {
    return NextResponse.json({ error: "Please check the highlighted fields.", fields: parsed.error.flatten().fieldErrors }, { status: 400 });
  }

  const value = parsed.data;
  try {
    const lead = await prisma.$transaction(async (tx) => {
      const existing = await tx.lead.findUnique({ where: { idempotencyKey: value.idempotencyKey } });
      if (existing) return existing;

      const created = await tx.lead.create({
        data: {
          idempotencyKey: value.idempotencyKey,
          name: value.name,
          contactMethod: value.contactMethod,
          email: value.email,
          phone: value.phone,
          businessName: value.businessName,
          city: value.city,
          preferredTime: value.preferredTime,
          solutionId: value.solutionId,
          solutionSlug: value.solutionSlug,
          requestType: value.requestType,
          description: value.description,
          marketingConsent: value.marketingConsent,
          sourceDomain: value.sourceDomain,
          campaign: value.campaign,
          sessionId: value.sessionId,
        },
      });
      await tx.notification.create({
        data: { leadId: created.id, channel: "EMAIL", status: "PENDING" },
      });
      return created;
    });

    return NextResponse.json({ id: lead.id, status: "saved" }, { status: 201 });
  } catch (error) {
    console.error("Lead persistence failed", error);
    return NextResponse.json({ error: "We could not save your request. Please retry." }, { status: 503 });
  }
}
