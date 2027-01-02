"use client";
import { useEffect, useState } from "react";

export function TrackingPreferences() {
  const [enabled, setEnabled] = useState(false);

  useEffect(() => {
    setEnabled(localStorage.getItem("pw-tracking-consent") === "granted");
  }, []);

  function update(value: boolean) {
    localStorage.setItem("pw-tracking-consent", value ? "granted" : "denied");
    setEnabled(value);
  }

  return (
    <div className="pref-panel" aria-live="polite">
      <h2>Optional first-party analytics</h2>
      <p>
        Current status: <strong>{enabled ? "Enabled" : "Disabled"}</strong>
      </p>
      <div className="btn-row">
        <button
          type="button"
          className={enabled ? "btn btn-secondary" : "btn"}
          aria-pressed={enabled}
          onClick={() => update(true)}
        >
          Enable analytics
        </button>
        <button
          type="button"
          className={enabled ? "btn btn-ghost" : "btn btn-secondary"}
          aria-pressed={!enabled}
          onClick={() => update(false)}
        >
          Disable analytics
        </button>
      </div>
      <p className="muted text-small" style={{ marginTop: 16, marginBottom: 0 }}>
        Disabling analytics does not prevent you from sending an enquiry. Names, phone numbers,
        email addresses and message contents are never sent to analytics.
      </p>
    </div>
  );
}
