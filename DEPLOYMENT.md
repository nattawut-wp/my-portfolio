# Deployment

เว็บนี้เป็น Next.js ที่ build เป็นหน้า static เกือบทั้งหมด ยังไม่มี database และยังไม่ต้องใช้ environment variable

| Environment | Branch (git flow) | URL | Deploy อย่างไร |
|---|---|---|---|
| **Local dev** | `feature/*` | http://localhost:3000 | `npm run dev` บนเครื่อง |
| **Staging** | `develop` | `https://<project>-git-develop-<team>.vercel.app` (หรือโดเมนที่ผูกไว้ เช่น `staging.<your-domain>`) | Vercel Preview — auto เมื่อ push `develop` |
| **Production** | `main` | `https://<project>.vercel.app` (หรือโดเมนจริง) | Vercel Production — auto เมื่อ push `main` |

ข้อกำหนดร่วม: **Node.js 20.9 ขึ้นไป** (เครื่องที่พัฒนาใช้ Node 25), npm

---

## 1) Local dev

```bash
npm install          # ครั้งแรก หรือเมื่อ package.json เปลี่ยน
npm run dev          # http://localhost:3000 → redirect ไป /en
```

ตรวจก่อน push ทุกครั้ง (ชุดเดียวกับที่ Vercel ใช้ build):

```bash
npm test             # unit/component tests (Vitest)
npm run lint
npm run build        # ถ้าผ่านตรงนี้ deploy ผ่าน
npm start            # (ไม่บังคับ) ลองเปิด production build ที่ http://localhost:3000
```

เริ่มงานใหม่ตาม git flow:

```bash
git flow feature start <ชื่อ-feature>
# ... เขียนโค้ด + commit ...
git flow feature finish <ชื่อ-feature>   # merge เข้า develop
```

## 2) Staging (Vercel Preview จาก `develop`)

ตั้งค่าครั้งแรก:

1. Push repo ขึ้น GitHub (ทั้ง `main` และ `develop`)
   ```bash
   git remote add origin https://github.com/<username>/<repo>.git
   git push -u origin main develop
   ```
2. https://vercel.com → **Add New… → Project** → เลือก repo → **Deploy**
   (Framework = Next.js ตรวจเจอเอง ไม่ต้องแก้ Build/Output settings)
3. **Settings → Git → Production Branch** = `main`
4. (แนะนำ) **Settings → Domains → Add** เช่น `staging.<your-domain>` แล้วเลือก Git Branch = `develop`
   เพื่อให้ staging มี URL คงที่

Deploy staging:

```bash
git checkout develop
git push origin develop        # Vercel สร้าง Preview deployment ให้อัตโนมัติ
```

ทุก branch / Pull Request อื่น ๆ ก็ได้ Preview URL ของตัวเองด้วย (ดูในหน้า Deployments หรือในคอมเมนต์ของ PR)

ตรวจหลัง deploy staging:
- `/` redirect ไป `/en`
- สลับ EN/TH ได้ทุกหน้า และกด "/" อีกครั้งจะจำภาษาที่เลือกไว้
- ปุ่ม theme สลับมืด/สว่าง และ refresh แล้วยังจำค่าเดิม
- หน้า `/en/work/photo-ecommerce`, `/th/work/pharmacy-ecommerce` เปิดได้ รูปขึ้นครบ

## 3) Production (Vercel Production จาก `main`)

ปล่อยเวอร์ชันใหม่ด้วย git flow release:

```bash
git checkout develop && git pull
git flow release start 1.0.0
# (ถ้ามี) แก้เลขเวอร์ชันใน package.json, ตรวจ npm test && npm run build อีกรอบ
git flow release finish 1.0.0      # merge เข้า main + develop และสร้าง tag 1.0.0
git push origin main develop --tags
```

push `main` → Vercel deploy production อัตโนมัติ

โดเมนจริง: **Settings → Domains → Add** `<your-domain>` แล้วตั้ง DNS ตามที่ Vercel บอก

แก้บั๊กด่วนบน production:

```bash
git flow hotfix start 1.0.1
# ... แก้ + commit ...
git flow hotfix finish 1.0.1
git push origin main develop --tags
```

### Rollback

Vercel → **Deployments** → เลือก deployment เก่าที่ใช้ได้ → **⋯ → Promote to Production** (ย้อนได้ทันที ไม่ต้อง build ใหม่)

---

## Environment variables

ตอนนี้ **ไม่มี** ถ้าในอนาคตต่อฟอร์มติดต่อกับบริการส่งอีเมล (เช่น Resend) ให้:

1. ใส่ค่าใน `.env.local` สำหรับ local dev (ไฟล์นี้ไม่ถูก commit)
2. ใส่ใน Vercel → **Settings → Environment Variables** แยกค่าตาม Environment: *Preview* (= staging) และ *Production*
3. อัปเดตตารางในไฟล์นี้ด้วย
