import Link from "next/link";
import { getChair, chairName, bestPrice, primaryLink, specRows } from "@/lib/chairs";
import { fmtDate } from "@/lib/content";
import { Badge, Icon, ScoreBadge, TierBadge, fmtMoney } from "./ui";

/** Value cell: gaps show "—" with a TODO flag, never a guess. */
function Cell({ v }: { v: string | null }) {
  if (v === null) {
    return (
      <span className="er-null">
        —<span className="er-todo">TODO: verify</span>
      </span>
    );
  }
  return <span className={/\d/.test(v) ? "er-num" : undefined}>{v}</span>;
}

/** The only way to link to a shop. Link comes from data/chairs/<slug>.json. */
export function AffiliateButton({ chair, block }: { chair: string; block?: boolean }) {
  const c = getChair(chair);
  const link = primaryLink(c);
  if (!link) {
    return (
      <span className="er-aff-unavailable">
        <Icon name="alert" />
        Currently unavailable
      </span>
    );
  }
  const store = link.store ?? c.brand;
  const oos = link.status === "out-of-stock";
  return (
    <span className="er-aff">
      <a
        className={["er-btn", oos ? "er-btn-secondary" : "er-btn-primary", block && "er-btn-block"].filter(Boolean).join(" ")}
        href={link.url}
        target="_blank"
        rel="sponsored nofollow noopener"
      >
        {oos ? `Out of stock at ${store}` : `Check price at ${store}`}
        <Icon name="external" />
        <span className="er-visually-hidden"> (opens in a new tab)</span>
      </a>
    </span>
  );
}

export function PriceFor({ chair }: { chair: string }) {
  const c = getChair(chair);
  const p = bestPrice(c) ?? c.prices[0];
  return (
    <div className="er-price">
      <span className="er-price-amount">{fmtMoney(p?.amount, p?.currency) ?? "Price not checked yet"}</span>
      <span className="er-price-meta">
        {p?.amount != null ? `at ${p.store} · checked ${fmtDate(p.checkedAt)}` : "We will add a dated price once we have checked it"}
      </span>
    </div>
  );
}

export function ChairCard({
  chair,
  award,
  score,
  specs = ["Seat height", "Lumbar support", "Max user weight"],
}: {
  chair: string;
  award?: string;
  score?: number | null;
  specs?: string[];
}) {
  const c = getChair(chair);
  const rows = specRows(c).filter((r) => specs.includes(r.label));
  const price = bestPrice(c);
  const photo = c.images[0];
  return (
    <article className="er-card">
      <div className="er-card-photo">
        {/* eslint-disable-next-line @next/next/no-img-element -- own photos, sizes set by CSS */}
        {photo ? <img src={photo.src} alt={photo.alt} /> : "Our photo goes here"}
      </div>
      {award && (
        <span className="er-card-award">
          <Badge tone="accent">{award}</Badge>
        </span>
      )}
      <div className="er-card-body">
        <div className="er-card-top">
          <div>
            <p className="er-card-brand">{c.brand}</p>
            <h3 className="er-card-name">
              <Link href={`/reviews/${c.slug}`}>{chairName(c)}</Link>
            </h3>
          </div>
          {typeof score === "number" && <ScoreBadge score={score} size="sm" />}
        </div>
        <div className="er-row" style={{ gap: "var(--space-2)" }}>
          <TierBadge tier={c.tier} />
          {c.measured ? (
            <Badge tone="brand" icon="ruler">
              Tested by us
            </Badge>
          ) : (
            <Badge>Picked on specs</Badge>
          )}
        </div>
        <ul className="er-card-specs">
          {rows.map((r) => (
            <li key={r.label}>
              {r.label}: {r.claimed ? <b>{r.claimed}</b> : <span className="er-todo">TODO: verify</span>}
            </li>
          ))}
        </ul>
        <div className="er-card-foot">
          <span className="er-card-price">{fmtMoney(price?.amount, price?.currency) ?? "Price TBC"}</span>
          <span className="er-card-tested">{price ? `checked ${fmtDate(price.checkedAt)}` : ""}</span>
        </div>
      </div>
    </article>
  );
}

