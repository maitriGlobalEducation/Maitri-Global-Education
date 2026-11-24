"use client";

import { useEffect, useState, type FormEvent } from "react";
import { PhoneInput, type CountryIso2 } from "react-international-phone";
import type { ScholarshipFormField } from "@/types/scholarship";

interface ScholarshipApplicationFormProps {
  fields: ScholarshipFormField[];
  scholarshipId: string;
  scholarshipTitle: string;
}

type FormValues = Record<string, string | boolean>;

const countryOptions = [
  "India",
  "United States",
  "United Kingdom",
  "Canada",
  "Australia",
  "New Zealand",
  "United Arab Emirates",
  "Germany",
  "France",
  "Italy",
  "Ireland",
  "Singapore",
  "Other",
];

export default function ScholarshipApplicationForm({
  fields,
  scholarshipId,
  scholarshipTitle,
}: ScholarshipApplicationFormProps) {
  const [defaultPhoneCountry, setDefaultPhoneCountry] =
    useState<CountryIso2>("in");

  useEffect(() => {
    const region = new Intl.Locale(navigator.language).region?.toLowerCase();

    if (region && /^[a-z]{2}$/.test(region)) {
      setDefaultPhoneCountry(region as CountryIso2);
    }
  }, []);
  const [values, setValues] = useState<FormValues>({});
  const [submitted, setSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState("");

  const updateValue = (key: string, value: string | boolean) => {
    setValues((previous) => ({
      ...previous,
      [key]: value,
    }));

    setSubmitted(false);
    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isSubmitting) return;

    setIsSubmitting(true);
    setSubmitted(false);
    setError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          type: "scholarship",
          sourceId: scholarshipId,
          sourceTitle: scholarshipTitle,
          applicationData: values,
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message ?? "Unable to submit your application.");
      }

      setSubmitted(true);
      setValues({});
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  const inputClassName =
    "mt-1.5 block w-full rounded-lg border border-zinc-200 bg-white px-3.5 py-3 text-sm text-zinc-900 outline-none transition placeholder:text-zinc-400 focus:border-amber-600 focus:ring-2 focus:ring-amber-600/10";

  if (fields.length === 0) {
    return (
      <section className="rounded-2xl border border-zinc-200 bg-white p-6">
        <h2 className="text-xl font-semibold text-zinc-900">
          Apply for this scholarship
        </h2>

        <p className="mt-3 text-sm leading-6 text-zinc-500">
          The application form has not been configured yet. Please check back
          later.
        </p>
      </section>
    );
  }

  return (
    <section
      id="scholarship-application"
      className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-7"
    >
      <div className="mb-6 border-b border-zinc-100 pb-5">
        <p className="text-xs font-semibold uppercase tracking-wider text-amber-700">
          Get started
        </p>

        <h2 className="mt-2 text-2xl font-bold tracking-tight text-zinc-900">
          Apply for this scholarship
        </h2>

        <p className="mt-2 text-sm leading-6 text-zinc-500">
          Fill in your details below to begin your application for{" "}
          {scholarshipTitle}.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        {fields.map((field) => {
          const countryField = fields.find(
            (item) => item.key.toLowerCase() === "country",
          );

          // The phone selector will handle the country field.
          if (
            field.key.toLowerCase() === "country" &&
            fields.some((item) => item.type === "phone")
          ) {
            return null;
          }

          return (
            <div key={field.key}>
              {field.type === "checkbox" ? (
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="checkbox"
                    name={field.key}
                    required={field.required}
                    checked={Boolean(values[field.key])}
                    onChange={(event) =>
                      updateValue(field.key, event.target.checked)
                    }
                    className="mt-1 size-4 cursor-pointer rounded border-zinc-300 accent-amber-700"
                  />

                  <span className="text-sm leading-6 text-zinc-700">
                    {field.label}
                    {field.required && (
                      <span className="ml-1 text-red-500">*</span>
                    )}
                  </span>
                </label>
              ) : (
                <>
                  <label
                    htmlFor={`scholarship-${field.key}`}
                    className="block text-sm font-medium text-zinc-700"
                  >
                    {field.label}
                    {field.required && (
                      <span className="ml-1 text-red-500">*</span>
                    )}
                  </label>

                  {field.type === "phone" ? (
                    <div className="mt-1.5 flex h-13.5 w-full items-center rounded-xl border border-zinc-200 bg-white px-2 transition-all duration-200 hover:border-zinc-300 focus-within:border-amber-600 focus-within:ring-4 focus-within:ring-amber-600/10">
                      <PhoneInput
                        key={defaultPhoneCountry}
                        defaultCountry={defaultPhoneCountry}
                        preferredCountries={["in", "gb", "us"]}
                        value={String(values[field.key] ?? "")}
                        onChange={(phone, meta) => {
                          setValues((previous) => ({
                            ...previous,
                            [field.key]: phone,
                            ...(countryField
                              ? { [countryField.key]: meta.country.name }
                              : {}),
                          }));

                          setSubmitted(false);
                          setError("");
                        }}
                        inputProps={{
                          id: `scholarship-${field.key}`,
                          name: field.key,
                          required: field.required,
                          autoComplete: "tel",
                          placeholder: "Enter your phone number",
                          "aria-label": field.label,
                        }}
                        className="w-full! border-0! bg-transparent!"
                        inputClassName="!h-[50px] !w-full !border-0 !bg-transparent !px-2 !text-sm !text-zinc-900 !shadow-none !outline-none !ring-0 placeholder:!text-zinc-400 focus:!shadow-none focus:!outline-none"
                        countrySelectorStyleProps={{
                          buttonClassName:
                            "!h-[42px] !rounded-lg !border-0 !bg-zinc-50 !px-3 !transition-colors hover:!bg-orange-50",
                        }}
                        style={{
                          width: "100%",
                          height: "50px",
                          border: "none",
                          background: "transparent",
                        }}
                      />
                    </div>
                  ) : field.type === "select" ? (
                    <select
                      id={`scholarship-${field.key}`}
                      name={field.key}
                      required={field.required}
                      value={String(values[field.key] ?? "")}
                      onChange={(event) =>
                        updateValue(field.key, event.target.value)
                      }
                      className={inputClassName}
                    >
                      <option value="">Select {field.label}</option>

                      {(field.options ?? []).map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      id={`scholarship-${field.key}`}
                      name={field.key}
                      type={field.type === "date" ? "date" : field.type}
                      required={field.required}
                      value={String(values[field.key] ?? "")}
                      onChange={(event) =>
                        updateValue(field.key, event.target.value)
                      }
                      placeholder={
                        field.type === "email"
                          ? "Enter your email address"
                          : `Enter ${field.label.toLowerCase()}`
                      }
                      className={inputClassName}
                    />
                  )}
                </>
              )}
            </div>
          );
        })}

        {error && (
          <p
            role="alert"
            className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700"
          >
            {error}
          </p>
        )}

        {submitted && (
          <p
            role="status"
            className="rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
          >
            Your application for {scholarshipTitle} has been submitted
            successfully!
          </p>
        )}

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex w-full cursor-pointer items-center justify-center rounded-lg bg-gold-gradient px-5 py-3.5 text-sm font-semibold transition  disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Submit Application"}
        </button>

        <p className="text-center text-xs leading-5 text-zinc-400">
          Fields marked with <span className="text-red-500">*</span> are
          required.
        </p>
      </form>
    </section>
  );
}
