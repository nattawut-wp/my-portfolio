"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localizePath, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

// จำภาษาไว้ 1 ปี: ครั้งหน้าเข้า "/" จะถูกพาไปภาษานี้ (ดู src/proxy.ts)
// (เขียนไว้นอก component เพราะเป็นการแก้ค่าภายนอก ไม่ใช่ส่วนของการวาดหน้าจอ)
function rememberLocale(locale: Locale) {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
}

// ปุ่ม EN / TH — กดแล้วไปหน้าเดิมในอีกภาษา
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();

  return (
    <nav aria-label={label} className="flex items-center rounded-full border p-0.5 text-xs font-medium">
      {locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={localizePath(pathname, l)}
            onClick={() => rememberLocale(l)}
            aria-current={active ? "true" : undefined}
            className={cn(
              "rounded-full px-2.5 py-1 transition-colors",
              active ? "bg-foreground text-background" : "text-muted-foreground hover:text-foreground",
            )}
          >
            {l.toUpperCase()}
          </Link>
        );
      })}
    </nav>
  );
}
