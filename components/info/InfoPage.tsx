import type { ReactNode } from "react";

export type InfoSection = {
  heading: string;
  paragraphs: string[];
};

export default function InfoPage({
  eyebrow,
  title,
  lede,
  sections,
  children,
}: {
  eyebrow: string;
  title: string;
  lede: string;
  sections: InfoSection[];
  children?: ReactNode;
}) {
  return (
    <main className="bg-[#f2eee3] px-[clamp(1.25rem,8vw,7.5rem)] py-16 text-[#141210] sm:py-20">
      <article className="mx-auto w-full max-w-3xl">
        <p className="flex items-center gap-2 text-[0.62rem] font-medium uppercase tracking-[0.18em] text-[#89443d]">
          <span className="h-px w-3.5 bg-[#89443d]" />
          {eyebrow}
        </p>
        <h1 className="mt-4 font-[family-name:var(--font-poster)] text-[clamp(3.2rem,8vw,5.75rem)] uppercase leading-[0.84] tracking-[0.01em]">
          {title}
        </h1>
        <p className="info-lede mt-6 max-w-xl text-[1.15rem] leading-relaxed text-[#5c574f]">
          {lede}
        </p>
        <div className="mt-12 space-y-10 border-t border-[#d9d4c8] pt-10">
          {sections.map((section) => (
            <section key={section.heading}>
              <h2 className="text-[0.72rem] font-bold uppercase tracking-[0.16em] text-[#141210]">
                {section.heading}
              </h2>
              <div className="mt-3 space-y-3">
                {section.paragraphs.map((paragraph) => (
                  <p
                    key={paragraph}
                    className="max-w-xl text-[0.98rem] leading-relaxed text-[#5c574f]"
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </section>
          ))}
        </div>
        {children}
      </article>
    </main>
  );
}
