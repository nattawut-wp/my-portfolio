import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { FadeIn, RevealText } from "@/components/motion";
import { LiveDot, SectionLabel } from "@/components/section-label";
import { site } from "@/data/site";
import { hasLocale } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";

export async function generateMetadata({ params }: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return { title: hasLocale(lang) ? getDictionary(lang).nav[3] : "Contact" };
}

// หน้า Contact (URL: "/en/contact" หรือ "/th/contact")
export default async function ContactPage({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound();

  const { contact, profile, home, ui } = getDictionary(lang);

  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
      <SectionLabel>{profile.availability}</SectionLabel>
      <RevealText
        as="h1"
        text={contact.title}
        locale={lang}
        className="mt-6 max-w-5xl text-5xl leading-[0.95] font-medium tracking-[-0.05em] sm:text-8xl"
      />
      <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="max-w-xl text-xl leading-snug">{contact.intro}</p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <LiveDot /> {contact.replies}
        </p>
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-12">
        <FadeIn className="lg:col-span-7">
          <ContactForm t={contact.form} email={site.email} />
        </FadeIn>

        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          <Info label={home.email}>
            <a href={`mailto:${site.email}`} className="text-lg hover:text-accent">
              {site.email}
            </a>
            <p className="text-sm text-muted-foreground">{contact.emailNote}</p>
          </Info>
          <Info label={contact.studio}>
            <p className="text-lg">
              {profile.city}, {profile.country}
            </p>
            <p className="text-sm text-muted-foreground">{site.coordinatesFull}</p>
          </Info>
          <Info label={home.availability}>
            <p className="text-lg">{profile.availability}</p>
            <p className="text-sm text-muted-foreground">{contact.availabilityNote}</p>
          </Info>
          <Info label={ui.elsewhere}>
            {site.socials.map((s) => (
              <a key={s.label} href={s.href} target="_blank" rel="noreferrer" className="block text-lg hover:text-accent">
                {s.label} ↗
              </a>
            ))}
          </Info>
        </aside>
      </div>
    </div>
  );
}

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1 border-t pt-5">
      <p className="mb-3 text-xs text-muted-foreground">{label}</p>
      {children}
    </div>
  );
}
