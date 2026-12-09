"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Container } from "@/components/layout";
import { LanguageSwitcher } from "@/components/language-switcher";
import { ThemeToggle } from "@/components/theme-toggle";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";
import { isActive } from "@/lib/nav";
import { cn } from "@/lib/utils";

type Props = {
  locale: Locale;
  nav: { label: string; href: string }[];
  ui: Dictionary["ui"];
  email: string;
};

export function SiteHeader({ locale, nav, ui, email }: Props) {
  const pathname = usePathname(); // URL ปัจจุบัน เช่น "/en/work"
  const [open, setOpen] = useState(false);
  const home = nav[0].href;

  return (
    <header className="sticky top-0 z-40 border-b bg-background/85 backdrop-blur-md">
      <Container className="flex h-[72px] items-center justify-between gap-4 sm:h-[83px]">
        <Link href={home} className="flex items-center gap-2 text-[17px] font-medium tracking-[-0.01em] whitespace-nowrap">
          {site.name}
          <span className="size-1.5 rounded-full bg-accent" />
        </Link>

        <div className="flex items-center gap-2 sm:gap-3">
          <LanguageSwitcher locale={locale} label={ui.language} />
          <ThemeToggle labels={{ toLight: ui.themeToLight, toDark: ui.themeToDark }} />

          {/* Sheet = เมนูเลื่อนออกมาจากด้านขวา (component จาก shadcn/ui) */}
          <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger
              aria-label={ui.menu}
              className="flex h-9 items-center gap-3 rounded-full border px-3.5 text-[11px] font-semibold tracking-[0.18em] uppercase transition-colors hover:bg-muted sm:px-5"
            >
              {/* จอเล็ก: โชว์แค่ไอคอน / จอใหญ่: โชว์คำว่า MENU ด้วย */}
              <span className="hidden sm:inline">{ui.menu}</span>
              {/* ไอคอนเมนู 2 ขีด (ขีดล่างสั้นกว่า) */}
              <span aria-hidden className="flex w-4 flex-col items-end gap-[3px]">
                <span className="h-px w-4 bg-current" />
                <span className="h-px w-2.5 bg-current" />
              </span>
            </SheetTrigger>

            <SheetContent side="right" className="w-full border-border bg-background p-8 sm:max-w-md">
              <SheetTitle>
                <span className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                  {ui.index}
                </span>
              </SheetTitle>

              <nav className="mt-10 flex flex-col gap-3">
                {nav.map((item, i) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "flex items-baseline gap-4 text-4xl tracking-[-0.03em] transition-colors",
                      isActive(pathname, item.href, home) ? "text-foreground" : "text-subtle hover:text-foreground",
                    )}
                  >
                    <span className="text-xs tracking-normal text-muted-foreground">0{i + 1}</span>
                    {item.label}
                  </Link>
                ))}
              </nav>

              <div className="mt-auto space-y-3 text-sm">
                <p className="text-[11px] font-medium tracking-[0.18em] text-muted-foreground uppercase">
                  {ui.elsewhere}
                </p>
                <div className="flex gap-5">
                  {site.socials.map((s) => (
                    <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                      {s.label}
                    </a>
                  ))}
                </div>
                <a href={`mailto:${email}`} className="block pt-4 text-muted-foreground hover:text-foreground">
                  {email}
                </a>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </Container>
    </header>
  );
}
