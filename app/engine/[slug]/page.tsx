import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProjectDevicePair } from "@/components/portfolio";
import { LinkButton, SiteShell } from "@/components/site-shell";
import {
  getPortfolioProject,
  portfolioProjects,
} from "@/content/portfolio";

type CaseStudyPageProps = {
  params: Promise<{
    slug: string;
  }>;
};

export async function generateStaticParams() {
  return portfolioProjects.map((project) => ({
    slug: project.slug,
  }));
}

export async function generateMetadata({
  params,
}: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioProject(slug);

  if (!project) {
    return {
      title: "Case Study | Pendumsoft",
    };
  }

  return {
    title: `${project.name} | Case Study | Pendumsoft`,
    description: project.summary,
  };
}

export default async function CaseStudyPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const project = getPortfolioProject(slug);

  if (!project) {
    notFound();
  }

  return (
    <SiteShell>
      <section className="grid border-b border-[var(--grid)] lg:grid-cols-[0.95fr_1.05fr]">
        <div className="border-b border-[var(--grid)] px-6 py-12 sm:px-8 sm:py-16 lg:border-b-0 lg:border-r">
          <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
            {project.sector}
          </p>
          <h1 className="mt-6 max-w-3xl text-5xl font-medium tracking-[-0.05em] text-[var(--foreground)] sm:text-6xl">
            {project.name}
          </h1>
          <p className="mt-8 max-w-2xl text-base leading-7 text-[var(--muted)] sm:text-lg">
            {project.summary}
          </p>
          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <a
              className="inline-flex h-11 items-center justify-center border border-[var(--foreground)] px-5 text-sm transition-colors duration-150 hover:bg-[var(--foreground)] hover:text-[var(--background)]"
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
            >
              Visit live site
            </a>
            <LinkButton href="/engine" label="Back to work" variant="secondary" />
          </div>
        </div>

        <div className="px-6 py-8 sm:px-8 sm:py-10">
          <ProjectDevicePair project={project} priority />
        </div>
      </section>
      <section className="border-b border-[var(--grid)]">
        <div className="grid md:grid-cols-3">
          {project.facts.map((fact, index) => (
            <article
              key={fact.label}
              className={`px-6 py-8 sm:px-8 ${
                index < project.facts.length - 1
                  ? "border-b border-[var(--grid)] md:border-b-0 md:border-r md:border-[var(--grid)]"
                  : ""
              }`}
            >
              <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
                {fact.label}
              </p>
              <p className="mt-4 text-2xl font-medium tracking-[-0.03em] text-[var(--foreground)]">
                {fact.value}
              </p>
            </article>
          ))}
        </div>
      </section>

      {project.sections.map((section) => (
        <section key={section.title} className="border-b border-[var(--grid)]">
          <div className="grid lg:grid-cols-[0.7fr_1.3fr]">
            <div className="border-b border-[var(--grid)] px-6 py-8 sm:px-8 lg:border-b-0 lg:border-r">
              <h2 className="text-3xl font-medium tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl">
                {section.title}
              </h2>
            </div>
            <div className="px-6 py-8 sm:px-8">
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={`${section.title}-${index}`}
                  className={`max-w-3xl text-base leading-7 text-[var(--muted)] ${
                    index > 0 ? "mt-6" : ""
                  }`}
                >
                  {paragraph}
                </p>
              ))}
              {section.bullets ? (
                <ul className="mt-8 space-y-3 text-sm leading-6 text-[var(--foreground)] sm:text-base sm:leading-7">
                  {section.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              ) : null}
            </div>
          </div>
        </section>
      ))}

      <section className="px-6 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-6 lg:grid-cols-[1fr_auto] lg:items-end">
          <div>
            <h2 className="max-w-3xl text-3xl font-medium tracking-[-0.04em] text-[var(--foreground)] sm:text-4xl">
              Continue through the portfolio or start a similar brief.
            </h2>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <LinkButton href="/engine" label="See all projects" />
            <LinkButton
              href="/initiate#brief-template"
              label="Start a brief"
              variant="secondary"
            />
          </div>
        </div>

        <div className="mt-10 grid gap-px bg-[var(--grid)] md:grid-cols-3">
          {portfolioProjects
            .filter((entry) => entry.slug !== project.slug)
            .map((entry) => (
              <Link
                key={entry.slug}
                className="bg-[var(--background)] px-5 py-5 transition-colors hover:bg-[var(--surface)] sm:px-6"
                href={`/engine/${entry.slug}`}
              >
                <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
                  {entry.sector}
                </p>
                <h3 className="mt-3 text-2xl font-medium tracking-[-0.03em] text-[var(--foreground)]">
                  {entry.name}
                </h3>
                <p className="mt-3 text-sm leading-6 text-[var(--muted)]">
                  {entry.excerpt}
                </p>
              </Link>
            ))}
        </div>
      </section>
    </SiteShell>
  );
}
