"use client";
import { useRef, useState } from "react";
import { catalogue } from "@/lib/catalogue";

type FormValues = {
  name: string;
  business: string;
  method: "" | "Email" | "Phone" | "WhatsApp";
  contact: string;
  solution: string;
  request: string;
  city: string;
  time: string;
  description: string;
  marketing: boolean;
  honeypot: string;
};

type FieldErrors = Partial<Record<string, string>>;

const REQUEST_OPTIONS = [
  "Discuss a project",
  "Request a demo",
  "Request a quote",
  "Help me choose",
];

function normaliseRequest(raw: string) {
  if (raw === "Discuss my project") return "Discuss a project";
  return REQUEST_OPTIONS.includes(raw) ? raw : "Discuss a project";
}

export function ContactForm({
  initialSolution = "",
  initialRequest = "Discuss a project",
  compact = false,
  onSuccess,
}: {
  initialSolution?: string;
  initialRequest?: string;
  compact?: boolean;
  onSuccess?: (summary: { name: string; method: string; contact: string }) => void;
}) {
  const [values, setValues] = useState<FormValues>({
    name: "",
    business: "",
    method: "",
    contact: "",
    solution: initialSolution,
    request: normaliseRequest(initialRequest),
    city: "",
    time: "",
    description: "",
    marketing: false,
    honeypot: "",
  });

  const [sent, setSent] = useState(false);
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState<FieldErrors>({});
  const [submitting, setSubmitting] = useState(false);
  const idempotencyRef = useRef("");

  function updateField<K extends keyof FormValues>(key: K, value: FormValues[K]) {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (fieldErrors[key]) {
      setFieldErrors((prev) => ({ ...prev, [key]: undefined }));
    }
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const nextErrors: FieldErrors = {};

    if (values.name.trim().length < 2) {
      nextErrors.name = "Enter your full name.";
    }
    if (!values.method) {
      nextErrors.method = "Choose how you would like us to reply.";
    }
    if (!values.contact.trim()) {
      nextErrors.contact =
        values.method === "Email"
          ? "Enter your email address."
          : values.method
            ? "Enter your phone or WhatsApp number."
            : "Enter a phone number or email address.";
    }

    if (Object.keys(nextErrors).length > 0) {
      setFieldErrors(nextErrors);
      setError("Please check the highlighted fields.");
      return;
    }

    setError("");
    setFieldErrors({});
    setSubmitting(true);

    if (!idempotencyRef.current) {
      idempotencyRef.current = crypto.randomUUID();
    }

    const solutionEntry = catalogue.find((o) => o.slug === values.solution);
    const contactMethod =
      values.method === "Email"
        ? "EMAIL"
        : values.method === "Phone"
          ? "PHONE"
          : "WHATSAPP";
    const requestType =
      values.request === "Request a demo"
        ? "DEMO"
        : values.request === "Request a quote"
          ? "QUOTE"
          : values.request === "Help me choose"
            ? "INTEREST"
            : "DISCUSS";

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          idempotencyKey: idempotencyRef.current,
          name: values.name.trim(),
          contactMethod,
          email: values.method === "Email" ? values.contact.trim() : undefined,
          phone:
            values.method === "Phone" || values.method === "WhatsApp"
              ? values.contact.trim()
              : undefined,
          businessName: values.business.trim() || undefined,
          city: values.city.trim() || undefined,
          preferredTime: values.time.trim() || undefined,
          solutionId: solutionEntry?.id,
          solutionSlug: solutionEntry?.slug,
          requestType,
          description: values.description.trim() || undefined,
          marketingConsent: values.marketing,
          honeypot: values.honeypot,
        }),
      });

      const result = await response.json();
      if (!response.ok) {
        if (result.fields && typeof result.fields === "object") {
          const serverErrors: FieldErrors = {};
          if (result.fields.name?.[0]) serverErrors.name = result.fields.name[0];
          if (result.fields.email?.[0]) serverErrors.contact = result.fields.email[0];
          if (result.fields.phone?.[0]) serverErrors.contact = result.fields.phone[0];
          if (result.fields.contactMethod?.[0]) serverErrors.method = result.fields.contactMethod[0];
          if (result.fields.description?.[0]) serverErrors.description = result.fields.description[0];
          setFieldErrors(serverErrors);
        }
        throw new Error(result.error || "We could not save your request. Please retry.");
      }

      if (onSuccess) {
        onSuccess({
          name: values.name.trim(),
          method: values.method,
          contact: values.contact.trim(),
        });
        return;
      }

      setSent(true);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "We could not save your request. Please retry."
      );
    } finally {
      setSubmitting(false);
    }
  }

  function editEnquiry() {
    idempotencyRef.current = "";
    setSent(false);
  }

  if (sent) {
    return (
      <div className={compact ? "" : "form-panel"} role="status" aria-live="polite">
        <span className="section-label">Enquiry saved</span>
        <h2>Thank you, {values.name.trim()}. Your enquiry has been recorded.</h2>
        <p className="muted">
          We will follow up using your selected method ({values.method}: {values.contact.trim()})
          regarding{" "}
          {catalogue.find((o) => o.slug === values.solution)?.title ?? "your project"}.
        </p>
        <div className="btn-row">
          <button type="button" className="btn btn-secondary" onClick={editEnquiry}>
            Edit or send another enquiry
          </button>
        </div>
      </div>
    );
  }

  const contactLabel =
    values.method === "Email"
      ? "Email address *"
      : values.method === "WhatsApp"
        ? "WhatsApp number *"
        : values.method === "Phone"
          ? "Phone number *"
          : "Phone or email *";

  const contactInputType =
    values.method === "Email" ? "email" : values.method ? "tel" : "text";

  return (
    <form className={compact ? "modal-form" : "form-panel"} onSubmit={submit} noValidate>
      {!compact && <h2 style={{ fontSize: "1.3rem", marginBottom: 20 }}>Project enquiry</h2>}

      {error && (
        <div className="notice-error" role="alert">
          {error}
        </div>
      )}

      <div className="honeypot" aria-hidden="true">
        <label htmlFor="website">Leave blank</label>
        <input
          id="website"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={values.honeypot}
          onChange={(e) => updateField("honeypot", e.target.value)}
        />
      </div>

      <div className="form-grid">
        <div className="field">
          <label htmlFor="name">Name *</label>
          <input
            id="name"
            name="name"
            autoComplete="name"
            required
            aria-invalid={Boolean(fieldErrors.name)}
            value={values.name}
            onChange={(e) => updateField("name", e.target.value)}
          />
          {fieldErrors.name && <span className="field-error">{fieldErrors.name}</span>}
        </div>

        <div className="field">
          <label htmlFor="business">Business name</label>
          <input
            id="business"
            name="business"
            autoComplete="organization"
            value={values.business}
            onChange={(e) => updateField("business", e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="method">Preferred contact method *</label>
          <select
            id="method"
            name="method"
            required
            aria-invalid={Boolean(fieldErrors.method)}
            value={values.method}
            onChange={(e) =>
              updateField("method", e.target.value as FormValues["method"])
            }
          >
            <option value="" disabled>
              Select method
            </option>
            <option value="Email">Email</option>
            <option value="Phone">Phone</option>
            <option value="WhatsApp">WhatsApp</option>
          </select>
          {fieldErrors.method && <span className="field-error">{fieldErrors.method}</span>}
        </div>

        <div className="field">
          <label htmlFor="contact">{contactLabel}</label>
          <input
            id="contact"
            name="contact"
            type={contactInputType}
            autoComplete={values.method === "Email" ? "email" : "tel"}
            required
            aria-invalid={Boolean(fieldErrors.contact)}
            value={values.contact}
            onChange={(e) => updateField("contact", e.target.value)}
          />
          {fieldErrors.contact && <span className="field-error">{fieldErrors.contact}</span>}
        </div>

        <div className="field">
          <label htmlFor="solution">Relevant solution</label>
          <select
            id="solution"
            name="solution"
            value={values.solution}
            onChange={(e) => updateField("solution", e.target.value)}
          >
            <option value="">Help me choose</option>
            {catalogue.map((o) => (
              <option value={o.slug} key={o.id}>
                {o.title}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="request">Request type</label>
          <select
            id="request"
            name="request"
            value={values.request}
            onChange={(e) => updateField("request", e.target.value)}
          >
            {REQUEST_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div className="field">
          <label htmlFor="city">City</label>
          <input
            id="city"
            name="city"
            autoComplete="address-level2"
            value={values.city}
            onChange={(e) => updateField("city", e.target.value)}
          />
        </div>

        <div className="field">
          <label htmlFor="time">Preferred time</label>
          <input
            id="time"
            name="time"
            placeholder="e.g. Weekdays after 4 pm"
            value={values.time}
            onChange={(e) => updateField("time", e.target.value)}
          />
        </div>
      </div>

      <div className="field">
        <label htmlFor="description">Project description</label>
        <textarea
          id="description"
          name="description"
          rows={compact ? 3 : 4}
          placeholder="Briefly describe the process, problem or outcome you need."
          aria-invalid={Boolean(fieldErrors.description)}
          value={values.description}
          onChange={(e) => updateField("description", e.target.value)}
        />
        {fieldErrors.description && (
          <span className="field-error">{fieldErrors.description}</span>
        )}
      </div>

      <label className="checkbox-row">
        <input
          type="checkbox"
          name="marketing"
          checked={values.marketing}
          onChange={(e) => updateField("marketing", e.target.checked)}
        />
        <span>Send occasional updates about PW-Surge offerings (optional)</span>
      </label>

      {!compact && (
        <p className="muted text-small" style={{ marginBottom: 20 }}>
          Contact details are used only to respond to this enquiry. Do not include patient
          information, passwords or payment details.
        </p>
      )}

      <div className="btn-row" style={{ marginTop: compact ? 18 : 0 }}>
        <button className="btn" type="submit" disabled={submitting}>
          {submitting ? "Saving enquiry..." : "Send enquiry"}
        </button>
      </div>
    </form>
  );
}
