import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container, Eyebrow, FramedImage, Section } from "@/components/layout";
import { FadeIn, RevealText } from "@/components/motion";
import { site } from "@/data/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return { title: hasLocale(lang) ? getDictionary(lang).nav[2] : "About" };
}

// หัวข้อของแต่ละ section: ป้ายเล็กซ้าย + คำอธิบายสั้นขวา
function SectionHead({ label, note }: { label: string; note: string }) {
  return (
    <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-center">
      <Eyebrow>{label}</Eyebrow>
      <p className="text-[13px] text-muted-foreground">{note}</p>
    </div>
  );
}

// หน้า About (URL: "/en/about" หรือ "/th/about")
export default async function AboutPage({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { about, profile, ui, nav } = getDictionary(lang);

  return (
    <>
      {/* Intro */}
      <section className="pt-16 pb-20 sm:pt-[140px] sm:pb-24">
        <Container>
          <div className="flex justify-between gap-4">
            <Eyebrow>{nav[2]}</Eyebrow>
            <Eyebrow>
              {profile.city}, {profile.country}
            </Eyebrow>
          </div>

          <div className="mt-12 grid gap-14 md:grid-cols-[1fr_340px]">
            <div>
              <RevealText
                as="h1"
                text={about.headline}
                locale={lang}
                className="max-w-[680px] text-5xl leading-[0.95] tracking-[-0.04em] sm:text-[80px]"
              />
              <p className="mt-8 max-w-[500px] text-[19px] leading-[1.6] text-muted-foreground">{about.intro}</p>
              <dl className="mt-10 grid max-w-[700px] grid-cols-3 gap-6">
                {about.facts.map((f) => (
                  <div key={f.label}>
                    <dt className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                      {f.label}
                    </dt>
                    <dd className="mt-1 text-[13px] sm:text-[15px]">{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>

            <FadeIn delay={0.3}>
              <FramedImage
                src={site.portraitAbout}
                color
                alt={ui.portraitAlt}
                priority
                sizes="(min-width: 768px) 340px, 100vw"
                className="aspect-[4/5]"
              />
              <div className="mt-3 flex justify-between text-[13px] text-muted-foreground">
                <span>
                  {site.name}, {site.year}
                </span>
                <span>{profile.city}</span>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* The short version + quote */}
      <Section>
        <Eyebrow>{about.shortVersion}</Eyebrow>
        <div className="mt-10 grid gap-12 md:grid-cols-[1fr_340px] md:gap-16">
          <div className="max-w-[790px] space-y-5 text-[17px] leading-[1.75] text-soft">
            {about.story.map((p, i) => (
              <p key={i}>{p}</p>
            ))}
          </div>
          <FadeIn>
            <figure className="md:pt-6">
              <blockquote className="border-b pb-6 text-2xl leading-snug tracking-[-0.01em]">
                “{about.quote}”
              </blockquote>
              <figcaption className="mt-5 text-[13px] text-muted-foreground">{about.quoteSource}</figcaption>
            </figure>
          </FadeIn>
        </div>
      </Section>

      {/* How I work */}
      <Section>
        <SectionHead label={about.howLabel} note={about.howTitle} />
        <ul className="mt-10">
          {about.principles.map((p) => (
            <li key={p.title} className="grid gap-3 border-t py-6 md:grid-cols-[1fr_420px] md:items-center">
              <h3 className="flex items-center gap-4 text-2xl tracking-[-0.02em] sm:text-[28px]">
                <span className="size-1.5 shrink-0 rounded-full bg-accent" />
                {p.title}
              </h3>
              <p className="text-[13px] leading-relaxed text-muted-foreground sm:text-[15px]">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      {/* Experience */}
      <Section>
        <SectionHead label={about.experienceLabel} note={about.experienceTitle} />
        <ul className="mt-10">
          {about.experience.map((job) => (
            <li
              key={job.period}
              className="grid grid-cols-[110px_1fr] items-baseline gap-x-6 gap-y-1 border-t py-5 sm:grid-cols-[140px_1fr_220px_160px]"
            >
              <span className="text-[13px] text-muted-foreground tabular-nums">{job.period}</span>
              <span className="text-[21px] tracking-[-0.01em]">{job.company}</span>
              <span className="col-start-2 text-[13px] text-muted-foreground sm:col-start-auto">{job.role}</span>
              <span className="hidden text-right text-[13px] text-muted-foreground sm:block">{job.city}</span>
            </li>
          ))}
        </ul>
      </Section>

      {/* Capabilities */}
      <Section>
        <SectionHead label={about.capabilitiesLabel} note={about.capabilitiesTitle} />
        <div className="mt-10 grid gap-x-10 md:grid-cols-2">
          {about.capabilities.map((c) => (
            <div key={c.title} className="border-t py-7">
              <h3 className="text-[21px] tracking-[-0.01em]">{c.title}</h3>
              <p className="mt-2 max-w-[520px] text-[13px] leading-relaxed text-muted-foreground sm:text-[15px]">
                {c.text}
              </p>
            </div>
          ))}
        </div>
      </Section>
    </>
  );
}
