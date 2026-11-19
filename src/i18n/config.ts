// ตั้งค่าภาษาของเว็บ — เพิ่มภาษาใหม่ได้ที่ locales (แล้วสร้าง dictionary ให้ภาษานั้น)

export const locales = ["en", "th"] as const;
export type Locale = (typeof locales)[number]; // = "en" | "th"
export const defaultLocale: Locale = "en";

// ชื่อ cookie ที่จำว่าผู้ใช้เลือกภาษาอะไรไว้
export const LOCALE_COOKIE = "NEXT_LOCALE";

/** เช็กว่า string นี้เป็นภาษาที่เว็บรองรับไหม (และบอก TypeScript ว่าเป็น Locale) */
export function hasLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

/** ตัดเอาส่วนแรกของ path ถ้าเป็นภาษา เช่น "/th/work" → { locale: "th", rest: "/work" } */
function splitLocale(pathname: string): { locale: Locale | null; rest: string } {
  const [, first = "", ...others] = pathname.split("/");
  if (hasLocale(first)) {
    const rest = others.filter(Boolean).join("/");
    return { locale: first, rest: rest ? `/${rest}` : "" };
  }
  return { locale: null, rest: pathname === "/" ? "" : pathname };
}

/** เปลี่ยนภาษาใน path: localizePath("/en/work", "th") → "/th/work" */
export function localizePath(pathname: string, locale: Locale): string {
  return `/${locale}${splitLocale(pathname).rest}`;
}

/**
 * ใช้ใน proxy: ถ้า URL ยังไม่มีภาษา ให้คืน path ใหม่ที่ควร redirect ไป
 * (ใช้ภาษาจาก cookie ถ้ามี ไม่งั้นใช้ภาษาเริ่มต้น) — ถ้ามีภาษาแล้วคืน null
 */
export function getLocaleRedirect(pathname: string, cookieLocale: string | undefined): string | null {
  if (splitLocale(pathname).locale) return null;
  const locale = cookieLocale && hasLocale(cookieLocale) ? cookieLocale : defaultLocale;
  return localizePath(pathname, locale);
}
