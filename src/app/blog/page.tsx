import type { Metadata } from "next";
import { buildMetadata, breadcrumbSchema } from "@/lib/seo";
import { Section } from "@/components/ui/section";
import { Stagger, StaggerItem } from "@/components/motion/reveal";
import { PageHero } from "@/components/sections/page-hero";
import { PostCard } from "@/components/sections/post-card";
import { CtaBand } from "@/components/sections/cta-band";
import { JsonLd } from "@/components/seo/json-ld";
import { sortedPosts } from "@/data/posts";

export const metadata: Metadata = buildMetadata({
  title: "Insights & Resources",
  description:
    "Practical perspectives on facility management, water treatment, sustainability and building operations from the Facilus team in Bengaluru.",
  path: "/blog",
});

export default function BlogPage() {
  return (
    <>
      <JsonLd
        schema={breadcrumbSchema([
          { name: "Home", path: "/" },
          { name: "Insights", path: "/blog" },
        ])}
      />
      <PageHero
        eyebrow="Insights"
        title="Perspectives from the people who run facilities"
        description="No fluff — just practical thinking on facility management, water, sustainability and the operational details that actually move the needle."
        breadcrumbs={[
          { name: "Home", href: "/" },
          { name: "Insights", href: "/blog" },
        ]}
      />

      <Section surface="surface">
        <Stagger className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {sortedPosts.map((post) => (
            <StaggerItem key={post.slug} className="h-full">
              <PostCard post={post} />
            </StaggerItem>
          ))}
        </Stagger>
      </Section>

      <CtaBand title="Have a facility challenge you're wrestling with?" description="Chances are we've seen it before. Tell us about it and we'll share how we'd approach it." />
    </>
  );
}
