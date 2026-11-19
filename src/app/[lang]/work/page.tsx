import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow, FramedImage, Section } from "@/components/layout";
import { FadeIn, RevealText } from "@/components/motion";
import { site } from "@/data/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getProjects } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/work">): Promise<Metadata> {
  const { lang } = await params;
  return { title: hasLocale(lang) ? getDictionary(lang).nav[1] : "Work" };
}

// หน้า Work (URL: "/en/work" หรือ "/th/work")
export default async function WorkPage({ params }: PageProps<"/[lang]/work">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { work, ui, nav } = getDictionary(lang);
  const projects = getProjects(lang);

  return (
    <>
      <section className="pt-16 pb-20 sm:pt-[140px] sm:pb-24">
        <Container>
          <div className="flex justify-between gap-4">
            <Eyebrow>{nav[1]}</Eyebrow>
            <Eyebrow>
              {work.label} · {projects.at(-1)?.year} — {projects[0].year}
            </Eyebrow>
          </div>

          <div className="mt-12 flex flex-col justify-between gap-8 md:flex-row md:items-end">
            <RevealText
              as="h1"
              text={work.title}
              locale={lang}
              className="text-5xl leading-[0.95] tracking-[-0.04em] sm:text-[80px]"
            />
            <div className="max-w-[340px]">
              <p className="text-[15px] leading-relaxed text-muted-foreground">{work.intro}</p>
              <Link href={`/${lang}/contact`} className="mt-3 inline-block text-[15px] font-medium hover:text-accent">
                {work.open}
              </Link>
            </div>
          </div>

          <div className="mt-16 grid gap-x-10 gap-y-16 md:grid-cols-2">
            {projects.map((project, i) => (
              <FadeIn key={project.slug} delay={(i % 2) * 0.12}>
                <Link href={`/${lang}/work/${project.slug}`} className="group block border-b pb-5">
                  <FramedImage
                    src={project.cover}
                    alt={`${project.title} ${ui.coverAlt}`}
                    priority={i < 2}
                    hover
                    sizes="(min-width: 768px) 600px, 100vw"
                    className="aspect-[16/9]"
                  />
                  <div className="mt-4 flex items-center justify-between gap-4 text-[13px] text-muted-foreground">
                    <span className="tabular-nums">{project.year}</span>
                    <span className="flex items-center gap-4">
                      {project.tags}
                      <span className="text-accent">↗</span>
                    </span>
                  </div>
                  <h2 className="mt-1 text-[27px] tracking-[-0.02em] transition-colors group-hover:text-accent">
                    {project.title}
                  </h2>
                </Link>
              </FadeIn>
            ))}
          </div>
        </Container>
      </section>

      <Section>
        <div className="flex flex-col justify-between gap-10 md:flex-row">
          <div className="max-w-[520px]">
            <Eyebrow>{work.archive}</Eyebrow>
            <p className="mt-4 text-[22px] leading-snug text-soft">
              {work.archiveText}{" "}
              <a href={`mailto:${site.email}`} className="underline underline-offset-4 hover:text-accent">
                {work.archiveLink}
              </a>
            </p>
          </div>
          <div className="md:w-[300px]">
            <Eyebrow>{ui.sayHello}</Eyebrow>
            <a href={`mailto:${site.email}`} className="mt-4 block text-[17px] hover:text-accent">
              {site.email}
            </a>
          </div>
        </div>
      </Section>
    </>
  );
}
