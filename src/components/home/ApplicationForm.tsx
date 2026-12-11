"use client";

import { useState } from "react";
import { SITE } from "@/data/site";
import { submitApplication } from "@/lib/submitApplication";
import { Button } from "@/components/ui/Button";

type FormState = {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  acceptedTerms: boolean;
  marketingConsent: boolean;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  acceptedTerms: false,
  marketingConsent: false,
};

function validate(values: FormState): FieldErrors {
  const errors: FieldErrors = {};
  if (values.firstName.trim().length < 2) {
    errors.firstName = "Enter your first name.";
  }
  if (values.lastName.trim().length < 2) {
    errors.lastName = "Enter your last name.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
    errors.email = "Enter a valid email address.";
  }
  const digits = values.phone.replace(/\D/g, "");
  if (digits.length < 10) {
    errors.phone = "Enter a valid phone number with at least 10 digits.";
  }
  if (!values.acceptedTerms) {
    errors.acceptedTerms = "Please accept the Terms and Conditions to continue.";
  }
  return errors;
}

export function ApplicationForm() {
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "complete" | "error">("idle");
  const [message, setMessage] = useState("");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setStatus("submitting");
    const result = await submitApplication(values);
    if (result.ok) {
      setStatus("complete");
      setMessage(result.message);
    } else {
      setStatus("error");
      setMessage(result.message);
    }
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  if (status === "complete") {
    return (
      <div className="rounded-[22px] border border-primary/10 bg-surface p-6 text-center shadow-[0_24px_60px_rgba(13,42,20,0.14)] sm:p-8">
        <p className="text-sm font-semibold text-primary">
          Request received
        </p>
        <p className="mt-3 text-base leading-7 text-text-muted">{message}</p>
        <a
          href={`tel:${SITE.phone}`}
          className="mt-5 inline-flex text-sm font-semibold text-primary underline-offset-2 hover:underline"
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
      className="premium-panel mx-auto w-full max-w-xl p-5 backdrop-blur-sm sm:p-8 xl:max-w-none"
      aria-labelledby="application-form-heading"
    >
      <h2 id="application-form-heading" className="text-center text-xl font-semibold text-accent sm:text-2xl">
        Get Approved Today
      </h2>
      <p className="mt-2 text-center text-sm text-text-muted">
        Plans start at $55. No hidden evaluation fees.
      </p>

      <div className="mt-6 grid gap-4 min-[480px]:grid-cols-2">
        <Field
          id="firstName"
          label="First Name"
          autoComplete="given-name"
          value={values.firstName}
          error={errors.firstName}
          placeholder="Enter your first name"
          onChange={(value) => update("firstName", value)}
        />
        <Field
          id="lastName"
          label="Last Name"
          autoComplete="family-name"
          value={values.lastName}
          error={errors.lastName}
          placeholder="Enter your last name"
          onChange={(value) => update("lastName", value)}
        />
        <Field
          id="email"
          label="Email Address"
          type="email"
          autoComplete="email"
          className="sm:col-span-2"
          placeholder="Enter your email address"
          value={values.email}
          error={errors.email}
          onChange={(value) => update("email", value)}
        />
        <Field
          id="phone"
          label="Phone Number"
          type="tel"
          autoComplete="tel"
          className="sm:col-span-2"
          placeholder="Enter your phone number"
          value={values.phone}
          error={errors.phone}
          onChange={(value) => update("phone", value)}
        />
      </div>

      <div className="mt-5 space-y-3">
        <label className="flex items-start gap-3 text-sm leading-6 text-text">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            checked={values.acceptedTerms}
            onChange={(event) => update("acceptedTerms", event.target.checked)}
            aria-invalid={Boolean(errors.acceptedTerms)}
            aria-describedby={errors.acceptedTerms ? "acceptedTerms-error" : undefined}
            required
          />
          <span>
            I accept the{" "}
            <a href={SITE.legal.terms} className="font-semibold text-secondary hover:underline">
              Terms and Conditions
            </a>
            .
          </span>
        </label>
        {errors.acceptedTerms ? (
          <p id="acceptedTerms-error" className="text-sm text-red-600">
            {errors.acceptedTerms}
          </p>
        ) : null}

        <label className="flex items-start gap-3 text-sm leading-6 text-text-muted">
          <input
            type="checkbox"
            className="mt-1 h-4 w-4 rounded border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
            checked={values.marketingConsent}
            onChange={(event) => update("marketingConsent", event.target.checked)}
            placeholder="I agree to receive educational emails, offers, and service updates. This is separate from required service terms."
          />
          <span>
            Optional: I agree to receive educational emails, offers, and service updates.
            This is separate from required service terms.
          </span>
        </label>
      </div>

      {status === "error" ? (
        <p className="mt-4 text-sm text-red-600" role="alert">
          {message}
        </p>
      ) : null}

      <Button type="submit" className="mt-6 w-full" disabled={status === "submitting"}>
        {status === "submitting" ? "Submitting..." : "Get Your Card"}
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
  placeholder,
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
  placeholder?: string;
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
        required
        placeholder={placeholder}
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
