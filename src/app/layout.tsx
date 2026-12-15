import type { Metadata } from "next";
import { Caveat, Manrope, Sora } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { InitialLoader } from "@/components/motion/InitialLoader";
import { CustomCursor } from "@/components/motion/CustomCursor";
import { PageTransitionProvider } from "@/components/motion/PageTransitionProvider";
import { SITE_CONFIG } from "@/data/site";

const sora = Sora({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
});

const manrope = Manrope({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["600", "700"],
  variable: "--font-accent",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "VYOM TECHNOLOGIEZ | Imagine Beyond Limits.",
    template: "%s | VYOM TECHNOLOGIEZ",
  },
  description:
    "VYOM TECHNOLOGIEZ is a technology-driven company in Coimbatore, Tamil Nadu, India specializing in website development, web applications, mobile apps, AI solutions, AI agents, custom software, and 3D printing.",
  keywords: [
    "Software Development Company in Coimbatore",
    "Website Development in Coimbatore",
    "Web Application Development",
    "Mobile App Development",
    "AI Solutions and AI Automation",
    "Custom Software Development",
    "VYOM TECHNOLOGIEZ",
    "3D Printing Coimbatore",
  ],
  openGraph: {
    title: "VYOM TECHNOLOGIEZ | Imagine Beyond Limits.",
    description:
      "Transforming ideas into intelligent digital experiences through innovative technology, creative development, and AI-powered solutions.",
    type: "website",
    locale: "en_IN",
    siteName: "VYOM TECHNOLOGIEZ",
  },
  twitter: {
    card: "summary_large_image",
    title: "VYOM TECHNOLOGIEZ | Imagine Beyond Limits.",
    description:
      "Website development, web & mobile applications, AI solutions, intelligent agents, and product innovation from Coimbatore, India.",
  },
};

const THEME_INIT_SCRIPT = `
(function() {
  try {
    var saved = localStorage.getItem('vyom-theme');
    var theme = (saved === 'light' || saved === 'dark') ? saved : 'dark';
    var root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
      root.style.colorScheme = 'dark';
    } else {
      root.classList.remove('dark');
      root.style.colorScheme = 'light';
    }
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const organizationSchema = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_CONFIG.name,
    slogan: SITE_CONFIG.tagline,
    description: SITE_CONFIG.aboutSummary,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Coimbatore",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
  };

  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${sora.variable} ${manrope.variable} ${caveat.variable} h-full antialiased`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationSchema),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col selection:bg-[#C8792C] selection:text-white">
        <ThemeProvider>
          <InitialLoader />
          <PageTransitionProvider />
          <CustomCursor />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
