import type { Metadata } from "next";
import { Download } from "lucide-react";

import { ContactForm } from "@/components/contact/contact-form";
import { contactPage } from "@/content/pages";
import { site } from "@/content/site";

export const metadata: Metadata = {
  title: contactPage.meta.title,
  description: contactPage.meta.description,
};

const eyebrowClass = "font-mono text-mono-sm uppercase text-text-muted";

export default function ContactPage() {
  return (
    <div className="container-editorial grid gap-16 py-[var(--space-section)] lg:grid-cols-[2fr_3fr]">
      {/* Left column: availability, location, resume, socials */}
      <div className="flex flex-col gap-10">
        <header className="flex flex-col gap-4">
          <p className={eyebrowClass}>{contactPage.intro.eyebrow}</p>
          <h1 className="font-display text-display-xl font-medium text-text-primary">
            {contactPage.intro.heading}
          </h1>
          <p className="text-body-lg text-text-secondary wrap-anywhere">
            {contactPage.intro.availability}
          </p>
        </header>

        <dl className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <dt className={eyebrowClass}>{contactPage.locationLabel}</dt>
            <dd className="text-text-primary">{site.location}</dd>
          </div>
          <div className="flex flex-col gap-2">
            <dt className={eyebrowClass}>{contactPage.socialsLabel}</dt>
            <dd>
              <ul className="flex flex-wrap gap-x-6 gap-y-1">
                {site.socials.map((social) => (
                  <li key={social.platform}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-11 items-center text-text-primary underline decoration-clay underline-offset-8 hover:text-clay"
                    >
                      {social.label}
                    </a>
                  </li>
                ))}
              </ul>
            </dd>
          </div>
        </dl>

        <a
          href={site.resume.href}
          download={site.resume.fileName}
          className="inline-flex min-h-11 w-fit items-center gap-2 font-medium text-clay underline-offset-8 hover:underline"
        >
          <Download className="size-4" aria-hidden="true" />
          {site.resume.label}
        </a>
      </div>

      {/* Right column: form */}
      <section
        aria-labelledby="contact-form-heading"
        className="flex flex-col gap-6 rounded-lg border border-subtle bg-surface p-6 md:p-10"
      >
        <h2
          id="contact-form-heading"
          className="font-display text-heading-md font-medium text-text-primary"
        >
          {contactPage.formHeading}
        </h2>
        <ContactForm copy={contactPage.form} />
      </section>
    </div>
  );
}
