"use client";
import { useState } from "react";
import { ChevronDownIcon } from "@/components/Icons";

const STAGES = [
  {
    index: "01",
    title: "Discovery",
    summary: "Clarify the people, daily bottlenecks and outcome you need before writing code.",
    weProvide: "Structured process questions and written problem summary.",
    youProvide: "Current workflow, examples and key decision makers.",
  },
  {
    index: "02",
    title: "Scope",
    summary: "Agree proposed features, inputs, cost drivers and explicit limitations in writing.",
    weProvide: "Practical scope document with screens and workflow order.",
    youProvide: "Confirmation of priorities, approvals and factual content.",
  },
  {
    index: "03",
    title: "Design & build",
    summary: "Review interface routes and workflow screens, then develop and test working flows.",
    weProvide: "Design review, staging preview, responsive checks and validation.",
    youProvide: "Review feedback on real scenarios and edge cases.",
  },
  {
    index: "04",
    title: "Handover",
    summary: "Document what is delivered and agree separate support options if needed.",
    weProvide: "Launch notes, access handover and clear operating guidance.",
    youProvide: "Final sign-off and ownership of day-to-day content updates.",
  },
];

export function ProcessStepper() {
  const [active, setActive] = useState(0);

  return (
    <div className="proc-list" role="tablist" aria-label="Delivery stages">
      {STAGES.map((stage, i) => {
        const isActive = i === active;
        return (
          <div
            key={stage.index}
            className={isActive ? "proc-row is-open" : "proc-row"}
          >
            <button
              type="button"
              role="tab"
              id={`stage-tab-${stage.index}`}
              aria-selected={isActive}
              aria-expanded={isActive}
              aria-controls={`stage-panel-${stage.index}`}
              className="proc-trigger"
              onClick={() => setActive(i)}
            >
              <span className="proc-num num">{stage.index}</span>
              <span className="proc-title">{stage.title}</span>
              <span className="proc-chevron" aria-hidden="true">
                <ChevronDownIcon size={16} />
              </span>
            </button>

            {isActive && (
              <div
                role="tabpanel"
                id={`stage-panel-${stage.index}`}
                aria-labelledby={`stage-tab-${stage.index}`}
                className="proc-body panel-animate"
              >
                <p className="proc-summary">{stage.summary}</p>
                <dl className="proc-meta">
                  <div>
                    <dt>What we prepare</dt>
                    <dd>{stage.weProvide}</dd>
                  </div>
                  <div>
                    <dt>What you provide</dt>
                    <dd>{stage.youProvide}</dd>
                  </div>
                </dl>
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
