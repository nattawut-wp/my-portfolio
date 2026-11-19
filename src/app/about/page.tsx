import type { Metadata } from "next";
import Image from "next/image";
import { FadeIn, RevealText } from "@/components/motion";
import { SectionLabel } from "@/components/section-label";
import { about, site } from "@/data/site";

export const metadata: Metadata = { title: "About" };

// หน้า About (URL: "/about")
export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
      {/* Intro */}
      <section className="grid gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <SectionLabel>
            {site.city}, {site.country}
          </SectionLabel>
          <RevealText
            as="h1"
            text={about.headline}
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
              src="/images/portrait-about.jpg"
              alt={`Portrait of ${site.name} against a dark background`}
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
            <span>{site.city}</span>
          </div>
        </FadeIn>
      </section>

      {/* The short version */}
      <section className="mt-40 grid gap-8 md:grid-cols-12">
        <SectionLabel className="md:col-span-4">The short version</SectionLabel>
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
          text={`“${about.quote.text}”`}
          className="max-w-5xl text-3xl leading-[1.1] font-medium tracking-[-0.03em] sm:text-6xl"
        />
        <p className="mt-6 text-sm text-muted-foreground">{about.quote.source}</p>
      </section>

      {/* How I work */}
      <section className="mt-40">
        <SectionLabel>How I work</SectionLabel>
        <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">Three rules I keep coming back to.</h2>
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
        <SectionLabel>Experience</SectionLabel>
        <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">Selected roles, 2017 — 2026</h2>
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
        <SectionLabel>Capabilities</SectionLabel>
        <h2 className="mt-6 text-4xl font-medium tracking-[-0.04em] sm:text-5xl">What I can take off your plate</h2>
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
