"use client";

import { ArrowRight, Mail, Phone, User } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { useState } from "react";
import { pricingPlans } from "@/data/pricing";
import { SITE } from "@/data/site";
import {
  buildHeallyPrefillUrl,
  getHeallyUtmSource,
  pushHeallyFormSubmitted,
} from "@/lib/heally";
import {
  formatPhone,
  hasApplicationFormErrors,
  splitFullName,
  validateApplicationForm,
  validateEmail,
  validateFullName,
  validatePhone,
  validateTermsAccepted,
  type ApplicationFormFields,
} from "@/lib/validation";
import { Button } from "@/components/ui/Button";
import "./ApplicationForm.css";

type FormState = {
  fullName: string;
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  acceptedTerms: boolean;
  marketingConsent: boolean;
};

type FieldErrors = Partial<Record<keyof FormState, string>>;

const initialState: FormState = {
  fullName: "",
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  acceptedTerms: false,
  marketingConsent: false,
};

const lowestPlanPrice = Math.min(...pricingPlans.map((plan) => plan.price));

function toApplicationFormFields(values: FormState, hero: boolean): ApplicationFormFields {
  const fullName = hero
    ? values.fullName
    : [values.firstName, values.lastName].filter(Boolean).join(" ");
  return {
    fullName,
    email: values.email,
    phone: values.phone,
    termsAccepted: values.acceptedTerms,
    marketingConsent: values.marketingConsent,
  };
}

