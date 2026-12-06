import type { Metadata, Viewport } from "next";
import { Lilita_One, Urbanist } from "next/font/google";
import { Suspense } from "react";
import { BrowserApp } from "@/components/gate";
import { SplashView } from "@/components/splash";
import { THEME_SCRIPT } from "@/lib/theme";
import "./globals.css";

const lilita = Lilita_One({
  variable: "--font-lilita",
  weight: "400",
  subsets: ["latin"],
});

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Match Cultural",
  description:
    "Descubra eventos culturais perto de você — e divulgue os seus.",
  applicationName: "Match Cultural",
  appleWebApp: {
    capable: true,
    title: "Match Cultural",
    statusBarStyle: "default",
  },
  icons: {
    icon: [{ url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" }],
    apple: [{ url: "/icons/apple-touch-icon.png", sizes: "180x180" }],
  },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = {
  themeColor: "#fdf5dc",
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="pt-BR"
      className={`${lilita.variable} ${urbanist.variable} h-full antialiased`}
      // The theme script adds/removes the "dark" class before React hydrates
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body className="min-h-full bg-cream">
        <Suspense fallback={<SplashView />}>
          <BrowserApp>{children}</BrowserApp>
        </Suspense>
      </body>
    </html>
  );
}
