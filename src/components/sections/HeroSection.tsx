"use client";

import * as React from "react";
import { ArrowUpRight, Check, Copy, FileText } from "lucide-react";
import { useReducedMotion } from "motion/react";
import { toast } from "sonner";
import LightPillar from "@/components/LightPillar";
import { MagneticButton } from "@/components/ui/craft/MagneticButton";
import { TextReveal } from "@/components/ui/craft/TextReveal";
import { Spotlight } from "@/components/ui/spotlight-new";
import { profileMetadata } from "@/data/portfolio";

export function HeroSection() {
  const { name, role, summary, links, resumePath, email } = profileMetadata;
  const prefersReducedMotion = useReducedMotion();
  const [copiedEmail, setCopiedEmail] = React.useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopiedEmail(true);
      toast.success("Email copied to clipboard");
      window.setTimeout(() => setCopiedEmail(false), 1800);
    } catch {
      toast.error("Clipboard unavailable");
    }
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-[88vh] items-center overflow-hidden py-20"
    >
      {/* WebGL LightPillar + Aceternity Spotlight */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <LightPillar
          topColor="#38BDF8"
          bottomColor="#6366F1"
          intensity={0.62}
          rotationSpeed={0.24}
          interactive={true}
          clickPulse={true}
          glowAmount={0.0045}
          pillarWidth={2.8}
          pillarHeight={0.42}
          noiseIntensity={0.18}
          quality="medium"
          paused={Boolean(prefersReducedMotion)}
          className="opacity-75"
        />
        <Spotlight
          gradientFirst="radial-gradient(68.54% 68.72% at 55.02% 31.46%, rgba(56, 189, 248, 0.14) 0, rgba(99, 102, 241, 0.05) 50%, rgba(56, 189, 248, 0) 80%)"
          gradientSecond="radial-gradient(50% 50% at 50% 50%, rgba(56, 189, 248, 0.08) 0, rgba(99, 102, 241, 0.03) 80%, transparent 100%)"
          gradientThird="radial-gradient(50% 50% at 50% 50%, rgba(248, 250, 252, 0.05) 0, rgba(56, 189, 248, 0.02) 80%, transparent 100%)"
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_25%,#0B0F1A_88%)]" />
        <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#0B0F1A] to-transparent" />
      </div>

      <div className="relative z-10 mx-auto w-full max-w-5xl px-6">
        <div className="max-w-3xl space-y-7">
          <div className="inline-flex items-center gap-2.5 rounded-full border border-sky-400/25 bg-slate-900/60 px-4 py-1.5 font-mono text-xs text-slate-200 shadow-[0_0_24px_rgba(56,189,248,0.12)] backdrop-blur-xl">
            <span
              className="size-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_#38BDF8]"
              aria-hidden="true"
            />
            <span>Pune, India • B.E. Computer Engineering • CGPA 8.1/10</span>
          </div>

          <div className="space-y-4">
            <TextReveal
              as="h1"
              text={name}
              className="text-5xl font-semibold tracking-tight sm:text-7xl"
              wordClassName="bg-gradient-to-b from-white via-slate-100 to-slate-400 bg-clip-text text-transparent"
            />
            <p className="font-mono text-xs tracking-tight text-sky-400 sm:text-sm">
              {role}
            </p>
            <p className="max-w-2xl text-base leading-relaxed text-slate-300/90 sm:text-lg">
              {summary}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <MagneticButton>
              <a
                href={resumePath}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-sky-400/50 bg-sky-400/15 px-5 text-xs font-medium text-white shadow-[0_0_24px_rgba(56,189,248,0.18)] backdrop-blur-md transition-colors hover:bg-sky-400/25"
              >
                <FileText className="size-3.5 text-sky-300" aria-hidden="true" />
                Resume
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={links.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/60 px-4 text-xs font-medium text-slate-100 backdrop-blur-xl transition-colors hover:border-sky-400/40 hover:text-white"
              >
                {links.github.label}
                <ArrowUpRight className="size-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </MagneticButton>

            <MagneticButton>
              <a
                href={links.linkedin.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/60 px-4 text-xs font-medium text-slate-100 backdrop-blur-xl transition-colors hover:border-sky-400/40 hover:text-white"
              >
                {links.linkedin.label}
                <ArrowUpRight className="size-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </MagneticButton>

            {links.leetcode ? (
              <MagneticButton>
                <a
                  href={links.leetcode.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/15 bg-slate-900/60 px-4 text-xs font-medium text-slate-100 backdrop-blur-xl transition-colors hover:border-sky-400/40 hover:text-white"
                >
                  {links.leetcode.label}
                  <ArrowUpRight className="size-3.5 text-slate-400" aria-hidden="true" />
                </a>
              </MagneticButton>
            ) : null}

            <MagneticButton>
              <button
                type="button"
                onClick={() => void handleCopyEmail()}
                className="inline-flex h-10 items-center gap-1.5 rounded-full border border-white/10 bg-slate-900/45 px-4 font-mono text-xs text-slate-300 backdrop-blur-xl transition-colors hover:border-sky-400/40 hover:text-white"
              >
                {copiedEmail ? (
                  <Check className="size-3.5 text-sky-400" aria-hidden="true" />
                ) : (
                  <Copy className="size-3.5 text-slate-400" aria-hidden="true" />
                )}
                <span>{copiedEmail ? "Copied" : "Copy Email"}</span>
              </button>
            </MagneticButton>
          </div>
        </div>
      </div>
    </section>
  );
}
