import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { ArrowLeft, Clock } from "lucide-react";
import {
  postSlugs,
  getPost,
  sortedPosts,
  type ContentBlock,
} from "@/data/posts";
import {
  buildMetadata,
  articleSchema,
  breadcrumbSchema,
} from "@/lib/seo";
import { formatDate } from "@/lib/format";
import { Container } from "@/components/ui/container";
import { Section, SectionHeader } from "@/components/ui/section";
import { Badge } from "@/components/ui/badge";
import { Reveal } from "@/components/motion/reveal";
import { PostCard } from "@/components/sections/post-card";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";

export const dynamicParams = false;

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
  if (!post) return buildMetadata({ title: "Article not found", noindex: true });
  return buildMetadata({
    title: post.title,
    description: post.excerpt,
    path: `/blog/${post.slug}`,
    type: "article",
  });
}

const tones = {
  forest: "from-forest to-forest-700",
  teal: "from-teal-600 to-azure",
  azure: "from-azure-600 to-teal",
  sage: "from-sage to-forest-500",
};

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const related = sortedPosts.filter((p) => p.slug !== post.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        schema={[
          articleSchema(post),
          breadcrumbSchema([
            { name: "Home", path: "/" },
            { name: "Insights", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ]),
        ]}
      />

      {/* Hero */}
      <article>
        <header className="relative overflow-hidden bg-cream pt-32 pb-12 sm:pt-36">
          <div className="pointer-events-none absolute inset-0 bg-grid opacity-50" />
          <Container size="narrow" className="relative">
            <Link
              href="/blog"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-forest-600 transition-colors hover:text-forest"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
              All insights
            </Link>
            <Reveal className="mt-6">
              <Badge variant="sage" size="md">
                {post.category}
              </Badge>
              <h1 className="mt-4 text-display-sm text-forest">{post.title}</h1>
              <p className="mt-5 text-lg leading-relaxed text-ink-soft">
                {post.excerpt}
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3 text-sm text-muted">
                <span className="font-medium text-forest">
                  {post.author.name}
                </span>
                <span className="size-1 rounded-full bg-border-strong" />
                <time dateTime={post.date}>{formatDate(post.date)}</time>
                <span className="size-1 rounded-full bg-border-strong" />
                <span className="inline-flex items-center gap-1">
                  <Clock className="size-4" aria-hidden="true" />
                  {post.readingTime} min read
                </span>
              </div>
            </Reveal>
          </Container>
        </header>

        <Container size="narrow" className="pb-4">
          <div
            className={`aspect-[2/1] w-full rounded-2xl bg-gradient-to-br ${tones[post.tone]} relative overflow-hidden`}
            aria-hidden="true"
          >
            <div className="absolute inset-0 bg-grid opacity-[0.12]" />
          </div>
        </Container>

        {/* Body */}
        <div className="bg-cream py-12 sm:py-16">
          <Container size="narrow">
            <div className="flex flex-col gap-5">
              {post.body.map((block, i) => (
                <Block key={i} block={block} />
              ))}
            </div>

            <div className="mt-12 border-t border-border pt-8">
              <div className="flex flex-wrap gap-2">
                {post.tags.map((tag) => (
                  <Badge key={tag} variant="outline" size="sm">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </Container>
        </div>
      </article>

      {/* Related */}
      {related.length > 0 && (
        <Section surface="surface">
          <SectionHeader eyebrow="Keep reading" title="More insights" className="mb-10" />
          <div className="grid gap-6 md:grid-cols-3">
            {related.map((p) => (
              <PostCard key={p.slug} post={p} />
            ))}
          </div>
        </Section>
      )}

      <CtaBand />
    </>
  );
}

function Block({ block }: { block: ContentBlock }) {
  switch (block.type) {
    case "h2":
      return (
        <h2 className="mt-6 text-2xl text-forest sm:text-[1.75rem]">
          {block.text}
        </h2>
      );
    case "p":
      return (
        <p className="text-lg leading-relaxed text-ink">{block.text}</p>
      );
    case "ul":
      return (
        <ul className="flex flex-col gap-2.5 pl-1">
          {block.items.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-lg leading-relaxed text-ink-soft">
              <span className="mt-2.5 size-1.5 shrink-0 rounded-full bg-forest-500" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      );
    case "quote":
      return (
        <blockquote className="my-2 border-l-2 border-forest-500 bg-surface py-4 pl-6 pr-4 text-xl italic leading-relaxed text-forest">
          {block.text}
        </blockquote>
      );
    default:
      return null;
  }
}
