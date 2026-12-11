import { ArticlePage, articleMetadata, staticParams } from "@/components/article";

export const generateStaticParams = () => staticParams("comparisons");

export async function generateMetadata({ params }: PageProps<"/compare/[slug]">) {
  const { slug } = await params;
  return articleMetadata("comparisons", slug);
}

export default async function Page({ params }: PageProps<"/compare/[slug]">) {
  const { slug } = await params;
  return <ArticlePage type="comparisons" slug={slug} />;
}
