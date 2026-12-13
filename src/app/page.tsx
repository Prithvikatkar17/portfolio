import { CommandMenu } from "@/components/interactive/CommandMenu";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { EngineeringLogSection } from "@/components/sections/EngineeringLogSection";
import { FlagshipSection } from "@/components/sections/FlagshipSection";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProjectsIndexSection } from "@/components/sections/ProjectsIndexSection";
import { Separator } from "@/components/ui/separator";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <CommandMenu />

      <main
        id="main-content"
        tabIndex={-1}
        className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6"
      >
        <HeroSection />
        <Separator />
        <FlagshipSection />
        <Separator />
        <ProjectsIndexSection />
        <Separator />
        <EngineeringLogSection />
      </main>

      <Footer />
    </div>
  );
}
