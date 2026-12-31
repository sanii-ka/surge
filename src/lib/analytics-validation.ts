import { z } from "zod";
import { ANALYTICS_EVENTS, CTA_ACTIONS } from "./analytics";

export const analyticsSchema = z.object({
  eventId: z.string().uuid(),
  eventName: z.enum(ANALYTICS_EVENTS),
  sessionId: z.string().uuid(),
  visitorId: z.string().uuid(),
  pagePath: z.string().regex(/^\/[A-Za-z0-9?=&%_./~-]*$/).max(500),
  solutionId: z.string().max(50).optional(),
  occurredAt: z.string().datetime(),
  properties: z.record(z.string(), z.unknown()).optional(),
  consent: z.literal(true),
});

export const ctaSchema = analyticsSchema.extend({
  eventName: z.enum(["cta_impression", "cta_click"]),
  properties: z.object({
    actionId: z.enum(CTA_ACTIONS),
    label: z.string().max(80),
    placement: z.enum(["header", "hero", "body", "footer"]),
  }),
});
