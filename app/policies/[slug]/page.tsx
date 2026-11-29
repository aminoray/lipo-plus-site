import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { policies } from "@/lib/support-content";
import { SupportDocument } from "@/components/support-document";

export function generateStaticParams() {
  return policies.map(({ slug }) => ({ slug }));
}
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const page = policies.find((p) => p.slug === slug);
  return {
    title: page?.title ?? "ページが見つかりません",
    description: page?.description,
  };
}
export default async function PolicyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const page = policies.find((p) => p.slug === slug);
  if (!page) notFound();
  return (
    <SupportDocument
      {...page}
      notice="新サイトの正式な方針・販売条件は準備中です。現在の公式ショップの情報を参考として掲載しています。現在のショップをご利用の際は、リンク先の原文をご確認ください。"
    />
  );
}
