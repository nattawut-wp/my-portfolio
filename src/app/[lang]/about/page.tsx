import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { FadeIn, RevealText } from "@/components/motion";
import { SectionLabel } from "@/components/section-label";
import { site } from "@/data/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return { title: hasLocale(lang) ? getDictionary(lang).nav[2] : "About" };
}

// หน้า About (URL: "/en/about" หรือ "/th/about")
export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { about, profile, ui } = getDictionary(lang);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
      {/* Intro */}
      <section className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <SectionLabel>
            {profile.city}, {profile.country}
          </SectionLabel>
          <RevealText
            as="h1"
            text={about.headline}
            locale={lang}
            className="mt-6 text-5xl leading-[0.95] font-medium tracking-[-0.05em] sm:text-8xl"
          />
          <p className="mt-10 max-w-xl text-xl leading-snug sm:text-[22px]">{about.intro}</p>

          <dl className="mt-12 grid grid-cols-3 gap-6 border-t pt-6">
            {about.facts.map((f) => (
              <div key={f.label}>
                <dt className="text-xs text-muted-foreground">{f.label}</dt>
                <dd className="mt-1 text-sm sm:text-base">{f.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        <FadeIn delay={0.3} className="md:col-span-5">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-muted">
            <Image
              src={site.portraitAbout}
              alt={ui.portraitAlt}
              fill
              priority
              sizes="(min-width: 768px) 40vw, 100vw"
              className="object-cover"
            />
          </div>
          <div className="mt-3 flex justify-between text-xs text-muted-foreground">
            <span>
              {site.name}, {site.year}
            </span>
            <span>{profile.city}</span>
          </div>
        </FadeIn>
      </section>

      {/* The short version */}
      <section className="mt-40 grid gap-8 md:grid-cols-12">
        <SectionLabel className="md:col-span-4">{about.shortVersion}</SectionLabel>
        <div className="space-y-6 text-xl leading-relaxed md:col-span-7 md:col-start-6">
          {about.story.map((p, i) => (
            <FadeIn key={i}>
              <p className={i === 0 ? "" : "text-muted-foreground"}>{p}</p>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Quote */}
      <section className="mt-40">
        <RevealText
          as="blockquote"
          text={`“${about.quote}”`}
          locale={lang}
          className="max-w-5xl text-3xl leading-[1.1] font-medium tracking-[-0.03em] sm:text-6xl"
        />
        <p className="mt-6 text-sm text-muted-foreground">{about.quoteSource}</p>
      </section>

      {/* How I work */}
      <section className="mt-40">
        <SectionLabel>{about.howLabel}</SectionLabel>
        <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{about.howTitle}</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {about.principles.map((p, i) => (
            <FadeIn key={p.title} delay={i * 0.12}>
              <div className="h-full rounded-2xl border bg-card p-8">
                <span className="text-xs text-accent">0{i + 1}</span>
                <h3 className="mt-10 text-2xl font-medium tracking-[-0.02em]">{p.title}</h3>
                <p className="mt-4 text-muted-foreground">{p.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>

      {/* Experience */}
      <section className="mt-40">
        <SectionLabel>{about.experienceLabel}</SectionLabel>
        <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{about.experienceTitle}</h2>
        <ul className="mt-14 border-t">
          {about.experience.map((job) => (
            <li
              key={job.period}
              className="grid grid-cols-2 gap-4 border-b py-6 transition-colors hover:bg-card md:grid-cols-4 md:px-2"
            >
              <span className="text-sm text-muted-foreground tabular-nums">{job.period}</span>
              <span className="text-lg font-medium">{job.company}</span>
              <span className="text-muted-foreground">{job.role}</span>
              <span className="text-muted-foreground md:text-right">{job.city}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Capabilities */}
      <section className="mt-40">
        <SectionLabel>{about.capabilitiesLabel}</SectionLabel>
        <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">{about.capabilitiesTitle}</h2>
        <div className="mt-14 grid gap-x-12 gap-y-10 md:grid-cols-2">
          {about.capabilities.map((c) => (
            <FadeIn key={c.title}>
              <div className="border-t pt-6">
                <h3 className="text-2xl font-medium tracking-[-0.02em]">{c.title}</h3>
                <p className="mt-3 max-w-md text-muted-foreground">{c.text}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </section>
    </div>
  );
}
