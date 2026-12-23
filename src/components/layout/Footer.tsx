import { ArrowUp, ArrowUpRight } from "lucide-react";
import { profileMetadata } from "@/data/portfolio";

export function Footer() {
  const { links } = profileMetadata;

  return (
    <footer className="mt-auto border-t border-[#262624] bg-[#0E0E0E]">
      <div className="mx-auto flex max-w-[1440px] flex-col justify-between gap-6 px-6 py-10 sm:flex-row sm:items-center sm:px-10 md:px-14">
        <div className="font-mono text-[11px] tracking-[0.08em] text-[#9A9893] uppercase">
          PRITHVIRAJ KATKAR · B.E. COMPUTER ENGINEERING · PUNE, IN
        </div>

        <nav
          aria-label="Footer"
          className="flex flex-wrap items-center gap-6 font-mono text-[11px] tracking-[0.08em] uppercase"
        >
          <a
            href={links.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#9A9893] transition-colors hover:text-[#F4F2EE]"
          >
            GITHUB
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
          <a
            href="https://github.com/Prithvikatkar17/java-dsa-journey"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-[#9A9893] transition-colors hover:text-[#F4F2EE]"
          >
            JAVA DSA
            <ArrowUpRight className="size-3" aria-hidden="true" />
          </a>
          {links.leetcode ? (
            <a
              href={links.leetcode.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#9A9893] transition-colors hover:text-[#F4F2EE]"
            >
              LEETCODE
              <ArrowUpRight className="size-3" aria-hidden="true" />
            </a>
          ) : null}
          <a
            href="#hero"
            className="inline-flex items-center gap-1 border border-[#262624] bg-[#151514] px-3 py-1.5 text-[#F4F2EE] transition-colors hover:border-[#4A4945]"
          >
            BACK TO TOP
            <ArrowUp className="size-3" aria-hidden="true" />
          </a>
        </nav>
      </div>
    </footer>
  );
}
