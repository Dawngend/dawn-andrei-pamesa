"use client";

import Link from "next/link";
import { useState } from "react";
import type { PostSummary } from "@/lib/blog";
import { PostMeta, PostTags } from "./post-details";

const pill = "min-h-11 cursor-pointer rounded-full border border-line-strong px-4 font-mono text-[0.8125rem] text-muted hover:border-accent hover:text-accent focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent aria-pressed:border-accent aria-pressed:bg-accent-soft aria-pressed:text-accent";

export default function PostList({ posts }: { posts: PostSummary[] }) {
  const [search, setSearch] = useState("");
  const [topic, setTopic] = useState<string | null>(null);
  const topics = [...new Set(posts.flatMap(({ tags }) => tags))].sort((a, b) => a.localeCompare(b));
  const query = search.trim().toLowerCase();
  const matches = posts.filter((post) =>
    (!topic || post.tags.includes(topic)) &&
    (!query || [post.title, post.excerpt, ...post.tags].some((text) => text.toLowerCase().includes(query))),
  );

  return (
    <div className="max-w-3xl">
      <div className="max-w-md">
        <label htmlFor="post-search" className="block font-mono text-sm font-semibold text-ink">
          Search posts
        </label>
        <input
          id="post-search"
          type="search"
          value={search}
          onChange={(event) => setSearch(event.target.value)}
          className="mt-2 block min-h-11 w-full border border-line-strong bg-surface px-3 text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        />
      </div>
      {topics.length > 0 && (
        <fieldset className="mt-6 flex flex-wrap gap-2">
          <legend className="mb-2 font-mono text-sm font-semibold text-ink">Topics</legend>
          <button type="button" className={pill} aria-pressed={topic === null} onClick={() => setTopic(null)}>
            All topics
          </button>
          {topics.map((tag) => (
            <button key={tag} type="button" className={pill} aria-pressed={topic === tag} onClick={() => setTopic(tag)}>
              {tag}
            </button>
          ))}
        </fieldset>
      )}
      <div className="mt-8">
        {matches.length === 0 ? (
          <p role="status" className="text-muted">
            {posts.length ? "No posts match your filters." : "There are no posts yet."}
          </p>
        ) : (
          <ul className="divide-y divide-line border-y border-line">
            {matches.map((post) => (
              <li key={post.slug} className="py-6">
                <PostMeta post={post} />
                <h2 className="mt-2 font-mono text-xl font-semibold tracking-tight text-ink sm:text-[1.375rem]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
                  >
                    {post.title}
                  </Link>
                </h2>
                <p className="mt-2 leading-relaxed text-muted">{post.excerpt}</p>
                <PostTags tags={post.tags} />
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}
