import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow, FramedImage, LiveDot, Section } from "@/components/layout";
import { FadeIn, RevealText } from "@/components/motion";
import { site } from "@/data/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary, getProjects } from "@/i18n/dictionaries";

// หน้าแรก (URL: "/en" หรือ "/th")
export default async function HomePage({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { profile, home, ui, stack, testimonials } = getDictionary(lang);
  const projects = getProjects(lang);

  return (
    <>
      {/* ===== 1) Hero ===== */}
      <section className="pt-16 pb-20 sm:pt-[140px] sm:pb-[80px]">
        <Container>
          <div className="flex items-center justify-between gap-4">
            <Eyebrow className="flex items-center gap-2.5">
              <LiveDot />
              {profile.role} — {profile.city}
            </Eyebrow>
            <Eyebrow className="hidden sm:block">
              {home.portfolio} · {site.year}
            </Eyebrow>
          </div>

          <div className="mt-14 grid gap-14 md:mt-[70px] md:grid-cols-[1fr_360px] md:items-end">
            <div>
              <RevealText
                as="h1"
                text={site.name}
                className="w-min text-[clamp(64px,9vw,118px)] leading-[0.85] tracking-[-0.04em]"
              />
              <FadeIn delay={0.3}>
                <p className="mt-10 max-w-[470px] text-[19px] leading-[1.6] text-muted-foreground sm:text-[22px]">
                  {profile.intro}
                </p>
                <div className="mt-10 flex gap-7 text-[15px] font-medium">
                  <Link href={`/${lang}/work`} className="transition-colors hover:text-accent">
                    {home.seeWork}
                  </Link>
                  <Link href={`/${lang}/about`} className="text-muted-foreground transition-colors hover:text-foreground">
                    {home.moreAbout}
                  </Link>
                </div>
              </FadeIn>
            </div>

            <FadeIn delay={0.5}>
              <FramedImage
                src={site.portrait}
                color
                alt={ui.portraitAlt}
                priority
                sizes="(min-width: 768px) 360px, 100vw"
                className="aspect-[4/5]"
              />
              <div className="mt-3 flex justify-between text-[13px] text-muted-foreground">
                <span>
                  {site.name}, {profile.city}
                </span>
                <span>{site.year}</span>
              </div>
            </FadeIn>
          </div>
        </Container>
      </section>

      {/* ===== 2) Selected work — แสดงเป็นรายการ (ไม่ใช่การ์ดใหญ่) ===== */}
      <Section>
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-start">
          <div>
            <Eyebrow>{home.workLabel}</Eyebrow>
            <RevealText
              text={home.workTitle}
              locale={lang}
              className="mt-4 max-w-[560px] text-4xl leading-[1.1] tracking-[-0.03em] sm:text-[48px]"
            />
          </div>
          <div className="max-w-[300px] md:pt-7">
            <p className="text-[15px] leading-relaxed text-muted-foreground">{home.workIntro}</p>
            <Link href={`/${lang}/work`} className="mt-4 inline-block text-[15px] font-medium hover:text-accent">
              {home.allWorkLink}
            </Link>
          </div>
        </div>

        <ul className="mt-14">
          {projects.map((project) => (
            <li key={project.slug} className="border-t">
              <Link
                href={`/${lang}/work/${project.slug}`}
                className="group flex items-center gap-5 py-5 sm:gap-8"
              >
                <span className="w-12 shrink-0 text-[13px] text-muted-foreground tabular-nums">{project.year}</span>
                <span className="flex-1 text-[28px] tracking-[-0.02em] transition-colors group-hover:text-accent sm:text-[36px]">
                  {project.title}
                </span>
                <span className="hidden text-[15px] text-muted-foreground md:block">{project.tags}</span>
                <span className="relative hidden h-[74px] w-[112px] shrink-0 overflow-hidden rounded-sm sm:block">
                  <Image
                    src={project.cover}
                    alt=""
                    fill
                    sizes="112px"
                    className="object-cover grayscale transition-transform duration-500 group-hover:scale-110"
                  />
                </span>
                <span aria-hidden className="pl-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                  ↗
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Section>

      {/* ===== 3) Tech stack ===== */}
      <Section>
        <div className="flex flex-col justify-between gap-4 md:flex-row md:items-center">
          <Eyebrow>{home.stackLabel}</Eyebrow>
          <h2 className="text-2xl tracking-[-0.02em] sm:text-[27px]">{home.stackTitle}</h2>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3">
          {stack.map((tech) => (
            <div key={tech.name} className="border-t py-8 text-center">
              <p className="text-2xl tracking-[-0.02em]">{tech.name}</p>
              <p className="mt-1.5 text-[13px] text-muted-foreground">{tech.group}</p>
            </div>
          ))}
        </div>
      </Section>

      {/* ===== 4) Kind words — แสดงเมื่อมีคำรับรองอย่างน้อย 2 อัน ===== */}
      {testimonials.length >= 2 && (
        <Section>
          <Eyebrow>{home.kindWords}</Eyebrow>
          <div className="mt-12 grid gap-14 md:grid-cols-[1fr_300px] md:gap-16">
            <figure>
              <RevealText
                as="blockquote"
                text={`“${testimonials[0].quote}”`}
                locale={lang}
                className="max-w-[640px] text-[28px] leading-[1.3] tracking-[-0.02em] sm:text-[36px]"
              />
              <figcaption className="mt-6 border-t pt-8 text-[15px]">
                {testimonials[0].name}
                <span className="mt-1 block text-[13px] text-muted-foreground">{testimonials[0].title}</span>
              </figcaption>
            </figure>
            <FadeIn>
              <figure className="md:pt-2">
                <blockquote className="text-[19px] leading-[1.6] text-soft sm:text-[21px]">
                  “{testimonials[1].quote}”
                </blockquote>
                <figcaption className="mt-6 text-[15px]">
                  {testimonials[1].name}
                  <span className="mt-1 block text-[13px] text-muted-foreground">{testimonials[1].title}</span>
                </figcaption>
              </figure>
            </FadeIn>
          </div>
        </Section>
      )}

      {/* ===== 5) Contact ===== */}
      <Section>
        <div className="grid gap-12 md:grid-cols-[1fr_300px] md:items-end">
          <div>
            <Eyebrow>{home.contactLabel}</Eyebrow>
            <RevealText
              text={home.contactTitle}
              locale={lang}
              className="mt-4 max-w-[600px] text-5xl leading-[0.95] tracking-[-0.04em] sm:text-[64px]"
            />
            <p className="mt-8 max-w-[440px] text-[15px] leading-relaxed text-muted-foreground">{home.contactText}</p>
          </div>
          <div className="space-y-6">
            <div>
              <Eyebrow>{home.email}</Eyebrow>
              <a href={`mailto:${site.email}`} className="mt-1.5 block text-[19px] hover:text-accent">
                {site.email}
              </a>
            </div>
            <div>
              <Eyebrow>{home.availability}</Eyebrow>
              <p className="mt-1.5 text-[15px]">{profile.availability}</p>
            </div>
            <Link
              href={`/${lang}/contact`}
              className="inline-flex h-11 items-center gap-3 rounded-full border px-5 text-[15px] transition-colors hover:bg-muted"
            >
              {home.startConversation.replace(" ↗", "")}
              <span className="text-accent">↗</span>
            </Link>
          </div>
        </div>
      </Section>
    </>
  );
}
