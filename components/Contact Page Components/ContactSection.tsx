"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, type SubmitEvent } from "react";
import { PhoneInput, type CountryIso2 } from "react-international-phone";
import { toast } from "react-toastify";

interface ContactSectionData {
  firstName: string;
  lastName: string;
  country: string;
  mobile: string;
  email: string;
  message: string;
  termsAccepted: boolean;
  marketingConsent: boolean;
  profilingConsent: boolean;
}

const initialFormData: ContactSectionData = {
  firstName: "",
  lastName: "",
  country: "",
  mobile: "",
  email: "",
  message: "",
  termsAccepted: false,
  marketingConsent: false,
  profilingConsent: false,
};

const inputClassName =
  "w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-900 outline-none transition-all duration-200 placeholder:text-zinc-400 focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/20";

const labelClassName = "mb-2 block text-sm font-medium text-zinc-700";

export default function ContactSection() {
  const [formData, setFormData] = useState<ContactSectionData>(initialFormData);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitMessage, setSubmitMessage] = useState("");
  const [submitError, setSubmitError] = useState("");

  const [defaultPhoneCountry, setDefaultPhoneCountry] =
    useState<CountryIso2>("in");

  useEffect(() => {
    const region = new Intl.Locale(navigator.language).region?.toLowerCase();

    if (region && /^[a-z]{2}$/.test(region)) {
      setDefaultPhoneCountry(region as CountryIso2);
    }
  }, []);

  const updateField = <K extends keyof ContactSectionData>(
    field: K,
    value: ContactSectionData[K],
  ) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));

    setSubmitMessage("");
    setSubmitError("");
  };

  const handleSubmit = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (!formData.termsAccepted || isSubmitting) {
      return;
    }

    setIsSubmitting(true);
    setSubmitMessage("");
    setSubmitError("");

    try {
      const response = await fetch("/api/leads", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          ...formData,
          type: "contact",
        }),
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        toast.error(result.message ?? "Failed to submit the contact form.");
      }

      toast.success("Thank you! Your message has been submitted successfully.");

      setFormData(initialFormData);
    } catch (error) {
      setSubmitError(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section
      data-navbar-theme="light"
      className="relative overflow-hidden bg-[#faf9f7] py-10 sm:py-14 lg:py-16"
    >
      {/* Background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 top-10 size-80 rounded-full bg-orange-100/50 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 bottom-0 size-80 rounded-full bg-orange-50 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-20">
        {/* Heading */}
        <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
          <span className="inline-flex items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-amber-600">
            Get in touch
          </span>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-zinc-900 sm:text-4xl">
            Let&apos;s start a{" "}
            <span className="text-gold-gradient">conversation.</span>
          </h2>

          <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
            Have questions about studying abroad? Tell us a little about
            yourself, and our team will help you explore your next steps.
          </p>
        </div>

        {/* Main Card */}
        <div className="grid overflow-hidden rounded-2xl border border-zinc-200/80 bg-white shadow-[0_16px_55px_rgba(24,24,27,0.07)] lg:grid-cols-[0.72fr_1.28fr]">
          {/* Left Panel */}
          <div className="relative flex min-h-65 flex-col justify-between overflow-hidden bg-[#171717] p-6 text-white sm:p-8 lg:min-h-full lg:p-9">
            <Image
              src="/Images/Contact/contact-left.avif"
              alt="Get in touch with Maitri Global Education"
              fill
              priority={false}
              sizes="(max-width: 1024px) 100vw, 35vw"
              className="object-cover opacity-35"
            />

            <div className="absolute inset-0 bg-linear-to-b from-black/50 via-black/50 to-black/90" />

            <div className="relative z-10">
              <div className="flex size-11 items-center justify-center rounded-xl border border-white/20 bg-white/10 backdrop-blur-sm">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  aria-hidden="true"
                  className="size-5"
                >
                  <path
                    d="M4 5.5h16v13H4z"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                  <path
                    d="m4.5 7 7.5 6 7.5-6"
                    stroke="currentColor"
                    strokeWidth="1.6"
                    strokeLinejoin="round"
                  />
                </svg>
              </div>

              <p className="mt-6 text-[10px] font-semibold uppercase tracking-[0.2em] text-orange-300">
                We&apos;re here to help
              </p>

              <h3 className="mt-2 max-w-sm text-2xl font-semibold leading-tight tracking-tight sm:text-3xl">
                Your global journey starts with a conversation.
              </h3>

              <p className="mt-3 max-w-sm text-sm leading-6 text-zinc-200">
                Whether you&apos;re choosing a course, exploring scholarships,
                or planning your future abroad, we&apos;re here to help you make
                informed decisions.
              </p>
            </div>

            <div className="relative z-10 mt-8 border-t border-white/20 pt-5">
              <div className="flex items-center gap-3">
                <div className="flex -space-x-2">
                  <span className="flex size-8 items-center justify-center rounded-full border-2 border-zinc-800 bg-orange-100 text-xs font-bold text-orange-700">
                    M
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full border-2 border-zinc-800 bg-white text-xs font-bold text-zinc-700">
                    G
                  </span>
                  <span className="flex size-8 items-center justify-center rounded-full border-2 border-zinc-800 bg-orange-500 text-xs font-bold text-white">
                    E
                  </span>
                </div>

                <div>
                  <p className="text-sm font-medium text-white">
                    Maitri Global Education
                  </p>
                  <p className="text-[11px] text-zinc-300">
                    Supporting your next step
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Panel: Form */}
          <div className="p-5 sm:p-7 lg:p-9">
            <div className="mb-5">
              <h3 className="text-xl font-semibold tracking-tight text-zinc-900">
                Get in touch
              </h3>
              <p className="mt-1 text-xs text-zinc-500 sm:text-sm">
                Fill in your details and our team will get back to you.
              </p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-4">
              {/* Name and Email */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="firstName" className={labelClassName}>
                    First name <span className="text-[#f4511e]">*</span>
                  </label>
                  <input
                    id="firstName"
                    type="text"
                    name="firstName"
                    placeholder="Your first name"
                    autoComplete="given-name"
                    required
                    value={formData.firstName}
                    onChange={(e) => updateField("firstName", e.target.value)}
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label htmlFor="lastName" className={labelClassName}>
                    Last name <span className="text-[#f4511e]">*</span>
                  </label>
                  <input
                    id="lastName"
                    type="text"
                    name="lastName"
                    placeholder="Your last name"
                    autoComplete="family-name"
                    required
                    value={formData.lastName}
                    onChange={(e) => updateField("lastName", e.target.value)}
                    className={inputClassName}
                  />
                </div>
              </div>

              {/* Email and Mobile */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label htmlFor="email" className={labelClassName}>
                    Email address <span className="text-[#f4511e]">*</span>
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="you@example.com"
                    autoComplete="email"
                    required
                    value={formData.email}
                    onChange={(e) => updateField("email", e.target.value)}
                    className={inputClassName}
                  />
                </div>

                <div>
                  <label htmlFor="mobile" className={labelClassName}>
                    Mobile number <span className="text-[#f4511e]">*</span>
                  </label>

                  <div className="group relative flex h-12 w-full items-center rounded-lg border border-zinc-200 bg-white px-2 transition-all duration-200 hover:border-zinc-300 focus-within:border-[#D4AF37] focus-within:ring-2 focus-within:ring-[#D4AF37]/15">
                    <PhoneInput
                      key={defaultPhoneCountry}
                      defaultCountry={defaultPhoneCountry}
                      preferredCountries={["in", "gb", "us"]}
                      value={formData.mobile}
                      onChange={(phone, meta) => {
                        setFormData((prev) => ({
                          ...prev,
                          mobile: phone,
                          country: meta.country.name,
                        }));

                        setSubmitMessage("");
                        setSubmitError("");
                      }}
                      inputProps={{
                        id: "mobile",
                        name: "mobile",
                        required: true,
                        autoComplete: "tel",
                        placeholder: "Phone number",
                        "aria-label": "Mobile number",
                      }}
                      className="w-full! border-0! bg-transparent!"
                      inputClassName="!h-[42px] !w-full !border-0 !bg-transparent !px-2 !text-sm !text-zinc-900 !shadow-none !outline-none !ring-0 placeholder:!text-zinc-400"
                      countrySelectorStyleProps={{
                        buttonClassName:
                          "!h-[36px] !rounded-md !border-0 !bg-zinc-50 !px-2 !text-xs !transition-colors hover:!bg-orange-50",
                        dropdownStyleProps: {
                          className:
                            "!rounded-xl !border !border-zinc-200 !shadow-xl",
                        },
                      }}
                      style={{
                        width: "100%",
                        height: "42px",
                        border: "none",
                        background: "transparent",
                      }}
                    />
                  </div>
                </div>
              </div>

              {/* Message */}
              <div>
                <label htmlFor="message" className={labelClassName}>
                  How can we help? <span className="text-[#f4511e]">*</span>
                </label>
                <textarea
                  id="message"
                  name="message"
                  placeholder="Tell us about your plans or questions..."
                  required
                  rows={3}
                  value={formData.message}
                  onChange={(e) => updateField("message", e.target.value)}
                  className={`${inputClassName} min-h-22 resize-y leading-5`}
                />
              </div>

              {/* Consent */}
              <div className="border-t border-zinc-100 pt-3">
                <p className="mb-3 text-[10px] font-semibold uppercase tracking-[0.14em] text-zinc-500">
                  Privacy & preferences
                </p>

                <div className="space-y-2.5">
                  {/* Required Consent */}
                  <label className="flex cursor-pointer items-start gap-2.5 rounded-lg bg-zinc-50 p-3 transition-colors hover:bg-orange-50/60">
                    <input
                      type="checkbox"
                      name="termsAccepted"
                      required
                      checked={formData.termsAccepted}
                      onChange={(e) =>
                        updateField("termsAccepted", e.target.checked)
                      }
                      className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#D4AF37]"
                    />

                    <span className="text-xs leading-5 text-zinc-600">
                      I have read the{" "}
                      <Link
                        href="/terms-and-conditions"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-[#b88924] underline underline-offset-2 hover:text-[#c53610]"
                      >
                        Terms
                      </Link>{" "}
                      pursuant to Art. 13 of the GDPR 679/16 and agree to the
                      processing of my personal data.{" "}
                      <span className="font-semibold text-[#f4511e]">*</span>
                    </span>
                  </label>

                  {/* Marketing Consent */}
                  <label className="flex cursor-pointer items-start gap-2.5 px-1 py-1">
                    <input
                      type="checkbox"
                      name="marketingConsent"
                      checked={formData.marketingConsent}
                      onChange={(e) =>
                        updateField("marketingConsent", e.target.checked)
                      }
                      className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#D4AF37]"
                    />

                    <span className="text-xs leading-5 text-zinc-500">
                      I agree to receive information about scholarships,
                      courses, talks, events, and other updates that may
                      interest me.
                    </span>
                  </label>

                  {/* Profiling Consent */}
                  <label className="flex cursor-pointer items-start gap-2.5 px-1 py-1">
                    <input
                      type="checkbox"
                      name="profilingConsent"
                      checked={formData.profilingConsent}
                      onChange={(e) =>
                        updateField("profilingConsent", e.target.checked)
                      }
                      className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#D4AF37]"
                    />

                    <span className="text-xs leading-5 text-zinc-500">
                      I agree to the use of my personal data for profiling
                      activities.
                    </span>
                  </label>
                </div>
              </div>

              {/* Submission Feedback */}
              {submitMessage && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs leading-5 text-emerald-800"
                >
                  {submitMessage}
                </div>
              )}

              {submitError && (
                <div
                  role="alert"
                  className="rounded-lg border border-red-200 bg-red-50 px-3 py-2.5 text-xs leading-5 text-red-700"
                >
                  {submitError}
                </div>
              )}

              {/* Submit */}
              <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
                <p className="text-[11px] text-zinc-400">
                  <span className="text-[#f4511e]">*</span> Required fields
                </p>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-lg bg-gold-gradient px-6 py-3 text-sm font-semibold shadow-md shadow-orange-500/15 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-orange-500/20 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#f4511e] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {isSubmitting ? "Sending message..." : "Send your enquiry"}

                  {!isSubmitting && (
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      aria-hidden="true"
                      className="size-4 transition-transform duration-200 group-hover:translate-x-1"
                    >
                      <path
                        d="M5 12h14m-6-6 6 6-6 6"
                        stroke="currentColor"
                        strokeWidth="1.8"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
