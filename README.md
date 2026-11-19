# My Portfolio

เว็บ portfolio เขียนด้วย **Next.js + Tailwind CSS + shadcn/ui** (ดีไซน์อิงจาก Framer template "Orvianport")

## รันบนเครื่องตัวเอง

```bash
npm install      # ติดตั้ง package (ทำครั้งแรกครั้งเดียว)
npm run dev      # เปิดเว็บที่ http://localhost:3000 — แก้ไฟล์แล้วหน้าเว็บอัปเดตเอง
npm run build    # ลอง build แบบเดียวกับที่ Vercel ทำ (ถ้าผ่านตรงนี้ deploy ผ่านแน่)
```

## แก้เป็นข้อมูลของตัวเอง

| อยากแก้อะไร | ไฟล์ |
|---|---|
| ชื่อ, อีเมล, ข้อความ, โปรเจกต์, ประสบการณ์ | `src/data/site.ts` |
| รูปภาพ (ใส่รูปใหม่ชื่อเดิมทับได้เลย) | `public/images/` |
| สีของเว็บ | `src/app/globals.css` (ส่วน `:root`) |
| ไอคอนบนแท็บ browser | `src/app/icon.svg` |

## โครงสร้างโฟลเดอร์

```
src/
├─ app/                  ← 1 โฟลเดอร์ = 1 หน้า (App Router)
│  ├─ layout.tsx         ← โครงที่ทุกหน้าใช้ร่วมกัน (header + footer)
│  ├─ page.tsx           ← หน้าแรก  "/"
│  ├─ work/page.tsx      ← "/work"
│  ├─ work/[slug]/       ← "/work/vessel", "/work/lumen", ... (หน้าเดียวใช้ได้ทุกโปรเจกต์)
│  ├─ about/page.tsx     ← "/about"
│  └─ contact/page.tsx   ← "/contact"
├─ components/           ← ชิ้นส่วนที่ใช้ซ้ำ (header, footer, การ์ด, animation, ฟอร์ม)
│  └─ ui/                ← component จาก shadcn/ui
└─ data/site.ts          ← ข้อมูลทั้งหมดของเว็บ
```

## Deploy ขึ้น Vercel

1. สร้าง repo ใหม่บน GitHub (ไม่ต้องติ๊ก README) แล้วในโฟลเดอร์นี้รัน
   ```bash
   git add .
   git commit -m "Initial portfolio"
   git branch -M main
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main
   ```
2. เข้า https://vercel.com → Sign up ด้วย GitHub → **Add New… → Project**
3. เลือก repo นี้ → กด **Deploy** (Vercel รู้เองว่าเป็น Next.js ไม่ต้องตั้งค่าอะไร)
4. ได้ลิงก์ `https://<ชื่อ>.vercel.app` — ต่อจากนี้ทุกครั้งที่ `git push` เว็บจะอัปเดตเอง
