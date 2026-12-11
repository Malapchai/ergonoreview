import type { Metadata } from "next";
import { Listing } from "@/components/listing";

export const metadata: Metadata = { title: "Chair reviews", description: "Spec-based first looks and hands-on reviews of ergonomic office chairs. Every review says who the chair is not for.", alternates: { canonical: "/reviews" } };

export default function Page() {
  return <Listing type="reviews" base="/reviews" title="Chair reviews" intro="Spec-based first looks and hands-on reviews of ergonomic office chairs. Every review says who the chair is not for." />;
}
