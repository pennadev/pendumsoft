import type { Metadata } from "next";
import { LinkButton, SectionHeading, SiteShell } from "@/components/site-shell";
import { siteCopy } from "@/content/site-copy";

const { services } = siteCopy;

export const metadata: Metadata = services.metadata;

export default function ServicesPage() {
  return (
    <SiteShell>
      <section className="border-b border-[var(--grid)] px-6 py-16 sm:px-8 sm:py-24">
        {services.hero.eyebrow ? (
          <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
            {services.hero.eyebrow}
          </p>
        ) : null}
        <h1 className="mt-8 max-w-5xl text-5xl font-medium tracking-[-0.05em] text-[var(--foreground)] sm:text-6xl">
          {services.hero.title}
        </h1>
        <p className="mt-8 max-w-3xl text-base leading-7 text-[var(--muted)] sm:text-lg">
          {services.hero.description}
        </p>
      </section>

      <section className="border-b border-[var(--grid)]">
        <SectionHeading title={services.intro.title} />
        <div className="grid md:grid-cols-2">
          {services.serviceAreas.map((service, index) => (
            <article
              key={service.title}
              className={`px-6 py-8 sm:px-8 sm:py-10 ${
                index % 2 === 0 ? "md:border-r md:border-[var(--grid)]" : ""
              } ${index < 2 ? "border-b border-[var(--grid)]" : ""}`}
            >
              <h2 className="text-2xl font-medium tracking-[-0.03em] text-[var(--foreground)]">
                {service.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                {service.description}
              </p>
              {service.bullets ? (
                <ul className="mt-6 space-y-3 text-sm leading-6 text-[var(--foreground)]">
                  {service.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-[var(--grid)]">
        <SectionHeading title={services.engagementModels.title} />
        <div className="grid md:grid-cols-3">
          {services.engagementModels.items.map((item, index) => (
            <article
              key={item.title}
              className={`px-6 py-8 sm:px-8 ${
                index < services.engagementModels.items.length - 1
                  ? "border-b border-[var(--grid)] md:border-b-0 md:border-r md:border-[var(--grid)]"
                  : ""
              }`}
            >
              <h2 className="text-2xl font-medium tracking-[-0.03em] text-[var(--foreground)]">
                {item.title}
              </h2>
              <p className="mt-4 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 sm:py-20">
        <h2 className="max-w-4xl text-3xl font-medium tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl">
          {services.finalCta.title}
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-7 text-[var(--muted)]">
          {services.finalCta.description}
        </p>
        {services.finalCta.primaryCta ? (
          <div className="mt-10">
            <LinkButton
              href={services.finalCta.primaryCta.href}
              label={services.finalCta.primaryCta.label}
            />
          </div>
        ) : null}
      </section>
    </SiteShell>
  );
}
