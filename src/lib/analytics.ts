export const ANALYTICS_EVENTS = [
  "page_view",
  "solution_view",
  "cta_impression",
  "cta_click",
  "finder_start",
  "finder_step",
  "finder_complete",
  "recommendation_open",
  "form_start",
  "form_error",
  "lead_saved",
  "whatsapp_click",
  "phone_click",
  "email_click",
] as const;

export type AnalyticsEventName = (typeof ANALYTICS_EVENTS)[number];

export const CTA_ACTIONS = [
  "nav-discuss",
  "hero-find",
  "hero-discuss",
  "solution-demo",
  "solution-discuss",
  "solution-quote",
  "solution-interest",
  "contact-submit",
] as const;

export const allowedAnalyticsProperties = new Set([
  "actionId",
  "label",
  "placement",
  "solutionId",
  "step",
  "campaign",
  "source",
  "device",
  "sessionId",
  "visitorId",
  "pagePath",
]);

export function sanitiseAnalyticsProperties(input: Record<string, unknown>): Record<string, string | number | boolean> {
  const output: Record<string, string | number | boolean> = {};
  for (const [key, value] of Object.entries(input)) {
    if (allowedAnalyticsProperties.has(key) && typeof value !== "object" && value != null) {
      if (typeof value === "string" || typeof value === "number" || typeof value === "boolean") {
        output[key] = typeof value === "string" ? value.slice(0, 500) : value;
      }
    }
  }
  return output;
}
