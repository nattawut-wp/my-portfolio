"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { LOCALE_COOKIE, localizePath, locales, type Locale } from "@/i18n/config";
import { cn } from "@/lib/utils";

// ปุ่ม EN / TH — กดแล้วไปหน้าเดิมในอีกภาษา
export function LanguageSwitcher({ locale, label }: { locale: Locale; label: string }) {
  const pathname = usePathname();

  function remember(next: Locale) {
    // จำภาษาไว้ 1 ปี: ครั้งหน้าเข้า "/" จะถูกพาไปภาษานี้ (ดู src/proxy.ts)
    document.cookie = `${LOCALE_COOKIE}=${next}; path=/; max-age=31536000; samesite=lax`;
  }

  return (
    <nav aria-label={label} className="flex items-center rounded-full border p-0.5 text-xs font-medium">
      {locales.map((l) => {
        const active = l === locale;
        return (
          <Link
            key={l}
            href={localizePath(pathname, l)}
            onClick={() => remember(l)}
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
