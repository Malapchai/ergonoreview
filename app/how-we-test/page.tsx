import type { Metadata } from "next";
import { Breadcrumbs, Callout } from "@/components/ui";

export const metadata: Metadata = {
  title: "How we test",
  description: "How ErgonoReview researches, measures and scores ergonomic chairs, and what a 'first look' means.",
  alternates: { canonical: "/how-we-test" },
};

export default function HowWeTest() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "How we test" }]} />
      <h1 className="er-h1">How we test</h1>
      <div className="er-prose">
        <p className="er-lead">We only score a chair after we have sat in it and measured it. Until then, we call the page a first look.</p>

        <h2>1. First look: specs from the source</h2>
        <p>
          We read the maker&apos;s manual, spec sheet, warranty and return terms. Each number on a page comes from one of those
          documents and is listed under Sources. When a maker doesn&apos;t publish a value, or its own sources disagree, we show
          &quot;TODO: verify&quot; instead of guessing.
        </p>

        <h2>2. Hands-on testing</h2>
        <p>Once we have a chair, we:</p>
        <ul>
          <li>measure seat height, seat depth, seat width and armrest range with a tape measure, and show our numbers next to the maker&apos;s</li>
          <li>have testers of different heights and builds use it for at least a full work week</li>
          <li>note assembly time, build quality and anything that squeaks, wobbles or breaks</li>
          <li>take our own photos. We never use maker stock photos as our main image</li>
        </ul>

        <h2>3. Scores</h2>
        <p>
          A tested chair gets an overall score out of 10, built from comfort, adjustability, build quality, value and warranty. Chairs
          we haven&apos;t tested don&apos;t get a score.
        </p>

        <h2>4. Long-term updates</h2>
        <p>We add dated notes at 3, 6 and 12 months: foam flattening, mesh sagging and parts that wear out.</p>

        <Callout tone="medical">
          We describe how chairs fit and adjust. We don&apos;t give medical advice. If you have back pain, see a doctor or
          physiotherapist.
        </Callout>
      </div>
    </>
  );
}
