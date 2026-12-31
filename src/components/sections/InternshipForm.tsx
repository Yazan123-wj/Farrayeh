"use client";

import { useState, type FormEvent } from "react";
import { Field, fieldClass, limitToFuture } from "@/components/ui/FormField";
import { cn } from "@/lib/cn";
import type { InternshipsPageContent } from "@/content/types";

interface InternshipFormProps {
  content: InternshipsPageContent["form"];
}

/** Internship application — contact details, studies, area of interest, CV. */
export function InternshipForm({ content }: InternshipFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const { fields } = content;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <form
      onSubmit={onSubmit}
      className="bg-white p-6 shadow-soft sm:p-10 lg:p-12"
    >
      <div className="grid gap-9 sm:grid-cols-2 sm:gap-x-8">
        <Field id="firstName" label={fields.firstName.label}>
          <input
            id="firstName"
            name="firstName"
            autoComplete="given-name"
            required
            placeholder={fields.firstName.placeholder}
            className={fieldClass}
          />
        </Field>
        <Field id="lastName" label={fields.lastName.label}>
          <input
            id="lastName"
            name="lastName"
            autoComplete="family-name"
            required
            placeholder={fields.lastName.placeholder}
            className={fieldClass}
          />
        </Field>
        <Field id="phone" label={fields.phone.label}>
          <input
            id="phone"
            name="phone"
            type="tel"
            autoComplete="tel"
            required
            placeholder={fields.phone.placeholder}
            className={fieldClass}
          />
        </Field>
        <Field id="email" label={fields.email.label}>
          <input
            id="email"
            name="email"
            type="email"
            autoComplete="email"
            required
            placeholder={fields.email.placeholder}
            className={fieldClass}
          />
        </Field>
        <Field id="university" label={fields.university.label}>
          <input
            id="university"
            name="university"
            required
            placeholder={fields.university.placeholder}
            className={fieldClass}
          />
        </Field>
        <Field id="major" label={fields.major.label}>
          <input
            id="major"
            name="major"
            required
            placeholder={fields.major.placeholder}
            className={fieldClass}
          />
        </Field>
        <Field id="year" label={fields.year.label}>
          <input
            id="year"
            name="year"
            placeholder={fields.year.placeholder}
            className={fieldClass}
          />
        </Field>
        <Field id="startDate" label={fields.startDate.label}>
          <input
            id="startDate"
            name="startDate"
            type="date"
            onFocus={limitToFuture}
            className={fieldClass}
          />
        </Field>
        <Field id="area" label={fields.area.label} className="sm:col-span-2">
          <select id="area" name="area" defaultValue="" className={fieldClass}>
            <option value="">{fields.area.placeholder}</option>
            {content.areas.map((area) => (
              <option key={area}>{area}</option>
            ))}
          </select>
        </Field>
        <Field id="cv" label={fields.cv.label} className="sm:col-span-2">
          <input
            id="cv"
            name="cv"
            type="file"
            accept=".pdf,.doc,.docx"
            required
            className={cn(
              fieldClass,
              "cursor-pointer file:mr-4 file:cursor-pointer file:rounded-[6px] file:border-0 file:bg-navy file:px-5 file:py-2.5 file:text-sm file:font-medium file:text-white file:transition-colors hover:file:bg-ink",
            )}
          />
        </Field>
        <Field
          id="message"
          label={fields.message.label}
          className="sm:col-span-2"
        >
          <textarea
            id="message"
            name="message"
            rows={4}
            placeholder={fields.message.placeholder}
            className={cn(fieldClass, "resize-y")}
          />
        </Field>
      </div>

      <button
        type="submit"
        className="btn-shine relative mt-10 w-full overflow-hidden rounded-[6px] bg-navy px-7 py-4 text-[15px] font-medium text-white transition-colors hover:bg-ink"
      >
        {content.submitLabel}
      </button>

      {submitted ? (
        <p className="mt-5 text-center text-sm text-muted" role="status">
          {content.successMessage}
        </p>
      ) : null}
    </form>
  );
}
