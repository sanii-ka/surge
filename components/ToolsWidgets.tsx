"use client";
import { useState } from "react";
import Link from "next/link";
import { catalogue } from "@/lib/catalogue";
import { ArrowRightIcon, CheckIcon, CloseIcon } from "@/components/Icons";

const PRESETS = [
  { label: "Weekly report", runs: "5", before: "45", after: "12" },
  { label: "Daily orders", runs: "35", before: "12", after: "4" },
  { label: "Lead follow-ups", runs: "20", before: "15", after: "5" },
];

export function ToolsWidgets() {
  const [ids, setIds] = useState<string[]>(["01", "02", "03"]);
  const [runs, setRuns] = useState("10");
  const [before, setBefore] = useState("30");
  const [after, setAfter] = useState("10");

  const selected = catalogue.filter((o) => ids.includes(o.id));
  const atLimit = ids.length >= 3;

  const hasEmpty = runs.trim() === "" || before.trim() === "" || after.trim() === "";
  const r = Number(runs);
  const b = Number(before);
  const a = Number(after);
  const valid = !hasEmpty && [r, b, a].every(Number.isFinite) && r >= 0 && b >= 0 && a >= 0;
  const hoursPerMonth = valid ? (r * (b - a) * 52) / 12 / 60 : 0;
  const hoursPerWeek = valid ? (r * (b - a)) / 60 : 0;
  const maxMin = Math.max(b, a, 1);
  const beforePct = valid ? Math.min(100, (b / maxMin) * 100) : 0;
  const afterPct = valid ? Math.min(100, (a / maxMin) * 100) : 0;

  function toggle(id: string) {
    setIds((prev) =>
      prev.includes(id)
        ? prev.filter((item) => item !== id)
        : prev.length < 3
          ? [...prev, id]
          : prev
    );
  }

  return (
    <>
      {/* 1. Side-by-Side Comparison Tool */}
      <section className="band band-surface" id="compare">
        <div className="container">
          <div className="tools-section-head">
            <div>
              <h2>Compare up to three offerings</h2>
              <p className="muted" style={{ margin: 0 }}>
                Select offerings below to review purpose, workflow, required inputs and scope side by side.
              </p>
            </div>
            <div className="tools-count-bar">
              <span className="tools-count-chip num">{ids.length} of 3 selected</span>
              {ids.length > 0 && (
                <button
                  type="button"
                  className="match-quiet-btn"
                  onClick={() => setIds([])}
                >
                  Clear all
                </button>
              )}
            </div>
          </div>

          <div className="tools-chip-grid" role="group" aria-label="Select offerings to compare">
            {catalogue.map((o) => {
              const checked = ids.includes(o.id);
              const disabled = !checked && atLimit;
              return (
                <button
                  key={o.id}
                  type="button"
                  aria-pressed={checked}
                  disabled={disabled}
                  onClick={() => toggle(o.id)}
                  className={`tools-chip ${checked ? "is-selected" : ""}`.trim()}
                >
                  <span className="tools-chip-box" aria-hidden="true">
                    {checked && <CheckIcon size={11} />}
                  </span>
                  <span>{o.title}</span>
                </button>
              );
            })}
          </div>

          {selected.length === 0 ? (
            <div className="tools-empty">
              Select at least one offering above to compare side by side.
            </div>
          ) : (
            <div className="tools-matrix-wrap">
              <table className="tools-matrix">
                <thead>
                  <tr>
                    <th scope="col" className="tools-matrix-attr">Attribute</th>
                    {selected.map((o) => (
                      <th scope="col" key={o.id} className="tools-matrix-col">
                        <div className="tools-col-head">
                          <div>
                            <span className="tools-col-group">{o.group}</span>
                            <strong>{o.title}</strong>
                          </div>
                          <button
                            type="button"
                            className="tools-remove-btn"
                            aria-label={`Remove ${o.title} from comparison`}
                            onClick={() => toggle(o.id)}
                          >
                            <CloseIcon />
                          </button>
                        </div>
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <th scope="row">Purpose</th>
                    {selected.map((o) => (
                      <td key={o.id}>{o.summary}</td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Workflow</th>
                    {selected.map((o) => (
                      <td key={o.id}>
                        <ol className="tools-mini-steps">
                          {o.steps.map((step) => (
                            <li key={step}>{step}</li>
                          ))}
                        </ol>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Required inputs</th>
                    {selected.map((o) => (
                      <td key={o.id}>
                        <ul className="tools-mini-list">
                          {o.needs.map((need) => (
                            <li key={need}>{need}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Proposed scope</th>
                    {selected.map((o) => (
                      <td key={o.id}>
                        <ul className="tools-mini-list">
                          {o.scope.map((item) => (
                            <li key={item}>{item}</li>
                          ))}
                        </ul>
                      </td>
                    ))}
                  </tr>
                  <tr>
                    <th scope="row">Details</th>
                    {selected.map((o) => (
                      <td key={o.id}>
                        <Link href={`/solutions/${o.slug}`} className="tools-view-link">
                          <span>View solution</span>
                          <ArrowRightIcon size={14} />
                        </Link>
                      </td>
                    ))}
                  </tr>
                </tbody>
              </table>
            </div>
          )}
        </div>
      </section>

      {/* 2. Interactive Time-Savings Estimator */}
      <section className="band" id="estimator">
        <div className="container">
          <div className="tools-est-shell">
            <div className="tools-est-inputs">
              <h2>Time-savings estimator</h2>
              <p className="muted text-small" style={{ marginBottom: 16 }}>
                Estimate monthly hours saved when a manual workflow becomes faster.
              </p>

              <div className="tools-preset-row" aria-label="Quick example presets">
                <span className="tools-preset-label">Try an example:</span>
                {PRESETS.map((p) => (
                  <button
                    key={p.label}
                    type="button"
                    className="tools-preset-btn"
                    onClick={() => {
                      setRuns(p.runs);
                      setBefore(p.before);
                      setAfter(p.after);
                    }}
                  >
                    {p.label}
                  </button>
                ))}
              </div>

              <div className="tools-field-grid">
                <div className="field">
                  <label htmlFor="est-runs">Runs per week</label>
                  <div className="tools-input-unit">
                    <input
                      id="est-runs"
                      type="number"
                      min="0"
                      step="any"
                      value={runs}
                      onChange={(e) => setRuns(e.target.value)}
                    />
                    <span>/ wk</span>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="est-before">Minutes before</label>
                  <div className="tools-input-unit">
                    <input
                      id="est-before"
                      type="number"
                      min="0"
                      step="any"
                      value={before}
                      onChange={(e) => setBefore(e.target.value)}
                    />
                    <span>min</span>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="est-after">Minutes after</label>
                  <div className="tools-input-unit">
                    <input
                      id="est-after"
                      type="number"
                      min="0"
                      step="any"
                      value={after}
                      onChange={(e) => setAfter(e.target.value)}
                    />
                    <span>min</span>
                  </div>
                </div>
              </div>

              <p className="tools-formula">
                Formula: runs per week × (minutes before − minutes after) × 52 ÷ 12 ÷ 60. Assumes
                52 weeks per year divided evenly into 12 months. This is a planning estimate, not a
                guaranteed saving.
              </p>
            </div>

            <div className="tools-est-output" aria-live="polite">
              {hasEmpty ? (
                <div className="tools-output-state">
                  <span className="tools-output-label">Monthly estimate</span>
                  <strong className="tools-output-big">—</strong>
                  <p>Enter values in all three fields to calculate monthly hours.</p>
                </div>
              ) : !valid ? (
                <div className="tools-output-state" role="alert">
                  <span className="tools-output-label">Invalid input</span>
                  <strong className="tools-output-big">0.0 hrs</strong>
                  <p>Enter zero or positive numbers only.</p>
                </div>
              ) : (
                <>
                  <span className="tools-output-label">
                    {a > b ? "Extra time per month" : "Estimated time saved"}
                  </span>
                  <div className="tools-output-figure num">
                    <strong>{Math.abs(hoursPerMonth).toFixed(1)}</strong>
                    <span>hrs / month</span>
                  </div>
                  <p className="tools-output-sub num">
                    {a > b
                      ? `This workflow takes ${Math.abs(hoursPerWeek).toFixed(1)} hrs longer per week.`
                      : hoursPerMonth === 0
                        ? "No change in time per month."
                        : `About ${hoursPerWeek.toFixed(1)} hrs freed up every week.`}
                  </p>

                  <div className="tools-bars" aria-hidden="true">
                    <div className="tools-bar-row">
                      <span>Before</span>
                      <div className="tools-bar-track">
                        <div
                          className="tools-bar-fill is-before"
                          style={{ width: `${beforePct}%` }}
                        />
                      </div>
                      <span className="num">{b} min</span>
                    </div>
                    <div className="tools-bar-row">
                      <span>After</span>
                      <div className="tools-bar-track">
                        <div
                          className="tools-bar-fill is-after"
                          style={{ width: `${afterPct}%` }}
                        />
                      </div>
                      <span className="num">{a} min</span>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
