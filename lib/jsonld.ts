import { SITE_NAME, SITE_URL } from "./site";
import { Chair, chairName, bestPrice } from "./chairs";
import type { Frontmatter } from "./content";

const abs = (p: string) => new URL(p, SITE_URL).toString();

export function breadcrumbLd(items: { label: string; href?: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((it, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: it.label,
      ...(it.href ? { item: abs(it.href) } : {}),
    })),
  };
}

/** Product + Review. Only includes a reviewRating when we have actually scored the chair. */
export function reviewLd(chair: Chair, meta: Frontmatter, url: string) {
  const price = bestPrice(chair);
  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: chairName(chair),
    brand: { "@type": "Brand", name: chair.brand },
    ...(price ? { offers: { "@type": "Offer", price: price.amount, priceCurrency: price.currency } } : {}),
    review: {
      "@type": "Review",
      name: meta.title,
      author: { "@type": "Organization", name: meta.author || SITE_NAME },
      datePublished: meta.publishedAt,
      dateModified: meta.updatedAt,
      url: abs(url),
      ...(typeof meta.score === "number"
        ? { reviewRating: { "@type": "Rating", ratingValue: meta.score, bestRating: 10, worstRating: 0 } }
        : {}),
    },
  };
}

export function articleLd(meta: Frontmatter, url: string) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    author: { "@type": "Organization", name: meta.author || SITE_NAME },
    datePublished: meta.publishedAt,
    dateModified: meta.updatedAt,
    mainEntityOfPage: abs(url),
  };
}

export function itemListLd(chairs: Chair[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    itemListElement: chairs.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: chairName(c), url: abs(`/reviews/${c.slug}`) })),
  };
}

export function faqLd(items: { q: string; a: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((it) => ({ "@type": "Question", name: it.q, acceptedAnswer: { "@type": "Answer", text: it.a } })),
  };
}
