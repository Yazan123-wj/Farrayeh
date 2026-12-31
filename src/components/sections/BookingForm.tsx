"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/animations/Reveal";
import { Field, fieldClass, limitToFuture } from "@/components/ui/FormField";
import { cn } from "@/lib/cn";
import type { BookingPageContent } from "@/content/types";

interface BookingFormProps {
  content: BookingPageContent["form"];
}

/** Consultation request — contact details, type of matter, preferred slot. */
export function BookingForm({ content }: BookingFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const { fields } = content;

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <Reveal delay={0.12}>
      <form
        onSubmit={onSubmit}
        className="mx-auto mt-12 w-full max-w-3xl md:mt-14 lg:mt-16"
      >
        <div className="grid gap-10 sm:grid-cols-2 sm:gap-x-10 sm:gap-y-12">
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

        <Field
          id="matter"
          label={fields.matter.label}
          className="sm:col-span-2"
        >
          <select
            id="matter"
            name="matter"
            required
            defaultValue=""
            className={fieldClass}
          >
            <option value="" disabled>
              {fields.matter.placeholder}
            </option>
            {content.matters.map((matter) => (
              <option key={matter}>{matter}</option>
            ))}
          </select>
        </Field>

        <Field id="date" label={fields.date.label}>
          <input
            id="date"
            name="date"
            type="date"
            required
            onFocus={limitToFuture}
            className={fieldClass}
          />
        </Field>
          <Field id="time" label={fields.time.label}>
            <select id="time" name="time" defaultValue="" className={fieldClass}>
              <option value="">{fields.time.placeholder}</option>
              {content.times.map((time) => (
                <option key={time}>{time}</option>
              ))}
            </select>
          </Field>
        </div>

        <Field
          id="details"
          label={fields.details.label}
          className="mt-10 md:mt-12"
        >
          <textarea
            id="details"
            name="details"
            rows={4}
            placeholder={fields.details.placeholder}
            className={cn(fieldClass, "resize-y")}
          />
        </Field>

        <button
          type="submit"
          className="btn-shine mt-10 w-full rounded-[6px] bg-navy px-7 py-4 text-[15px] font-medium text-white transition-colors hover:bg-ink md:mt-12 md:py-[1.15rem]"
        >
          {content.submitLabel}
        </button>

        {submitted ? (
          <p className="mt-5 text-center text-sm text-muted" role="status">
            {content.successMessage}
          </p>
        ) : null}
      </form>
    </Reveal>
  );
}
