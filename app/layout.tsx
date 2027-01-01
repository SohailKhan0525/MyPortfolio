import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "@fontsource-variable/geist";
import "@fontsource-variable/geist-mono";
import "./globals.css";
import "./enhancements.css";
import "./interaction-fixes.css";
import "./mobile-polish.css";
import "./terminal-polish.css";
import "./premium-enhancements.css";
import "./portfolio-craft.css";
import "./portfolio-motion.css";
import ClickSound from "./ClickSound";
import ChromeEffects from "./ChromeEffects";
import PortfolioMotionProvider from "./MotionPreferences";
import SmoothScroll from "./SmoothScroll";
import { DEFAULT_THEME, THEME_COLORS, themeBootstrapScript } from "./theme-preference";
import "./motion-system.css";
import "./scroll-performance.css";
import "./portfolio-refinement.css";
import "./motion-choreography.css";
import "./gsap-redesign.css";
import "./white-studio.css";
import "./theme-polish.css";
import "./meadow.css";
import "./interaction-motion.css";
import "./content-scale.css";
import "./reader-scale.css";
import "./greeting-scale.css";
import PortfolioCursor from "./PortfolioCursor";
import ThemeSync from "./ThemeSync";

const shareTitle = "Mohd Zaheer Uddin | AI Builder & Developer";
const shareDescription = "Explore my Python and machine learning projects, see how I use AI to build software, and try the interactive terminal.";
const shareImage = {
  url: "/zaheer-portfolio-v1.jpg",
  width: 1200,
  height: 630,
  type: "image/jpeg",
  alt: "Mohd Zaheer Uddin’s smiling 3D robot beside the words “I turn ideas into software with AI.”",
};

export const metadata: Metadata = {
  metadataBase: new URL("https://mohdzaheeruddin0525.vercel.app"),
  title: shareTitle,
  description: "Portfolio of Mohd Zaheer Uddin, a CSIT undergraduate building with AI tools, coding agents, Python, machine learning and web development.",
  openGraph: {
    type: "website",
    url: "./",
    siteName: "Mohd Zaheer Uddin",
    title: shareTitle,
    description: shareDescription,
    images: [shareImage],
  },
  twitter: {
    card: "summary_large_image",
    title: shareTitle,
    description: shareDescription,
    images: [shareImage],
  },
  icons: { icon: "/favicon.svg" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: THEME_COLORS.light,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" dir="ltr" data-theme={DEFAULT_THEME} style={{ colorScheme: DEFAULT_THEME }} suppressHydrationWarning>
      <head>
        <script id="portfolio-theme-init" dangerouslySetInnerHTML={{ __html: themeBootstrapScript }} />
      </head>
      <body dir="ltr">
        <ThemeSync />
        <ClickSound />
        <PortfolioMotionProvider>
          <SmoothScroll />
          <ChromeEffects />
          <PortfolioCursor />
          {children}
        </PortfolioMotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
