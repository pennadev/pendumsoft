import Image from "next/image";
import Link from "next/link";
import type { PortfolioProject } from "@/content/portfolio";

const focusClassName =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

type ProjectDevicePairProps = {
  project: PortfolioProject;
  priority?: boolean;
  compact?: boolean;
};

type PortfolioCardProps = {
  project: PortfolioProject;
  priority?: boolean;
};

type PortfolioShowcaseRowProps = {
  project: PortfolioProject;
  priority?: boolean;
};

export function ProjectDevicePair({
  project,
  priority = false,
  compact = false,
}: ProjectDevicePairProps) {
  return (
    <div
      className={`relative border border-[var(--grid)] bg-[var(--surface)] ${
        compact ? "h-[250px] sm:h-[290px]" : "h-[320px] sm:h-[420px] lg:h-[520px]"
      }`}
    >
      <div className="absolute inset-y-4 left-4 right-16 overflow-hidden border border-[var(--grid)] bg-black sm:inset-y-6 sm:left-6 sm:right-28">
        <Image
          src={project.desktopImage}
          alt={project.desktopAlt}
          fill
          priority={priority}
          className="object-cover object-top"
          sizes={
            compact ? "(min-width: 1024px) 32vw, 100vw" : "(min-width: 1024px) 60vw, 100vw"
          }
        />
      </div>

      <div
        className={`absolute bottom-4 right-4 overflow-hidden border border-[var(--foreground)] bg-black sm:bottom-6 sm:right-6 ${
          compact
            ? "h-[168px] w-[84px] sm:h-[208px] sm:w-[104px]"
            : "h-[220px] w-[112px] sm:h-[280px] sm:w-[140px] lg:h-[340px] lg:w-[170px]"
        }`}
      >
        <Image
          src={project.mobileImage}
          alt={project.mobileAlt}
          fill
          priority={priority}
          className="object-cover object-top"
          sizes={compact ? "(min-width: 1024px) 10vw, 28vw" : "(min-width: 1024px) 14vw, 36vw"}
        />
      </div>
    </div>
  );
}

export function PortfolioCard({
  project,
  priority = false,
}: PortfolioCardProps) {
  return (
    <article className="grid border border-[var(--grid)] bg-[var(--background)]">
      <ProjectDevicePair project={project} priority={priority} compact />

      <div className="border-t border-[var(--grid)] px-5 py-5 sm:px-6">
        <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
          {project.sector}
        </p>
        <h3 className="mt-2 text-2xl font-medium tracking-[-0.03em] text-[var(--foreground)]">
          {project.name}
        </h3>

        <p className="mt-4 text-sm leading-6 text-[var(--muted)] sm:text-base sm:leading-7">
          {project.excerpt}
        </p>

        <div className="mt-6 flex flex-wrap gap-4 text-sm">
          <Link
            className={`inline-flex min-h-11 items-center justify-center border border-[var(--accent)] bg-[var(--accent)] px-4 text-[var(--background)] transition-colors duration-150 hover:border-[var(--accent-soft)] hover:bg-[var(--accent-soft)] ${focusClassName}`}
            href={`/engine/${project.slug}`}
          >
            View Case Study
          </Link>
          <a
            className={`inline-flex min-h-11 items-center justify-center border border-[var(--grid-strong)] px-4 text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent-soft)] ${focusClassName}`}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit Live Site
          </a>
        </div>
      </div>
    </article>
  );
}

export function PortfolioShowcaseRow({
  project,
  priority = false,
}: PortfolioShowcaseRowProps) {
  return (
    <article className="grid border border-[var(--grid)] bg-[var(--background)] xl:grid-cols-[minmax(0,1.15fr)_24rem]">
      <div className="border-b border-[var(--grid)] p-5 sm:p-6 xl:border-b-0 xl:border-r">
        <ProjectDevicePair project={project} priority={priority} />
      </div>

      <div className="grid">
        <div className="border-b border-[var(--grid)] px-5 py-5 sm:px-6">
          <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
            {project.sector}
          </p>
          <h2 className="mt-2 text-3xl font-medium tracking-[-0.04em] text-[var(--foreground)]">
            {project.name}
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--muted)]">
            {project.summary}
          </p>
        </div>

        <div className="grid divide-y divide-[var(--grid)]">
          {project.facts.map((fact) => (
            <div key={fact.label} className="px-5 py-4 sm:px-6">
              <p className="font-mono text-[11px] tracking-[0.18em] text-[var(--muted)]">
                {fact.label}
              </p>
              <p className="mt-2 text-base text-[var(--foreground)]">{fact.value}</p>
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 px-5 py-5 sm:px-6">
          <Link
            className={`inline-flex min-h-11 items-center justify-center border border-[var(--accent)] bg-[var(--accent)] px-4 text-sm text-[var(--background)] transition-colors duration-150 hover:border-[var(--accent-soft)] hover:bg-[var(--accent-soft)] ${focusClassName}`}
            href={`/engine/${project.slug}`}
          >
            Open case study
          </Link>
          <a
            className={`inline-flex min-h-11 items-center justify-center border border-[var(--grid-strong)] px-4 text-sm text-[var(--foreground)] transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent-soft)] ${focusClassName}`}
            href={project.liveUrl}
            target="_blank"
            rel="noopener noreferrer"
          >
            Visit live site
          </a>
        </div>
      </div>
    </article>
  );
}
