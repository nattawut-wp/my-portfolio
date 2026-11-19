import { projectMedia, type ProjectSlug } from "@/data/site";
import type { Locale } from "./config";
import en, { type Dictionary } from "./dictionaries/en";
import th from "./dictionaries/th";

export type { Dictionary };

const dictionaries: Record<Locale, Dictionary> = { en, th };

/** ดึงข้อความทั้งหมดของภาษานั้น */
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}

// โปรเจกต์ 1 ชิ้น = รูป/ปี (จาก site.ts) + ข้อความ (จาก dictionary)
export type Project = (typeof projectMedia)[number] & Dictionary["projects"][ProjectSlug];

/** รายการโปรเจกต์ทั้งหมดในภาษาที่เลือก เรียงตาม projectMedia */
export function getProjects(locale: Locale): Project[] {
  const text = getDictionary(locale).projects;
  return projectMedia.map((media) => ({ ...media, ...text[media.slug] }));
}

/** หาโปรเจกต์จาก slug พร้อมโปรเจกต์ถัดไป (ตัวสุดท้ายวนกลับไปตัวแรก) */
export function getProject(locale: Locale, slug: string): { project: Project; next: Project } | null {
  const projects = getProjects(locale);
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1) return null;
  return { project: projects[index], next: projects[(index + 1) % projects.length] };
}
