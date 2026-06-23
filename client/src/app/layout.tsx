import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { NavLinks } from "@/components/NavLinks";
// CHANGE: Added Link import to enable client-side navigation
import Link from "next/link"; 
import { ThemeToggle } from "@/components/ThemeToggle";
import { Providers } from "./providers";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "ConferenceHub",
  description: "Conference room booking",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-gray-50 dark:bg-gray-900">
        <header className="border-b border-gray-200 bg-white px-8 py-3 dark:border-gray-700 dark:bg-gray-900">
          <div className="mx-auto flex max-w-5xl items-center justify-between">
            {/* Replaced <span> with <Link>. */}
            <Link
              href="/"
              className="text-sm font-semibold text-gray-900 dark:text-gray-100"
            >
              ConferenceHub
            </Link>

            {/* NavLinks component handles active state */}
            <nav className="flex items-center gap-4">
              <NavLinks />  {/* ← This replaces the individual Link components */}
              <ThemeToggle />
            </nav>
          </div>
        </header>
        <Providers>{children}</Providers>
      </body>
    </html>
  );
}