import React from "react";
import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans, JetBrains_Mono } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import "../styles/globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import Script from "next/script";
import { MetaPixel } from "@/components/meta-pixel";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  weight: ["500", "600", "700", "800"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains-mono",
  weight: ["400", "500", "600"],
  display: "swap",
});
const metaPixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID ?? "939106139167358";

export const metadata: Metadata = {
  metadataBase: new URL("https://nyvvo.com"),
  title: {
    default: "Nyvvo | AI Automation Agency - Secure. Smart. Automated.",
    template: "%s | Nyvvo",
  },
  description:
    "Nyvvo builds intelligent AI assistants and workflow systems that automatically handle calls, chats, bookings, and business operations 24/7. Transform your business with enterprise-grade AI automation.",
  generator: "Nyvvo",
  keywords: [
    "AI automation",
    "AI assistants",
    "workflow automation",
    "AI receptionist",
    "business automation",
    "chatbots",
    "AI calls",
    "booking automation",
    "24/7 automation",
  ],
  authors: [{ name: "Nyvvo" }],
  creator: "Nyvvo",
  publisher: "Nyvvo",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://nyvvo.com",
    siteName: "Nyvvo",
    title: "Nyvvo | AI Automation Agency - Secure. Smart. Automated.",
    description:
      "Nyvvo builds intelligent AI assistants and workflow systems that automatically handle calls, chats, bookings, and business operations 24/7.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nyvvo | AI Automation Agency",
    description:
      "Transform your business with enterprise-grade AI automation. Secure. Smart. Automated.",
    site: "@AiNyvvo",
    creator: "@AiNyvvo",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      {
        url: "/favIcon.svg",
        type: "image/svg+xml",
      },
      {
        url: "/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        url: "/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
    ],
    apple: "/apple-touch-icon.png",
  },
  other: {
    "business-profile-verification":
      "NgWXNGzedzO4OZuoHpi-05eCCqqMgKLf7J4_sawNLMo",
  },
};

const organizationJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Nyvvo",
  url: "https://nyvvo.com",
  logo: "https://nyvvo.com/icon-512.png",
  description:
    "Nyvvo builds intelligent AI assistants and workflow systems that automatically handle calls, chats, bookings, and business operations 24/7.",
  email: "hello@nyvvo.com",
  sameAs: ["https://x.com/AiNyvvo"],
};

const websiteJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "Nyvvo",
  url: "https://nyvvo.com",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#2F80FF" },
    { media: "(prefers-color-scheme: dark)", color: "#010714" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${inter.variable} ${plusJakarta.variable} ${jetbrainsMono.variable} dark`}
      suppressHydrationWarning
    >
      <head>
        <link
          rel="stylesheet"
          href="https://assets.calendly.com/assets/external/widget.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationJsonLd),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="font-sans antialiased">
        <MetaPixel pixelId={metaPixelId} />
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          // enableSystem
          disableTransitionOnChange
        >
          {children}
        </ThemeProvider>
        <Analytics />
        <Script
          src="https://assets.calendly.com/assets/external/widget.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
