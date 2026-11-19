import type { Metadata } from "next";
import { ContactForm } from "@/components/contact-form";
import { FadeIn, RevealText } from "@/components/motion";
import { LiveDot, SectionLabel } from "@/components/section-label";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "Contact" };

// หน้า Contact (URL: "/contact")
export default function ContactPage() {
  return (
    <div className="mx-auto max-w-[1440px] px-4 pt-28 sm:px-8 sm:pt-36">
      <SectionLabel>{site.availability}</SectionLabel>
      <RevealText
        as="h1"
        text="Let’s make something worth using."
        className="mt-6 max-w-5xl text-5xl leading-[0.95] font-medium tracking-[-0.05em] sm:text-8xl"
      />
      <div className="mt-10 flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <p className="max-w-xl text-xl leading-snug">
          A sentence is enough to start. Tell me what you’re building, who it’s for, and what is currently getting in
          the way.
        </p>
        <p className="flex items-center gap-2 text-sm text-muted-foreground">
          <LiveDot /> Replies within two working days
        </p>
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-12">
        <FadeIn className="lg:col-span-7">
          <ContactForm />
        </FadeIn>

        <aside className="space-y-10 lg:col-span-4 lg:col-start-9">
          <Info label="Email">
            <a href={`mailto:${site.email}`} className="text-lg hover:text-accent">
              {site.email}
            </a>
            <p className="text-sm text-muted-foreground">Direct, no form required.</p>
          </Info>
          <Info label="Studio">
            <p className="text-lg">
              {site.city}, {site.country}
            </p>
            <p className="text-sm text-muted-foreground">{site.coordinatesFull}</p>
          </Info>
          <Info label="Availability">
            <p className="text-lg">{site.availability}</p>
            <p className="text-sm text-muted-foreground">Two projects at a time, with a long runway.</p>
          </Info>
          <Info label="Elsewhere">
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
