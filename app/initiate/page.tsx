import type { Metadata } from "next";
import { LinkButton, SectionHeading, SiteShell } from "@/components/site-shell";
import { siteCopy } from "@/content/site-copy";

const { initiate } = siteCopy;

export const metadata: Metadata = initiate.metadata;

export default function InitiatePage() {
  return (
    <SiteShell>
      <section className="border-b border-[var(--grid)] px-6 py-16 sm:px-8 sm:py-24">
        {initiate.hero.eyebrow ? (
          <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
            {initiate.hero.eyebrow}
          </p>
        ) : null}
        <h1 className="mt-8 max-w-5xl text-5xl font-medium tracking-[-0.05em] text-[var(--foreground)] sm:text-6xl">
          {initiate.hero.title}
        </h1>
        <p className="mt-8 max-w-3xl text-base leading-7 text-[var(--muted)] sm:text-lg">
          {initiate.hero.description}
        </p>
        {initiate.hero.primaryCta ? (
          <div className="mt-10">
            <LinkButton
              href={initiate.hero.primaryCta.href}
              label={initiate.hero.primaryCta.label}
            />
          </div>
        ) : null}
      </section>

      <section id="brief-template" className="border-b border-[var(--grid)]">
        <SectionHeading title={initiate.briefTemplate.title} />
        <div className="grid md:grid-cols-2 xl:grid-cols-4">
          {initiate.briefTemplate.items.map((item, index) => (
            <article
              key={item.title}
              className={`px-6 py-8 sm:px-8 ${
                index < initiate.briefTemplate.items.length - 1
                  ? "border-b border-[var(--grid)] xl:border-b-0"
                  : ""
              } ${index % 2 === 0 ? "md:border-r md:border-[var(--grid)]" : ""} ${
                index < initiate.briefTemplate.items.length - 1
                  ? "xl:border-r xl:border-[var(--grid)]"
                  : ""
              }`}
            >
              <h2 className="text-xl font-medium tracking-[-0.02em] text-[var(--foreground)]">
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
        <SectionHeading title={initiate.engagementTypes.title} />
        <div className="grid border-t border-[var(--grid)] md:grid-cols-2 xl:grid-cols-4">
          {initiate.engagementTypes.items.map((item, index) => (
            <article
              key={item.title}
              className={`px-6 py-8 sm:px-8 ${
                index < initiate.engagementTypes.items.length - 1
                  ? "border-b border-[var(--grid)] xl:border-b-0"
                  : ""
              } ${index % 2 === 0 ? "md:border-r md:border-[var(--grid)]" : ""} ${
                index < initiate.engagementTypes.items.length - 1
                  ? "xl:border-r xl:border-[var(--grid)]"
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
    </SiteShell>
  );
}
