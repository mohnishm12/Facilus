import Link from "next/link";
import { ArrowUpRight, Clock } from "lucide-react";
import type { Post } from "@/data/posts";
import { formatDate } from "@/lib/format";

const tones: Record<Post["tone"], string> = {
  forest: "from-forest to-forest-700",
  teal: "from-teal-600 to-azure",
  azure: "from-azure-600 to-teal",
  sage: "from-sage to-forest-500",
};

export function PostCard({ post }: { post: Post }) {
  return (
    <Link
      href={`/blog/${post.slug}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl bg-surface ring-hairline transition-all duration-400 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:shadow-lift focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-azure focus-visible:ring-offset-2 focus-visible:ring-offset-cream"
    >
      <div
        className={`relative flex aspect-[16/9] items-end bg-gradient-to-br p-5 ${tones[post.tone]}`}
      >
        <div className="pointer-events-none absolute inset-0 bg-grid opacity-[0.12]" />
        <span className="relative rounded-full bg-paper/15 px-3 py-1 text-xs font-medium text-paper ring-1 ring-inset ring-paper/20">
          {post.category}
        </span>
        <ArrowUpRight className="absolute right-5 top-5 size-5 text-paper/60 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
      </div>

      <div className="flex flex-1 flex-col p-6">
        <h3 className="text-xl text-forest">{post.title}</h3>
        <p className="mt-2 flex-1 text-[0.95rem] leading-relaxed text-ink-soft">
          {post.excerpt}
        </p>
        <div className="mt-5 flex items-center gap-3 text-xs text-muted">
          <time dateTime={post.date}>{formatDate(post.date)}</time>
          <span className="inline-flex items-center gap-1">
            <Clock className="size-3.5" aria-hidden="true" />
            {post.readingTime} min read
          </span>
        </div>
      </div>
    </Link>
  );
}
