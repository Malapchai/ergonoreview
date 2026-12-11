import type { Metadata } from "next";
import { Listing } from "@/components/listing";

export const metadata: Metadata = { title: "Buying guides", description: "How to choose an ergonomic chair, with picks for specific needs.", alternates: { canonical: "/guides" } };

export default function Page() {
  return <Listing type="guides" base="/guides" title="Buying guides" intro="How to choose an ergonomic chair, with picks for specific needs." />;
}
