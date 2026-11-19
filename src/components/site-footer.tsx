"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container, Eyebrow } from "@/components/layout";
import { site } from "@/data/site";
import type { Dictionary } from "@/i18n/dictionaries";
import { isActive } from "@/lib/nav";
import { cn } from "@/lib/utils";

type Props = {
  nav: { label: string; href: string }[];
  dict: Dictionary;
};

// Footer ใช้ทุกหน้า: "Next project" + ลิงก์ (หน้าที่เปิดอยู่จะเป็นสีขาว) + แถบ copyright
export function SiteFooter({ nav, dict }: Props) {
  const pathname = usePathname();
  const { ui, profile } = dict;
  const home = nav[0].href;

  return (
    <footer className="border-t">
      <Container className="flex flex-col justify-between gap-12 py-20 md:flex-row">
        <div className="max-w-md">
          <Eyebrow>{ui.nextProject}</Eyebrow>
          <p className="mt-4 text-2xl leading-snug tracking-[-0.02em] sm:text-[27px]">{ui.footerCta}</p>
          <a href={`mailto:${site.email}`} className="mt-5 inline-block text-[17px] hover:text-accent">
            {site.email}
          </a>
        </div>

        <div className="flex gap-16 text-[15px] sm:gap-[72px]">
          <div className="space-y-3">
            <Eyebrow className="mb-4">{ui.index}</Eyebrow>
            {nav.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "block transition-colors",
                  isActive(pathname, item.href, home) ? "text-foreground" : "text-muted-foreground hover:text-foreground",
                )}
              >
                {item.label}
              </Link>
            ))}
          </div>
          <div className="space-y-3">
            <Eyebrow className="mb-4">{ui.elsewhere}</Eyebrow>
            {site.socials.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noreferrer"
                className="block text-muted-foreground transition-colors hover:text-foreground"
              >
                {s.label}
              </a>
            ))}
          </div>
        </div>
      </Container>

      <Container>
        <div className="flex flex-col justify-between gap-2 border-t py-8 text-[13px] text-muted-foreground sm:flex-row">
          <p>
            © {site.year} {site.name}. {ui.rights}
          </p>
          <p>
            {profile.city}, {profile.country} — {site.coordinates}
          </p>
          <p>{ui.builtWith}</p>
        </div>
      </Container>
    </footer>
  );
}
