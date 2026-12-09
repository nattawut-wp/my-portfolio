// ============================================================
//  ข้อมูลที่ "ไม่เปลี่ยนตามภาษา" อยู่ที่นี่ (ชื่อ, อีเมล, ลิงก์, รูป)
//  ส่วนข้อความที่ต้องแปล อยู่ใน src/i18n/dictionaries/en.ts และ th.ts
// ============================================================

export const site = {
  name: "Nattawut Wanphen",
  year: "2026",
  email: "wanphen.nw@gmail.com",
  coordinates: "13.7563° N",
  coordinatesFull: "13.7563° N, 100.5018° E · ICT (UTC+7)",
  socials: [
    { label: "GitHub", href: "https://github.com/nattawut-wp" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/nattawut-wanphen-8690ab21a/" },
  ],
  // path ของแต่ละหน้า (ภาษาจะถูกเติมข้างหน้าให้อัตโนมัติ เช่น /th/work)
  routes: ["/", "/work", "/about", "/contact"] as const,
  portrait: "/images/nattawut-portrait.jpg",
  portraitAbout: "/images/nattawut-portrait-about.jpg",
};

// รูปและข้อมูลของแต่ละโปรเจกต์ — ลำดับในนี้ = ลำดับที่แสดงบนเว็บ
// ข้อความของโปรเจกต์ (ชื่อ, คำอธิบาย) อยู่ใน dictionary ใต้ key เดียวกับ slug
// TODO: รูปยังเป็นรูปตัวอย่างจาก template — เปลี่ยนเป็น screenshot จริงของแต่ละโปรเจกต์
export const projectMedia = [
  {
    slug: "workflow-automation",
    year: "2026",
    cover: "/images/formwork-cover.jpg",
    images: ["/images/formwork-1.jpg", "/images/formwork-2.jpg"],
  },
  {
    slug: "photo-ecommerce",
    year: "2026",
    cover: "/images/halden-cover.jpg",
    images: ["/images/halden-1.jpg", "/images/halden-2.jpg"],
  },
  {
    slug: "pharmacy-ecommerce",
    year: "2024",
    cover: "/images/lumen-cover.jpg",
    images: ["/images/lumen-1.jpg", "/images/lumen-2.jpg"],
  },
] as const;

export type ProjectSlug = (typeof projectMedia)[number]["slug"]; // "workflow-automation" | "photo-ecommerce" | ...
