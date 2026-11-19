import Link from "next/link";
import { RevealText } from "@/components/motion";
import { Separator } from "@/components/ui/separator";
import { site } from "@/data/site";
import type { Locale } from "@/i18n/config";
import type { Dictionary } from "@/i18n/dictionaries";

type Props = {
  locale: Locale;
  nav: { label: string; href: string }[];
  dict: Dictionary;
};

// Footer ใช้ทุกหน้า: ส่วน "Next project" + ลิงก์ + copyright
export function SiteFooter({ locale, nav, dict }: Props) {
  const { ui, profile } = dict;
  return (
    <footer className="mx-auto max-w-[1440px] px-4 pt-32 pb-8 sm:px-8">
      <p className="text-[11px] tracking-[0.18em] text-muted-foreground uppercase">{ui.nextProject}</p>
      <RevealText
        text={ui.footerCta}
        locale={locale}
        className="mt-6 max-w-5xl text-5xl font-medium tracking-[-0.04em] text-balance sm:text-7xl lg:text-[96px] lg:leading-[0.95]"
      />
      <a
        href={`mailto:${site.email}`}
        className="mt-10 inline-flex items-center gap-3 text-xl text-muted-foreground transition-colors hover:text-accent sm:text-2xl"
      >
        {site.email} <span aria-hidden>↗</span>
      </a>

      <Separator className="mt-24 mb-10" />

      <div className="grid grid-cols-2 gap-10 text-sm sm:grid-cols-4">
        <div className="space-y-3">
          <p className="text-muted-foreground">{ui.index}</p>
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="block hover:text-accent">
              {item.label}
            </Link>
          ))}
        </div>
        <div className="space-y-3">
          <p className="text-muted-foreground">{ui.elsewhere}</p>
          {site.socials.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="block hover:text-accent">
              {s.label}
            </a>
          ))}
        </div>
      </div>

      <div className="mt-20 flex flex-col justify-between gap-2 text-xs text-muted-foreground sm:flex-row">
        <p>
          © {site.year} {site.name}. {ui.rights}
        </p>
        <p>
          {profile.city}, {profile.country} — {site.coordinates}
        </p>
      </div>
    </footer>
  );
}
