import type { Metadata, Viewport } from "next";
import { Inter, JetBrains_Mono, Space_Grotesk } from "next/font/google";
import { SmoothScrollProvider } from "@/components/ui/craft/SmoothScrollProvider";
import { profileMetadata } from "@/data/portfolio";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
  weight: ["500", "600", "700"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: `${profileMetadata.name} — ${profileMetadata.role}`,
  description: profileMetadata.summary,
};

export const viewport: Viewport = {
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${spaceGrotesk.variable} ${inter.variable} ${jetbrainsMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#0E0E0E] text-[#F4F2EE]">
        <a
          href="#main-content"
          className="skip-link fixed top-3 left-3 z-50 border border-[#262624] bg-[#151514] px-3 py-1.5 font-mono text-xs uppercase tracking-[0.08em] text-[#F4F2EE]"
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
