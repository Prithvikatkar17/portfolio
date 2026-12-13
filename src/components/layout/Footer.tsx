import { Separator } from "@/components/ui/separator";
import { profileMetadata } from "@/data/portfolio";

export function Footer() {
  const { links, email, name } = profileMetadata;

  return (
    <footer className="mt-auto border-t border-white/10 bg-[#0B0F1A] pb-24">
      <div className="mx-auto max-w-5xl px-6 py-10">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 text-xs text-slate-400">
            <span className="font-mono text-slate-100">{name}</span>
            <Separator orientation="vertical" className="h-3.5 bg-white/10" />
            <span>Static export • Midnight-Slate</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-5 text-xs">
            <a
              href={`mailto:${email}`}
              className="text-slate-400 transition-colors hover:text-sky-400"
            >
              {email}
            </a>
            <a
              href={links.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 transition-colors hover:text-sky-400"
            >
              {links.github.label}
            </a>
            <a
              href={links.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-slate-400 transition-colors hover:text-sky-400"
            >
              {links.linkedin.label}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
