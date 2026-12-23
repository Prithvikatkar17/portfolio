import { CommandMenu } from "@/components/interactive/CommandMenu";
import { Footer } from "@/components/layout/Footer";
import { Navbar } from "@/components/layout/Navbar";
import { EngineeringLogSection } from "@/components/sections/EngineeringLogSection";
import { FlagshipSection } from "@/components/sections/FlagshipSection";
import { HeroSection } from "@/components/sections/HeroSection";

export default function HomePage() {
  return (
    <div className="flex min-h-screen flex-col bg-background text-foreground">
      <Navbar />
      <CommandMenu />

      <main id="main-content" tabIndex={-1} className="flex-1">
        <HeroSection />
        <FlagshipSection />
        <EngineeringLogSection />
      </main>

      <Footer />
    </div>
  );
}
