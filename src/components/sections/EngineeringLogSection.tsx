"use client";

import { ArrowUpRight } from "lucide-react";
import { NumberOdometer } from "@/components/ui/NumberOdometer";
import { engineeringLog } from "@/data/portfolio";

export function EngineeringLogSection() {
  const { dsaStats, firstPrinciples, certifications } = engineeringLog;
  const leetcode = dsaStats[0];
  const javaRepo = dsaStats[1];

  return (
    <section
      id="engineering-log"
      className="scroll-mt-20 bg-[#0E0E0E] py-20 md:py-28"
    >
      <div className="mx-auto max-w-[1440px] px-6 sm:px-10 md:px-14">
        {/* Section Header */}
        <div className="mb-12 border-t border-[#262624] pt-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
            <span>04 / ENGINEERING PROOF-OF-WORK LEDGER</span>
            <span>VERIFIED METRICS &amp; FIRST PRINCIPLES</span>
          </div>
          <h2 className="mt-4 font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F2EE] sm:text-4xl">
            Proof of Work
          </h2>
        </div>

        {/* 4-Column Architectural Odometer Grid */}
        <div className="mb-16 grid grid-cols-1 divide-y divide-[#262624] border border-[#262624] bg-[#0E0E0E] sm:grid-cols-2 lg:grid-cols-4 lg:divide-x lg:divide-y-0">
          <div className="p-7 md:p-8 sm:border-r sm:border-[#262624] lg:border-r-0">
            <div className="font-display text-4xl font-bold tracking-[-0.04em] text-[#F4F2EE] md:text-6xl">
              <NumberOdometer value="200+" />
            </div>
            <div className="mt-3 font-mono text-[11px] tracking-[0.08em] text-[#D97757] uppercase">
              LeetCode Problems Solved
            </div>
            <div className="mt-1 font-sans text-xs text-[#9A9893]">
              Prith_katkar · Java DSA Journey
            </div>
          </div>

          <div className="p-7 md:p-8">
            <div className="font-display text-4xl font-bold tracking-[-0.04em] text-[#F4F2EE] md:text-6xl">
              <NumberOdometer value="489" />
            </div>
            <div className="mt-3 font-mono text-[11px] tracking-[0.08em] text-[#D97757] uppercase">
              Passing Automated Tests
            </div>
            <div className="mt-1 font-sans text-xs text-[#9A9893]">
              ORBIT v1.0.0
            </div>
          </div>

          <div className="p-7 md:p-8 sm:border-r sm:border-[#262624] lg:border-r-0">
            <div className="font-display text-4xl font-bold tracking-[-0.04em] text-[#F4F2EE] md:text-6xl">
              <NumberOdometer value="218" />
            </div>
            <div className="mt-3 font-mono text-[11px] tracking-[0.08em] text-[#D97757] uppercase">
              Passing Backend Tests
            </div>
            <div className="mt-1 font-sans text-xs text-[#9A9893]">
              DRISHTI v1.0.0
            </div>
          </div>

          <div className="p-7 md:p-8">
            <div className="flex items-baseline gap-2 font-display text-4xl font-bold tracking-[-0.04em] text-[#F4F2EE] md:text-6xl">
              <NumberOdometer value="8.1" />
              <span className="font-mono text-lg font-normal tracking-[0.04em] text-[#9A9893] md:text-xl">
                / 10
              </span>
            </div>
            <div className="mt-3 font-mono text-[11px] tracking-[0.08em] text-[#D97757] uppercase">
              CGPA
            </div>
            <div className="mt-1 font-sans text-xs text-[#9A9893]">
              B.E. Computer Engineering, PVGCOETM Pune
            </div>
          </div>
        </div>

        {/* Hairline Ledger Entries */}
        <div className="divide-y divide-[#262624] border-y border-[#262624]">
          <div className="grid gap-6 py-8 md:py-10 lg:grid-cols-12">
            <div className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase lg:col-span-4">
              01 · DSA &amp; Algorithmic Discipline
            </div>
            <div className="space-y-3 lg:col-span-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-display text-lg font-semibold tracking-[-0.02em] text-[#F4F2EE]">
                  Java DSA Journey
                </h3>
                <div className="flex items-center gap-4 font-mono text-[11px] tracking-[0.08em] uppercase">
                  {leetcode?.profileUrl ? (
                    <a
                      href={leetcode.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#9A9893] transition-colors hover:text-[#F4F2EE]"
                    >
                      LeetCode
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  ) : null}
                  {javaRepo?.profileUrl ? (
                    <a
                      href={javaRepo.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-[#9A9893] transition-colors hover:text-[#F4F2EE]"
                    >
                      Repo
                      <ArrowUpRight className="size-3" aria-hidden="true" />
                    </a>
                  ) : null}
                </div>
              </div>
              <ul className="list-disc space-y-2 pl-4 font-sans text-sm leading-relaxed text-[#9A9893] marker:text-[#D97757]">
                <li>
                  Solved 200+ LeetCode problems in Java emphasizing clean
                  pointer, array, tree, and dynamic programming patterns.
                </li>
                <li>
                  Structured solutions and pattern notes maintained in{" "}
                  <span className="font-mono text-xs text-[#F4F2EE]">
                    Prithvikatkar17/java-dsa-journey
                  </span>
                  .
                </li>
              </ul>
            </div>
          </div>

          <div className="grid gap-6 py-8 md:py-10 lg:grid-cols-12">
            <div className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase lg:col-span-4">
              02 · First-Principles AI &amp; RL
            </div>
            <ul className="list-disc space-y-2.5 pl-4 font-sans text-sm leading-relaxed text-[#9A9893] marker:text-[#D97757] lg:col-span-8">
              {firstPrinciples.map((entry) => (
                <li key={entry.id}>
                  <span className="font-medium text-[#F4F2EE]">
                    {entry.title}:
                  </span>{" "}
                  {entry.summary}
                </li>
              ))}
            </ul>
          </div>

          <div className="grid gap-6 py-8 md:py-10 lg:grid-cols-12">
            <div className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase lg:col-span-4">
              03 · Education &amp; Credentials
            </div>
            <ul className="list-disc space-y-2.5 pl-4 font-sans text-sm leading-relaxed text-[#9A9893] marker:text-[#D97757] lg:col-span-8">
              {certifications.map((cert) => (
                <li key={`${cert.title}-${cert.year}`}>
                  <span className="font-medium text-[#F4F2EE]">
                    {cert.title}
                  </span>{" "}
                  — {cert.issuer} ({cert.year})
                  {cert.detail ? `. ${cert.detail}` : ""}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
