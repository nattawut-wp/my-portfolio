import Image from "next/image";
import Link from "next/link";
import type { Locale } from "@/i18n/config";
import type { Project } from "@/i18n/dictionaries";

// การ์ดโปรเจกต์ 1 ใบ — ใช้ทั้งหน้าแรกและหน้า Work
export function ProjectCard({
  project,
  locale,
  coverAlt,
  priority = false,
}: {
  project: Project;
  locale: Locale;
  coverAlt: string;
  priority?: boolean;
}) {
  return (
    <Link href={`/${locale}/work/${project.slug}`} className="group block">
      <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-muted">
        <Image
          src={project.cover}
          alt={`${project.title} ${coverAlt}`}
          fill
          priority={priority}
          sizes="(min-width: 768px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        {/* วงกลมลูกศร โผล่ตอน hover */}
        <span className="absolute top-4 right-4 flex size-11 scale-75 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-all duration-300 group-hover:scale-100 group-hover:opacity-100">
          ↗
        </span>
      </div>
      <div className="mt-4 flex items-baseline justify-between gap-4">
        <div className="flex items-baseline gap-4">
          <span className="text-xs text-muted-foreground tabular-nums">{project.year}</span>
          <h3 className="text-2xl font-medium tracking-[-0.02em] transition-colors group-hover:text-accent">
            {project.title}
          </h3>
        </div>
        <p className="text-right text-sm text-muted-foreground">{project.tags}</p>
      </div>
    </Link>
  );
}
