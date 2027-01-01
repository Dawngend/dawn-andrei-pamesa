import type { Metadata } from "next";
import MarkdownIt from "markdown-it";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPosts } from "@/lib/blog";
import { PostMeta, PostTags } from "../post-details";
import styles from "./post.module.css";

export const dynamicParams = false;

const markdown = new MarkdownIt({ html: false });
markdown.renderer.rules.table_open = () =>
  '<div class="table-scroll" role="region" aria-label="Table" tabindex="0"><table>\n';
markdown.renderer.rules.table_close = () => "</table></div>\n";

export function generateStaticParams() {
  return getPosts().map(({ slug }) => ({ slug }));
}

async function getPost(params: PageProps<"/blog/[slug]">["params"]) {
  const { slug } = await params;
  const post = getPosts().find((post) => post.slug === slug);
  if (!post) notFound();
  return post;
}

export async function generateMetadata({ params }: PageProps<"/blog/[slug]">): Promise<Metadata> {
  const post = await getPost(params);
  const { title, excerpt: description } = post;
  const alternates = { canonical: `/blog/${post.slug}` };
  return {
    title: `${title} | Dawn Andrei Pamesa`,
    description,
    alternates,
    // A page's own openGraph replaces the one in the layout, so the image has to be named again.
    openGraph: { url: alternates.canonical, title, description, type: "website", images: "/opengraph-image" },
    twitter: { card: "summary_large_image", title, description, images: "/opengraph-image" },
  };
}

export default async function BlogPostPage({ params }: PageProps<"/blog/[slug]">) {
  const post = await getPost(params);

  return (
    <article>
      <header className="graph-paper border-b border-line py-14 sm:py-20">
        <div className="mx-auto max-w-3xl px-5 sm:px-8">
          <h1 className="mb-5 font-mono text-[2rem] font-semibold leading-tight tracking-tight text-ink sm:text-[2.75rem]">
            {post.title}
          </h1>
          <PostMeta post={post} />
          <PostTags tags={post.tags} />
        </div>
      </header>
      <div className="mx-auto max-w-3xl px-5 py-12 sm:px-8 sm:py-14">
        <div className={styles.prose} dangerouslySetInnerHTML={{ __html: markdown.render(post.body) }} />
        <Link
          href="/blog"
          className="mt-10 inline-flex min-h-11 items-center font-mono text-sm text-accent underline underline-offset-4 hover:text-ink focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
        >
          Back to notes
        </Link>
      </div>
    </article>
  );
}
