"use client";
import { useMemo, useState } from "react";
import Link from "next/link";
import { catalogue, type Offering } from "@/lib/catalogue";
import { ArrowRightIcon, CheckIcon } from "@/components/Icons";
import { ProjectModalTrigger } from "@/components/ProjectModalTrigger";

type Answers = { industry: string; goal: string; bottleneck: string };
type StepKey = keyof Answers;

const STEP_KEYS: StepKey[] = ["industry", "goal", "bottleneck"];

const QUESTIONS: { title: string; choices: string[] }[] = [
  {
    title: "What kind of business are you?",
    choices: [
      "A local service business",
      "A shop or retail seller",
      "A restaurant or café",
      "A hotel or lodge",
      "A clinic",
      "A real estate business",
      "Another general business",
    ],
  },
  {
    title: "What is your main goal?",
    choices: [
      "Service enquiries",
      "Track stock",
      "Sell online",
      "Approve purchases",
      "Improve follow-up",
      "Table orders for the kitchen",
      "Room availability",
      "Automate repetitive work",
      "Answer common WhatsApp questions",
      "Manage appointments",
      "Qualify property leads",
      "Show a plot layout",
    ],
  },
  {
    title: "What is causing the biggest bottleneck?",
    choices: [
      "Missed callbacks",
      "Stock is hard to track",
      "Purchasing needs approval",
      "Kitchen orders arrive late",
      "Room availability is unclear",
      "I copy responses into reports",
      "Repeated WhatsApp questions",
      "Appointment clashes",
      "Property leads go cold",
      "Buyers cannot understand the layout",
      "General follow-up",
    ],
  },
];

function recommendOffering(a: Answers): {
  primary: Offering;
  reason: string;
  alternatives: Offering[];
} {
  const goal = a.goal.toLowerCase();
  const bottleneck = a.bottleneck.toLowerCase();
  const industry = a.industry.toLowerCase();
  const byId = (id: string) => catalogue.find((o) => o.id === id) ?? catalogue[0];

  if (goal.includes("table orders")) {
    return {
      primary: byId("06"),
      reason: "Guests can order from the table and each ticket reaches the kitchen directly.",
      alternatives: [byId("02")],
    };
  }
  if (goal.includes("room availability")) {
    return {
      primary: byId("07"),
      reason: "It keeps room availability, reservations and guest check-ins in one view.",
      alternatives: [byId("09")],
    };
  }
  if (goal.includes("plot layout")) {
    return {
      primary: byId("12"),
      reason: "It presents approved conceptual layouts, plot details and 3D views for buyers.",
      alternatives: [byId("11")],
    };
  }
  if (goal.includes("property leads")) {
    return {
      primary: byId("11"),
      reason: "It tracks project enquiries, buyer qualification and site-visit stages.",
      alternatives: [byId("05"), byId("12")],
    };
  }
  if (goal.includes("appointments")) {
    return {
      primary: byId("10"),
      reason: "It centralises appointment slots, rescheduling and queue status.",
      alternatives: bottleneck.includes("whatsapp") ? [byId("09")] : [],
    };
  }
  if (goal.includes("whatsapp")) {
    return {
      primary: byId("09"),
      reason: "It handles routine WhatsApp questions with a clear handoff to your staff.",
      alternatives: [byId("05")],
    };
  }
  if (goal.includes("repetitive work")) {
    return {
      primary: byId("08"),
      reason: "It routes forms, approvals and updates so teams stop copying data manually.",
      alternatives: [byId("04")],
    };
  }
  if (goal.includes("approve purchases")) {
    return {
      primary: byId("04"),
      reason: "It keeps purchase requests, quotation comparisons and approvals visible.",
      alternatives: [byId("02")],
    };
  }
  if (goal.includes("sell online")) {
    return {
      primary: byId("03"),
      reason: "Buyers can browse products, place an order and follow fulfilment.",
      alternatives: [byId("02")],
    };
  }
  if (goal.includes("track stock")) {
    return {
      primary: byId("02"),
      reason: "It records stock receipts, sales and quantities that need replenishment.",
      alternatives: bottleneck.includes("purchasing") ? [byId("04")] : [byId("03")],
    };
  }
  if (goal.includes("follow-up")) {
    return {
      primary: byId("05"),
      reason: "It assigns owners to every enquiry and keeps the next follow-up visible.",
      alternatives: [byId("01")],
    };
  }
  if (goal.includes("service enquiries")) {
    return {
      primary: byId("01"),
      reason: "It presents services clearly and gives visitors a direct enquiry route.",
      alternatives:
        bottleneck.includes("callback") || bottleneck.includes("follow-up")
          ? [byId("05")]
          : [],
    };
  }

  if (bottleneck.includes("kitchen")) {
    return { primary: byId("06"), reason: "You flagged late kitchen orders as the main issue.", alternatives: [] };
  }
  if (bottleneck.includes("room availability")) {
    return { primary: byId("07"), reason: "You flagged unclear room availability as the main issue.", alternatives: [] };
  }
  if (bottleneck.includes("stock")) {
    return { primary: byId("02"), reason: "You flagged difficulty tracking stock as the main issue.", alternatives: [byId("04")] };
  }
  if (bottleneck.includes("purchasing")) {
    return { primary: byId("04"), reason: "You flagged purchase approvals as the main bottleneck.", alternatives: [] };
  }
  if (bottleneck.includes("copy responses")) {
    return { primary: byId("08"), reason: "You flagged manual copying into reports as the bottleneck.", alternatives: [] };
  }
  if (bottleneck.includes("whatsapp")) {
    return { primary: byId("09"), reason: "You flagged repeated WhatsApp questions as the bottleneck.", alternatives: [] };
  }
  if (bottleneck.includes("appointment")) {
    return { primary: byId("10"), reason: "You flagged appointment clashes as the bottleneck.", alternatives: [] };
  }
  if (bottleneck.includes("layout")) {
    return { primary: byId("12"), reason: "You flagged buyers struggling to understand the layout.", alternatives: [byId("11")] };
  }
  if (bottleneck.includes("property leads")) {
    return { primary: byId("11"), reason: "You flagged property leads going cold.", alternatives: [byId("05")] };
  }
  if (bottleneck.includes("callback") || bottleneck.includes("follow-up")) {
    return { primary: byId("05"), reason: "You flagged missed follow-ups as the main bottleneck.", alternatives: [byId("01")] };
  }

  if (industry.includes("restaurant")) {
    return { primary: byId("06"), reason: "Common starting point for restaurants and cafés.", alternatives: [byId("02")] };
  }
  if (industry.includes("hotel")) {
    return { primary: byId("07"), reason: "Common starting point for hotels and lodges.", alternatives: [byId("06")] };
  }
  if (industry.includes("clinic")) {
    return { primary: byId("10"), reason: "Common starting point for clinics managing slots.", alternatives: [byId("09")] };
  }
  if (industry.includes("real estate")) {
    return { primary: byId("11"), reason: "Common starting point for real estate enquiries.", alternatives: [byId("12")] };
  }
  if (industry.includes("retail")) {
    return { primary: byId("02"), reason: "Common starting point for shops tracking stock.", alternatives: [byId("03")] };
  }

  return {
    primary: byId("01"),
    reason: "Start with a clear website and enquiry route, or discuss your process directly.",
    alternatives: [byId("05")],
  };
}

