import type { Metadata } from "next";
import { Listing } from "@/components/listing";

export const metadata: Metadata = { title: "Chair comparisons", description: "Head-to-head comparisons that end with a clear pick for each kind of buyer.", alternates: { canonical: "/compare" } };

export default function Page() {
  return <Listing type="comparisons" base="/compare" title="Chair comparisons" intro="Head-to-head comparisons that end with a clear pick for each kind of buyer." />;
}
