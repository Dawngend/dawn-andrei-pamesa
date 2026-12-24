import "server-only";
import { readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { parse } from "yaml";

const directory = join(process.cwd(), "content", "blog");
const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*(?:\r?\n|$)/;
const dateFormat = new Intl.DateTimeFormat("en-US", {
  year: "numeric",
  month: "short",
  day: "numeric",
  timeZone: "UTC",
});

export type PostSummary = {
  slug: string;
  title: string;
  date: string;
  dateLabel: string;
  excerpt: string;
  tags: string[];
  minutes: number;
};

type Post = PostSummary & { draft: boolean; body: string };

function readPost(file: string): Post {
  const source = readFileSync(join(directory, file), "utf8");
  const header = frontmatter.exec(source);
  if (!header) throw new Error(`Missing frontmatter in ${file}`);

  const data = parse(header[1]);
  if (
    typeof data?.title !== "string" ||
    typeof data.date !== "string" ||
    !/^\d{4}-\d{2}-\d{2}$/.test(data.date) ||
    typeof data.excerpt !== "string" ||
    !Array.isArray(data.tags) ||
    !data.tags.every((tag: unknown) => typeof tag === "string") ||
    typeof data.draft !== "boolean"
  ) {
    throw new Error(`Invalid frontmatter in ${file}`);
  }

  const { title, date, excerpt, tags, draft } = data;
  const body = source.slice(header[0].length).trim();
  return {
    slug: file.slice(0, -3),
    title,
    date,
    dateLabel: dateFormat.format(new Date(date)),
    excerpt,
    tags,
    draft,
    body,
    minutes: Math.max(1, Math.ceil(body.split(/\s+/).length / 200)),
  };
}

export const getPosts = cache(() =>
  readdirSync(directory, { withFileTypes: true })
    .filter((file) => file.isFile() && file.name.endsWith(".md"))
    .map((file) => readPost(file.name))
    .filter((post) => !post.draft || process.env.NODE_ENV === "development")
    .sort((a, b) => b.date.localeCompare(a.date)),
);
