import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-[#0B0F1A] px-6 text-center text-[#F8FAFC]">
      <div className="max-w-md space-y-6 rounded-2xl border border-slate-800/80 bg-slate-900/50 p-10 backdrop-blur-md">
        <p className="font-mono text-xs uppercase tracking-widest text-sky-400">
          404 • Route Not Found
        </p>
        <h1 className="text-3xl font-semibold tracking-tight text-white">
          Page does not exist
        </h1>
        <p className="text-sm leading-relaxed text-slate-400">
          The requested path could not be located in this static build. Return to
          the portfolio overview to explore projects and engineering logs.
        </p>
        <Link
          href="/"
          className="inline-flex h-10 items-center gap-2 rounded-full border border-sky-400/50 bg-sky-400/15 px-5 font-mono text-xs text-white transition-colors hover:bg-sky-400/25"
        >
          <ArrowLeft className="size-3.5 text-sky-300" aria-hidden="true" />
          Back to Portfolio
        </Link>
      </div>
    </main>
  );
}
