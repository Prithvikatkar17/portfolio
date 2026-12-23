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
          Engineering Proof-of-Work Ledger
        </h2>
        <p className="text-sm text-slate-400">
          Verified automated tests, algorithmic consistency, and first-principles study.
        </p>
      </div>

      {/* High-contrast typographic ledger with large monospace figures & hairline dividers */}
      <div
        style={{ boxShadow: "inset 0 1px 0 0 rgba(255, 255, 255, 0.1)" }}
        className="mb-16 grid grid-cols-1 divide-y divide-slate-800/80 rounded-2xl border border-slate-800/80 bg-slate-900/50 backdrop-blur-md sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0"
      >
        <div className="p-7">
          <div className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            <NumberTicker value={200} suffix="+" />
          </div>
          <div className="mt-2 font-mono text-xs text-sky-400">
            LeetCode Problems Solved
          </div>
          <div className="mt-1 text-xs text-slate-400">
            Prith_katkar · Java DSA Journey
          </div>
        </div>

        <div className="p-7">
          <div className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            <NumberTicker value={489} />
          </div>
          <div className="mt-2 font-mono text-xs text-sky-400">
            Passing Automated Tests
          </div>
          <div className="mt-1 text-xs text-slate-400">ORBIT v1.0.0</div>
        </div>

        <div className="p-7">
          <div className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            <NumberTicker value={218} />
          </div>
          <div className="mt-2 font-mono text-xs text-sky-400">
            Passing Backend Tests
          </div>
          <div className="mt-1 text-xs text-slate-400">DRISHTI v1.0.0</div>
        </div>

        <div className="p-7">
          <div className="font-mono text-3xl font-semibold tracking-tight text-white sm:text-4xl">
            <NumberTicker value={8.1} decimals={1} suffix=" / 10" />
          </div>
          <div className="mt-2 font-mono text-xs text-sky-400">CGPA</div>
          <div className="mt-1 text-xs text-slate-400">
            B.E. Computer Engineering, PVGCOETM, Pune
          </div>
        </div>
      </div>

      {/* Spacious Bullet-Point Sections */}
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
              array, tree, and dynamic programming patterns.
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
