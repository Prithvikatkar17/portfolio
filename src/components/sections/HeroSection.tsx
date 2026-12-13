import { ArrowUpRight, FileText, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { profileMetadata } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function HeroSection() {
  const {
    name,
    role,
    summary,
    location,
    availability,
    links,
    resumePath,
    email,
  } = profileMetadata;

  return (
    <section id="hero" className="py-16 sm:py-20">
      <div className="space-y-6">
        <div className="flex flex-wrap items-center gap-3">
          {availability ? (
            <Badge
              variant="outline"
              className="rounded-full border-border bg-card px-3 py-1 font-mono text-[11px] font-normal text-muted-foreground"
            >
              {availability}
            </Badge>
          ) : null}
          <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
            <MapPin className="size-3.5" aria-hidden="true" />
            {location}
          </span>
        </div>

        <div className="space-y-3">
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            {name}
          </h1>
          <p className="font-mono text-xs tracking-tight text-foreground/85 sm:text-sm">
            {role}
          </p>
          <p className="max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            {summary}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-2">
          <a
            href={`mailto:${email}`}
            className={cn(
              buttonVariants({ variant: "default", size: "sm" }),
              "h-9 px-4 text-xs"
            )}
          >
            Contact
          </a>
          <a
            href={resumePath}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "outline", size: "sm" }),
              "h-9 border-border bg-card px-4 text-xs hover:border-foreground/30"
            )}
          >
            <FileText className="size-3.5" aria-hidden="true" />
            Resume
          </a>
          <a
            href={links.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-9 px-3 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            {links.github.label}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          <a
            href={links.linkedin.href}
            target="_blank"
            rel="noopener noreferrer"
            className={cn(
              buttonVariants({ variant: "ghost", size: "sm" }),
              "h-9 px-3 text-xs text-muted-foreground hover:text-foreground"
            )}
          >
            {links.linkedin.label}
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </a>
          {links.leetcode ? (
            <a
              href={links.leetcode.href}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                buttonVariants({ variant: "ghost", size: "sm" }),
                "h-9 px-3 text-xs text-muted-foreground hover:text-foreground"
              )}
            >
              {links.leetcode.label}
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </section>
  );
}
