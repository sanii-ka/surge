import { prisma } from "@/lib/db";

export async function overviewReport(from: Date, to: Date) {
  const [visitors, sessions, pageViews, leads, qualified] = await Promise.all([
    prisma.analyticsEvent.findMany({
      where: { occurredAt: { gte: from, lte: to } },
      distinct: ["visitorId"],
      select: { visitorId: true },
    }),
    prisma.analyticsEvent.findMany({
      where: { occurredAt: { gte: from, lte: to } },
      distinct: ["sessionId"],
      select: { sessionId: true },
    }),
    prisma.analyticsEvent.count({
      where: { eventName: "page_view", occurredAt: { gte: from, lte: to } },
    }),
    prisma.lead.count({ where: { createdAt: { gte: from, lte: to } } }),
    prisma.lead.count({
      where: { createdAt: { gte: from, lte: to }, status: "QUALIFIED" },
    }),
  ]);

  return {
    uniqueVisitors: visitors.length,
    sessions: sessions.length,
    pageViews,
    leads,
    qualified,
    conversion: sessions.length ? Number(((leads / sessions.length) * 100).toFixed(2)) : null,
  };
}
