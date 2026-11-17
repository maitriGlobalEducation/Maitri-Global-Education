import Link from "next/link";

function PolicySection({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <section className="border-b border-zinc-200 py-8 last:border-0">
      <h2 className="mb-4 text-lg font-semibold tracking-tight text-zinc-900 sm:text-xl">
        {title}
      </h2>

      <div className="space-y-5 text-sm leading-7 text-zinc-600 sm:text-base sm:leading-8">
        {children}
      </div>
    </section>
  );
}

export default function DMCAPolicyPage() {
  return (
    <main data-navbar-theme="dark" className="min-h-screen bg-white">
      {/* Header */}
      <section className="bg-[#242124] px-5 py-20 text-white sm:px-8 lg:py-30">
        <div className="mx-auto max-w-7xl">
          <div className="mb-6 flex items-center gap-2 text-sm text-white/50">
            <Link href="/" className="transition-colors hover:text-white">
              Home
            </Link>

            <span>/</span>

            <span className="text-[#D4AF37]">DMCA Policy</span>
          </div>

          <p className="mb-5 text-sm font-semibold uppercase tracking-widest text-[#D4AF37]">
            Legal Information
          </p>

          <h1 className="text-3xl font-semibold sm:text-4xl lg:text-5xl">
            DMCA Policy
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-7 text-white/65">
            Learn how Maitri Global addresses copyright infringement
            notifications and how to report copyright concerns.
          </p>
        </div>
      </section>

      {/* Content */}
      <section className="px-5 py-14 sm:px-8 sm:py-20">
        <div className="mx-auto max-w-7xl">
          {/* Introduction */}
          <div className="mb-8 rounded-xl border border-zinc-200 bg-zinc-50 p-5 sm:p-6">
            <p className="text-sm leading-7 text-zinc-600 sm:text-base sm:leading-8">
              This Digital Millennium Copyright Act policy (&quot;Policy&quot;)
              applies to the{" "}
              <a
                href="https://maitriglobaleducation.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-900 underline decoration-[#D4AF37] underline-offset-4 hover:text-[#a88724]"
              >
                maitriglobaleducation.com
              </a>{" "}
              website (&quot;Website&quot; or &quot;Service&quot;) and any of
              its related products and services (collectively,
              &quot;Services&quot;) and outlines how MAITRI GLOBAL SAS
              (&quot;MAITRI GLOBAL SAS&quot;, &quot;we&quot;, &quot;us&quot; or
              &quot;our&quot;) addresses copyright infringement notifications
              and how you (&quot;you&quot; or &quot;your&quot;) may submit a
              copyright infringement complaint.
            </p>
          </div>

          <div className="space-y-0">
            <p className="mb-5 text-sm leading-7 text-zinc-600 sm:text-base sm:leading-8">
              Protection of intellectual property is of utmost importance to us
              and we ask our users and their authorized agents to do the same.
              It is our policy to expeditiously respond to clear notifications
              of alleged copyright infringement that comply with the United
              States Digital Millennium Copyright Act (&quot;DMCA&quot;) of
              1998, the text of which can be found at the U.S. Copyright Office{" "}
              <a
                href="https://www.copyright.gov/"
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-zinc-900 underline decoration-[#D4AF37] underline-offset-4 hover:text-[#a88724]"
              >
                website
              </a>
              .
            </p>

            <PolicySection title="What to consider before submitting a copyright complaint">
              <p>
                Before submitting a copyright complaint to us, consider whether
                the use could be considered fair use. Fair use states that brief
                excerpts of copyrighted material may, under certain
                circumstances, be quoted verbatim for purposes such as
                criticism, news reporting, teaching, and research, without the
                need for permission from or payment to the copyright holder. If
                you have considered fair use, and you still wish to continue
                with a copyright complaint, you may want to first reach out to
                the user in question to see if you can resolve the matter
                directly with the user.
              </p>

              <p>
                Please note that under 17 U.S.C. § 512(f), you may be liable for
                any damages, including costs and attorneys’ fees incurred by us
                or our users, if you knowingly misrepresent that the material or
                activity is infringing. If you are unsure whether the material
                you are reporting is in fact infringing, you may wish to contact
                an attorney before filing a notification with us.
              </p>

              <p>
                We may, at our discretion or as required by law, share a copy of
                your notification or counter-notification with the account
                holder engaged in the allegedly infringing activity or for
                publication. If you are concerned about your information being
                forwarded, you may wish to{" "}
                <a
                  href="https://www.copyrighted.com/professional-takedowns"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-zinc-900 underline decoration-[#D4AF37] underline-offset-4 hover:text-[#a88724]"
                >
                  use an agent
                </a>{" "}
                to report infringing material for you.
              </p>
            </PolicySection>

            <PolicySection title="Notifications of infringement">
              <p>
                Filing a DMCA complaint is the start of a pre-defined legal
                process. Your complaint will be reviewed for accuracy, validity,
                and completeness. Our response may include the removal or
                restriction of access to allegedly infringing material as well
                as a permanent termination of repeat infringers’ accounts.
              </p>

              <p>
                If we remove or restrict access to materials or terminate an
                account in response to a Notification of alleged infringement,
                we will make a good faith effort to contact the affected user
                with information concerning the removal or restriction of
                access, which may include a full copy of your Notification
                (including your name, address, phone, and email address).
              </p>

              <p>
                The process described in this Policy does not limit our ability
                to pursue any other remedies we may have to address suspected
                infringement.
              </p>
            </PolicySection>

            <PolicySection title="Changes and amendments">
              <p>
                We reserve the right to modify this Policy or its terms relating
                to the Website and Services at any time, effective upon posting
                of an updated version of this Policy on the Website. When we do,
                we will revise the updated date at the bottom of this page.
              </p>
            </PolicySection>

            <PolicySection title="Reporting copyright infringement">
              <p>
                If you would like to notify us of the infringing material or
                activity, you may send an email to{" "}
                <a
                  href="mailto:legal@maitriglobaleducation.com"
                  className="font-medium text-zinc-900 underline decoration-[#D4AF37] underline-offset-4 hover:text-[#a88724]"
                >
                  legal@maitriglobaleducation.com
                </a>
                .
              </p>
            </PolicySection>
          </div>
        </div>
      </section>
    </main>
  );
}
