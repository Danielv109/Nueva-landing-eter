import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Container } from "@/components/ui/Container";
import { ArrowRight } from "@/components/ui/Icons";
import { BlogCover } from "@/components/ui/BlogCover";
import { getPost, postSlugs } from "@/lib/blog";

export function generateStaticParams() {
  return postSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return { title: "Artículo no encontrado — ETER" };
  return {
    title: `${post.title} — Blog de ETER`,
    description: post.excerpt,
    openGraph: { title: post.title, description: post.excerpt, type: "article" },
  };
}

export default async function PostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <>
      <Navbar />
      <main className="pt-28 pb-24">
        <Container className="max-w-3xl">
          <Link
            href="/blog"
            className="group inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            <ArrowRight
              width={14}
              height={14}
              className="rotate-180 transition-transform group-hover:-translate-x-0.5"
            />
            Volver al blog
          </Link>

          <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-[var(--shadow-card)]">
            <div className="relative aspect-[16/8]">
              <BlogCover variant={post.cover} className="h-full w-full" />
            </div>
          </div>

          <header className="mt-8 border-b border-border pb-8">
            <div className="flex items-center gap-3 text-xs text-subtle">
              <span className="rounded-full bg-tint-green px-2 py-0.5 font-medium text-brand">
                {post.category}
              </span>
              <span>{post.dateLabel}</span>
              <span>·</span>
              <span>{post.readingTime}</span>
            </div>
            <h1 className="mt-4 text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
              {post.title}
            </h1>
            <p className="mt-4 text-lg text-muted">{post.excerpt}</p>
            <p className="mt-5 text-sm text-subtle">Por {post.author}</p>
          </header>

          <div className="mt-10 flex flex-col gap-5">
            {post.body.map((block, i) => {
              if (block.type === "h2") {
                return (
                  <h2 key={i} className="mt-4 text-xl font-semibold tracking-tight text-foreground">
                    {block.text}
                  </h2>
                );
              }
              if (block.type === "quote") {
                return (
                  <blockquote
                    key={i}
                    className="my-2 border-l-2 border-brand pl-5 text-lg leading-relaxed font-medium text-foreground"
                  >
                    {block.text}
                  </blockquote>
                );
              }
              if (block.type === "ul") {
                return (
                  <ul key={i} className="flex flex-col gap-2.5 pl-1">
                    {block.items.map((item) => (
                      <li key={item} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-brand" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                );
              }
              return (
                <p key={i} className="text-[15px] leading-relaxed text-muted">
                  {block.text}
                </p>
              );
            })}
          </div>

          <div className="mt-14 rounded-2xl border border-border bg-surface p-7 text-center shadow-[var(--shadow-card)]">
            <h3 className="text-lg font-semibold text-foreground">
              Lleva tu consultorio a ETER
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Expediente digital, agenda inteligente y un asistente que agenda por
              WhatsApp. Empieza gratis hoy.
            </p>
            <Link
              href="/#cta"
              className="mt-5 inline-flex items-center justify-center rounded-lg bg-foreground px-5 py-2.5 text-sm font-medium text-background transition-colors hover:bg-foreground/90"
            >
              Empieza gratis
            </Link>
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}
