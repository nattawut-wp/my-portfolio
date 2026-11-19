import type { Metadata } from "next";
import { Inter } from "next/font/google";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { site } from "@/data/site";
import "./globals.css";

// ฟอนต์ Inter (ตัวเดียวกับในดีไซน์ Framer) — Next.js โหลดให้เองตอน build
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.name} — ${site.role}`,
    template: `%s — ${site.name}`, // หน้าอื่นจะเป็น "Work — Elias Marlow"
  },
  description: site.description,
};

// layout = โครงที่ทุกหน้าใช้ร่วมกัน (header ด้านบน, footer ด้านล่าง)
export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="min-h-screen">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
