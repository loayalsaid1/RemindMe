import type { Metadata, Viewport } from "next";
import { GeistSans } from "geist/font/sans";
import { GeistMono } from "geist/font/mono";
import "./globals.css";
import { AppProviders } from "@/components/providers/app-providers";

const siteUrl = "https://remindme-e-wall.vercel.app";

const title = "RemindMe — Your personal E-Wall";
const description =
  "RemindMe is your personal E-Wall: capture ideas, principles, inspirations, and the whys you want to live with. Refresh them daily, and share them publicly.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: title,
    template: "%s · RemindMe",
  },
  description,
  keywords: [
    "reminders",
    "daily reminders",
    "vision board",
    "quotes",
    "motivational reminders",
    "personal wall",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    url: siteUrl,
    siteName: "RemindMe",
    title,
    description,
    images: [
      {
        url: "/remindme-medium-card.jpeg",
        alt: "RemindMe — your personal E-Wall",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: ["/remindme-medium-card.jpeg"],
  },
  manifest: "/manifest.json",
  appleWebApp: {
    capable: true,
    statusBarStyle: "black-translucent",
    title: "RemindMe",
  },
};

export const viewport: Viewport = {
  themeColor: "#8DD6D6",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link rel="apple-touch-icon" href="/icons/icon-192x192.png" />
      </head>
      <body className={`${GeistSans.variable} ${GeistMono.variable} surface-app antialiased`}>
        <AppProviders>{children}</AppProviders>
      </body>
    </html>
  );
}
