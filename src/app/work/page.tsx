import type { Metadata } from "next";
import Link from "next/link";
import { FadeIn, RevealText } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { LiveDot, SectionLabel } from "@/components/section-label";
import { projects, site } from "@/data/site";

export const metadata: Metadata = { title: "Work" };

// หน้า Work (URL: "/work")
export default function WorkPage() {
  return (
    <section className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
      <SectionLabel>
        Four projects · {projects.at(-1)?.year} — {projects[0].year}
      </SectionLabel>
      <RevealText
        as="h1"
        text="Selected work, in full."
        className="mt-6 max-w-5xl text-5xl font-medium tracking-[-0.05em] sm:text-8xl"
      />
      <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="max-w-lg text-lg text-muted-foreground">
          Case studies from logistics, banking, furniture and healthcare. Each one started with a problem that looked
          smaller than it was.
        </p>
        <Link href="/contact" className="flex items-center gap-2 text-sm hover:text-accent">
          <LiveDot /> Open to new work from Q1 2027 ↗
        </Link>
      </div>

      <div className="mt-20 grid gap-x-6 gap-y-16 md:grid-cols-2">
        {projects.map((project, i) => (
          <FadeIn key={project.slug} delay={(i % 2) * 0.15}>
            <ProjectCard project={project} priority={i < 2} />
          </FadeIn>
        ))}
      </div>

      <div className="mt-24 flex flex-col justify-between gap-4 border-t pt-10 md:flex-row">
        <p className="text-2xl font-medium tracking-[-0.02em]">Archive</p>
        <p className="max-w-md text-muted-foreground">
          Older work, process decks and the projects that never shipped — available on{" "}
          <a href={`mailto:${site.email}`} className="text-foreground underline underline-offset-4 hover:text-accent">
            request
          </a>
          .
        </p>
      </div>
    </section>
  );
}
