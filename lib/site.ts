// TODO: set the real domain before launch.
export const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";
export const SITE_NAME = "ErgonoReview";
export const SITE_TAGLINE = "Independent ergonomic chair reviews. We tell you who a chair is not for.";

/** Placeholder author until the real reviewer's name is set. */
export const DEFAULT_AUTHOR = { name: "ErgonoReview team", href: "/about" };

export const NAV = [
  { label: "Reviews", href: "/reviews" },
  { label: "Compare", href: "/compare" },
  { label: "Buying guides", href: "/guides" },
  { label: "All chairs", href: "/chairs" },
  { label: "How we test", href: "/how-we-test" },
];
