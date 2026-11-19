import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FadeIn, RevealText } from "@/components/motion";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { projects } from "@/data/site";

// [slug] ในชื่อโฟลเดอร์ = ส่วนของ URL ที่เปลี่ยนได้ เช่น /work/vessel, /work/lumen
// หน้านี้ "หน้าเดียว" ใช้แสดงได้ทุกโปรเจกต์

// บอก Next.js ล่วงหน้าว่ามี slug อะไรบ้าง → สร้างเป็นหน้า HTML ตอน build (เร็วมาก)
export function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/work/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((p) => p.slug === slug);
  return { title: project?.title ?? "Not found", description: project?.summary };
}

export default async function ProjectPage({ params }: PageProps<"/work/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) notFound(); // ไม่เจอโปรเจกต์ → หน้า 404

  const project = projects[index];
  const next = projects[(index + 1) % projects.length]; // โปรเจกต์ถัดไป (วนกลับไปอันแรก)

  const overview = [
    { label: "Client", value: project.client },
    { label: "Year", value: project.year },
    { label: "Role", value: project.role },
    { label: "Disciplines", value: project.tags },
  ];

  return (
    <article className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
      <Link href="/work" className="text-sm text-muted-foreground hover:text-foreground">
        ← All work
      </Link>

      <div className="mt-10 flex flex-wrap items-center gap-3">
        <Badge variant="outline" className="rounded-full">
          Case study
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
          <Image src={project.cover} alt={`${project.title} project cover`} fill priority sizes="100vw" className="object-cover" />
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
        <p className="text-3xl leading-tight font-medium tracking-[-0.03em] md:col-span-8 sm:text-4xl">
          {project.lead}
        </p>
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
                  <Image src={project.images[i]} alt={`${project.title} detail`} fill sizes="100vw" className="object-cover" />
                </div>
              </FadeIn>
            )}
          </div>
        ))}
      </div>

      {/* Next project */}
      <Link href={`/work/${next.slug}`} className="group mt-32 block border-t pt-10">
        <p className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase">Next project</p>
        <p className="mt-4 flex items-center justify-between text-5xl font-medium tracking-[-0.04em] transition-colors group-hover:text-accent sm:text-8xl">
          {next.title}
          <span className="transition-transform group-hover:translate-x-2">→</span>
        </p>
      </Link>
    </article>
  );
}
