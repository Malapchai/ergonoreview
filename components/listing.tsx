import Link from "next/link";
import { getAllPosts, fmtDate, type ContentType } from "@/lib/content";
import { Breadcrumbs } from "./ui";

/** Index page for a content type: title, intro and a list of posts. */
export function Listing({ type, base, title, intro }: { type: ContentType; base: string; title: string; intro: string }) {
  const posts = getAllPosts(type);
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: title }]} />
      <h1 className="er-h1">{title}</h1>
      <p className="er-lead">{intro}</p>
      <ul className="er-section" style={{ display: "grid", gap: "var(--space-4)", listStyle: "none", padding: 0 }}>
        {posts.map((p) => (
          <li key={p.slug} className="er-panel">
            <h2 style={{ font: "600 22px/30px var(--font-serif)", margin: 0 }}>
              <Link href={`${base}/${p.slug}`} style={{ color: "var(--ink)" }}>
                {p.meta.title}
              </Link>
            </h2>
            <p style={{ margin: "var(--space-2) 0 0", color: "var(--ink-secondary)", fontSize: 15, lineHeight: "24px" }}>{p.meta.description}</p>
            <p style={{ margin: "var(--space-2) 0 0", color: "var(--ink-muted)", fontSize: 13, lineHeight: "18px" }}>Updated {fmtDate(p.meta.updatedAt)}</p>
          </li>
        ))}
      </ul>
    </>
  );
}
