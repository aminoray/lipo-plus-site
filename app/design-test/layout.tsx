import type { Metadata } from "next";
import "./design-test.css";

export const metadata: Metadata = {
  title: "デザインテスト",
  description: "LIPO PLUSのトップページ案を見比べる、デザインテストページです。",
  robots: { index: false, follow: false },
};

export default function DesignTestLayout({ children }: { children: React.ReactNode }) {
  return <div className="dt-app">{children}</div>;
}
