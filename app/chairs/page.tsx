import type { Metadata } from "next";
import { ChairCard, CompareTable } from "@/components/chair";
import { Breadcrumbs, Disclosure } from "@/components/ui";
import { getAllChairs } from "@/lib/chairs";

export const metadata: Metadata = {
  title: "All chairs",
  description: "Every chair we cover, with its published specs side by side.",
  alternates: { canonical: "/chairs" },
};

export default function ChairsPage() {
  const chairs = getAllChairs();
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "All chairs" }]} />
      <h1 className="er-h1">All chairs</h1>
      <p className="er-lead">Every chair we cover. Specs come from each maker&apos;s documents; gaps are marked until we measure them ourselves.</p>
      <div style={{ maxWidth: "var(--width-prose)", marginTop: "var(--space-6)" }}>
        <Disclosure />
      </div>
      <div className="er-grid er-section">
        {chairs.map((c) => (
          <ChairCard key={c.slug} chair={c.slug} specs={["Seat height", "Seat depth", "Max user weight", "Warranty"]} />
        ))}
      </div>
      <section className="er-section">
        <h2 className="er-h2">Specs side by side</h2>
        <CompareTable chairs={chairs.map((c) => c.slug)} />
      </section>
    </>
  );
}
