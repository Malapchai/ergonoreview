import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import { AffiliateButton, ChairCard, CompareTable, PicksTable, PriceFor, SpecTable, VerdictBox } from "./chair";
import { Badge, Callout, FAQ, ProsCons, TierBadge } from "./ui";

/** Components content authors may use in MDX. Shop links only through AffiliateButton. */
const components = {
  AffiliateButton,
  ChairCard,
  CompareTable,
  PicksTable,
  PriceFor,
  SpecTable,
  VerdictBox,
  Badge,
  Callout,
  FAQ,
  ProsCons,
  TierBadge,
};

export async function MDXContent({ source }: { source: string }) {
  const { default: Content } = await evaluate(source, { ...runtime, development: false });
  return (
    <div className="er-prose">
      <Content components={components} />
    </div>
  );
}
