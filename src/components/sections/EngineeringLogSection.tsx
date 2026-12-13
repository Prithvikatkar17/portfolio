import { ArrowUpRight } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { engineeringLog } from "@/data/portfolio";

export function EngineeringLogSection() {
  const { dsaStats, firstPrinciples, certifications } = engineeringLog;

  return (
    <section id="engineering-log" className="scroll-mt-20 py-12">
      <div className="mb-8 space-y-1">
        <h2 className="text-lg font-medium tracking-tight text-foreground">
          Engineering Log &amp; First Principles
        </h2>
        <p className="text-sm text-muted-foreground">
          Algorithmic discipline, first-principles AI &amp; RL implementations, and academic credentials.
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-3">
        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            DSA &amp; Algorithmic Discipline
          </h3>
          <Separator className="my-3" />
          <ul className="space-y-4">
            {dsaStats.map((stat) => (
              <li
                key={`${stat.platform}-${stat.metricLabel}`}
                className="space-y-1"
              >
                <div className="flex items-baseline justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <span className="text-xs font-medium text-foreground">
                      {stat.platform}
                    </span>
                    {stat.profileUrl ? (
                      <a
                        href={stat.profileUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Open ${stat.platform}`}
                        className="text-muted-foreground transition-colors hover:text-foreground"
                      >
                        <ArrowUpRight className="size-3" aria-hidden="true" />
                      </a>
                    ) : null}
                  </div>
                  <span className="font-mono text-xs font-medium tabular-nums text-foreground">
                    {stat.value}
                  </span>
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  {stat.metricLabel}
                </div>
                {stat.note ? (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {stat.note}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            First-Principles AI &amp; RL
          </h3>
          <Separator className="my-3" />
          <ul className="space-y-4">
            {firstPrinciples.map((entry) => (
              <li key={entry.id} className="space-y-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-medium text-foreground">
                    {entry.title}
                  </span>
                  {entry.repoUrl ? (
                    <a
                      href={entry.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View ${entry.title} repository`}
                      className="text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  {entry.domain}
                </div>
                <p className="text-xs leading-relaxed text-muted-foreground">
                  {entry.summary}
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-lg border border-border bg-card p-5">
          <h3 className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
            Education &amp; Credentials
          </h3>
          <Separator className="my-3" />
          <ul className="space-y-4">
            {certifications.map((cert) => (
              <li key={`${cert.title}-${cert.year}`} className="space-y-1">
                <div className="flex items-baseline justify-between gap-2">
                  <span className="text-xs font-medium text-foreground">
                    {cert.title}
                  </span>
                  <span className="shrink-0 font-mono text-[11px] tabular-nums text-foreground">
                    {cert.year}
                  </span>
                </div>
                <div className="font-mono text-[11px] text-muted-foreground">
                  {cert.issuer}
                </div>
                {cert.detail ? (
                  <p className="text-xs leading-relaxed text-muted-foreground">
                    {cert.detail}
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
