"use client";

import { useState } from "react";
import { SITE } from "@/data/site";
import { submitContact } from "@/lib/submitContact";
import { Button } from "@/components/ui/Button";

const TOPICS = [
  "General question",
  "Evaluation & appointments",
  "Billing or refunds",
  "Technical support",
] as const;

type FormState = {
  name: string;
  email: string;
  phone: string;
  topic: string;
  message: string;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  name: "",
  email: "",
  phone: "",
  topic: TOPICS[0],
  message: "",
};

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (values.name.trim().length < 2) {
    errors.name = "Enter your full name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length > 0 && digits.length < 10) {
    errors.phone = "Enter a valid phone number or leave blank.";
  }
  if (values.message.trim().length < 10) {
    errors.message = "Please share a few more details (at least 10 characters).";
  }
  return errors;
}

export function ContactForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "complete" | "error">("idle");
  const [message, setMessage] = useState("");

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    const result = await submitContact(values);
    if (result.ok) {
      setStatus("complete");
      setMessage(result.message);
    } else {
      setStatus("error");
      setMessage(result.message);
    }
  }

  if (status === "complete") {
    return (
      <div
        className="rounded-[22px] border border-primary/15 bg-white p-8 text-center shadow-[var(--shadow-card)]"
        role="status"
      >
        <p className="text-sm font-semibold uppercase tracking-[0.16em] text-primary">Message sent</p>
        <p className="mt-3 text-base leading-7 text-text-muted">{message}</p>
        <a
          href={`tel:${SITE.phone}`}
          className="mt-6 inline-flex text-sm font-semibold text-primary underline-offset-2 hover:underline"
        >
          Call {SITE.phoneDisplay}
        </a>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className="rounded-[22px] border border-primary/10 bg-surface p-6 shadow-[0_24px_60px_rgba(13,42,20,0.12)] ring-1 ring-primary/5 sm:p-8"
      aria-labelledby="contact-form-heading"
    >
      <h2 id="contact-form-heading" className="text-xl font-semibold text-text sm:text-2xl">
        Send us a message
      </h2>
      <p className="mt-2 text-sm text-text-muted">
        We typically respond within one business day during support hours.
      </p>

      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        <Field
          id="contact-name"
          label="Full name"
          autoComplete="name"
          value={values.name}
          error={errors.name}
          className="sm:col-span-2"
          onChange={(value) => update("name", value)}
        />
        <Field
          id="contact-email"
          label="Email"
          type="email"
          autoComplete="email"
          value={values.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
        />
        <Field
          id="contact-phone"
          label="Phone (optional)"
          type="tel"
          autoComplete="tel"
          value={values.phone}
          error={errors.phone}
          onChange={(value) => update("phone", value)}
        />
        <div className="sm:col-span-2">
          <label htmlFor="contact-topic" className="mb-1.5 block text-sm font-medium text-text">
            Topic
          </label>
          <select
            id="contact-topic"
            name="topic"
            value={values.topic}
            onChange={(event) => update("topic", event.target.value)}
            className="field-select"
          >
            {TOPICS.map((topic) => (
              <option key={topic} value={topic}>
                {topic}
              </option>
            ))}
          </select>
        </div>
        <div className="sm:col-span-2">
          <label htmlFor="contact-message" className="mb-1.5 block text-sm font-medium text-text">
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            value={values.message}
            onChange={(event) => update("message", event.target.value)}
            aria-invalid={Boolean(errors.message)}
            aria-describedby={errors.message ? "contact-message-error" : undefined}
            placeholder="How can we help you today?"
            className="field-textarea"
          />
          {errors.message ? (
            <p id="contact-message-error" className="mt-1 text-sm text-red-600">
              {errors.message}
            </p>
          ) : null}
        </div>
      </div>

      {status === "error" ? (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {message}
        </p>
      ) : null}

      <Button type="submit" className="mt-6 w-full" disabled={status === "submitting"}>
        {status === "submitting" ? "Sending..." : "Submit message"}
      </Button>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  className = "",
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  className?: string;
}) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-sm font-medium text-text">
        {label}
      </label>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className="field-input"
      />
      {error ? (
        <p id={`${id}-error`} className="mt-1 text-sm text-red-600">
          {error}
        </p>
      ) : null}
    </div>
  );
}