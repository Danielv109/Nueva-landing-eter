import type { Metadata } from "next";
import Link from "next/link";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "@/components/ui/Icons";
import { BlogCover } from "@/components/ui/BlogCover";
import { posts } from "@/lib/blog";

export const metadata: Metadata = {
  title: "Blog — ETER",
  description:
    "Ideas y guías prácticas sobre digitalización, agenda, expediente clínico e inteligencia artificial para médicos y clínicas.",
};

export default function BlogPage() {
  const [featured, ...rest] = posts;

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24">
        <Container>
          <header className="max-w-2xl">
            <p className="text-sm font-medium text-accent">Blog</p>
            <h1 className="mt-3 text-4xl font-semibold tracking-tight text-foreground">
              Ideas para una clínica mejor
            </h1>
            <p className="mt-4 text-lg text-muted">
              Guías prácticas sobre digitalización, agenda, expediente clínico e
              inteligencia artificial para médicos y clínicas.
            </p>
          </header>

          {/* Featured */}
          <Link
            href={`/blog/${featured.slug}`}
            className="group mt-12 block overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-card)] transition-colors hover:border-border-strong"
          >
            <div className="grid md:grid-cols-2">
              <div className="relative min-h-[220px] overflow-hidden border-b border-border md:border-b-0 md:border-r">
                <BlogCover variant={featured.cover} className="h-full w-full" />
              </div>
              <div className="p-8">
                <div className="flex items-center gap-3 text-xs text-subtle">
                  <span className="rounded-full bg-tint-green px-2 py-0.5 font-medium text-brand">
                    {featured.category}
                  </span>
                  <span>{featured.dateLabel}</span>
                </div>
                <h2 className="mt-4 text-2xl font-semibold tracking-tight text-foreground">
                  {featured.title}
                </h2>
                <p className="mt-3 text-[15px] leading-relaxed text-muted">
                  {featured.excerpt}
                </p>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-medium text-brand">
                  Leer artículo
                  <ArrowRight
                    width={14}
                    height={14}
                    className="transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </div>
            </div>
          </Link>

          {/* Grid */}
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {rest.map((post) => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-[var(--shadow-card)] transition-colors hover:border-border-strong"
              >
                <div className="relative aspect-[16/9] overflow-hidden border-b border-border">
                  <BlogCover variant={post.cover} className="h-full w-full" />
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <div className="flex items-center gap-2 text-xs text-subtle">
                    <span className="rounded-full bg-tint-green px-2 py-0.5 font-medium text-brand">
                      {post.category}
                    </span>
                    <span>{post.readingTime}</span>
                  </div>
                  <h3 className="mt-4 text-lg font-medium tracking-tight text-foreground">
                    {post.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{post.excerpt}</p>
                  <span className="mt-auto pt-5 text-xs text-subtle">{post.dateLabel}</span>
                </div>
              </Link>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
