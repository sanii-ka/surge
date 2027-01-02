"use client";
import { useState } from "react";
import type { Offering } from "@/lib/catalogue";

const DEMO_LABELS: Record<Offering["demo"], string[]> = {
  website: ["Service page", "Work evidence", "Enquiry sent"],
  retail: ["Opening stock: 12", "Sale recorded: 3", "Updated stock: 9"],
  ecommerce: ["Browse catalogue", "Add to cart", "Order tracked"],
  procurement: ["Raise request", "Compare quotes", "Approve purchase"],
  crm: ["Lead captured", "Owner assigned", "Follow-up logged"],
  resto: ["Table 4 scan", "Kitchen ticket", "Served and billed"],
  hotel: ["Room available", "Reservation logged", "Guest checked in"],
  automation: ["Form submitted", "Approval routed", "Report updated"],
  whatsapp: ["Question received", "Routine reply", "Handoff to staff"],
  clinic: ["Slot selected", "Booking confirmed", "Queue updated"],
  property: ["Project enquiry", "Buyer qualified", "Site visit scheduled"],
  plot: ["Concept supplied", "Plot details mapped", "3D view presented"],
};

export function SolutionDemo({ o }: { o: Offering }) {
  const [step, setStep] = useState(0);
  const items = DEMO_LABELS[o.demo] || o.steps.slice(0, 3);
  const isComplete = step === items.length - 1;

  return (
    <div className="ledger-panel" aria-label={`Sample workflow for ${o.title}`}>
      <div className="ledger-body">
        <div className="ledger-head">
          <h2>Proposed route</h2>
          <span className="meta-label">Sample workflow</span>
        </div>

        <ol className="ledger-steps" aria-live="polite">
          {items.map((label, index) => {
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
                key={label}
                className={index > step ? "ledger-step ledger-step-upcoming" : "ledger-step"}
              >
                <span className="ledger-index num">0{index + 1}</span>
                <div>
                  <strong>{label}</strong>
                </div>
                <span className={`ledger-status ${statusClass}`}>{statusText}</span>
              </li>
            );
          })}
        </ol>

        <p className="ledger-note">
          {isComplete
            ? "Sample complete. No data was submitted."
            : "Step through the example to see how the workflow progresses."}
        </p>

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
      </div>
    </div>
  );
}
