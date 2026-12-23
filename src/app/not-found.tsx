import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0E0E0E] px-6 text-center text-[#F4F2EE]">
      <div className="max-w-md space-y-6 border border-[#262624] bg-[#151514] p-10">
        <p className="font-mono text-[11px] tracking-[0.08em] text-[#D97757] uppercase">
          404 · ROUTE NOT FOUND
        </p>
        <h1 className="font-display text-3xl font-bold tracking-[-0.03em] text-[#F4F2EE]">
          Page does not exist
        </h1>
        <p className="font-sans text-sm leading-relaxed text-[#9A9893]">
          The requested path could not be located in this static build. Return to
          the portfolio overview to explore projects and proof-of-work logs.
        </p>
        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2 bg-[#F4F2EE] px-5 font-mono text-[11px] font-medium tracking-[0.08em] text-[#0E0E0E] uppercase transition-opacity hover:opacity-85"
        >
          <ArrowLeft className="size-3.5" aria-hidden="true" />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
