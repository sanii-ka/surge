"use client";
import { useEffect } from "react";
import { usePathname } from "next/navigation";

const ACTION_LABELS: Record<string, string> = {
  "nav-discuss": "Discuss a project",
  "hero-find": "Find my solution",
  "hero-discuss": "Discuss a project",
};

function uuid() {
  return crypto.randomUUID();
}

export function AnalyticsClient() {
  const pathname = usePathname();

  useEffect(() => {
    if (localStorage.getItem("pw-tracking-consent") !== "granted") return;
    const sessionId = localStorage.getItem("pw-session") || uuid();
    const visitorId = localStorage.getItem("pw-visitor") || uuid();
    localStorage.setItem("pw-session", sessionId);
    localStorage.setItem("pw-visitor", visitorId);
    let sessionStart = Number(sessionStorage.getItem("pw-session-start") || "0");
    if (!sessionStart || Date.now() - sessionStart > 30 * 60 * 1000) {
      sessionStart = Date.now();
      sessionStorage.setItem("pw-session-start", String(sessionStart));
    }

    const sent = new Set<string>();
    async function send(eventName: string, properties: Record<string, unknown> = {}) {
      const payload = {
        eventId: uuid(),
        eventName,
        sessionId,
        visitorId,
        pagePath: pathname,
        occurredAt: new Date().toISOString(),
        consent: true,
        properties,
      };
      try {
        await fetch("/api/analytics/events", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
      } catch {
        // Optional analytics failures are intentionally silent.
      }
    }

    send("page_view");

    const observed = new Map<Element, { timer: number; sent: boolean }>();
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          const el = entry.target;
          const action = el.getAttribute("data-analytics-action");
          if (!action) continue;
          const state = observed.get(el);
          if (entry.intersectionRatio < 0.5) {
            if (state && !state.sent && state.timer) {
              clearTimeout(state.timer);
              observed.set(el, { timer: 0, sent: false });
            }
            continue;
          }
          if (state?.sent || state?.timer) continue;
          const timer = window.setTimeout(() => {
            const key = `impression:${action}:${pathname}`;
            if (sent.has(key)) return;
            sent.add(key);
            send("cta_impression", {
              actionId: action,
              label: ACTION_LABELS[action] || "Call to action",
              placement: el.getAttribute("data-analytics-placement") || "body",
            });
            observed.set(el, { timer: 0, sent: true });
          }, 1000);
          observed.set(el, { timer, sent: false });
        }
      },
      { threshold: 0.5 }
    );

    document.querySelectorAll("[data-analytics-action]").forEach((el) => observer.observe(el));

    const click = (event: MouseEvent) => {
      const el = (event.target as Element)?.closest("[data-analytics-action]");
      if (!el) return;
      const action = el.getAttribute("data-analytics-action");
      if (!action) return;
      send("cta_click", {
        actionId: action,
        label: ACTION_LABELS[action] || "Call to action",
        placement: el.getAttribute("data-analytics-placement") || "body",
      });
    };

    document.addEventListener("click", click);
    return () => {
      observer.disconnect();
      document.removeEventListener("click", click);
      observed.forEach((x) => {
        if (x.timer) clearTimeout(x.timer);
      });
    };
  }, [pathname]);

  return null;
}
