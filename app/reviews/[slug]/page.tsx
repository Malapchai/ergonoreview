import { ArticlePage, articleMetadata, staticParams } from "@/components/article";

export const generateStaticParams = () => staticParams("reviews");

export async function generateMetadata({ params }: PageProps<"/reviews/[slug]">) {
  const { slug } = await params;
  return articleMetadata("reviews", slug);
}

export default async function Page({ params }: PageProps<"/reviews/[slug]">) {
  const { slug } = await params;
  return <ArticlePage type="reviews" slug={slug} />;
}
