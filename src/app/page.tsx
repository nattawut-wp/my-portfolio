import Image from "next/image";
import Link from "next/link";
import { FadeIn, RevealText } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { LiveDot, SectionLabel } from "@/components/section-label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { clients, projects, site, testimonials } from "@/data/site";

// หน้าแรก (URL: "/")
export default function HomePage() {
  return (
    <>
      {/* ===== 1) Hero ===== */}
      <section className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
        <div className="flex items-center justify-between text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          <span>
            {site.role} — {site.city}
          </span>
          <span>Portfolio · {site.year}</span>
        </div>

        <RevealText
          as="h1"
          text={site.name}
          className="mt-6 text-[17vw] leading-[0.85] font-medium tracking-[-0.06em] lg:text-[200px]"
        />

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <FadeIn delay={0.4} className="md:col-span-5">
            <p className="text-xl leading-snug text-pretty sm:text-[22px]">{site.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {/* nativeButton={false} + render = ให้ปุ่ม shadcn กลายเป็นลิงก์ */}
              <Button
                nativeButton={false}
                render={<Link href="/work" />}
                className="h-11 rounded-full px-6 text-sm"
              >
                See selected work
              </Button>
              <Button
                nativeButton={false}
                render={<Link href="/about" />}
                variant="outline"
                className="h-11 rounded-full px-6 text-sm"
              >
                More about me
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.6} className="md:col-span-6 md:col-start-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
              <Image
                src="/images/portrait.jpg"
                alt={`Portrait of ${site.name}, ${site.role.toLowerCase()}`}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-background/60" />
              <div className="absolute inset-x-5 bottom-5 flex justify-between text-xs text-foreground/80">
                <span>
                  {site.name}, {site.city}
                </span>
                <span>{site.year}</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ===== 2) Selected work ===== */}
      <section className="mx-auto max-w-[1440px] px-4 pt-40 sm:px-8">
        <SectionLabel>Selected work</SectionLabel>
        <div className="mt-6 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <RevealText
            text="A few things I’ve shipped lately."
            className="max-w-3xl text-4xl font-medium tracking-[-0.04em] sm:text-6xl"
          />
          <div className="max-w-sm space-y-4">
            <p className="text-muted-foreground">
              Four projects, chosen because each one taught me something about how software should behave.
            </p>
            <Link href="/work" className="inline-block text-sm hover:text-accent">
              All work ↗
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-x-6 gap-y-16 md:grid-cols-2">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={(i % 2) * 0.15}>
              <ProjectCard project={project} />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ===== 3) Clients ===== */}
      <section className="mx-auto max-w-[1440px] px-4 pt-40 sm:px-8">
        <SectionLabel>Clients &amp; collaborators</SectionLabel>
        <RevealText
          text="Six teams whose products I know by heart."
          className="mt-6 max-w-3xl text-4xl font-medium tracking-[-0.04em] sm:text-6xl"
        />
        <div className="mt-16 grid grid-cols-2 border-t md:grid-cols-3">
          {clients.map((c) => (
            <div key={c.name} className="group border-b py-8 pr-4 md:py-12">
              <p className="text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:text-accent sm:text-3xl">
                {c.name}
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                {c.sector} · {c.year}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ===== 4) Testimonials ===== */}
      <section className="mx-auto max-w-[1440px] px-4 pt-40 sm:px-8">
        <SectionLabel>Kind words</SectionLabel>
        <figure className="mt-10">
          <RevealText
            as="blockquote"
            text={`“${testimonials[0].quote}”`}
            className="max-w-5xl text-3xl leading-[1.15] font-medium tracking-[-0.03em] sm:text-5xl"
          />
          <figcaption className="mt-8 text-sm">
            {testimonials[0].name}
            <span className="block text-muted-foreground">{testimonials[0].title}</span>
          </figcaption>
        </figure>

        <Separator className="my-16" />

        <FadeIn>
          <figure className="ml-auto max-w-xl">
            <blockquote className="text-xl leading-snug sm:text-2xl">“{testimonials[1].quote}”</blockquote>
            <figcaption className="mt-6 text-sm">
              {testimonials[1].name}
              <span className="block text-muted-foreground">{testimonials[1].title}</span>
            </figcaption>
          </figure>
        </FadeIn>
      </section>

      {/* ===== 5) Contact ===== */}
      <section className="mx-auto max-w-[1440px] px-4 pt-40 sm:px-8">
        <div className="rounded-3xl border bg-card p-8 sm:p-14">
          <SectionLabel>Contact</SectionLabel>
          <div className="mt-6 grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <RevealText
                text="Tell me what you’re building."
                className="text-4xl font-medium tracking-[-0.04em] sm:text-6xl"
              />
              <p className="mt-6 max-w-md text-muted-foreground">
                I take on two projects at a time and I like a long runway. If the deadline is next week, I’ll
                tell you honestly.
              </p>
            </div>
            <div className="space-y-6 md:justify-self-end">
              <div>
                <p className="text-xs text-muted-foreground">Email</p>
                <a href={`mailto:${site.email}`} className="text-lg hover:text-accent">
                  {site.email}
                </a>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">Availability</p>
                <p className="flex items-center gap-2 text-lg">
                  <LiveDot /> {site.availability}
                </p>
              </div>
              <Button
                nativeButton={false}
                render={<Link href="/contact" />}
                className="h-11 rounded-full bg-accent px-6 text-sm text-accent-foreground hover:bg-accent/85"
              >
                Start a conversation ↗
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
