# My Portfolio

เว็บ portfolio เขียนด้วย **Next.js + Tailwind CSS + shadcn/ui** (ดีไซน์อิงจาก Framer template "Orvianport")

- 2 ภาษา: อังกฤษ (ค่าเริ่มต้น, `/en/...`) และไทย (`/th/...`) — ปุ่ม EN/TH มุมขวาบน
- 2 ธีม: มืด (ค่าเริ่มต้น) และสว่าง — ปุ่มไอคอนพระอาทิตย์/พระจันทร์มุมขวาบน

## รันบนเครื่องตัวเอง

```bash
npm install      # ติดตั้ง package (ทำครั้งแรกครั้งเดียว)
npm run dev      # เปิดเว็บที่ http://localhost:3000 — แก้ไฟล์แล้วหน้าเว็บอัปเดตเอง
npm test         # รันเทสต์ทั้งหมด (npm run test:watch = รันใหม่ทุกครั้งที่แก้ไฟล์)
npm run build    # ลอง build แบบเดียวกับที่ Vercel ทำ
```

## แก้เป็นข้อมูลของตัวเอง

| อยากแก้อะไร | ไฟล์ |
|---|---|
| ชื่อ, อีเมล, ลิงก์โซเชียล, รูปของแต่ละโปรเจกต์ | `src/data/site.ts` |
| ข้อความภาษาอังกฤษทั้งหมด | `src/i18n/dictionaries/en.ts` |
| ข้อความภาษาไทยทั้งหมด | `src/i18n/dictionaries/th.ts` |
| รูปภาพ (ใส่รูปใหม่ชื่อเดิมทับได้เลย) | `public/images/` |
| สีโหมดสว่าง / มืด | `src/app/globals.css` (`:root` = สว่าง, `.dark` = มืด) |
| ไอคอนบนแท็บ browser | `src/app/icon.svg` |

> แก้ `en.ts` แล้วลืมแก้ `th.ts`? ไม่ต้องกลัว — TypeScript จะขีดเส้นแดง และ `npm test` จะบอกว่าขาด key ไหน

## โครงสร้างโฟลเดอร์

```
src/
├─ proxy.ts                 ← เข้า "/" แล้วพาไป "/en" (หรือภาษาที่เคยเลือกไว้)
├─ app/
│  ├─ globals.css           ← สี + ฟอนต์ + animation
│  └─ [lang]/               ← [lang] = "en" หรือ "th" จาก URL
│     ├─ layout.tsx         ← โครงที่ทุกหน้าใช้ร่วมกัน (header + footer + ธีม)
│     ├─ page.tsx           ← หน้าแรก   /en
│     ├─ work/page.tsx      ← /en/work
│     ├─ work/[slug]/       ← /en/work/photo-ecommerce ... (หน้าเดียวใช้ได้ทุกโปรเจกต์)
│     ├─ about/page.tsx     ← /en/about
│     └─ contact/page.tsx   ← /en/contact
├─ i18n/
│  ├─ config.ts             ← รายชื่อภาษา + ฟังก์ชันเปลี่ยนภาษาใน URL
│  ├─ dictionaries.ts       ← ดึงข้อความตามภาษา
│  └─ dictionaries/en.ts, th.ts
├─ components/              ← ชิ้นส่วนที่ใช้ซ้ำ (header, footer, toggle, การ์ด, ฟอร์ม)
│  └─ ui/                   ← component จาก shadcn/ui
├─ lib/segment.ts           ← แบ่งข้อความไทยเป็นตัวอักษรสำหรับ animation
└─ data/site.ts             ← ข้อมูลที่ไม่เปลี่ยนตามภาษา
```

ไฟล์ `*.test.ts(x)` ที่อยู่ข้าง ๆ คือเทสต์ของไฟล์นั้น

## Git & Deploy

ใช้ git flow (`main` = production, `develop` = staging, `feature/*` = งานที่กำลังทำ)
วิธี deploy ทั้ง 3 environment (local / staging / production บน Vercel) อยู่ใน **[DEPLOYMENT.md](./DEPLOYMENT.md)**
