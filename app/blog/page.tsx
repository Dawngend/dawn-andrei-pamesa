import type { Metadata } from "next";
import { getPosts } from "@/lib/blog";
import PostList from "./post-list";

export function generateMetadata(): Metadata {
  return {
    title: "Notes from the work | Dawn Andrei Pamesa",
    description: "Notes on machine learning, data, and the systems behind the work.",
    robots: { index: getPosts().some(({ draft }) => !draft), follow: true },
  };
}

export default function BlogPage() {
  const posts = getPosts().map(({ slug, title, date, dateLabel, excerpt, tags, minutes }) => ({
    slug, title, date, dateLabel, excerpt, tags, minutes,
  }));

  return (
    <>
      <header className="graph-paper border-b border-line py-14 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <h1 className="font-mono text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
            Notes from the work
          </h1>
        </div>
      </header>
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-8 sm:py-14">
        <PostList posts={posts} />
      </div>
    </>
  );
}
