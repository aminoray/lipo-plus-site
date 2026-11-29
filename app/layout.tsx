import type { Metadata } from "next";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { LineInvitation } from "@/components/line-invitation";
import { site } from "@/lib/site-content";
import { CommerceProvider } from "@/components/commerce-provider";
import "./globals.css";
import "./pages.css";
import "./about.css";
import "./editorial.css";
import "./support.css";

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
        <CommerceProvider>
          <Header />
          {children}
          <LineInvitation />
          <Footer />
        </CommerceProvider>
      </body>
    </html>
  );
}
