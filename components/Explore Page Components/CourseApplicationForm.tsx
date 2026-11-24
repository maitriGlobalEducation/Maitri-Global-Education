"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { PhoneInput, type CountryIso2 } from "react-international-phone";

interface CourseApplicationFormProps {
  category: string;
  courseName: string;
  instituteName: string;
}

const inputClassName =
  "w-full rounded-xl border border-zinc-200 bg-white px-4 py-3.5 text-sm text-zinc-800 outline-none transition-all placeholder:text-zinc-400 focus:border-[#D4AF37] focus:ring-4 focus:ring-[#D4AF37]/15";

const labelClassName = "mb-2 block text-sm font-medium text-zinc-700";

const requiredMark = <span className="text-[#D4AF37]">*</span>;

export default function CourseApplicationForm({
  category,
  courseName,
  instituteName,
}: CourseApplicationFormProps) {
  const [defaultPhoneCountry, setDefaultPhoneCountry] =
    useState<CountryIso2>("in");

  const [mobile, setMobile] = useState("");

  useEffect(() => {
    const region = new Intl.Locale(navigator.language).region?.toLowerCase();

    if (region && /^[a-z]{2}$/.test(region)) {
      setDefaultPhoneCountry(region as CountryIso2);
    }
  }, []);

  return (
    <section
      id="apply"
      className="scroll-mt-24 bg-zinc-50 px-4 py-12 sm:px-6 sm:py-14 lg:px-8"
    >
      <div className="mx-auto max-w-5xl">
        {/* Heading */}
        <div className="mb-7">
          <p className="mb-1.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#B38A25]">
            Start your journey
          </p>

          <h2 className="text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">
            Course Application
          </h2>

          <p className="mt-1.5 text-sm text-zinc-500">
            Complete the form below to apply for this programme.
          </p>
        </div>

        <form
          onSubmit={(e) => e.preventDefault()}
          className="overflow-hidden rounded-xl border border-zinc-200 bg-white shadow-sm"
        >
          {/* About you */}
          <div className="p-5 sm:p-7">
            <div className="mb-5">
              <h3 className="text-base font-semibold text-zinc-900">
                About You
              </h3>
              <p className="mt-0.5 text-xs text-zinc-500">
                Your personal and contact information.
              </p>
            </div>

            <div className="grid gap-x-5 gap-y-4 sm:grid-cols-2">
              <div>
                <label htmlFor="firstName" className={labelClassName}>
                  First name {requiredMark}
                </label>
                <input
                  id="firstName"
                  name="firstName"
                  type="text"
                  autoComplete="given-name"
                  placeholder="Your first name"
                  required
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="lastName" className={labelClassName}>
                  Last name {requiredMark}
                </label>
                <input
                  id="lastName"
                  name="lastName"
                  type="text"
                  autoComplete="family-name"
                  placeholder="Your last name"
                  required
                  className={inputClassName}
                />
              </div>

              <div>
                <label htmlFor="email" className={labelClassName}>
                  Email address {requiredMark}
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  placeholder="you@example.com"
                  required
                  className={inputClassName}
                />
              </div>

              <div className="min-w-0">
                <label htmlFor="mobile" className={labelClassName}>
                  Mobile number {requiredMark}
                </label>

                <div className="flex h-11.5 w-full min-w-0 items-center rounded-xl border border-zinc-200 bg-white px-2 transition-all focus-within:border-[#D4AF37] focus-within:ring-2 focus-within:ring-[#D4AF37]/15">
                  <PhoneInput
                    key={defaultPhoneCountry}
                    defaultCountry={defaultPhoneCountry}
                    preferredCountries={["in", "gb", "us"]}
                    value={mobile}
                    onChange={setMobile}
                    inputProps={{
                      id: "mobile",
                      name: "mobile",
                      required: true,
                      autoComplete: "tel",
                      placeholder: "Phone number",
                    }}
                    className="w-full! border-0! bg-transparent!"
                    inputClassName="!h-[42px] !w-full !min-w-0 !border-0 !bg-transparent !px-2 !text-sm !text-zinc-800 !shadow-none !outline-none !ring-0 placeholder:!text-zinc-400"
                    countrySelectorStyleProps={{
                      buttonClassName:
                        "!h-[38px] !rounded-lg !border-0 !bg-zinc-50 !px-2 hover:!bg-[#D4AF37]/10",
                      dropdownStyleProps: {
                        className:
                          "!z-50 !rounded-xl !border !border-zinc-200 !bg-white !shadow-xl",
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
          </div>

          <div className="border-t border-zinc-100" />

          {/* Application details */}
          <div className="p-5 sm:p-7">
            <h3 className="mb-3 text-base font-semibold text-zinc-900">
              Application Details
            </h3>

            <div className="grid gap-3 sm:grid-cols-3">
              {[
                { label: "Course Category", value: category },
                { label: "Course Name", value: courseName },
                { label: "Institute", value: instituteName },
              ].map((item) => (
                <div
                  key={item.label}
                  className="min-w-0 rounded-lg border border-zinc-200 bg-zinc-50 px-3.5 py-3"
                >
                  <p className="mb-1 text-[10px] font-semibold uppercase tracking-wide text-zinc-400">
                    {item.label}
                  </p>
                  <p className="wrap-break-word text-sm font-medium text-zinc-800">
                    {item.value}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-zinc-100" />

          {/* Documents */}
          <div className="p-5 sm:p-7">
            <div className="mb-4">
              <h3 className="text-base font-semibold text-zinc-900">
                Required Documents
              </h3>
              <p className="mt-0.5 text-xs text-zinc-500">
                Upload all three documents in PDF format.
              </p>
            </div>

            <div className="grid gap-4 sm:grid-cols-3">
              {[
                { id: "portfolio", label: "Portfolio" },
                { id: "validId", label: "Valid ID" },
                { id: "cv", label: "CV / Resume" },
              ].map((file) => (
                <div key={file.id} className="min-w-0">
                  <label htmlFor={file.id} className={labelClassName}>
                    {file.label} {requiredMark}
                  </label>

                  <input
                    id={file.id}
                    name={file.id}
                    type="file"
                    accept="application/pdf,.pdf"
                    required
                    className="block w-full min-w-0 cursor-pointer rounded-lg border border-dashed border-zinc-300 bg-zinc-50 text-xs text-zinc-500 transition hover:border-[#D4AF37] file:mr-2 file:cursor-pointer file:border-0 file:bg-[#D4AF37]/10 file:px-3 file:py-3 file:text-xs file:font-semibold file:text-[#92701E] hover:file:bg-[#D4AF37]/20"
                  />
                </div>
              ))}
            </div>
          </div>

          <div className="border-t border-zinc-100" />

          {/* Additional questions */}
          <div className="p-5 sm:p-7">
            <h3 className="mb-4 text-base font-semibold text-zinc-900">
              Additional Questions
            </h3>

            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="businessEnglish" className={labelClassName}>
                  Are you business fluent in English? {requiredMark}
                </label>
                <select
                  id="businessEnglish"
                  name="businessEnglish"
                  required
                  defaultValue=""
                  className={inputClassName}
                >
                  <option value="" disabled>
                    Select an answer
                  </option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>

              <div>
                <label htmlFor="contactPermission" className={labelClassName}>
                  Do you want us to get in touch with you? {requiredMark}
                </label>
                <select
                  id="contactPermission"
                  name="contactPermission"
                  required
                  defaultValue=""
                  className={inputClassName}
                >
                  <option value="" disabled>
                    Select an answer
                  </option>
                  <option value="yes">Yes</option>
                  <option value="no">No</option>
                </select>
              </div>
            </div>
          </div>

          <div className="border-t border-zinc-100" />

          {/* Consent */}
          <div className="p-5 sm:p-7">
            <h3 className="mb-3 text-base font-semibold text-zinc-900">
              Privacy & Consent
            </h3>

            <div className="space-y-2.5">
              <label className="flex cursor-pointer items-start gap-2.5 rounded-lg bg-zinc-50 p-3 transition-colors hover:bg-[#D4AF37]/5">
                <input
                  type="checkbox"
                  name="termsAccepted"
                  required
                  className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#D4AF37]"
                />
                <span className="text-xs leading-5 text-zinc-600">
                  I have read the{" "}
                  <Link
                    href={"/terms-and-conditions"}
                    target="_blank"
                    className="text-amber-600 font-semibold"
                  >
                    Terms
                  </Link>{" "}
                  pursuant to Art. 13 of the GDPR 679/16 and agree to the
                  processing of my personal data.
                  <span className="ml-1 text-[#D4AF37]">*</span>
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-lg p-3 transition-colors hover:bg-zinc-50">
                <input
                  type="checkbox"
                  name="marketingConsent"
                  className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#D4AF37]"
                />
                <span className="text-xs leading-5 text-zinc-600">
                  I agree to the use of my personal data to receive information
                  about new scholarships, updates, new courses, talks and events
                  that could interest me.
                </span>
              </label>

              <label className="flex cursor-pointer items-start gap-2.5 rounded-lg p-3 transition-colors hover:bg-zinc-50">
                <input
                  type="checkbox"
                  name="profilingConsent"
                  className="mt-0.5 size-4 shrink-0 cursor-pointer accent-[#D4AF37]"
                />
                <span className="text-xs leading-5 text-zinc-600">
                  I agree to the use of my personal data for profiling
                  activities.
                </span>
              </label>
            </div>

            <div className="mt-5 flex flex-col gap-3 border-t border-zinc-100 pt-5 sm:flex-row sm:items-center sm:justify-between">
              <p className="text-xs text-zinc-400">
                <span className="text-[#D4AF37]">*</span> Required fields
              </p>

              <button
                type="submit"
                className="w-full cursor-pointer rounded-lg bg-[#D4AF37] px-7 py-3 text-sm font-semibold text-white transition hover:bg-[#BD982D] sm:w-auto"
              >
                Submit Application
              </button>
            </div>
          </div>
        </form>
      </div>
    </section>
  );
}
