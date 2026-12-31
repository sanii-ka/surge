import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/db";
import { deliverLeadNotification } from "@/lib/notify";

export const runtime = "nodejs";

export async function POST(request: NextRequest) {
  if (request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 });
  }
  const items = await prisma.notification.findMany({
    where: { status: "PENDING", nextAttemptAt: { lte: new Date() }, attempts: { lt: 5 } },
    take: 25,
  });
  for (const item of items) {
    try {
      await deliverLeadNotification(item.leadId);
      await prisma.notification.update({
        where: { id: item.id },
        data: { status: "SENT", attempts: { increment: 1 } },
      });
    } catch (error) {
      const attempts = item.attempts + 1;
      await prisma.notification.update({
        where: { id: item.id },
        data: {
          status: attempts >= 5 ? "FAILED" : "PENDING",
          attempts,
          lastError: error instanceof Error ? error.message : "Delivery failed",
          nextAttemptAt: new Date(Date.now() + Math.min(60_000 * 2 ** attempts, 24 * 60 * 60_000)),
        },
      });
    }
  }
  return NextResponse.json({ processed: items.length });
}
