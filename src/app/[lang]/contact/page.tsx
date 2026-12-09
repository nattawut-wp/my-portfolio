import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ContactForm } from "@/components/contact-form";
import { Container, Eyebrow } from "@/components/layout";
import { FadeIn, RevealText } from "@/components/motion";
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

  const { contact, profile, home, ui, nav } = getDictionary(lang);

  return (
    <section className="pt-16 pb-24 sm:pt-[140px] sm:pb-32">
      <Container>
        <div className="flex justify-between gap-4">
          <Eyebrow>{nav[3]}</Eyebrow>
          <Eyebrow>{profile.availability}</Eyebrow>
        </div>

        <RevealText
          as="h1"
          text={contact.title}
          locale={lang}
          className="mt-12 max-w-[820px] text-5xl leading-[0.95] tracking-[-0.04em] sm:text-[80px]"
        />
        <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <p className="max-w-[500px] text-[19px] leading-[1.6] text-muted-foreground">{contact.intro}</p>
          <p className="text-[13px] text-muted-foreground">{contact.replies}</p>
        </div>

        <div className="mt-16 grid gap-12 lg:grid-cols-[1fr_320px] lg:gap-16">
          <FadeIn>
            <ContactForm t={contact.form} email={site.email} />
          </FadeIn>

          <aside className="space-y-8 pt-2">
            <Info label={home.email}>
              <a href={`mailto:${site.email}`} className="text-[17px] hover:text-accent">
                {site.email}
              </a>
              <Note>{contact.emailNote}</Note>
            </Info>
            <Info label={contact.studio}>
              <p className="text-[17px]">
                {profile.city}, {profile.country}
              </p>
              <Note>{site.coordinatesFull}</Note>
            </Info>
            <Info label={home.availability}>
              <p className="text-[17px]">{profile.availability}</p>
              <Note>{contact.availabilityNote}</Note>
            </Info>
            <Info label={ui.elsewhere}>
              {site.socials.map((s) => (
                <a
                  key={s.label}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  className="block text-[15px] leading-7 text-muted-foreground hover:text-foreground"
                >
                  {s.label} ↗
                </a>
              ))}
            </Info>
            <div className="border-t pt-8">
              <p className="text-[19px] leading-snug text-soft">{contact.noteTitle}</p>
              <Note>{contact.noteText}</Note>
            </div>
          </aside>
        </div>
      </Container>
    </section>
  );
}

function Info({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <Eyebrow className="mb-2 text-[10px]">{label}</Eyebrow>
      {children}
    </div>
  );
}

function Note({ children }: { children: React.ReactNode }) {
  return <p className="mt-1 text-[13px] text-muted-foreground">{children}</p>;
}