function validate(values: FormState, hero: boolean): FieldErrors {
  const fields = toApplicationFormFields(values, hero);
  const baseErrors = validateApplicationForm(fields);
  const errors: FieldErrors = {
    email: baseErrors.email,
    phone: baseErrors.phone,
    acceptedTerms: baseErrors.termsAccepted,
  };

  if (hero) {
    errors.fullName = baseErrors.fullName;
  } else {
    if (values.firstName.trim().length < 2 || !/^[a-zA-Z'-]+$/.test(values.firstName.trim())) {
      errors.firstName = "Enter your first name.";
    }
    if (values.lastName.trim().length < 2 || !/^[a-zA-Z'-]+$/.test(values.lastName.trim())) {
      errors.lastName = "Enter your last name.";
    }
  }

  return errors;
}

export function ApplicationForm({ variant = "default" }: { variant?: "default" | "hero" }) {
  const isHero = variant === "hero";
  const [values, setValues] = useState<FormState>(initialState);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  function onSubmit(event: React.SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors = validate(values, isHero);
    setErrors(nextErrors);

    if (
      hasApplicationFormErrors({
        fullName: nextErrors.fullName ?? nextErrors.firstName ?? nextErrors.lastName,
        email: nextErrors.email,
        phone: nextErrors.phone,
        termsAccepted: nextErrors.acceptedTerms,
      })
    ) {
      return;
    }

    setIsSubmitting(true);

    const fields = toApplicationFormFields(values, isHero);
    const utmSource = getHeallyUtmSource();
    pushHeallyFormSubmitted(utmSource);
    window.location.href = buildHeallyPrefillUrl(fields);
  }

  function update<K extends keyof FormState>(key: K, value: FormState[K]) {
    setValues((current) => ({ ...current, [key]: value }));
  }

  function onFullNameChange(fullName: string) {
    const { firstName, lastName } = splitFullName(fullName);
    setValues((current) => ({ ...current, fullName, firstName, lastName }));
    setErrors((current) => ({
      ...current,
      fullName: validateFullName(fullName) ?? undefined,
    }));
  }

  function onEmailChange(email: string) {
    update("email", email);
    setErrors((current) => ({
      ...current,
      email: validateEmail(email) ?? undefined,
    }));
  }

  function onPhoneChange(rawPhone: string) {
    const formatted = formatPhone(rawPhone);
    update("phone", formatted);
    setErrors((current) => ({
      ...current,
      phone: validatePhone(formatted) ?? undefined,
    }));
  }

  function onTermsChange(accepted: boolean) {
    update("acceptedTerms", accepted);
    setErrors((current) => ({
      ...current,
      acceptedTerms: validateTermsAccepted(accepted) ?? undefined,
    }));
  }

  const fullNameDisplay = values.fullName;

  const formClassName = isHero
    ? "hero-form-card w-full"
    : "premium-panel mx-auto w-full max-w-xl p-5 backdrop-blur-sm sm:p-8 xl:max-w-none";

  return (
    <form
      onSubmit={onSubmit}
      noValidate
      className={formClassName}
      aria-labelledby="application-form-heading"
    >
      <h2
        id="application-form-heading"
        className={
          isHero ? "hero-form-title text-left text-![#17382D]" : "text-center text-xl font-semibold text-accent sm:text-2xl"
        }
      >
        Get Approved Today
      </h2>

      {isHero ? (
        <p className="hero-form-banner">
          <strong>Plans starting at ${lowestPlanPrice} only</strong>
          {/* <span className="hero-form-banner-note">
            {" "}
            No hidden fees. Cancel anytime.
          </span> */}
        </p>
      ) : (
        <p className="mt-2 text-center text-sm text-text-muted">
          Plans start at ${lowestPlanPrice}. No hidden evaluation fees.
        </p>
      )}

      <div className={`mt-6 ${isHero ? "space-y-4" : "grid gap-4 min-[470px]:grid-cols-2"}`}>
        {isHero ? (
          <>
            <HeroIconField
              id="fullName"
              label="Name (First & Last)"
              required
              icon={User}
              placeholder="Daniel Brooks"
              type="text"
              autoComplete="name"
              value={fullNameDisplay}
              error={errors.fullName ?? errors.firstName}
              onChange={onFullNameChange}
            />
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <HeroIconField
                id="email"
                label="Email"
                required
                icon={Mail}
                type="email"
                placeholder="danielbrs@gmail.com"
                autoComplete="email"
                value={values.email}
                error={errors.email}
                onChange={onEmailChange}
              />
              <HeroIconField
                id="phone"
                label="Phone Number"
                required
                placeholder="999-999-9999"
                icon={Phone}
                type="tel"
                autoComplete="tel"
                value={values.phone}
                error={errors.phone}
                onChange={onPhoneChange}
              />
            </div>
          </>
        ) : (
          <>
            <Field
              id="firstName"
              label="First Name"
              autoComplete="given-name"
              value={values.firstName}
              error={errors.firstName}
              // placeholder="Enter your first name"
              onChange={(value) => update("firstName", value)}
            />
            <Field
              id="lastName"
              label="Last Name"
              autoComplete="family-name"
              value={values.lastName}
              error={errors.lastName}
              // placeholder="Enter your last name"
              onChange={(value) => update("lastName", value)}
            />
            <HeroIconField
              id="email"
              label="Email Address"
              icon={Mail}
              type="email"
              autoComplete="email"
              className="sm:col-span-2"
              hero={false}
              // placeholder="Enter your email address"
              value={values.email}
              error={errors.email}
              onChange={onEmailChange}
            />
            <HeroIconField
              id="phone"
              label="Phone Number"
              icon={Phone}
              type="tel"
              autoComplete="tel"
              className="sm:col-span-2"
              hero={false}
              // placeholder="Enter your phone number"
              value={values.phone}
              error={errors.phone}
              onChange={onPhoneChange}
            />
          </>
        )}
      </div>

      {isHero ? (
        <div className="mt-5 space-y-3">
          <div className="hero-form-consent">
            <label>
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                checked={values.acceptedTerms}
                onChange={(event) => onTermsChange(event.target.checked)}
                aria-invalid={Boolean(errors.acceptedTerms)}
                aria-describedby={errors.acceptedTerms ? "acceptedTerms-error" : undefined}
                required
              />
              <span>
                I accept the{" "}
                <a
                  href={SITE.legal.terms}
                  className="font-semibold text-[var(--color-heading)] underline underline-offset-2"
                >
                  Terms and Conditions
                </a>
                *
              </span>
            </label>
          </div>
          {errors.acceptedTerms ? (
            <p id="acceptedTerms-error" className="text-sm text-red-600">
              {errors.acceptedTerms}
            </p>
          ) : null}

          <div className="hero-form-consent hero-form-consent--muted">
            <label>
              <input
                type="checkbox"
                className="mt-0.5 h-4 w-4 shrink-0 rounded border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                checked={values.marketingConsent}
                onChange={(event) => update("marketingConsent", event.target.checked)}
              />
              <span>
                I agree to receive emails with educational content, exclusive offers,
                partnership discounts, and marketing updates
              </span>
            </label>
          </div>
        </div>
      ) : (
        <div className="mt-5 space-y-3">
          <label className="flex items-start gap-3 text-sm leading-6 text-[var(--color-text)]">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 shrink-0 rounded border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              checked={values.acceptedTerms}
              onChange={(event) => onTermsChange(event.target.checked)}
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

          <label className="flex items-start gap-3 text-sm leading-6 text-[var(--color-text-muted)]">
            <input
              type="checkbox"
              className="mt-1 h-4 w-4 shrink-0 rounded border-border text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
              checked={values.marketingConsent}
              onChange={(event) => update("marketingConsent", event.target.checked)}
            />
            <span>
              Optional: I agree to receive educational emails, offers, and service updates. This
              is separate from required service terms.
            </span>
          </label>
        </div>
      )}

      {isHero ? (
        <div className="hero-form-footer mt-6">
          <button
            type="submit"
            disabled={isSubmitting}
            className="hero-form-submit inline-flex shrink-0 items-center justify-center gap-2 rounded-full bg-primary capitalize text-white shadow-[var(--shadow-button)] transition hover:bg-primary-hover disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Processing..." : "Get Your Card"}
            <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
          </button>
          <p className="hero-form-footer-note">
            Private &amp; confidential. Redirects to secure scheduling.
          </p>
        </div>
      ) : (
        <Button type="submit" className="mt-6 w-full" disabled={isSubmitting}>
          {isSubmitting ? "Processing..." : "Get Your Card"}
        </Button>
      )}
    </form>
  );
}

function HeroIconField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  autoComplete,
  placeholder,
  icon: Icon,
  className = "",
  hero = true,
  required,
}: {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: string;
  autoComplete?: string;
  placeholder?: string;
  icon: LucideIcon;
  className?: string;
  hero?: boolean;
  required?: boolean;
}) {
  if (!hero) {
    return (
      <Field
        id={id}
        label={label}
        value={value}
        onChange={onChange}
        error={error}
        type={type}
        autoComplete={autoComplete}
        placeholder={placeholder}
        className={className}
      />
    );
  }

  const labelText = `${label}${required ? "*" : ""}`;

  return (
    <div className={className}>
      <label htmlFor={id} className="hero-form-field-label">
        {labelText}
      </label>
      <div className="relative">
        <span
          className="pointer-events-none absolute left-4 top-1/2 z-[1] -translate-y-1/2 text-[var(--color-primary)]"
          aria-hidden="true"
        >
          <Icon className="h-[1.125rem] w-[1.125rem]" strokeWidth={1.75} />
        </span>
        <input
          id={id}
          name={id}
          type={type}
          autoComplete={autoComplete}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${id}-error` : undefined}
          required={required}
          placeholder={placeholder}
          className="field-input hero-field-input !pl-7"
        />
      </div>
      {error ? (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      ) : null}
    </div>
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