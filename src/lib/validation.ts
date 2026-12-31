import { z } from "zod";

export const leadSchema = z.object({
  idempotencyKey: z.string().min(16).max(128),
  name: z.string().trim().min(2).max(100),
  contactMethod: z.enum(["EMAIL", "PHONE", "WHATSAPP"]),
  email: z.string().email().max(254).optional(),
  phone: z.string().regex(/^\+?[0-9 ()-]{8,20}$/).optional(),
  businessName: z.string().trim().max(150).optional(),
  city: z.string().trim().max(100).optional(),
  preferredTime: z.string().trim().max(100).optional(),
  solutionId: z.string().max(50).optional(),
  solutionSlug: z.string().max(80).optional(),
  requestType: z.enum(["DISCUSS", "DEMO", "QUOTE", "INTEREST"]),
  description: z.string().trim().max(3000).optional(),
  marketingConsent: z.boolean().default(false),
  sessionId: z.string().uuid().optional(),
  sourceDomain: z.string().max(253).optional(),
  campaign: z.string().max(80).optional(),
  honeypot: z.string().max(0).optional(),
}).superRefine((value, ctx) => {
  if (value.contactMethod === "EMAIL" && !value.email) {
    ctx.addIssue({ code: "custom", path: ["email"], message: "An email address is required." });
  }
  if (["PHONE", "WHATSAPP"].includes(value.contactMethod) && !value.phone) {
    ctx.addIssue({ code: "custom", path: ["phone"], message: "A phone number is required." });
  }
});

export type LeadInput = z.infer<typeof leadSchema>;
