"use client";

import { useRef, useState, type FormEvent } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import type { ContactPageContent } from "@/content/types";

const WEB3FORMS_ENDPOINT = "https://api.web3forms.com/submit";
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type FieldName = "name" | "email" | "subject" | "message";
type FieldErrors = Partial<Record<FieldName, string>>;
type Status = "idle" | "submitting" | "success" | "error";

type ContactFormProps = {
  copy: ContactPageContent["form"];
};

const FIELD_ORDER: FieldName[] = ["name", "email", "subject", "message"];

export function ContactForm({ copy }: ContactFormProps) {
  const accessKey = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY;
  const formRef = useRef<HTMLFormElement>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [status, setStatus] = useState<Status>("idle");

  function validate(data: FormData): FieldErrors {
    const next: FieldErrors = {};
    for (const field of FIELD_ORDER) {
      const value = String(data.get(field) ?? "").trim();
      const invalid = field === "email" ? !EMAIL_PATTERN.test(value) : value.length === 0;
      if (invalid) {
        next[field] = copy.fields[field].error;
      }
    }
    return next;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!accessKey) {
      return;
    }

    const form = event.currentTarget;
    const data = new FormData(form);
    const nextErrors = validate(data);
    setErrors(nextErrors);

    const firstInvalid = FIELD_ORDER.find((field) => nextErrors[field]);
    if (firstInvalid) {
      form.querySelector<HTMLElement>(`[name="${firstInvalid}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const response = await fetch(WEB3FORMS_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({
          access_key: accessKey,
          from_name: copy.fromName,
          name: String(data.get("name")).trim(),
          email: String(data.get("email")).trim(),
          subject: String(data.get("subject")).trim(),
          message: String(data.get("message")).trim(),
        }),
      });
      const result: unknown = await response.json();
      const succeeded =
        response.ok &&
        typeof result === "object" &&
        result !== null &&
        "success" in result &&
        result.success === true;

      if (succeeded) {
        formRef.current?.reset();
        setStatus("success");
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  }

  const fieldProps = (field: FieldName) => ({
    id: `contact-${field}`,
    name: field,
    placeholder: copy.fields[field].placeholder,
    required: true,
    disabled: !accessKey || status === "submitting",
    "aria-invalid": errors[field] ? true : undefined,
    "aria-describedby": errors[field] ? `contact-${field}-error` : undefined,
    className: "min-h-11 bg-canvas text-base md:text-base",
  });

  const fieldError = (field: FieldName) =>
    errors[field] ? (
      <p id={`contact-${field}-error`} className="text-sm text-destructive">
        {errors[field]}
      </p>
    ) : null;

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="flex flex-col gap-6">
      <p className="text-sm text-text-secondary">{copy.requiredHint}</p>

      <div className="grid gap-6 sm:grid-cols-2">
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-name">{copy.fields.name.label}</Label>
          <Input type="text" autoComplete="name" {...fieldProps("name")} />
          {fieldError("name")}
        </div>
        <div className="flex flex-col gap-2">
          <Label htmlFor="contact-email">{copy.fields.email.label}</Label>
          <Input type="email" autoComplete="email" {...fieldProps("email")} />
          {fieldError("email")}
        </div>
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-subject">{copy.fields.subject.label}</Label>
        <Input type="text" {...fieldProps("subject")} />
        {fieldError("subject")}
      </div>

      <div className="flex flex-col gap-2">
        <Label htmlFor="contact-message">{copy.fields.message.label}</Label>
        <Textarea rows={8} {...fieldProps("message")} className="min-h-40 bg-canvas text-base md:text-base" />
        {fieldError("message")}
      </div>

      <Button
        type="submit"
        disabled={!accessKey || status === "submitting"}
        className="h-11 w-fit rounded-pill px-6 text-sm"
      >
        {status === "submitting" ? copy.submittingLabel : copy.submitLabel}
      </Button>

      <div role="status" aria-live="polite" className="text-sm">
        {!accessKey && <p className="text-text-secondary">{copy.unavailableMessage}</p>}
        {status === "success" && <p className="text-text-primary">{copy.successMessage}</p>}
        {status === "error" && <p className="text-destructive">{copy.errorMessage}</p>}
      </div>
    </form>
  );
}
