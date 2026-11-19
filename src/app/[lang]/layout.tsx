import type { Metadata } from "next";
import { Inter, Noto_Sans_Thai } from "next/font/google";
import { notFound } from "next/navigation";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { hasLocale, localizePath, locales } from "@/i18n/config";
import { getDictionary } from "@/i18n/dictionaries";
import { site } from "@/data/site";
import "../globals.css";

// ฟอนต์อังกฤษ (ตัวเดียวกับในดีไซน์ Framer) + ฟอนต์ไทย
const inter = Inter({ variable: "--font-inter", subsets: ["latin"] });
const notoThai = Noto_Sans_Thai({ variable: "--font-thai", subsets: ["thai"] });

// สร้างหน้าไว้ล่วงหน้าทั้ง /en และ /th ตอน build
export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }: LayoutProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  if (!hasLocale(lang)) return {};
  const { meta } = getDictionary(lang);
  return {
    title: { default: meta.title, template: `%s — ${site.name}` },
    description: meta.description,
  };
}

// layout = โครงที่ทุกหน้าใช้ร่วมกัน (header ด้านบน, footer ด้านล่าง)
export default async function RootLayout({ children, params }: LayoutProps<"/[lang]">) {
  const { lang } = await params;
  if (!hasLocale(lang)) notFound(); // ภาษาที่ไม่รองรับ → 404

  const dict = getDictionary(lang);
  const nav = site.routes.map((route, i) => ({ label: dict.nav[i], href: localizePath(route, lang) }));

  return (
    // suppressHydrationWarning: next-themes จะเติม class="dark" ที่ <html> ก่อน React โหลด (ป้องกันจอกะพริบ)
    <html lang={lang} className={`${inter.variable} ${notoThai.variable}`} suppressHydrationWarning>
      {/* flex + flex-1 ที่ main = ถ้าเนื้อหาสั้น footer จะยังอยู่ล่างสุดของจอ */}
      <body className="flex min-h-screen flex-col">
        <ThemeProvider>
          <SiteHeader locale={lang} nav={nav} ui={dict.ui} email={site.email} />
          <main className="flex-1">{children}</main>
          <SiteFooter nav={nav} dict={dict} />
        </ThemeProvider>
      </body>
    </html>
  );
}
