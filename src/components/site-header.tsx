"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Sheet, SheetContent, SheetTitle, SheetTrigger } from "@/components/ui/sheet";
import { site } from "@/data/site";
import { cn } from "@/lib/utils";

export function SiteHeader() {
  const pathname = usePathname(); // URL ปัจจุบัน เช่น "/work"
  const [open, setOpen] = useState(false);

  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-gradient-to-b from-background/90 to-transparent backdrop-blur-[2px]">
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-5 sm:px-8">
        <Link href="/" className="text-[15px] font-medium tracking-tight text-[#f4f1ea]">
          {site.name}
        </Link>

        {/* Sheet = เมนูเลื่อนออกมาจากด้านขวา (component จาก shadcn/ui) */}
        <Sheet open={open} onOpenChange={setOpen}>
          <SheetTrigger className="group flex items-center gap-2 text-[15px] font-medium text-[#f4f1ea]">
            Menu
            <span className="size-1.5 rounded-full bg-accent transition-transform group-hover:scale-150" />
          </SheetTrigger>

          <SheetContent side="right" className="w-full border-border bg-background p-8 sm:max-w-md">
            <SheetTitle className="text-[11px] font-normal tracking-[0.18em] text-muted-foreground uppercase">
              Index
            </SheetTitle>

            <nav className="mt-10 flex flex-col gap-2">
              {site.nav.map((item, i) => {
                const active =
                  item.href === "/" ? pathname === "/" : pathname.startsWith(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className={cn(
                      "group flex items-baseline gap-4 text-5xl font-medium tracking-[-0.03em] transition-colors",
                      active ? "text-foreground" : "text-subtle hover:text-foreground",
                    )}
                  >
                    <span className="text-xs tracking-normal text-muted-foreground">
                      0{i + 1}
                    </span>
                    {item.label}
                  </Link>
                );
              })}
            </nav>

            <div className="mt-auto space-y-3 text-sm">
              <p className="text-muted-foreground">Elsewhere</p>
              <div className="flex gap-5">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="hover:text-accent">
                    {s.label}
                  </a>
                ))}
              </div>
              <a href={`mailto:${site.email}`} className="block pt-4 text-muted-foreground hover:text-foreground">
                {site.email}
              </a>
            </div>
          </SheetContent>
        </Sheet>
      </div>
    </header>
  );
}
