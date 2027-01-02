"use client";
import { useState } from "react";
import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { TiltCard } from "@/components/TiltCard";

type ModeKey = "resto" | "retail" | "property";

const MODES: Record<
  ModeKey,
  {
    title: string;
    tabLabel: string;
    link: string;
    steps: { label: string; detail: string; doneDetail: string }[];
  }
> = {
  resto: {
    title: "Resto Order",
    tabLabel: "Restaurant",
    link: "/solutions/resto-order",
    steps: [
      { label: "Table 4 scan", detail: "Guest opens the menu", doneDetail: "Order submitted" },
      { label: "Kitchen ticket", detail: "Waiting for order", doneDetail: "Sent to kitchen & prepared" },
      { label: "Serve and bill", detail: "Pending preparation", doneDetail: "Served, billed and recorded" },
    ],
  },
  retail: {
    title: "Retail stock",
    tabLabel: "Retail stock",
    link: "/solutions/retail-inventory",
    steps: [
      { label: "Opening stock: 12", detail: "Quantity on shelf", doneDetail: "Verified in stock log" },
      { label: "Sale recorded: 3", detail: "Awaiting entry", doneDetail: "Deducted from batch" },
      { label: "Remaining stock: 9", detail: "Pending update", doneDetail: "Updated; above reorder level" },
    ],
  },
  property: {
    title: "Property enquiry",
    tabLabel: "Real estate",
    link: "/solutions/real-estate-leads",
    steps: [
      { label: "New enquiry", detail: "Project interest received", doneDetail: "Logged with source" },
      { label: "Qualify buyer", detail: "Budget & timeline review", doneDetail: "Ready to follow up" },
      { label: "Site visit", detail: "Schedule confirmation", doneDetail: "Site visit scheduled" },
    ],
  },
};

const MODE_KEYS: ModeKey[] = ["resto", "retail", "property"];

export function WorkflowPreview() {
  const [mode, setMode] = useState<ModeKey>("resto");
  const [step, setStep] = useState(0);
  const current = MODES[mode];
  const isComplete = step === current.steps.length - 1;
  const progress = (step + 1) / current.steps.length;

  function changeMode(next: ModeKey) {
    setMode(next);
    setStep(0);
  }

  return (
    <TiltCard maxTilt={4} className="ledger-tilt-wrap">
      <div className="ledger-panel" aria-label={`${current.title} sample workflow`}>
        <div className="ledger-tabs" role="group" aria-label="Switch sample workflow">
          {MODE_KEYS.map((key) => (
            <button
              key={key}
              type="button"
              className="ledger-tab"
              aria-pressed={key === mode}
              onClick={() => changeMode(key)}
            >
              {MODES[key].tabLabel}
            </button>
          ))}
        </div>

        <div className="stepper-progress" aria-hidden="true">
          <div
            className="stepper-progress-fill"
            style={{ transform: `scaleX(${progress})` }}
          />
        </div>

        <div className="ledger-body">
          <div className="ledger-head">
            <h2>{current.title}</h2>
            <span className="meta-label">Sample workflow</span>
          </div>

          <ol className="ledger-steps" aria-live="polite">
            {current.steps.map((item, index) => {
              const isDone = index < step || (isComplete && index === step);
              const isCurrent = index === step && !isComplete;
              const statusClass = isDone
                ? "ledger-status-done"
                : isCurrent
                  ? "ledger-status-active"
                  : "ledger-status-wait";
              const statusText = isDone ? "Done" : isCurrent ? "Current" : "Pending";

              return (
                <li
                  key={item.label}
                  className={
                    index > step ? "ledger-step ledger-step-upcoming" : "ledger-step is-reached"
                  }
                >
                  <span className="ledger-index num">0{index + 1}</span>
                  <div>
                    <strong>{item.label}</strong>
                    <small>{index <= step ? item.doneDetail : item.detail}</small>
                  </div>
                  <span className={`ledger-status ${statusClass}`}>{statusText}</span>
                </li>
              );
            })}
          </ol>

          <p className="ledger-note">
            {isComplete
              ? "Sample complete. No real order, stock change or booking was created."
              : `Step ${step + 1} of ${current.steps.length}. Advance to inspect the next state.`}
          </p>

          <div className="ledger-footer">
            <div className="btn-row">
              {isComplete ? (
                <button
                  type="button"
                  className="btn btn-secondary btn-compact"
                  onClick={() => setStep(0)}
                >
                  Restart sample
                </button>
              ) : (
                <>
                  <button
                    type="button"
                    className="btn btn-compact"
                    onClick={() => setStep((s) => s + 1)}
                  >
                    Next step
                  </button>
                  {step > 0 && (
                    <button
                      type="button"
                      className="btn-link"
                      onClick={() => setStep(0)}
                    >
                      Reset
                    </button>
                  )}
                </>
              )}
            </div>
            <Link href={current.link} className="btn-link">
              <span>View {current.title}</span>
              <ArrowRightIcon size={14} />
            </Link>
          </div>
        </div>
      </div>
    </TiltCard>
  );
}
