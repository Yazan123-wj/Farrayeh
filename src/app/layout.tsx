import type { Metadata } from "next";
import localFont from "next/font/local";
import { SmoothScrollProvider } from "@/components/animations/SmoothScrollProvider";
import { PageLoader } from "@/components/animations/PageLoader";
import "./globals.css";

const body = localFont({
  src: [
    {
      path: "./fonts/dm-sans-latin.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/dm-sans-latin-ext.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-body",
  display: "swap",
  adjustFontFallback: "Arial",
});

const display = localFont({
  src: [
    {
      path: "./fonts/fraunces-latin.woff2",
      weight: "400 700",
      style: "normal",
    },
    {
      path: "./fonts/fraunces-latin-ext.woff2",
      weight: "400 700",
      style: "normal",
    },
  ],
  variable: "--font-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

export const metadata: Metadata = {
  title: "Farrayeh — Law & Legal Consultations",
  description:
    "Farrayeh provides professional legal counsel and consultations. Trusted advocacy, clear guidance, and results-driven representation.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${body.variable} ${display.variable}`}
      suppressHydrationWarning
    >
      <body
        className="min-h-full bg-paper font-sans text-ink antialiased"
        suppressHydrationWarning
      >
        <PageLoader />
        <SmoothScrollProvider>{children}</SmoothScrollProvider>
      </body>
    </html>
  );
}
