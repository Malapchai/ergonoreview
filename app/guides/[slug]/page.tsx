import { ArticlePage, articleMetadata, staticParams } from "@/components/article";

export const generateStaticParams = () => staticParams("guides");

export async function generateMetadata({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  return articleMetadata("guides", slug);
}

export default async function Page({ params }: PageProps<"/guides/[slug]">) {
  const { slug } = await params;
  return <ArticlePage type="guides" slug={slug} />;
}
