"use client";

import { ArrowUpRight } from "lucide-react";
import { NumberTicker } from "@/components/ui/craft/NumberTicker";
import { engineeringLog } from "@/data/portfolio";

export function EngineeringLogSection() {
  const { dsaStats, firstPrinciples, certifications } = engineeringLog;
  const leetcode = dsaStats[0];
  const javaRepo = dsaStats[1];

  return (
    <section
      id="engineering-log"
      className="mx-auto max-w-5xl scroll-mt-24 px-6 py-24"
    >
      <div className="mb-10 space-y-1.5">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-50 sm:text-3xl">
          Engineering Log &amp; Proof of Work
        </h2>
        <p className="text-sm text-slate-400">
          Verified test suites, algorithmic discipline, and first-principles study.
        </p>
      </div>

      {/* Luminous Translucent Glass KPI Strip */}
      <div
        style={{ boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.12)" }}
        className="mb-16 grid grid-cols-2 divide-y divide-white/10 rounded-2xl border border-white/10 bg-slate-900/40 p-8 backdrop-blur-xl sm:grid-cols-4 sm:divide-x sm:divide-y-0"
      >
        <div className="pb-6 pr-4 sm:px-6 sm:py-0 sm:first:pl-0">
          <div className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            <NumberTicker value={200} suffix="+" />
          </div>
          <div className="mt-1.5 font-mono text-xs text-slate-400">
            LeetCode Solved
          </div>
        </div>

        <div className="pb-6 pl-4 sm:px-6 sm:py-0">
          <div className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            <NumberTicker value={489} />
          </div>
          <div className="mt-1.5 font-mono text-xs text-slate-400">
            ORBIT Tests
          </div>
        </div>

        <div className="pt-6 pr-4 sm:px-6 sm:py-0">
          <div className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            <NumberTicker value={218} />
          </div>
          <div className="mt-1.5 font-mono text-xs text-slate-400">
            DRISHTI Tests
          </div>
        </div>

        <div className="pt-6 pl-4 sm:px-6 sm:py-0 sm:last:pr-0">
          <div className="text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            <NumberTicker value={8.1} decimals={1} suffix="/10" />
          </div>
          <div className="mt-1.5 font-mono text-xs text-slate-400">
            CGPA (SPPU)
          </div>
        </div>
      </div>

      {/* Spacious Bullet-Point Sections with Cyan/Indigo Accent Markers */}
      <div className="space-y-12">
        <div className="space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-base font-semibold text-slate-100">
              DSA &amp; Algorithmic Discipline (java-dsa-journey)
            </h3>
            <div className="flex items-center gap-4 font-mono text-xs">
              {leetcode?.profileUrl ? (
                <a
                  href={leetcode.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-sky-400"
                >
                  LeetCode
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
              {javaRepo?.profileUrl ? (
                <a
                  href={javaRepo.profileUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-slate-400 transition-colors hover:text-sky-400"
                >
                  java-dsa-journey
                  <ArrowUpRight className="size-3.5" aria-hidden="true" />
                </a>
              ) : null}
            </div>
          </div>
          <ul className="list-disc space-y-2.5 pl-5 text-base leading-relaxed text-slate-300 marker:text-sky-400">
            <li>
              Solved 200+ LeetCode problems in Java emphasizing clean pointer,
              array, tree, and dynamic programming patterns without relying on{" "}
              <code className="font-mono text-sm text-sky-300">HashMap</code>{" "}
              shortcuts.
            </li>
            <li>
              Structured solutions and pattern notes maintained in{" "}
              <span className="font-mono text-sm text-slate-100">
                Prithvikatkar17/java-dsa-journey
              </span>
              .
            </li>
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold text-slate-100">
            First-Principles AI &amp; Reinforcement Learning
          </h3>
          <ul className="list-disc space-y-2.5 pl-5 text-base leading-relaxed text-slate-300 marker:text-indigo-400">
            {firstPrinciples.map((entry) => (
              <li key={entry.id}>
                <span className="font-medium text-white">
                  {entry.title}:
                </span>{" "}
                {entry.summary}
              </li>
            ))}
          </ul>
        </div>

        <div className="space-y-3">
          <h3 className="text-base font-semibold text-slate-100">
            Education &amp; Credentials
          </h3>
          <ul className="list-disc space-y-2.5 pl-5 text-base leading-relaxed text-slate-300 marker:text-sky-400">
            {certifications.map((cert) => (
              <li key={`${cert.title}-${cert.year}`}>
                <span className="font-medium text-white">
                  {cert.title}
                </span>{" "}
                — {cert.issuer} ({cert.year})
                {cert.detail ? `. ${cert.detail}` : ""}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