export function SpecTable({ chair, showMeasured, caption }: { chair: string; showMeasured?: boolean; caption?: string }) {
  const c = getChair(chair);
  return (
    <div className="er-table-wrap er-wide">
      <table className="er-table">
        <caption>{caption ?? `${chairName(c)} specs`}</caption>
        <thead>
          <tr>
            <th scope="col">Spec</th>
            <th scope="col">Maker&apos;s claim</th>
            {showMeasured && <th scope="col">We measured</th>}
          </tr>
        </thead>
        <tbody>
          {specRows(c).map((r) => (
            <tr key={r.label}>
              <th scope="row">{r.label}</th>
              <td>
                <Cell v={r.claimed} />
              </td>
              {showMeasured && (
                <td>{c.measured ? <Cell v={r.measured} /> : <span className="er-null">Not tested yet</span>}</td>
              )}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function CompareTable({ chairs, caption }: { chairs: string[]; caption?: string }) {
  const list = chairs.map(getChair);
  const rowsPer = list.map(specRows);
  const prices = list.map((c) => bestPrice(c));
  const rows = [
    { label: "Price", values: prices.map((p) => (p ? `${fmtMoney(p.amount, p.currency)} (${fmtDate(p.checkedAt)})` : null)) },
    ...rowsPer[0].map((r, i) => ({ label: r.label, values: rowsPer.map((rs) => rs[i].claimed) })),
  ];
  return (
    <div className="er-table-wrap er-wide">
      <table className="er-table">
        <caption>{caption ?? "Side-by-side specs"}</caption>
        <thead>
          <tr>
            <th scope="col">Spec</th>
            {list.map((c) => (
              <th scope="col" key={c.slug}>
                {chairName(c)}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r) => {
            const known = r.values.filter((v) => v !== null);
            const differs = known.length === r.values.length && new Set(known).size > 1;
            return (
              <tr key={r.label} className={differs ? "er-diff" : undefined}>
                <th scope="row">
                  {r.label}
                  {differs && <span className="er-diff-mark">differs</span>}
                </th>
                {r.values.map((v, i) => (
                  <td key={i}>
                    <Cell v={v} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/** Top-of-review verdict. Shows a score only once the chair has been tested and scored. */
export function VerdictBox({
  chair,
  verdict,
  buyIf,
  skipIf,
  score,
}: {
  chair: string;
  verdict: string;
  buyIf: string;
  skipIf: string;
  score?: number | null;
}) {
  return (
    <section className="er-verdict er-wide" aria-label="Our verdict">
      <div className="er-verdict-head">
        {typeof score === "number" ? (
          <ScoreBadge score={score} />
        ) : (
          <Badge tone="warning">Not scored yet</Badge>
        )}
        <div>
          <p className="er-verdict-kicker">{typeof score === "number" ? "Our verdict" : "First look, based on specs"}</p>
          <p className="er-verdict-text">{verdict}</p>
        </div>
      </div>
      <div className="er-verdict-body">
        <div className="er-verdict-buy">
          <h3>
            <Icon name="check" />
            Consider it if
          </h3>
          <p>{buyIf}</p>
        </div>
        <div className="er-verdict-skip">
          <h3>
            <Icon name="x" />
            Skip it if
          </h3>
          <p>{skipIf}</p>
        </div>
      </div>
      <div className="er-verdict-foot">
        <AffiliateButton chair={chair} />
        <PriceFor chair={chair} />
      </div>
    </section>
  );
}

export function PicksTable({ picks, caption }: { picks: { award: string; chair: string; why: string }[]; caption?: string }) {
  return (
    <div className="er-table-wrap er-picks er-wide">
      <table className="er-table">
        <caption>{caption ?? "Our picks at a glance"}</caption>
        <thead>
          <tr>
            <th scope="col">Award</th>
            <th scope="col">Chair</th>
            <th scope="col">Price</th>
            <th scope="col">Why</th>
          </tr>
        </thead>
        <tbody>
          {picks.map((p) => {
            const c = getChair(p.chair);
            const price = bestPrice(c);
            return (
              <tr key={p.chair}>
                <td>
                  <span className="er-award">{p.award}</span>
                </td>
                <th scope="row">
                  <Link href={`/reviews/${c.slug}`}>{chairName(c)}</Link>
                </th>
                <td>
                  {price ? (
                    <>
                      <span className="er-num">{fmtMoney(price.amount, price.currency)}</span>
                      <div className="er-null" style={{ fontSize: 13 }}>
                        checked {fmtDate(price.checkedAt)}
                      </div>
                    </>
                  ) : (
                    <Cell v={null} />
                  )}
                </td>
                <td>{p.why}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
