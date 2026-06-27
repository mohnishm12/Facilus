import { Section } from "@/components/ui/section";

export interface LegalSection {
  heading: string;
  body: string[];
}

export function LegalBody({
  sections,
  updated,
}: {
  sections: LegalSection[];
  updated: string;
}) {
  return (
    <Section surface="surface" containerSize="narrow">
      <p className="mb-10 text-sm text-muted">Last updated: {updated}</p>
      <div className="flex flex-col gap-10">
        {sections.map((section) => (
          <section key={section.heading}>
            <h2 className="text-xl text-forest sm:text-2xl">
              {section.heading}
            </h2>
            <div className="mt-3 space-y-3">
              {section.body.map((para, i) => (
                <p key={i} className="leading-relaxed text-ink-soft">
                  {para}
                </p>
              ))}
            </div>
          </section>
        ))}
      </div>
    </Section>
  );
}
