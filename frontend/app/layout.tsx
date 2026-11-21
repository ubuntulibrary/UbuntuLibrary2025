// app/layout.tsx

import type { Metadata, Viewport } from "next";
import { Inter, Source_Serif_4 } from "next/font/google";
import "./globals.css";
import AppShell from "./components/AppShell";
import { APP_NAME } from "./components/navigation";
import { createPageMetadata } from "./lib/metadata";
import { getSiteUrl } from "./lib/site";


const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  fallback: ["ui-sans-serif", "system-ui", "sans-serif"],
});

const sourceSerif = Source_Serif_4({
  variable: "--font-source-serif-4",
  subsets: ["latin", "latin-ext"],
  display: "swap",
  fallback: ["ui-serif", "Georgia", "serif"],
});

const rootMetadata = createPageMetadata({ title: APP_NAME, path: "/" });
const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  ...rootMetadata,
  ...(siteUrl ? { metadataBase: new URL(siteUrl) } : {}),
  title: {
    default: APP_NAME,
    template: `%s | ${APP_NAME}`,
  },
  openGraph: {
    ...rootMetadata.openGraph,
    title: APP_NAME,
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f8f5eb" },
    { media: "(prefers-color-scheme: dark)", color: "#0c1711" },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) 
{

  return (
    <html lang="en">
      <body
        className={`${inter.variable} ${sourceSerif.variable} antialiased min-h-screen bg-page text-ink font-sans`}
      >
        <AppShell>{children}</AppShell>
      </body>
    </html>

  );
}
