import Link from "next/link";
import { ChairCard } from "@/components/chair";
import { Callout } from "@/components/ui";
import { getAllChairs } from "@/lib/chairs";
import { getAllPosts } from "@/lib/content";

export default function Home() {
  const chairs = getAllChairs();
  const comparison = getAllPosts("comparisons")[0];
  const guide = getAllPosts("guides")[0];
  return (
    <>
      <section className="er-section" style={{ marginTop: "var(--space-8)" }}>
        <p className="er-kicker">Independent chair reviews</p>
        <h1 className="er-display" style={{ maxWidth: "20ch", marginTop: "var(--space-3)" }}>
          Measured, honest ergonomic chair reviews
        </h1>
        <p className="er-lead" style={{ marginTop: "var(--space-4)" }}>
          We read the manuals, check the specs and then sit in the chairs. Every review tells you who a chair is <em>not</em> for,
          and every number links to where it came from.
        </p>
        <div className="er-row" style={{ marginTop: "var(--space-6)" }}>
          <Link className="er-btn er-btn-primary" href="/reviews">
            Read the reviews
          </Link>
          <Link className="er-btn er-btn-secondary" href="/how-we-test">
            How we test
          </Link>
        </div>
      </section>

      <section className="er-section">
        <h2 className="er-h2">The chairs</h2>
        <div className="er-grid">
          {chairs.map((c) => (
            <ChairCard key={c.slug} chair={c.slug} />
          ))}
        </div>
      </section>

      <section className="er-section er-grid">
        {comparison && (
          <div className="er-panel">
            <p className="er-kicker">Compare</p>
            <h2 style={{ font: "600 22px/30px var(--font-serif)", margin: "var(--space-2) 0" }}>
              <Link href={`/compare/${comparison.slug}`} style={{ color: "var(--ink)" }}>
                {comparison.meta.title}
              </Link>
            </h2>
            <p style={{ margin: 0, color: "var(--ink-secondary)", fontSize: 15, lineHeight: "24px" }}>{comparison.meta.description}</p>
          </div>
        )}
        {guide && (
          <div className="er-panel">
            <p className="er-kicker">Buying guide</p>
            <h2 style={{ font: "600 22px/30px var(--font-serif)", margin: "var(--space-2) 0" }}>
              <Link href={`/guides/${guide.slug}`} style={{ color: "var(--ink)" }}>
                {guide.meta.title}
              </Link>
            </h2>
            <p style={{ margin: 0, color: "var(--ink-secondary)", fontSize: 15, lineHeight: "24px" }}>{guide.meta.description}</p>
          </div>
        )}
      </section>

      <section className="er-section" style={{ maxWidth: "var(--width-prose)" }}>
        <Callout tone="info" title="Where we are now">
          These are spec-based first looks. We haven&apos;t tested the chairs in person yet, so they have no scores. Measurements,
          photos and scores will be added once we have.
        </Callout>
      </section>
    </>
  );
}
