import { Separator } from "@/components/ui/separator";
import { profileMetadata } from "@/data/portfolio";

export function Footer() {
  const { links, email, name } = profileMetadata;

  return (
    <footer className="mt-auto border-t border-border bg-background">
      <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-3 text-xs text-muted-foreground">
            <span className="font-mono text-foreground">{name}</span>
            <Separator orientation="vertical" className="h-3.5" />
            <span>Static-first build</span>
          </div>

          <nav aria-label="Footer" className="flex flex-wrap items-center gap-4 text-xs">
            <a
              href={`mailto:${email}`}
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {email}
            </a>
            <a
              href={links.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {links.github.label}
            </a>
            <a
              href={links.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground transition-colors hover:text-foreground"
            >
              {links.linkedin.label}
            </a>
          </nav>
        </div>
      </div>
    </footer>
  );
}
