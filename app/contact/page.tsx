import type { Metadata } from "next";
import Link from "@/components/transition-link";
import { PageHeading } from "@/components/page-heading";
import { ContactForm } from "@/components/contact-form";

export const metadata: Metadata = { title: "お問い合わせ" };
export default function Contact() {
  return (
    <main id="main" className="inner-page section-shell">
      <PageHeading
        label="CONTACT"
        title="お問い合わせ"
        description="商品やお買い物について、気になることをお聞かせください。"
      />
      <div className="contact-layout">
        <aside>
          <span className="eyebrow">HOW CAN WE HELP?</span>
          <h2>
            お困りのことは
            <br />
            ありませんか。
          </h2>
          <p>よくあるご質問やお買い物ガイドもご覧ください。</p>
          <Link className="text-link" href="/#faq">
            よくあるご質問
          </Link>
          <Link className="text-link" href="/guide/">
            お買い物ガイド
          </Link>
        </aside>
        <ContactForm />
      </div>
    </main>
  );
}
