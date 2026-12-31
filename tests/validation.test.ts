import { describe, expect, it } from "vitest";
import { leadSchema } from "../src/lib/validation";
import { analyticsSchema } from "../src/lib/analytics-validation";

describe("lead validation", () => {
  it("requires the corresponding contact detail", () => {
    const result = leadSchema.safeParse({
      idempotencyKey: "retry-key-123456789",
      name: "A Owner",
      contactMethod: "EMAIL",
      requestType: "DISCUSS",
    });
    expect(result.success).toBe(false);
  });

  it("accepts a valid durable lead", () => {
    const result = leadSchema.safeParse({
      idempotencyKey: "retry-key-123456789",
      name: "A Owner",
      contactMethod: "PHONE",
      phone: "+91 98765 43210",
      requestType: "DEMO",
      marketingConsent: false,
    });
    expect(result.success).toBe(true);
  });
});

describe("analytics validation", () => {
  it("accepts only consented events", () => {
    const base = {
      eventId: "123e4567-e89b-12d3-a456-426614174000",
      eventName: "page_view",
      sessionId: "123e4567-e89b-12d3-a456-426614174001",
      visitorId: "123e4567-e89b-12d3-a456-426614174002",
      pagePath: "/",
      occurredAt: "2026-12-31T07:00:00.000Z",
    };
    expect(analyticsSchema.safeParse({ ...base, consent: true }).success).toBe(true);
    expect(analyticsSchema.safeParse(base).success).toBe(false);
  });
});
