import type { ReactNode } from "react";
import Link from "next/link";
import { fmtDate } from "@/lib/content";
import type { Tier } from "@/lib/chairs";

/* Icons: 24px line icons, 1.75 stroke, currentColor (design system: Iconography). */
const PATHS = {
  plus: ["M12 5v14", "M5 12h14"],
  minus: ["M5 12h14"],
  check: ["M5 12.5l4.5 4.5L19 7.5"],
  x: ["M6 6l12 12", "M18 6L6 18"],
  info: ["M12 11v6", "M12 7.5v.01", "M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z"],
  alert: ["M12 9v4", "M12 16.5v.01", "M10.3 4.3L2.6 18a2 2 0 0 0 1.7 3h15.4a2 2 0 0 0 1.7-3L13.7 4.3a2 2 0 0 0-3.4 0z"],
  heart: ["M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"],
  tag: ["M3 12V4h8l9 9-8 8-9-9z", "M7.5 7.5v.01"],
  external: ["M14 4h6v6", "M20 4l-9 9", "M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"],
  ruler: ["M3 17L17 3l4 4L7 21z", "M7 13l2 2", "M10 10l2 2", "M13 7l2 2"],
} as const;
export type IconName = keyof typeof PATHS;

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <svg className={["er-icon", className].filter(Boolean).join(" ")} viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      {PATHS[name].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

export type Tone = "neutral" | "brand" | "accent" | "success" | "danger" | "warning" | "info";
export function Badge({ tone = "neutral", icon, children }: { tone?: Tone; icon?: IconName; children: ReactNode }) {
  return (
    <span className={["er-badge", tone !== "neutral" && `er-badge-${tone}`].filter(Boolean).join(" ")}>
      {icon && <Icon name={icon} />}
      {children}
    </span>
  );
}

const TIER_LABEL: Record<Tier, string> = { premium: "Premium", "upper-mid": "Upper-mid", mid: "Mid", budget: "Budget" };
export function TierBadge({ tier }: { tier: Tier }) {
  return <span className={`er-tier er-tier-${tier}`}>{TIER_LABEL[tier]}</span>;
}

const CALLOUT_ICON: Record<string, IconName> = { info: "info", medical: "heart", warning: "alert", deal: "tag" };
export function Callout({
  tone = "info",
  title,
  children,
}: {
  tone?: "info" | "medical" | "warning" | "deal";
  title?: string;
  children: ReactNode;
}) {
  const t = title ?? (tone === "medical" ? "Not medical advice" : undefined);
  return (
    <aside className={`er-callout er-callout-${tone}`} role="note">
      <span className="er-callout-head">
        <Icon name={CALLOUT_ICON[tone]} />
        {t && <p className="er-callout-title">{t}</p>}
      </span>
      <div className="er-callout-body">{children}</div>
    </aside>
  );
}

/** Required above the first affiliate link on every monetized page. */
export function Disclosure() {
  return (
    <p className="er-disclosure">
      <Icon name="info" />
      <span>
        We may earn a commission when you buy through links on this page, at no extra cost to you. This never affects our
        ratings. <Link href="/disclosure">How we make money</Link>
      </span>
    </p>
  );
}

export function Breadcrumbs({ items }: { items: { label: string; href?: string }[] }) {
  return (
    <nav className="er-crumbs" aria-label="Breadcrumb">
      <ol>
        {items.map((it, i) =>
          i === items.length - 1 || !it.href ? (
            <li key={it.label}>
              <span aria-current="page">{it.label}</span>
            </li>
          ) : (
            <li key={it.label}>
              <Link href={it.href}>{it.label}</Link>
            </li>
          ),
        )}
      </ol>
    </nav>
  );
}

const band = (s: number) => (s >= 8 ? "er-high" : s >= 6 ? "er-mid" : "er-low");
export function ScoreBadge({ score, size = "md" }: { score: number; size?: "md" | "sm" }) {
  const px = size === "sm" ? 48 : 80;
  const sw = size === "sm" ? 4 : 6;
  const r = (px - sw) / 2;
  const c = 2 * Math.PI * r;
  return (
    <div className={`er-score${size === "sm" ? " er-score-sm" : ""}`} style={{ width: px, height: px }} role="img" aria-label={`Score ${score.toFixed(1)} out of 10`}>
      <svg width={px} height={px} viewBox={`0 0 ${px} ${px}`} aria-hidden="true">
        <circle className="er-score-track" cx={px / 2} cy={px / 2} r={r} strokeWidth={sw} />
        <circle className={`er-score-fill ${band(score)}`} cx={px / 2} cy={px / 2} r={r} strokeWidth={sw} strokeDasharray={c} strokeDashoffset={c * (1 - score / 10)} />
      </svg>
      <span aria-hidden="true">
        <span className="er-score-num">{score.toFixed(1)}</span>
        {size === "md" && <span className="er-score-of">/ 10</span>}
      </span>
    </div>
  );
}

export function fmtMoney(amount: number | null | undefined, currency = "USD") {
  if (amount === null || amount === undefined) return null;
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(amount);
}

export function PriceTag({ amount, currency = "USD", store, checkedAt }: { amount: number | null; currency?: string; store?: string; checkedAt?: string }) {
  return (
    <div className="er-price">
      <span className="er-price-amount">{fmtMoney(amount, currency) ?? "Check price"}</span>
      <span className="er-price-meta">
        {store ? `at ${store} · ` : ""}
        {checkedAt ? `checked ${fmtDate(checkedAt)}` : "date not checked"}
      </span>
    </div>
  );
}

export function ProsCons({ pros, cons }: { pros: string[]; cons: string[] }) {
  const col = (kind: "pros" | "cons", title: string, items: string[], icon: IconName) => (
    <div className={`er-pc er-pc-${kind}`}>
      <h3>
        <Icon name={icon} />
        {title}
      </h3>
      <ul>
        {items.map((t) => (
          <li key={t}>
            <Icon name={icon} />
            <span>{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
  return (
    <div className="er-proscons er-wide">
      {col("pros", "Pros", pros, "plus")}
      {col("cons", "Cons", cons, "minus")}
    </div>
  );
}

export function FAQ({ items }: { items: { q: string; a: string }[] }) {
  return (
    <div className="er-faq">
      {items.map((it, i) => (
        <details key={it.q} open={i === 0}>
          <summary>
            <span>{it.q}</span>
            <Icon name="plus" />
          </summary>
          <p className="er-faq-a">{it.a}</p>
        </details>
      ))}
    </div>
  );
}

export function AuthorByline({
  author,
  authorHref,
  testedFor,
  updatedAt,
  health,
  reviewedBy,
}: {
  author: string;
  authorHref?: string;
  testedFor?: string | null;
  updatedAt?: string;
  health?: boolean;
  reviewedBy?: string | null;
}) {
  const initials = author
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <div className="er-byline">
      <span className="er-avatar" aria-hidden="true">
        {initials}
      </span>
      <div>
        <div>
          By <strong>{authorHref ? <Link href={authorHref}>{author}</Link> : author}</strong>
        </div>
        <div className="er-byline-meta">
          <span>{testedFor ? `Tested for ${testedFor}` : "Hands-on testing in progress"}</span>
          {updatedAt && <span>Updated {fmtDate(updatedAt)}</span>}
          {health && (reviewedBy ? <span>Reviewed by {reviewedBy}</span> : <span className="er-byline-pending">Expert review pending</span>)}
        </div>
      </div>
    </div>
  );
}

/** Structured data. `<` is escaped so the JSON cannot close the script tag. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }} />;
}
