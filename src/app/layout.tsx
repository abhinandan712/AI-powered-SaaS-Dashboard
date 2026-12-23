import type { Metadata } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { AppToaster } from "@/components/ui/toaster";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-display-sans",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  display: "swap",
});

const appUrl =
  process.env.NEXT_PUBLIC_APP_URL || "https://pulseai-saas-dashboard.vercel.app";

export const metadata: Metadata = {
  metadataBase: new URL(appUrl),
  title: {
    default: "PulseAI — AI Operations & Project Intelligence",
    template: "%s | PulseAI",
  },
  description:
    "Modern AI-powered SaaS workspace with streaming Google Gemini assistance, secure authentication, project CRUD APIs, and real-time analytics.",
  openGraph: {
    title: "PulseAI — AI Operations & Project Intelligence",
    description:
      "Manage AI tools, projects, and analytics in one calm, production-ready workspace.",
    type: "website",
    siteName: "PulseAI",
    url: appUrl,
  },
  twitter: {
    card: "summary_large_image",
    title: "PulseAI — AI Operations & Project Intelligence",
    description:
      "Streaming Gemini AI assistant, project management, and analytics in Next.js.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} antialiased`}
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>
        <ThemeProvider>
          <div id="main-content">{children}</div>
          <AppToaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