export function Finder() {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<Answers>({ industry: "", goal: "", bottleneck: "" });
  const [done, setDone] = useState(false);

  const recommendation = useMemo(() => recommendOffering(answers), [answers]);
  const currentKey = STEP_KEYS[step];
  const currentValue = answers[currentKey];

  function selectChoice(value: string) {
    setAnswers((prev) => ({ ...prev, [currentKey]: value }));
  }

  function handleNext() {
    if (step < 2) {
      setStep((s) => s + 1);
    } else {
      setDone(true);
    }
  }

  function handleSkip() {
    setAnswers((prev) => ({ ...prev, [currentKey]: "" }));
    handleNext();
  }

  function reset() {
    setStep(0);
    setAnswers({ industry: "", goal: "", bottleneck: "" });
    setDone(false);
  }

  if (done) {
    const { primary, reason, alternatives } = recommendation;
    return (
      <div className="match-sheet panel-animate" aria-live="polite">
        <div className="match-result">
          <span className="match-group">{primary.group}</span>
          <h3>{primary.title}</h3>
          <p>{reason}</p>
          <p className="muted text-small" style={{ marginBottom: 0 }}>
            {primary.summary}
          </p>
        </div>

        {alternatives.length > 0 && (
          <div className="match-alts">
            <p className="text-small" style={{ fontWeight: 600, marginBottom: 6 }}>
              Also worth considering
            </p>
            <ul>
              {alternatives.map((alt) => (
                <li key={alt.id}>
                  <Link href={`/solutions/${alt.slug}`} className="match-text-link">
                    {alt.title}
                  </Link>{" "}
                  <span className="muted">— {alt.summary}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="match-actions">
          <div className="btn-row">
            <Link className="match-primary-btn" href={`/solutions/${primary.slug}`}>
              <span>View {primary.title}</span>
              <ArrowRightIcon size={14} />
            </Link>
            <ProjectModalTrigger
              className="match-secondary-btn"
              solution={primary.slug}
            >
              Prefill an enquiry
            </ProjectModalTrigger>
          </div>
          <div className="btn-row">
            <button type="button" className="match-quiet-btn" onClick={() => setDone(false)}>
              Edit answers
            </button>
            <button type="button" className="match-quiet-btn" onClick={reset}>
              Start again
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="match-sheet">
      <div key={step} className="panel-animate">
        <h3 className="match-question">{QUESTIONS[step].title}</h3>

        <fieldset className="match-fieldset">
          <legend className="sr-only">{QUESTIONS[step].title}</legend>
          <div className="match-chips">
            {QUESTIONS[step].choices.map((choice) => {
              const selected = currentValue === choice;
              return (
                <button
                  key={choice}
                  type="button"
                  className={selected ? "match-chip is-selected" : "match-chip"}
                  aria-pressed={selected}
                  onClick={() => selectChoice(choice)}
                >
                  {selected && (
                    <span className="match-chip-check" aria-hidden="true">
                      <CheckIcon size={12} />
                    </span>
                  )}
                  <span>{choice}</span>
                </button>
              );
            })}
          </div>
        </fieldset>
      </div>

      <div className="match-actions">
        <div className="btn-row">
          {step > 0 && (
            <button
              type="button"
              className="match-secondary-btn"
              onClick={() => setStep((s) => s - 1)}
            >
              Back
            </button>
          )}
          <button
            type="button"
            className="match-primary-btn"
            disabled={!currentValue}
            onClick={handleNext}
          >
            <span>{step === 2 ? "Show match" : "Next"}</span>
            <ArrowRightIcon size={14} />
          </button>
        </div>
        <button type="button" className="match-quiet-btn" onClick={handleSkip}>
          Skip this question
        </button>
      </div>
    </div>
  );
}
