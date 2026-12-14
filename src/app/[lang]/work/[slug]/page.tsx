import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Container, Eyebrow, FramedImage, Section } from "@/components/layout";
import { FadeIn, RevealText } from "@/components/motion";
import { projectMedia } from "@/data/site";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary, getProject } from "@/i18n/dictionaries";

// [slug] ในชื่อโฟลเดอร์ = ส่วนของ URL ที่เปลี่ยนได้ เช่น /en/work/photo-ecommerce, /th/work/pharmacy-ecommerce
// หน้านี้ "หน้าเดียว" ใช้แสดงได้ทุกโปรเจกต์ ทุกภาษา

// บอก Next.js ล่วงหน้าว่ามีหน้าไหนบ้าง (2 ภาษา × จำนวนโปรเจกต์) → สร้างเป็น HTML ตอน build
export function generateStaticParams() {
  return locales.flatMap((lang) => projectMedia.map((p) => ({ lang, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[lang]/work/[slug]">): Promise<Metadata> {
  const { lang, slug } = await params;
  const found = hasLocale(lang) ? getProject(lang, slug) : null;
  return { title: found?.project.title ?? "Not found", description: found?.project.summary };
}

export default async function ProjectPage({ params }: PageProps<"/[lang]/work/[slug]">) {
  const { lang, slug } = await params;
  if (!hasLocale(lang)) notFound();
  const found = getProject(lang, slug);
  if (!found) notFound(); // ไม่เจอโปรเจกต์ → หน้า 404

  const { project, next } = found;
  const { ui } = getDictionary(lang);

  const overview = [
    { label: ui.overview.client, value: project.client },
    { label: ui.overview.year, value: project.year },
    { label: ui.overview.role, value: project.role },
    { label: ui.overview.disciplines, value: project.tags },
  ];

  return (
    <>
      <article className="pt-16 pb-24 sm:pt-[120px]">
        <Container>
          <div className="flex items-center justify-between gap-4">
            <Link href={`/${lang}/work`} className="text-[13px] text-muted-foreground hover:text-foreground">
              ← {ui.allWork}
            </Link>
            <Eyebrow>{ui.caseStudy}</Eyebrow>
          </div>

          <p className="mt-8 flex items-center gap-3 text-[13px] text-muted-foreground">
            {project.client}
            <span className="size-1 rounded-full bg-accent" />
            {project.year}
          </p>
          <RevealText
            as="h1"
            text={project.title}
            className="mt-3 text-6xl leading-[0.95] tracking-[-0.04em] sm:text-[96px]"
          />
          <p className="mt-4 max-w-[760px] text-[19px] leading-snug text-soft sm:text-[22px]">{project.summary}</p>
          {/* ลิงก์เว็บจริง — แสดงเฉพาะโปรเจกต์ที่มี url */}
          {project.url && (
            <a
              href={project.url}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex h-11 items-center rounded-full border px-5 text-[15px] transition-colors hover:bg-muted"
            >
              {ui.visitSite}
            </a>
          )}
          {/* บัญชีทดสอบ — แสดงเฉพาะโปรเจกต์ที่ต้อง login และมี demo */}
          {project.demo && (
            <div className="mt-6 max-w-[420px] rounded-2xl border px-5 py-4 text-[14px]">
              <p className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                {ui.demo.title}
              </p>
              <dl className="mt-3 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1.5">
                <dt className="text-muted-foreground">{ui.demo.email}</dt>
                <dd className="font-mono select-all">{project.demo.email}</dd>
                <dt className="text-muted-foreground">{ui.demo.password}</dt>
                <dd className="font-mono select-all">{project.demo.password}</dd>
              </dl>
              <p className="mt-3 text-[12px] text-muted-foreground">{ui.demo.note}</p>
            </div>
          )}

          <FadeIn className="mt-12">
            <FramedImage
              src={project.cover}
              alt={`${project.title} ${ui.coverAlt}`}
              priority
              sizes="(min-width: 1240px) 1200px, 100vw"
              className="aspect-[15/7]"
            />
            <div className="mt-3 flex justify-between gap-4 text-[12px] text-muted-foreground">
              <span>{project.tags}</span>
              <span>
                {ui.projectImagery} — {project.year}
              </span>
            </div>
          </FadeIn>

          {/* Overview (ซ้าย) + เนื้อหา (ขวา) */}
          <div className="mt-20 grid gap-12 md:grid-cols-[260px_1fr] md:gap-20">
            <aside>
              <Eyebrow className="mb-4">{ui.overview.title}</Eyebrow>
              <dl>
                {overview.map((item) => (
                  <div key={item.label} className="border-t py-3">
                    <dt className="text-[10px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                      {item.label}
                    </dt>
                    <dd className="mt-1 text-[13px]">{item.value}</dd>
                  </div>
                ))}
              </dl>
            </aside>

            <div className="max-w-[860px]">
              <p className="text-2xl leading-snug tracking-[-0.01em] sm:text-[27px]">{project.lead}</p>
              {project.sections.map((section) => (
                <section key={section.heading} className="mt-12">
                  <h2 className="text-[28px] tracking-[-0.02em] sm:text-[32px]">{section.heading}</h2>
                  <div className="mt-4 space-y-5 text-[17px] leading-[1.75] text-muted-foreground">
                    {section.paragraphs.map((p) => (
                      <p key={p.slice(0, 24)}>{p}</p>
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </div>

          {/* รูปเพิ่มเติม เรียงเป็นตาราง 2 คอลัมน์ (มีกี่รูปก็ได้) */}
          <div className="mt-20 grid gap-6 sm:grid-cols-2">
            {project.images.map((src) => (
              <FadeIn key={src}>
                <FramedImage
                  src={src}
                  alt={`${project.title} ${ui.detailAlt}`}
                  sizes="(min-width: 640px) 600px, 100vw"
                  className="aspect-[16/10]"
                />
              </FadeIn>
            ))}
          </div>
        </Container>
      </article>

      {/* Next project */}
      <Section>
        <Link href={`/${lang}/work/${next.slug}`} className="group flex items-center justify-between gap-8">
          <div>
            <Eyebrow>{ui.nextProject}</Eyebrow>
            <p className="mt-3 text-5xl tracking-[-0.03em] transition-colors group-hover:text-accent">{next.title}</p>
            <p className="mt-3 flex items-center gap-3 text-[13px] text-muted-foreground">
              {next.tags}
              <span className="text-accent">↗</span>
            </p>
          </div>
          <FramedImage
            src={next.cover}
            alt=""
            hover
            sizes="300px"
            className="hidden aspect-[16/10] w-[300px] shrink-0 sm:block"
          />
        </Link>
      </Section>
    </>
  );
}
