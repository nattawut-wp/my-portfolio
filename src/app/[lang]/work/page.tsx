import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn, RevealText } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { LiveDot, SectionLabel } from "@/components/section-label";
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

  const { work, ui } = getDictionary(lang);
  const projects = getProjects(lang);

  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
      <SectionLabel>
        {work.label} · {projects.at(-1)?.year} — {projects[0].year}
      </SectionLabel>
      <RevealText
        as="h1"
        text={work.title}
        locale={lang}
        className="mt-6 max-w-5xl text-5xl font-medium tracking-[-0.05em] sm:text-8xl"
      />
      <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="max-w-lg text-lg text-muted-foreground">{work.intro}</p>
        <Link href={`/${lang}/contact`} className="flex items-center gap-2 text-sm hover:text-accent">
          <LiveDot /> {work.open}
        </Link>
      </div>

      <div className="mt-20 grid gap-x-6 gap-y-16 md:grid-cols-2">
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delay={(i % 2) * 0.15}>
            <ProjectCard project={project} locale={lang} coverAlt={ui.coverAlt} priority={i < 2} />
          </FadeIn>
        ))}
      </div>

      <div className="mt-24 flex flex-col justify-between gap-4 border-t pt-10 md:flex-row">
        <p className="text-2xl font-medium tracking-[-0.02em]">{work.archive}</p>
        <p className="max-w-md text-muted-foreground">
          {work.archiveText}{" "}
          <a href={`mailto:${site.email}`} className="text-foreground underline underline-offset-4 hover:text-accent">
            {work.archiveLink}
          </a>
        </p>
      </div>
    </section>
  );
}
