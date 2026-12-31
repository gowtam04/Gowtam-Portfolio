"use client";

import { useState, useMemo } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { caseStudies, type CaseStudy, type ProjectType } from "@/lib/case-studies";
import { getDiagram } from "./diagrams";

type FilterOption = "all" | ProjectType;

const filterOptions: { value: FilterOption; label: string }[] = [
  { value: "all", label: "All" },
  { value: "independent", label: "Independent" },
  { value: "professional", label: "Professional" },
];

function TypeDot({ projectType }: { projectType: ProjectType }) {
  return (
    <span
      aria-hidden="true"
      className={`inline-block h-1.5 w-1.5 flex-shrink-0 rounded-full ${
        projectType === "professional"
          ? "bg-[var(--accent)] shadow-[0_0_0_3px_var(--accent-subtle)]"
          : "bg-[var(--faint)]"
      }`}
    />
  );
}

function HeroPanel({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <article className="overflow-hidden rounded-[calc(var(--radius)+4px)] border border-[var(--accent)] bg-[var(--surface-1)] shadow-[var(--shadow-overlay)]">
      <div className="grid gap-0 md:grid-cols-[minmax(0,1fr)_minmax(0,1.15fr)] md:items-stretch">
      <div className="flex flex-col justify-center p-8 md:p-10">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.12em] text-[var(--accent)]">
              Featured
            </span>
            <span className="inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.04em] text-[var(--faint)]">
              <TypeDot projectType={caseStudy.projectType} />
              {caseStudy.projectType === "independent" ? "Independent" : "Professional"}
            </span>
            <span className="text-[0.72rem] font-bold uppercase tracking-[0.04em] text-[var(--faint)]">
              {caseStudy.category}
            </span>
          </div>

          <h3 className="font-display mt-4 text-[clamp(2rem,4vw,2.75rem)] font-medium tracking-[-0.03em] text-[var(--foreground)]">
            {caseStudy.title}
          </h3>

          <p className="mt-4 max-w-[46ch] text-[1.05rem] leading-[1.65] text-[var(--muted)]">
            {caseStudy.description}
          </p>

          {caseStudy.stats && caseStudy.stats.length > 0 && (
            <div className="mt-7 flex flex-wrap gap-x-8 gap-y-3">
              {caseStudy.stats.slice(0, 2).map((stat) => (
                <div key={stat.label}>
                  <p className="mono-stat text-[1.5rem]">{stat.value}</p>
                  <p className="mt-0.5 text-[0.75rem] font-medium text-[var(--faint)]">
                    {stat.label}
                  </p>
                </div>
              ))}
            </div>
          )}

          <p className="mt-8 flex flex-wrap items-center gap-3">
            {caseStudy.externalLink ? (
              <a
                href={caseStudy.externalLink.url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-foreground)] shadow-[0_8px_24px_var(--accent-glow)] transition-colors duration-150 hover:bg-[var(--accent-hover)]"
              >
                {caseStudy.externalLink.label}
                <ArrowRight className="h-4 w-4" />
              </a>
            ) : null}
            <Link
              href={`/case-studies/${caseStudy.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)] transition-colors duration-150 hover:text-[var(--accent)]"
            >
              Read case study
              <ArrowRight className="h-4 w-4" />
            </Link>
          </p>
      </div>
        {caseStudy.image ? (
          <a
            href={caseStudy.externalLink?.url ?? `/case-studies/${caseStudy.slug}`}
            target={caseStudy.externalLink ? "_blank" : undefined}
            rel={caseStudy.externalLink ? "noopener noreferrer" : undefined}
            className="relative flex min-h-[200px] items-center justify-center border-t border-[var(--border)] bg-white p-4 md:border-l md:border-t-0 md:p-6"
          >
            <Image
              src={caseStudy.image}
              alt={`${caseStudy.title} preview`}
              width={1200}
              height={630}
              className="h-auto w-full"
              priority
            />
          </a>
        ) : null}
      </div>
    </article>
  );
}

function FeaturedPanel({ caseStudy }: { caseStudy: CaseStudy }) {
  const diagram = getDiagram(caseStudy.slug, { compact: true });
  const visual = caseStudy.image ? (
    <Image
      src={caseStudy.image}
      alt=""
      width={1200}
      height={630}
      className="h-full w-full object-cover"
    />
  ) : diagram;

  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group grid gap-0 overflow-hidden rounded-[calc(var(--radius)+2px)] border border-[var(--border)] bg-[var(--surface-1)] shadow-[var(--shadow-raised)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[var(--border-strong)] hover:shadow-[var(--shadow-overlay)] md:grid-cols-[1.15fr_0.85fr] md:items-stretch"
    >
      <div className="flex flex-col justify-center p-8 md:p-9">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
          <span className="inline-flex items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.04em] text-[var(--faint)]">
            <TypeDot projectType={caseStudy.projectType} />
            {caseStudy.projectType === "independent"
              ? "Independent"
              : "Professional"}
          </span>
          <span className="text-[0.72rem] font-bold uppercase tracking-[0.04em] text-[var(--faint)]">
            {caseStudy.category}
          </span>
        </div>

        <h3 className="font-display mt-4 text-[clamp(1.6rem,2.5vw,2rem)] font-medium tracking-[-0.025em] text-[var(--foreground)] transition-colors duration-150 group-hover:text-[var(--accent)]">
          {caseStudy.title}
        </h3>

        <p className="mt-3 max-w-[42ch] text-[0.975rem] leading-[1.65] text-[var(--muted)] [display:-webkit-box] [-webkit-box-orient:vertical] [-webkit-line-clamp:3] overflow-hidden">
          {caseStudy.description}
        </p>

        {caseStudy.stats && caseStudy.stats.length > 0 && (
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-3">
            {caseStudy.stats.slice(0, 2).map((stat) => (
              <div key={stat.label}>
                <p className="mono-stat text-[1.35rem]">{stat.value}</p>
                <p className="mt-0.5 text-[0.75rem] font-medium text-[var(--faint)]">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        )}

        {caseStudy.technologies && caseStudy.technologies.length > 0 && (
          <p className="mt-5 text-xs font-medium text-[var(--faint)]">
            {caseStudy.technologies.slice(0, 6).join(" · ")}
          </p>
        )}

        <p className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[var(--foreground)] transition-colors duration-150 group-hover:text-[var(--accent)]">
          Read case study
          <ArrowRight className="h-4 w-4 transition-transform duration-150 group-hover:translate-x-0.5" />
        </p>
      </div>

      {visual && (
        <div className="relative hidden min-h-[280px] items-center justify-center overflow-hidden border-l border-[var(--border)] bg-[radial-gradient(circle_at_30%_30%,var(--accent-subtle),transparent_50%),linear-gradient(145deg,var(--surface-2),var(--surface-1))] md:flex">
          {caseStudy.image ? (
            visual
          ) : (
            <div className="flex w-full max-w-[320px] items-center justify-center p-5">{visual}</div>
          )}
        </div>
      )}
    </Link>
  );
}

function IndexRow({ caseStudy }: { caseStudy: CaseStudy }) {
  return (
    <Link
      href={`/case-studies/${caseStudy.slug}`}
      className="group grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-[var(--border)] px-4 py-4 transition-colors duration-150 last:border-b-0 hover:bg-[var(--surface-2)] sm:grid-cols-[minmax(0,15rem)_minmax(0,1fr)_auto_auto] sm:gap-6"
    >
      <span className="truncate text-[0.975rem] font-semibold text-[var(--foreground)] transition-colors duration-150 group-hover:text-[var(--accent)]">
        {caseStudy.title}
      </span>
      <span className="hidden truncate text-sm text-[var(--muted)] sm:block">
        {caseStudy.description}
      </span>
      <span className="hidden items-center gap-2 text-[0.72rem] font-bold uppercase tracking-[0.04em] text-[var(--faint)] md:flex">
        <TypeDot projectType={caseStudy.projectType} />
        {caseStudy.category}
      </span>
      <ArrowRight className="h-4 w-4 text-[var(--faint)] transition-all duration-150 group-hover:translate-x-0.5 group-hover:text-[var(--accent)]" />
    </Link>
  );
}

export function CaseStudiesGrid() {
  const [activeFilter, setActiveFilter] = useState<FilterOption>("all");

  const filtered = useMemo(() => {
    if (activeFilter === "all") return caseStudies;
    return caseStudies.filter((cs) => cs.projectType === activeFilter);
  }, [activeFilter]);

  const hero = filtered.filter((cs) => cs.hero);
  const featured = filtered.filter((cs) => cs.featured && !cs.hero);
  const rest = filtered.filter((cs) => !cs.featured && !cs.hero && !cs.earlier);
  const earlier = filtered.filter((cs) => !cs.featured && !cs.hero && cs.earlier);

  return (
    <div>
      <div className="mb-6 flex flex-wrap items-center gap-2">
        {filterOptions.map((option) => {
          const active = activeFilter === option.value;
          return (
            <button
              key={option.value}
              onClick={() => setActiveFilter(option.value)}
              className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-[0.82rem] font-semibold transition-all duration-150 ${
                active
                  ? "border-[var(--foreground)] bg-[var(--foreground)] text-[var(--background)]"
                  : "border-[var(--border)] text-[var(--muted)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)]"
              }`}
            >
              {option.label}
            </button>
          );
        })}
        <span className="ml-auto flex items-center gap-4 text-[0.8rem] font-medium text-[var(--faint)]">
          <span className="flex items-center gap-3">
            <span className="inline-flex items-center gap-1.5">
              <TypeDot projectType="professional" />
              Professional
            </span>
            <span className="inline-flex items-center gap-1.5">
              <TypeDot projectType="independent" />
              Independent
            </span>
          </span>
          <span>
            {filtered.length} project{filtered.length !== 1 ? "s" : ""}
          </span>
        </span>
      </div>

      {filtered.length > 0 ? (
        <>
          {(hero.length > 0 || featured.length > 0) && (
            <div className="space-y-5">
              {hero.map((cs) => (
                <HeroPanel key={cs.slug} caseStudy={cs} />
              ))}
              {featured.map((cs) => (
                <FeaturedPanel key={cs.slug} caseStudy={cs} />
              ))}
            </div>
          )}

          {[
            { label: "More work", items: rest },
            { label: "Earlier product work", items: earlier },
          ].map(
            (group) =>
              group.items.length > 0 && (
                <div
                  key={group.label}
                  className="mt-8 overflow-hidden rounded-[var(--radius)] border border-[var(--border)] bg-[var(--surface-1)]"
                >
                  <p className="border-b border-[var(--border)] px-4 py-3 text-[0.72rem] font-bold uppercase tracking-[0.04em] text-[var(--faint)]">
                    {group.label}
                  </p>
                  {group.items.map((cs) => (
                    <IndexRow key={cs.slug} caseStudy={cs} />
                  ))}
                </div>
              )
          )}
        </>
      ) : (
        <div className="flex items-center gap-3 py-12">
          <span className="text-sm text-[var(--muted)]">No matches</span>
          <button
            onClick={() => setActiveFilter("all")}
            className="cursor-pointer text-sm font-semibold text-[var(--accent)] transition-colors duration-150 hover:text-[var(--accent-hover)]"
          >
            Clear filter
          </button>
        </div>
      )}
    </div>
  );
}
