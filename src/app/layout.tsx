import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
  description: `Personal engineering portfolio of ${profileMetadata.name}, ${profileMetadata.role}.`,
};

export const viewport: Viewport = {
  colorScheme: "dark light",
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
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <a
          href="#main-content"
          className="skip-link fixed top-3 left-3 z-50 rounded-md border border-border bg-card px-3 py-1.5 text-xs font-mono text-foreground"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
