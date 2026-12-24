import Nav from "@/components/Nav";
import Footer from "@/components/Footer";
import { getPosts } from "@/lib/blog";

export default function BlogLayout({ children }: LayoutProps<"/blog">) {
  return (
    <>
      <a
        href="#blog-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:bg-accent focus:px-4 focus:py-2 focus:font-mono focus:text-[0.8125rem] focus:text-accent-ink"
      >
        Skip to content
      </a>
      <Nav showBlog={getPosts().some(({ draft }) => !draft)} />
      <main id="blog-content" className="border-b border-line pt-[var(--nav-h)]">
        {children}
      </main>
      <Footer />
    </>
  );
}
