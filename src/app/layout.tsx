import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { SmoothScrollProvider } from "@/components/ui/craft/SmoothScrollProvider";
import { profileMetadata } from "@/data/portfolio";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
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
      className={`dark ${geistSans.variable} ${geistMono.variable} h-full`}
    >
      <body className="min-h-full flex flex-col bg-[#0B0F1A] text-[#F8FAFC]">
        <a
          href="#main-content"
          className="skip-link fixed top-3 left-3 z-50 rounded-md border border-white/15 bg-slate-900/90 px-3 py-1.5 font-mono text-xs text-slate-100 backdrop-blur-md"
        >
          Skip to main content
        </a>

        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
