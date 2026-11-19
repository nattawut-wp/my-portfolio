// ============================================================
//  ข้อมูลที่ "ไม่เปลี่ยนตามภาษา" อยู่ที่นี่ (ชื่อ, อีเมล, ลิงก์, รูป)
//  ส่วนข้อความที่ต้องแปล อยู่ใน src/i18n/dictionaries/en.ts และ th.ts
// ============================================================

export const site = {
  name: "Elias Marlow",
  year: "2026",
  email: "hello@eliasmarlow.com",
  coordinates: "55.6761° N",
  coordinatesFull: "55.6761° N, 12.5683° E · CET",
  socials: [
    { label: "LinkedIn", href: "https://www.linkedin.com/" },
    { label: "Instagram", href: "https://www.instagram.com/" },
    { label: "Dribbble", href: "https://dribbble.com/" },
  ],
  // path ของแต่ละหน้า (ภาษาจะถูกเติมข้างหน้าให้อัตโนมัติ เช่น /th/work)
  routes: ["/", "/work", "/about", "/contact"] as const,
  portrait: "/images/portrait.jpg",
  portraitAbout: "/images/portrait-about.jpg",
};

// รูปและข้อมูลของแต่ละโปรเจกต์ — ลำดับในนี้ = ลำดับที่แสดงบนเว็บ
// ข้อความของโปรเจกต์ (ชื่อ, คำอธิบาย) อยู่ใน dictionary ใต้ key เดียวกับ slug
export const projectMedia = [
  {
    slug: "vessel",
    year: "2026",
    cover: "/images/vessel-cover.jpg",
    images: ["/images/vessel-1.jpg", "/images/vessel-2.jpg"],
  },
  {
    slug: "lumen",
    year: "2025",
    cover: "/images/lumen-cover.jpg",
    images: ["/images/lumen-1.jpg", "/images/lumen-2.jpg"],
  },
  {
    slug: "halden",
    year: "2024",
    cover: "/images/halden-cover.jpg",
    images: ["/images/halden-1.jpg", "/images/halden-2.jpg"],
  },
  {
    slug: "formwork",
    year: "2023",
    cover: "/images/formwork-cover.jpg",
    images: ["/images/formwork-1.jpg", "/images/formwork-2.jpg"],
  },
] as const;

export type ProjectSlug = (typeof projectMedia)[number]["slug"]; // "vessel" | "lumen" | ...
