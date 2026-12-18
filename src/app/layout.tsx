import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import "./globals.css";

const display = Fraunces({
  variable: "--font-display",
  subsets: ["latin"],
});

const sans = Manrope({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Postlane — Social website workspace",
  description:
    "Website-first social scheduler: per-platform drafts, campaigns, timed publishing, and PDF reports.",
  manifest: "/manifest.webmanifest",
  applicationName: "Postlane",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${display.variable} ${sans.variable} h-full antialiased`}
    >
      <body className="min-h-full font-sans text-[var(--ink)] antialiased">
        {children}
      </body>
    </html>
  );
}
