import Link from "next/link";
import type { ReactNode } from "react";
import { siteCopy } from "@/content/site-copy";

type SiteShellProps = {
  children: ReactNode;
};

type LinkButtonProps = {
  href: string;
  label: string;
  variant?: "primary" | "secondary";
  fullWidth?: boolean;
};

type SectionHeadingProps = {
  eyebrow?: string;
  title: string;
  description?: string;
};

const focusClassName =
  "focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]";

export function SiteShell({ children }: SiteShellProps) {
  return (
    <main className="min-h-screen bg-[var(--background)] text-[var(--foreground)]">
      <a
        className={`absolute left-4 top-4 z-30 -translate-y-20 border border-[var(--accent)] bg-[var(--background)] px-4 py-3 text-sm text-[var(--foreground)] transition-transform duration-150 focus:translate-y-0 ${focusClassName}`}
        href="#main-content"
      >
        Skip to content
      </a>

      <header className="sticky top-0 z-20 border-b border-[var(--grid)] bg-[color-mix(in_srgb,var(--background)_90%,transparent)] backdrop-blur-sm">
        <div className="mx-auto max-w-7xl border-x border-[var(--grid)]">
          <div className="flex flex-wrap items-center justify-between gap-6 px-6 py-4 sm:px-8">
            <Link
              className={`text-sm font-medium tracking-[-0.02em] text-[var(--foreground)] transition-colors duration-150 hover:text-[var(--accent-soft)] ${focusClassName}`}
              href="/"
            >
              {siteCopy.site.name}
            </Link>

            <p className="max-w-sm text-sm leading-6 text-[var(--muted)] lg:block">
              {siteCopy.site.tagline}
            </p>
          </div>
          <nav
            aria-label="Primary"
            className="flex gap-5 overflow-x-auto border-t border-[var(--grid)] px-6 py-3 text-sm text-[var(--muted)] sm:px-8"
          >
            {siteCopy.site.navigation.map((item) => (
              <Link
                key={item.href}
                className={`whitespace-nowrap transition-colors duration-150 hover:text-[var(--foreground)] ${focusClassName}`}
                href={item.href}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      <div
        id="main-content"
        className="mx-auto max-w-7xl border-x border-[var(--grid)]"
      >
        {children}

        <footer className="border-t border-[var(--grid)] px-6 py-6 sm:px-8">
          <p className="max-w-3xl text-sm leading-6 text-[var(--muted)]">
            {siteCopy.site.footer}
          </p>
        </footer>
      </div>
    </main>
  );
}

export function LinkButton({
  href,
  label,
  variant = "primary",
  fullWidth = false,
}: LinkButtonProps) {
  const baseClassName =
    `inline-flex min-h-11 items-center justify-center border px-5 text-sm transition-colors duration-150 ${focusClassName}`;
  const variantClassName =
    variant === "primary"
      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--background)] hover:bg-[var(--accent-soft)] hover:border-[var(--accent-soft)]"
      : "border-[var(--grid-strong)] text-[var(--foreground)] hover:border-[var(--accent)] hover:text-[var(--accent-soft)]";

  return (
    <Link
      className={`${baseClassName} ${variantClassName} ${fullWidth ? "w-full" : ""}`}
      href={href}
    >
      {label}
    </Link>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  description,
}: SectionHeadingProps) {
  return (
    <div className="border-b border-[var(--grid)] px-6 py-8 sm:px-8">
      {eyebrow ? (
        <p className="text-sm text-[var(--muted)]">
          {eyebrow}
        </p>
      ) : null}
      <h2
        className={`max-w-4xl text-3xl font-medium tracking-[-0.04em] text-[var(--foreground)] text-pretty sm:text-4xl ${
          eyebrow ? "mt-4" : ""
        }`}
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 max-w-3xl text-base leading-7 text-[var(--muted)]">
          {description}
        </p>
      ) : null}
    </div>
  );
}
