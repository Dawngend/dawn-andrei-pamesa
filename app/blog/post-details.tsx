import type { PostSummary } from "@/lib/blog";

export function PostMeta({ post }: { post: Pick<PostSummary, "date" | "dateLabel" | "minutes"> }) {
  const { date, dateLabel, minutes } = post;
  return (
    <p className="flex flex-wrap gap-x-4 font-mono text-[0.8125rem] text-muted">
      <time dateTime={date}>{dateLabel}</time>
      <span>{minutes} min read</span>
    </p>
  );
}

export function PostTags({ tags }: { tags: string[] }) {
  if (!tags.length) return null;

  return (
    <ul aria-label="Tags" className="mt-3 flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li key={tag} className="rounded-full border border-line px-3 py-1 font-mono text-xs text-muted">
          {tag}
        </li>
      ))}
    </ul>
  );
}
