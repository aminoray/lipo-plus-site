import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LineInvitation } from "@/components/line-invitation";
import { site } from "@/lib/site-content";
import { CommerceProvider } from "@/components/commerce-provider";
import { PageTransitionProvider } from "@/components/motion/page-transition";
import { MotionEffects } from "@/components/motion/motion-effects";
import { ReadingProgress } from "@/components/motion/reading-progress";
import { SiteDesign } from "@/components/site-design";
import { MainSiteOnly } from "@/components/main-site-only";
import "./globals.css";
import "./pages.css";
import "./about.css";
import "./editorial.css";
import "./support.css";
import "./product-detail.css";
import "./home-updates.css";
import "./motion.css";
import "./design-d.css";

export const metadata: Metadata = {
  title: {
    default: "LIPO PLUS｜続けたくなる、ビタミンC。",
    template: "%s｜LIPO PLUS",
  },
  description: site.description,
  robots: { index: false, follow: false },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ja">
      <body>
        <a className="skip-link" href="#main">
          本文へスキップ
        </a>
        <PageTransitionProvider>
          <CommerceProvider>
            <SiteDesign>
              <MainSiteOnly>
                <ReadingProgress />
                <MotionEffects />
                <Header />
              </MainSiteOnly>
              {children}
              <MainSiteOnly>
                <LineInvitation />
                <Footer />
              </MainSiteOnly>
            </SiteDesign>
          </CommerceProvider>
        </PageTransitionProvider>
      </body>
    </html>
  );
}
