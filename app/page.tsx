import Link from "next/link";
import { PortfolioCard, ProjectDevicePair } from "@/components/portfolio";
import { LinkButton, SiteShell } from "@/components/site-shell";
import { portfolioProjects } from "@/content/portfolio";
import { siteCopy } from "@/content/site-copy";

const { home } = siteCopy;
const [featuredProject, ...remainingProjects] = portfolioProjects;

export default function Home() {
  return (
    <SiteShell>
      <section className="border-b border-[var(--grid)]">
        <div className="grid lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]">
          <div className="border-b border-[var(--grid)] px-6 py-14 sm:px-8 sm:py-20 lg:border-b-0 lg:border-r lg:py-24">
            <h1 className="max-w-5xl text-5xl font-medium tracking-[-0.055em] text-[var(--foreground)] text-pretty sm:text-6xl lg:text-[4.75rem]">
              {home.hero.title}
            </h1>
            <p className="mt-8 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
              {home.hero.description}
            </p>

            <div className="mt-10 flex flex-col gap-3 sm:flex-row">
              {home.hero.primaryCta ? (
                <LinkButton
                  href={home.hero.primaryCta.href}
                  label={home.hero.primaryCta.label}
                />
              ) : null}
              {home.hero.secondaryCta ? (
                <LinkButton
                  href={home.hero.secondaryCta.href}
                  label={home.hero.secondaryCta.label}
                  variant="secondary"
                />
              ) : null}
            </div>

            <div className="mt-14 grid gap-px bg-[var(--grid)] sm:grid-cols-3">
              {home.proofPoints.map((point) => (
                <div
                  key={point.title}
                  className="bg-[var(--background)] px-5 py-5 sm:min-h-40"
                >
                  <h2 className="text-base font-medium tracking-[-0.02em] text-[var(--foreground)]">
                    {point.title}
                  </h2>
                  <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                    {point.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-[var(--surface)] px-6 py-8 sm:px-8 sm:py-10 lg:py-14">
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div className="max-w-xl">
                <p className="text-sm text-[var(--accent)]">{home.featuredProject.title}</p>
                <h2 className="mt-2 text-3xl font-medium tracking-[-0.04em] text-[var(--foreground)] text-pretty sm:text-4xl">
                  {featuredProject.name}
                </h2>
                <p className="mt-4 text-base leading-7 text-[var(--muted)]">
                  {home.featuredProject.description}
                </p>
              </div>

              <Link
                className="inline-flex min-h-11 items-center border border-[var(--grid-strong)] px-4 text-sm text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
                href={home.featuredProject.cta.href}
              >
                {home.featuredProject.cta.label}
              </Link>
            </div>

            <div className="mt-8">
              <ProjectDevicePair project={featuredProject} priority />
            </div>

            <div className="mt-8 grid gap-px bg-[var(--grid)] sm:grid-cols-3">
              {featuredProject.facts.map((fact) => (
                <div key={fact.label} className="bg-[var(--surface-strong)] px-4 py-4">
                  <p className="text-sm text-[var(--muted)]">{fact.label}</p>
                  <p className="mt-2 text-sm leading-6 text-[var(--foreground)]">
                    {fact.value}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-b border-[var(--grid)] px-6 py-6 sm:px-8">
        <div className="grid gap-px bg-[var(--grid)] lg:grid-cols-3">
          {home.trustStrip.items.map((item) => (
            <div key={item} className="bg-[var(--background)] px-5 py-5">
              <p className="text-base leading-7 text-[var(--foreground)]">{item}</p>
            </div>
          ))}
        </div>
      </section>

      <section
        id="capabilities"
        className="scroll-mt-32 border-b border-[var(--grid)] px-6 py-14 sm:px-8 sm:py-20"
      >
        <div className="max-w-3xl">
          <h2 className="text-3xl font-medium tracking-[-0.045em] text-[var(--foreground)] text-pretty sm:text-4xl">
            {home.capabilities.title}
          </h2>
          <p className="mt-5 text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
            {home.capabilities.description}
          </p>
        </div>

        <div className="mt-10 grid gap-px bg-[var(--grid)] md:grid-cols-2">
          {home.capabilityHighlights.map((item) => (
            <article
              key={item.title}
              className="bg-[var(--surface)] px-6 py-8 sm:px-7 sm:py-9"
            >
              <h3 className="max-w-xl text-2xl font-medium tracking-[-0.035em] text-[var(--foreground)] text-pretty">
                {item.title}
              </h3>
              <p className="mt-4 max-w-xl text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                {item.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section className="border-b border-[var(--grid)]">
        <div className="grid border-b border-[var(--grid)] lg:grid-cols-[minmax(0,1fr)_20rem]">
          <div className="border-b border-[var(--grid)] px-6 py-12 sm:px-8 lg:border-b-0 lg:border-r">
            <h2 className="text-3xl font-medium tracking-[-0.045em] text-[var(--foreground)] text-pretty sm:text-4xl">
              {home.selectedWork.title}
            </h2>
            <p className="mt-5 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
              {home.selectedWork.description}
            </p>
          </div>

          <div className="px-6 py-12 sm:px-8">
            <LinkButton
              href={home.selectedWork.cta.href}
              label={home.selectedWork.cta.label}
            />
          </div>
        </div>

        <div className="grid gap-px bg-[var(--grid)] xl:grid-cols-3">
          {[featuredProject, ...remainingProjects].map((project, index) => (
            <div key={project.slug} className="bg-[var(--background)]">
              <PortfolioCard project={project} priority={index === 0} />
            </div>
          ))}
        </div>
      </section>

      <section
        id="approach"
        className="scroll-mt-32 border-b border-[var(--grid)]"
      >
        <div className="grid lg:grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)]">
          <div className="border-b border-[var(--grid)] px-6 py-14 sm:px-8 lg:border-b-0 lg:border-r">
            <h2 className="max-w-xl text-3xl font-medium tracking-[-0.045em] text-[var(--foreground)] text-pretty sm:text-4xl">
              {home.approach.title}
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
              {home.approach.description}
            </p>
          </div>

          <div className="grid divide-y divide-[var(--grid)]">
            {home.approach.steps.map((step) => (
              <article key={step.step} className="px-6 py-8 sm:px-8 sm:py-9">
                <div className="grid gap-5 md:grid-cols-[5rem_minmax(0,1fr)]">
                  <p className="text-2xl font-medium tracking-[-0.03em] text-[var(--accent)]">
                    {step.step}
                  </p>
                  <div>
                    <h3 className="text-2xl font-medium tracking-[-0.035em] text-[var(--foreground)] text-pretty">
                      {step.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
                      {step.description}
                    </p>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        id="about"
        className="scroll-mt-32 border-b border-[var(--grid)]"
      >
        <div className="grid lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
          <div className="border-b border-[var(--grid)] px-6 py-14 sm:px-8 lg:border-b-0 lg:border-r">
            <h2 className="max-w-2xl text-3xl font-medium tracking-[-0.045em] text-[var(--foreground)] text-pretty sm:text-4xl">
              {home.about.title}
            </h2>
          </div>

          <div className="px-6 py-14 sm:px-8">
            {home.about.paragraphs.map((paragraph, index) => (
              <p
                key={paragraph}
                className={`max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8 ${
                  index > 0 ? "mt-6" : ""
                }`}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section
        id="contact"
        className="scroll-mt-32 px-6 py-16 sm:px-8 sm:py-20"
      >
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem] lg:items-start">
          <div>
            <h2 className="max-w-3xl text-3xl font-medium tracking-[-0.045em] text-[var(--foreground)] text-pretty sm:text-4xl">
              {home.contact.title}
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg sm:leading-8">
              {home.contact.description}
            </p>
          </div>

          <div className="flex flex-col gap-3">
            {home.contact.primaryCta ? (
              <LinkButton
                href={home.contact.primaryCta.href}
                label={home.contact.primaryCta.label}
                fullWidth
              />
            ) : null}
            {home.contact.secondaryCta ? (
              <LinkButton
                href={home.contact.secondaryCta.href}
                label={home.contact.secondaryCta.label}
                variant="secondary"
                fullWidth
              />
            ) : null}
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
