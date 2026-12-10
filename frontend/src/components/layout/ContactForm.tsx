"use client";

import { type FormEvent, useEffect, useId, useRef, useState } from "react";

import { UnderlineLabel } from "@/components/ui/UnderlineLabel";
import { CONTACT_LIMITS, type ContactErrors, type ContactField, validateContact } from "@/lib/contact/validation";
import type { ContactSettings } from "@/lib/strapi/types";
import { cn } from "@/lib/utils";

type Status = "idle" | "submitting" | "success" | "error";

interface ContactFormProps {
  contact: ContactSettings;
  presetRole: string | null;
  isOpen: boolean;
}

const EMPTY = { firstName: "", lastName: "", email: "", role: "", message: "" };

export function ContactForm({ contact, presetRole, isOpen }: ContactFormProps) {
  const formId = useId();
  const [values, setValues] = useState<Record<ContactField, string>>(EMPTY);
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>("idle");
  const [serverMessage, setServerMessage] = useState<string | null>(null);
  const startedAt = useRef<number>(0);
  const roles = contact.roles.map((role) => role.label);

  useEffect(() => {
    if (!isOpen) return;
    startedAt.current = Date.now();
    if (presetRole && roles.includes(presetRole)) {
      setValues((current) => ({ ...current, role: presetRole }));
      setTouched((current) => ({ ...current, role: true }));
    }
    // roles is derived from props; re-running on every render is unnecessary.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isOpen, presetRole]);

  const update = (field: ContactField, value: string) => {
    const next = { ...values, [field]: value };
    setValues(next);
    if (touched[field]) setErrors(validateContact(next, roles).errors);
  };

  const blur = (field: ContactField) => {
    setTouched((current) => ({ ...current, [field]: true }));
    setErrors(validateContact(values, roles).errors);
  };

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = validateContact(values, roles);
    setTouched({ firstName: true, lastName: true, email: true, role: true, message: true });
    setErrors(result.errors);

    if (!result.valid) {
      const firstInvalid = (Object.keys(result.errors) as ContactField[])[0];
      document.getElementById(`${formId}-${firstInvalid}`)?.focus();
      setServerMessage(contact.validationMessage);
      return;
    }

    setStatus("submitting");
    setServerMessage(null);
    const honeypot = (event.currentTarget.elements.namedItem("company") as HTMLInputElement | null)?.value ?? "";

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...result.data,
          company: honeypot,
          startedAt: startedAt.current,
          sourcePage: document.referrer ? new URL(document.referrer).pathname : window.location.pathname,
        }),
      });
      if (!response.ok) throw new Error(String(response.status));
      setStatus("success");
      setValues(EMPTY);
      setTouched({});
      setErrors({});
    } catch {
      setStatus("error");
    }
  };

  const fieldState = (field: ContactField) => {
    if (!touched[field]) return "idle";
    return errors[field] ? "error" : "valid";
  };

  const inputClasses = (field: ContactField) =>
    cn(
      "w-full appearance-none rounded-[0.33em] border bg-field px-2 py-[0.7em] pr-12 type-body-lg text-midnight outline-none transition-colors duration-(--duration-fast) sm:px-4 sm:py-3 lg:py-2",
      "placeholder:text-midnight/50 focus:border-midnight/40 focus-visible:outline-2 focus-visible:outline-midnight",
      fieldState(field) === "error" ? "border-error" : "border-neutral-100",
    );

  const label = (field: ContactField, text: string | null) => (
    <label htmlFor={`${formId}-${field}`} className="type-small leading-none font-semibold text-midnight">
      {text}
      <span className="text-error" aria-hidden="true">
        {" "}
        *
      </span>
    </label>
  );

  const indicator = (field: ContactField) => {
    const state = fieldState(field);
    if (state === "idle") return null;
    return (
      <span
        aria-hidden="true"
        className={cn(
          "pointer-events-none absolute inset-y-0 flex w-12 items-center justify-center",
          field === "role" ? "right-7" : "right-0",
          state === "error" ? "text-error" : "text-success",
        )}
      >
        {state === "error" ? "✕" : "✓"}
      </span>
    );
  };

  if (status === "success") {
    return (
      <div
        ref={(node) => node?.focus({ preventScroll: true })}
        role="status"
        tabIndex={-1}
        className="relative rounded-md border border-success bg-plaster p-4 text-success outline-none"
      >
        <p className="type-body-lg">{contact.successMessage}</p>
      </div>
    );
  }

  return (
    <form
      noValidate
      onSubmit={onSubmit}
      className="flex w-full flex-col gap-6 lg:gap-4"
      aria-busy={status === "submitting"}
    >
      {/* Honeypot: hidden from people and assistive tech, attractive to bots. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor={`${formId}-company`}>Company</label>
        <input id={`${formId}-company`} name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:gap-4">
        <div className="flex flex-col gap-3 lg:gap-2">
          {label("firstName", contact.firstNameLabel)}
          <div className="relative">
            <input
              id={`${formId}-firstName`}
              data-autofocus=""
              name="firstName"
              type="text"
              autoComplete="given-name"
              required
              maxLength={CONTACT_LIMITS.name}
              value={values.firstName}
              aria-invalid={fieldState("firstName") === "error"}
              onChange={(event) => update("firstName", event.target.value)}
              onBlur={() => blur("firstName")}
              className={inputClasses("firstName")}
            />
            {indicator("firstName")}
          </div>
        </div>
        <div className="flex flex-col gap-3 lg:gap-2">
          {label("lastName", contact.lastNameLabel)}
          <div className="relative">
            <input
              id={`${formId}-lastName`}
              name="lastName"
              type="text"
              autoComplete="family-name"
              required
              maxLength={CONTACT_LIMITS.name}
              value={values.lastName}
              aria-invalid={fieldState("lastName") === "error"}
              onChange={(event) => update("lastName", event.target.value)}
              onBlur={() => blur("lastName")}
              className={inputClasses("lastName")}
            />
            {indicator("lastName")}
          </div>
        </div>
      </div>

      <div className="grid gap-6 sm:grid-cols-2 lg:gap-4">
        <div className="flex flex-col gap-3 lg:gap-2">
          {label("email", contact.emailLabel)}
          <div className="relative">
            <input
              id={`${formId}-email`}
              name="email"
              type="email"
              inputMode="email"
              autoComplete="email"
              required
              maxLength={CONTACT_LIMITS.email}
              value={values.email}
              aria-invalid={fieldState("email") === "error"}
              onChange={(event) => update("email", event.target.value)}
              onBlur={() => blur("email")}
              className={inputClasses("email")}
            />
            {indicator("email")}
          </div>
        </div>

        <div className="flex flex-col gap-3 lg:gap-2">
          {label("role", contact.roleLabel)}
          <div className="relative">
            <select
              id={`${formId}-role`}
              name="role"
              required
              value={values.role}
              aria-invalid={fieldState("role") === "error"}
              onChange={(event) => update("role", event.target.value)}
              onBlur={() => blur("role")}
              className={cn(inputClasses("role"), "cursor-pointer", !values.role && "text-midnight/60")}
            >
              <option value="" disabled>
                {contact.rolePlaceholder}
              </option>
              {roles.map((role) => (
                <option key={role} value={role}>
                  {role}
                </option>
              ))}
            </select>
            <span
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 flex w-10 items-center justify-center"
            >
              ▾
            </span>
            {indicator("role")}
          </div>
        </div>
      </div>

      <div className="flex flex-col gap-3 lg:gap-2">
        {label("message", contact.messageLabel)}
        <div className="relative">
          <textarea
            id={`${formId}-message`}
            name="message"
            required
            minLength={CONTACT_LIMITS.messageMin}
            maxLength={CONTACT_LIMITS.message}
            value={values.message}
            aria-invalid={fieldState("message") === "error"}
            onChange={(event) => update("message", event.target.value)}
            onBlur={() => blur("message")}
            className={cn(inputClasses("message"), "min-h-36 resize-y lg:min-h-24")}
          />
          {indicator("message")}
        </div>
      </div>

      <div aria-live="polite" className="empty:hidden">
        {status === "error" ? (
          <p role="alert" className="rounded-md border border-error bg-plaster p-4 font-medium text-error">
            {contact.errorMessage}
          </p>
        ) : serverMessage && Object.keys(errors).length > 0 ? (
          <p className="type-small text-error">{serverMessage}</p>
        ) : null}
      </div>

      <button
        type="submit"
        disabled={status === "submitting"}
        className="group inline-flex w-full items-center justify-start rounded-md border border-midnight bg-midnight px-4 py-3 type-button text-plaster transition-opacity disabled:cursor-wait disabled:opacity-70"
      >
        <UnderlineLabel>{status === "submitting" ? contact.submittingLabel : contact.submitLabel}</UnderlineLabel>
      </button>
    </form>
  );
}
