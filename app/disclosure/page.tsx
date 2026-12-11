import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/ui";

export const metadata: Metadata = {
  title: "Affiliate disclosure",
  description: "How ErgonoReview makes money, and how that does and doesn't affect our reviews.",
  alternates: { canonical: "/disclosure" },
};

export default function Disclosure() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "Affiliate disclosure" }]} />
      <h1 className="er-h1">Affiliate disclosure</h1>
      <div className="er-prose">
        <p className="er-lead">ErgonoReview is free to read. We may earn a commission when you buy through links on our site.</p>
        <h2>How it works</h2>
        <p>
          Some &quot;Check price&quot; buttons link to stores whose affiliate programs we may join. If you buy through one of those
          links, the store may pay us a small commission. The price you pay stays the same.
        </p>
        <h2>What it doesn&apos;t change</h2>
        <ul>
          <li>Brands can&apos;t pay to be reviewed, included in a guide or given a better score.</li>
          <li>We say who a chair is not for, even when that costs us a sale.</li>
          <li>If a brand sends us a free chair, we say so at the top of the review.</li>
        </ul>
        <h2>Links</h2>
        <p>Shop links are marked as sponsored for search engines and open in a new tab.</p>
      </div>
    </>
  );
}
