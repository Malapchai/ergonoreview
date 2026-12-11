import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ContentType = "reviews" | "comparisons" | "guides";

export interface Frontmatter {
  title: string;
  description: string;
  type: "review" | "comparison" | "guide";
  chair?: string;
  chairs?: string[];
  picks?: string[];
  keyword?: string;
  score?: number | null;
  status?: string;
  author: string;
  testedFor?: string | null;
  testedInPerson?: string[];
  reviewedBy?: string | null;
  health?: boolean;
  publishedAt: string;
  updatedAt: string;
  faq?: { q: string; a: string }[];
}

export interface Post {
  slug: string;
  meta: Frontmatter;
  body: string;
}

const ROOT = path.join(process.cwd(), "content");

export function getAllPosts(type: ContentType): Post[] {
  const dir = path.join(ROOT, type);
  if (!fs.existsSync(dir)) return [];
  return fs
    .readdirSync(dir)
    .filter((f) => f.endsWith(".mdx"))
    .map((f) => getPost(type, f.replace(/\.mdx$/, "")))
    .sort((a, b) => b.meta.updatedAt.localeCompare(a.meta.updatedAt));
}

export function getPost(type: ContentType, slug: string): Post {
  const file = path.join(ROOT, type, `${slug}.mdx`);
  if (!fs.existsSync(file)) throw new Error(`Missing content file: content/${type}/${slug}.mdx`);
  const { data, content } = matter(fs.readFileSync(file, "utf8"));
  return { slug, meta: data as Frontmatter, body: content };
}

export function postExists(type: ContentType, slug: string) {
  return fs.existsSync(path.join(ROOT, type, `${slug}.mdx`));
}

export function fmtDate(d: string | null | undefined) {
  if (!d) return "";
  const dt = new Date(`${d}T00:00:00Z`);
  return isNaN(dt.getTime()) ? d : dt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
