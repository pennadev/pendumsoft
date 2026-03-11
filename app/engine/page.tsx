import type { Metadata } from "next";
import { PortfolioShowcaseRow } from "@/components/portfolio";
import { LinkButton, SiteShell } from "@/components/site-shell";
import { portfolioCopy, portfolioProjects } from "@/content/portfolio";
import { siteCopy } from "@/content/site-copy";

const { engine } = siteCopy;

export const metadata: Metadata = engine.metadata;

export default function EnginePage() {
  return (
    <SiteShell>
      <section className="border-b border-[var(--grid)]">
        <div className="grid border-b border-[var(--grid)] lg:grid-cols-[1fr_0.75fr]">
          <div className="border-b border-[var(--grid)] px-6 py-12 sm:px-8 lg:border-b-0 lg:border-r lg:py-16">
            {engine.hero.eyebrow ? (
              <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
                {engine.hero.eyebrow}
              </p>
            ) : null}
            <h1 className="mt-6 max-w-4xl text-5xl font-medium tracking-[-0.05em] text-[var(--foreground)] sm:text-6xl">
              {portfolioCopy.engineIntro.title}
            </h1>
          </div>
          <div className="px-6 py-12 sm:px-8 lg:py-16">
            <p className="max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg">
              {engine.hero.description}
            </p>
          </div>
        </div>
        <div className="grid gap-px bg-[var(--grid)]">
          {portfolioProjects.map((project, index) => (
            <div key={project.slug} className="bg-[var(--background)]">
              <PortfolioShowcaseRow project={project} priority={index === 0} />
            </div>
          ))}
        </div>
      </section>

      <section className="px-6 py-16 sm:px-8 sm:py-20">
        <h2 className="max-w-4xl text-3xl font-medium tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl">
          {engine.finalCta.title}
        </h2>
        <p className="mt-6 max-w-3xl text-base leading-7 text-[var(--muted)]">
          {engine.finalCta.description}
        </p>
        {engine.finalCta.primaryCta ? (
          <div className="mt-10">
            <LinkButton
              href={engine.finalCta.primaryCta.href}
              label={engine.finalCta.primaryCta.label}
            />
          </div>
        ) : null}
      </section>
    </SiteShell>
  );
}
