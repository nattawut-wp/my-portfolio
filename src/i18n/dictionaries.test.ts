import { describe, expect, it } from "vitest";
import { locales } from "@/i18n/config";
import { getDictionary, getProject, getProjects } from "@/i18n/dictionaries";
import { projectMedia } from "@/data/site";

// เดินทุก key ในอ็อบเจกต์ แล้วคืนรายการ "path: ชนิด" เช่น "home.title: string"
function shape(value: unknown, path = ""): string[] {
  if (Array.isArray(value)) {
    return [`${path}: array(${value.length})`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))];
  }
  if (value && typeof value === "object") {
    return Object.entries(value).flatMap(([k, v]) => shape(v, path ? `${path}.${k}` : k));
  }
  return [`${path}: ${typeof value}`];
}

// เก็บ string ทุกตัวในอ็อบเจกต์
function strings(value: unknown): string[] {
  if (typeof value === "string") return [value];
  if (value && typeof value === "object") return Object.values(value).flatMap(strings);
  return [];
}

describe("dictionaries", () => {
  const en = getDictionary("en");
  const th = getDictionary("th");

  it("Thai has exactly the same keys and list lengths as English", () => {
    expect(shape(th)).toEqual(shape(en));
  });

  it.each(locales)("%s has no empty text", (locale) => {
    const empty = strings(getDictionary(locale)).filter((s) => s.trim() === "");
    expect(empty).toEqual([]);
  });

  it("Thai is actually translated", () => {
    expect(th.ui.menu).not.toBe(en.ui.menu);
    expect(th.home.workTitle).not.toBe(en.home.workTitle);
    expect(th.home.workTitle).toMatch(/[฀-๿]/); // มีตัวอักษรไทย
  });

  it.each(locales)("%s has text for every project", (locale) => {
    const dict = getDictionary(locale);
    expect(Object.keys(dict.projects).sort()).toEqual(projectMedia.map((p) => p.slug).sort());
  });
});

describe("getProjects", () => {
  it("merges images with the text of the chosen language, in display order", () => {
    const projects = getProjects("th");
    expect(projects.map((p) => p.slug)).toEqual(projectMedia.map((p) => p.slug));
    expect(projects[0].cover).toBe(projectMedia[0].cover);
    expect(projects[0].summary).toBe(getDictionary("th").projects[projectMedia[0].slug].summary);
  });
});

describe("getProject", () => {
  it("finds a project and the one after it (wrapping around)", () => {
    const last = projectMedia.at(-1)!.slug;
    const result = getProject("en", last);
    expect(result?.project.slug).toBe(last);
    expect(result?.next.slug).toBe(projectMedia[0].slug);
  });

  it("returns null for an unknown slug", () => {
    expect(getProject("en", "nope")).toBeNull();
  });
});
