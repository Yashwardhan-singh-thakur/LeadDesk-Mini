import { useMemo, useState } from "react";
import { ArrowRightIcon } from "./Icons.jsx";
import { api } from "../services/api.js";

const initialForm = { name: "", email: "", budget: "", message: "" };
export const budgets = [
  "Under $1,000",
  "$1,000 - $3,000",
  "$3,000 - $7,500",
  "$7,500+",
];

function validate(form) {
  const errors = {};
  if (form.name.trim().length < 2) errors.name = "Enter at least 2 characters.";
  if (!/^\S+@\S+\.\S+$/.test(form.email.trim()))
    errors.email = "Enter a valid email address.";
  if (!budgets.includes(form.budget)) errors.budget = "Choose a budget range.";
  if (form.message.trim().length < 10)
    errors.message = "Share at least 10 characters about your project.";
  if (form.message.length > 1000)
    errors.message = "Keep your message within 1,000 characters.";
  return errors;
}

export function LeadForm({ compact = false }) {
  const [form, setForm] = useState(initialForm);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const [notice, setNotice] = useState(null);
  const charactersLeft = useMemo(
    () => 1000 - form.message.length,
    [form.message.length],
  );

  function updateField(event) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
    setErrors((current) => ({ ...current, [name]: undefined }));
    setNotice(null);
  }

  async function handleSubmit(event) {
    event.preventDefault();
    const clientErrors = validate(form);
    if (Object.keys(clientErrors).length) {
      setErrors(clientErrors);
      setNotice({
        type: "error",
        message: "Please review the highlighted fields.",
      });
      return;
    }
    setSubmitting(true);
    setNotice(null);
    try {
      const data = await api.createLead(form);
      setNotice({ type: "success", message: data.message });
      setForm(initialForm);
      setErrors({});
    } catch (error) {
      const serverErrors = error.data?.errors || {};
      setErrors(
        Object.fromEntries(
          Object.entries(serverErrors).map(([key, value]) => [
            key,
            Array.isArray(value) ? value[0] : value,
          ]),
        ),
      );
      setNotice({
        type: "error",
        message: error.message || "We could not submit your request.",
      });
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      className={`rounded-xl border border-neutral-200 bg-white p-5 shadow-card dark:border-white/10 dark:bg-neutral-900 sm:p-7 ${compact ? "" : "lg:p-8"}`}
      onSubmit={handleSubmit}
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" id="name" error={errors.name}>
          <input
            className="form-input"
            id="name"
            name="name"
            value={form.name}
            onChange={updateField}
            placeholder="Your full name"
            autoComplete="name"
            aria-invalid={Boolean(errors.name)}
          />
        </Field>
        <Field label="Work email" id="email" error={errors.email}>
          <input
            className="form-input"
            id="email"
            name="email"
            type="email"
            value={form.email}
            onChange={updateField}
            placeholder="you@company.com"
            autoComplete="email"
            aria-invalid={Boolean(errors.email)}
          />
        </Field>
        <Field
          label="Budget range"
          id="budget"
          error={errors.budget}
          className="sm:col-span-2"
        >
          <select
            className="form-input"
            id="budget"
            name="budget"
            value={form.budget}
            onChange={updateField}
            aria-invalid={Boolean(errors.budget)}
          >
            <option value="">Select a budget range</option>
            {budgets.map((budget) => (
              <option key={budget}>{budget}</option>
            ))}
          </select>
        </Field>
        <Field
          label="Project context"
          id="message"
          error={errors.message}
          className="sm:col-span-2"
        >
          <textarea
            className="form-input min-h-36 resize-y py-3"
            id="message"
            name="message"
            value={form.message}
            onChange={updateField}
            placeholder="What are you building, who is it for, and what outcome matters most?"
            maxLength="1000"
            aria-invalid={Boolean(errors.message)}
          />
          <span className="mt-1 block text-right text-xs text-neutral-400">
            {charactersLeft} characters left
          </span>
        </Field>
      </div>
      {notice && (
        <div
          className={`mt-5 rounded-lg border px-4 py-3 text-sm ${notice.type === "success" ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300" : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"}`}
          role="status"
        >
          {notice.message}
        </div>
      )}
      <button
        className="button-primary mt-6 w-full justify-center sm:w-auto"
        disabled={submitting}
      >
        {submitting ? "Sending…" : "Send project brief"}{" "}
        {!submitting && <ArrowRightIcon />}
      </button>
      <p className="mt-4 text-xs leading-5 text-neutral-500 dark:text-neutral-400">
        By submitting, you agree to our{" "}
        <a className="text-link" href="/privacy">
          Privacy Policy
        </a>
        . Your information is used only to respond to this enquiry.
      </p>
    </form>
  );
}

function Field({ label, id, error, className = "", children }) {
  return (
    <div className={className}>
      <label
        className="mb-2 block text-sm font-medium text-neutral-800 dark:text-neutral-200"
        htmlFor={id}
      >
        {label}
      </label>
      {children}
      {error && (
        <p
          className="mt-1.5 text-sm text-red-600 dark:text-red-400"
          id={`${id}-error`}
        >
          {error}
        </p>
      )}
    </div>
  );
}
