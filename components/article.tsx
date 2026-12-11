import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getChair } from "@/lib/chairs";
import { getAllPosts, getPost, postExists, type ContentType } from "@/lib/content";
import { articleLd, breadcrumbLd, faqLd, itemListLd, reviewLd } from "@/lib/jsonld";
import { DEFAULT_AUTHOR } from "@/lib/site";
import { MDXContent } from "./mdx";
import { AuthorByline, Badge, Breadcrumbs, Callout, Disclosure, FAQ, JsonLd } from "./ui";

const BASE: Record<ContentType, { href: string; label: string }> = {
  reviews: { href: "/reviews", label: "Reviews" },
  comparisons: { href: "/compare", label: "Compare" },
  guides: { href: "/guides", label: "Buying guides" },
};

export const staticParams = (type: ContentType) => getAllPosts(type).map((p) => ({ slug: p.slug }));

export function articleMetadata(type: ContentType, slug: string): Metadata {
  if (!postExists(type, slug)) return {};
  const { meta } = getPost(type, slug);
  const url = `${BASE[type].href}/${slug}`;
  return {
    title: meta.title,
    description: meta.description,
    alternates: { canonical: url },
    openGraph: { title: meta.title, description: meta.description, type: "article", url },
  };
}

/** Shared page for reviews, comparisons and guides (design-system page recipes). */
export async function ArticlePage({ type, slug }: { type: ContentType; slug: string }) {
  if (!postExists(type, slug)) notFound();
  const { meta, body } = getPost(type, slug);
  const url = `${BASE[type].href}/${slug}`;
  const crumbs = [{ label: "Home", href: "/" }, BASE[type], { label: meta.title }];

  const ld: object[] = [breadcrumbLd(crumbs)];
  if (type === "reviews" && meta.chair) ld.push(reviewLd(getChair(meta.chair), meta, url));
  else ld.push(articleLd(meta, url));
  if (type === "guides" && meta.picks) ld.push(itemListLd(meta.picks.map(getChair)));
  if (meta.faq?.length) ld.push(faqLd(meta.faq));

  return (
    <article>
      {ld.map((d, i) => (
        <JsonLd key={i} data={d} />
      ))}
      <Breadcrumbs items={crumbs} />
      {meta.status === "first-look" && (
        <div style={{ marginTop: "var(--space-4)" }}>
          <Badge tone="warning" icon="ruler">
            First look: hands-on testing in progress
          </Badge>
        </div>
      )}
      <h1 className="er-h1">{meta.title}</h1>
      <div className="er-stack" style={{ maxWidth: "var(--width-prose)" }}>
        <AuthorByline
          author={meta.author || DEFAULT_AUTHOR.name}
          authorHref={DEFAULT_AUTHOR.href}
          testedFor={meta.testedFor}
          updatedAt={meta.updatedAt}
          health={meta.health}
          reviewedBy={meta.reviewedBy}
        />
        <Disclosure />
      </div>
      <div style={{ marginTop: "var(--space-8)" }}>
        <MDXContent source={body} />
      </div>
      <div className="er-prose" style={{ marginTop: "var(--space-10)" }}>
        {meta.faq?.length ? (
          <>
            <h2>Frequently asked questions</h2>
            <FAQ items={meta.faq} />
          </>
        ) : null}
        {meta.health && (
          <Callout tone="medical">
            This page describes chair features and published specs. It is not medical advice. If you have back pain, see a doctor
            or physiotherapist.
          </Callout>
        )}
      </div>
    </article>
  );
}
