import type { Metadata } from "next";
import { LinkButton, SectionHeading, SiteShell } from "@/components/site-shell";
import { siteCopy } from "@/content/site-copy";

const { alliance } = siteCopy;

export const metadata: Metadata = alliance.metadata;

export default function AlliancePage() {
  return (
    <SiteShell>
      <section className="border-b border-[var(--grid)] px-6 py-16 sm:px-8 sm:py-24">
        {alliance.hero.eyebrow ? (
          <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
            {alliance.hero.eyebrow}
          </p>
        ) : null}
        <h1 className="mt-8 max-w-5xl text-5xl font-medium tracking-[-0.05em] text-[var(--foreground)] sm:text-6xl">
          {alliance.hero.title}
        </h1>
        <p className="mt-8 max-w-3xl text-base leading-7 text-[var(--muted)] sm:text-lg">
          {alliance.hero.description}
        </p>
      </section>

      <section className="border-b border-[var(--grid)]">
        <SectionHeading title={alliance.overview.title} />
        <div className="px-6 py-8 sm:px-8">
          {alliance.overview.paragraphs.map((paragraph, index) => (
            <p
              key={`${paragraph.slice(0, 24)}-${index}`}
              className={`max-w-3xl text-base leading-7 text-[var(--muted)] ${
                index > 0 ? "mt-6" : ""
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="border-b border-[var(--grid)]">
        <SectionHeading title={alliance.operatingModel.title} />
        <div className="grid md:grid-cols-3">
          {alliance.operatingModel.items.map((item, index) => (
            <article
              key={item.title}
              className={`px-6 py-8 sm:px-8 ${
                index < alliance.operatingModel.items.length - 1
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

      <section className="border-b border-[var(--grid)]">
        <SectionHeading title={alliance.localContext.title} />
        <div className="px-6 py-8 sm:px-8">
          {alliance.localContext.paragraphs.map((paragraph, index) => (
            <p
              key={`${paragraph.slice(0, 24)}-${index}`}
              className={`max-w-3xl text-base leading-7 text-[var(--muted)] ${
                index > 0 ? "mt-6" : ""
              }`}
            >
              {paragraph}
            </p>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 sm:py-20">
        <h2 className="max-w-4xl text-3xl font-medium tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl">
          {alliance.finalCta.title}
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-7 text-[var(--muted)]">
          {alliance.finalCta.description}
        </p>
        {alliance.finalCta.primaryCta ? (
          <div className="mt-10">
            <LinkButton
              href={alliance.finalCta.primaryCta.href}
              label={alliance.finalCta.primaryCta.label}
            />
          </div>
        ) : null}
      </section>
    </SiteShell>
  );
}
