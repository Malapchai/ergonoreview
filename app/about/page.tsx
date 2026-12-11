import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs, Callout } from "@/components/ui";

export const metadata: Metadata = {
  title: "About us",
  description: "Who runs ErgonoReview, and why we review ergonomic chairs.",
  alternates: { canonical: "/about" },
};

export default function About() {
  return (
    <>
      <Breadcrumbs items={[{ label: "Home", href: "/" }, { label: "About us" }]} />
      <h1 className="er-h1">About ErgonoReview</h1>
      <div className="er-prose">
        <p className="er-lead">
          ErgonoReview is an independent review site for ergonomic office chairs. We want to help you find a chair that fits your
          body and budget, and to be clear about which chairs won&apos;t.
        </p>
        <h2>What we promise</h2>
        <ul>
          <li>Every number has a source, and every gap is marked.</li>
          <li>We say who a chair is not for.</li>
          <li>We only score chairs we have tested in person (<Link href="/how-we-test">how we test</Link>).</li>
          <li>We tell you how we make money (<Link href="/disclosure">affiliate disclosure</Link>).</li>
        </ul>
        <h2>The team</h2>
        <Callout tone="warning" title="To be added">
          TODO: add the reviewers&apos; names, photos and backgrounds here. A named author with relevant experience is one of the
          strongest trust signals for readers and search engines.
        </Callout>
      </div>
    </>
  );
}
