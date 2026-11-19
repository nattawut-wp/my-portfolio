import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn, RevealText } from "@/components/motion";
import { ProjectCard } from "@/components/project-card";
import { LiveDot, SectionLabel } from "@/components/section-label";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { site } from "@/data/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getProjects } from "@/i18n/dictionaries";

// หน้าแรก (URL: "/en" หรือ "/th")
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const dict = getDictionary(lang);
  const { profile, home, ui, clients, testimonials } = dict;
  const projects = getProjects(lang);

  return (
    <>
      {/* ===== 1) Hero ===== */}
      <section className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
        <div className="flex items-center justify-between gap-4 text-[11px] tracking-[0.18em] text-muted-foreground uppercase">
          <span>
            {profile.role} — {profile.city}
          </span>
          <span>
            {home.portfolio} · {site.year}
          </span>
        </div>

        <RevealText
          as="h1"
          text={site.name}
          className="mt-6 text-[17vw] leading-[0.85] font-medium tracking-[-0.06em] lg:text-[200px]"
        />

        <div className="mt-12 grid gap-10 md:grid-cols-12">
          <FadeIn delay={0.4} className="md:col-span-5">
            <p className="text-xl leading-snug text-pretty sm:text-[22px]">{profile.intro}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              {/* nativeButton={false} + render = ให้ปุ่ม shadcn กลายเป็นลิงก์ */}
              <Button nativeButton={false} render={<Link href={`/${lang}/work`} />} className="h-11 rounded-full px-6 text-sm">
                {home.seeWork}
              </Button>
              <Button
                nativeButton={false}
                render={<Link href={`/${lang}/about`} />}
                variant="outline"
                className="h-11 rounded-full px-6 text-sm"
              >
                {home.moreAbout}
              </Button>
            </div>
          </FadeIn>

          <FadeIn delay={0.6} className="md:col-span-6 md:col-start-7">
            <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
              <Image
                src={site.portrait}
                alt={ui.portraitAlt}
                fill
                priority
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent from-40% to-black/60" />
              <div className="absolute inset-x-5 bottom-5 flex justify-between text-xs text-white/80">
                <span>
                  {site.name}, {profile.city}
                </span>
                <span>{site.year}</span>
              </div>
            </div>
          </FadeIn>
        </div>
      </section>

      {/* ===== 2) Selected work ===== */}
      <section className="mx-auto max-w-[1440px] px-4 pt-40 sm:px-8">
        <SectionLabel>{home.workLabel}</SectionLabel>
        <div className="mt-6 flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <RevealText
            text={home.workTitle}
            locale={lang}
            className="max-w-3xl text-4xl font-medium tracking-[-0.04em] sm:text-6xl"
          />
          <div className="max-w-sm space-y-4">
            <p className="text-muted-foreground">{home.workIntro}</p>
            <Link href={`/${lang}/work`} className="inline-block text-sm hover:text-accent">
              {home.allWorkLink}
            </Link>
          </div>
        </div>

        <div className="mt-16 grid gap-x-6 gap-y-16 md:grid-cols-2">
          {projects.map((project, i) => (
            <FadeIn key={project.slug} delay={(i % 2) * 0.15}>
              <ProjectCard project={project} locale={lang} coverAlt={ui.coverAlt} />
            </FadeIn>
          ))}
        </div>
      </section>

      {/* ===== 3) Clients ===== */}
      <section className="mx-auto max-w-[1440px] px-4 pt-40 sm:px-8">
        <SectionLabel>{home.clientsLabel}</SectionLabel>
        <RevealText
          text={home.clientsTitle}
          locale={lang}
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
        <SectionLabel>{home.kindWords}</SectionLabel>
        <figure className="mt-10">
          <RevealText
            as="blockquote"
            text={`“${testimonials[0].quote}”`}
            locale={lang}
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
          <SectionLabel>{home.contactLabel}</SectionLabel>
          <div className="mt-6 grid gap-10 md:grid-cols-2 md:items-end">
            <div>
              <RevealText
                text={home.contactTitle}
                locale={lang}
                className="text-4xl font-medium tracking-[-0.04em] sm:text-6xl"
              />
              <p className="mt-6 max-w-md text-muted-foreground">{home.contactText}</p>
            </div>
            <div className="space-y-6 md:justify-self-end">
              <div>
                <p className="text-xs text-muted-foreground">{home.email}</p>
                <a href={`mailto:${site.email}`} className="text-lg hover:text-accent">
                  {site.email}
                </a>
              </div>
              <div>
                <p className="text-xs text-muted-foreground">{home.availability}</p>
                <p className="flex items-center gap-2 text-lg">
                  <LiveDot /> {profile.availability}
                </p>
              </div>
              <Button
                nativeButton={false}
                render={<Link href={`/${lang}/contact`} />}
                className="h-11 rounded-full bg-accent px-6 text-sm text-accent-foreground hover:bg-accent/85"
              >
                {home.startConversation}
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
