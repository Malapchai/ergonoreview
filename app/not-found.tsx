import Link from "next/link";

export default function NotFound() {
  return (
    <div className="er-prose" style={{ marginTop: "var(--space-12)" }}>
      <h1 className="er-h1">Page not found</h1>
      <p>We couldn&apos;t find that page. Try the <Link href="/reviews">reviews</Link> or <Link href="/chairs">all chairs</Link>.</p>
    </div>
  );
}
