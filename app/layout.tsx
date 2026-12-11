import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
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
import ThemeSync from "./ThemeSync";

export const metadata: Metadata = {
  metadataBase: new URL("https://mohdzaheeruddin0525.vercel.app"),
  title: "Mohd Zaheer Uddin | AI Builder & Developer",
  description: "Portfolio of Mohd Zaheer Uddin, a CSIT undergraduate building with AI tools, coding agents, Python, machine learning and web development.",
  openGraph: {
    title: "Mohd Zaheer Uddin | AI Builder & Developer",
    description: "Projects, learning journey, skills, resume, and contact details for Mohd Zaheer Uddin.",
    type: "website",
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
          {children}
        </PortfolioMotionProvider>
        <Analytics />
      </body>
    </html>
  );
}
