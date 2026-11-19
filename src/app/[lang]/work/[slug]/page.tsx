import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn, RevealText } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { projectMedia } from "@/data/site";
import { hasLocale, locales } from "@/i18n/config";
import { getDictionary, getProject } from "@/i18n/dictionaries";

// [slug] ในชื่อโฟลเดอร์ = ส่วนของ URL ที่เปลี่ยนได้ เช่น /en/work/vessel, /th/work/lumen
// หน้านี้ "หน้าเดียว" ใช้แสดงได้ทุกโปรเจกต์ ทุกภาษา

// บอก Next.js ล่วงหน้าว่ามีหน้าไหนบ้าง (2 ภาษา × 4 โปรเจกต์) → สร้างเป็น HTML ตอน build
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
    <article className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
      <Link href={`/${lang}/work`} className="text-sm text-muted-foreground hover:text-foreground">
        ← {ui.allWork}
      </Link>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Badge variant="outline" className="rounded-full">
          {ui.caseStudy}
        </Badge>
        <span className="text-sm text-muted-foreground">
          {project.client} · {project.year}
        </span>
      </div>

      <RevealText
        as="h1"
        text={project.title}
        className="mt-6 text-[18vw] leading-[0.85] font-medium tracking-[-0.06em] lg:text-[200px]"
      />
      <div className="mt-8 grid gap-6 md:grid-cols-12">
        <p className="text-2xl leading-snug font-medium tracking-[-0.02em] md:col-span-7 sm:text-3xl">
          {project.summary}
        </p>
        <p className="text-sm text-muted-foreground md:col-span-4 md:col-start-9 md:text-right">{project.tags}</p>
      </div>

      <FadeIn className="mt-16">
        <div className="relative aspect-[16/9] overflow-hidden rounded-2xl bg-muted">
          <Image
            src={project.cover}
            alt={`${project.title} ${ui.coverAlt}`}
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
        </div>
      </FadeIn>

      {/* Overview */}
      <section className="mt-24 grid gap-12 md:grid-cols-12">
        <dl className="grid grid-cols-2 gap-6 md:col-span-4 md:grid-cols-1">
          {overview.map((item) => (
            <div key={item.label}>
              <dt className="text-xs text-muted-foreground">{item.label}</dt>
              <dd className="mt-1">{item.value}</dd>
            </div>
          ))}
        </dl>
        <p className="text-3xl leading-tight font-medium tracking-[-0.03em] md:col-span-8 sm:text-4xl">{project.lead}</p>
      </section>

      <Separator className="my-24" />

      {/* เนื้อหาแต่ละหัวข้อ + รูปคั่นกลาง */}
      <div className="space-y-24">
        {project.sections.map((section, i) => (
          <div key={section.heading} className="space-y-24">
            <FadeIn>
              <section className="grid gap-6 md:grid-cols-12">
                <h2 className="text-2xl font-medium tracking-[-0.02em] md:col-span-4">{section.heading}</h2>
                <div className="space-y-5 text-lg leading-relaxed text-muted-foreground md:col-span-7 md:col-start-6">
                  {section.paragraphs.map((p) => (
                    <p key={p.slice(0, 20)}>{p}</p>
                  ))}
                </div>
              </section>
            </FadeIn>

            {project.images[i] && (
              <FadeIn>
                <div className="relative aspect-[3/2] overflow-hidden rounded-2xl bg-muted">
                  <Image
                    src={project.images[i]}
                    alt={`${project.title} ${ui.detailAlt}`}
                    fill
                    sizes="100vw"
                    className="object-cover"
                  />
                </div>
              </FadeIn>
            )}
          </div>
        ))}
      </div>

      {/* Next project */}
      <Link href={`/${lang}/work/${next.slug}`} className="group mt-32 block border-t pt-10">
        <p className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase">{ui.nextProject}</p>
        <p className="mt-4 flex items-center justify-between text-5xl font-medium tracking-[-0.04em] transition-colors group-hover:text-accent sm:text-8xl">
          {next.title}
          <span className="transition-transform group-hover:translate-x-2">→</span>
        </p>
      </Link>
    </article>
  );
}
