# Watcharaporn (Frame) Pradidtaen — Portfolio

Bilingual (ไทย / English) portfolio and resume site.

**Stack:** Next.js 16 (App Router, static export) · React 19 · TypeScript (strict) · plain CSS · self-hosted fonts

## Features

- Thai / English switch with React Context — remembers the visitor's choice, and `#th` / `#en` in the link opens that language directly
- All content typed and kept in one file: [`src/data/content.ts`](src/data/content.ts)
- Responsive from 360px phones to desktop, light and dark mode
- Certificate and photo viewer built on the native `<dialog>` element (keyboard and Esc support)
- Print-friendly: Ctrl/Cmd + P gives a clean A4 resume
- Accessibility: skip link, visible focus states, `aria-pressed` language buttons, active-section highlighting in the menu
- Static export — no server needed; deploys free on Vercel or GitHub Pages

## Project structure

```
src/
  app/            layout.tsx (fonts, metadata) · page.tsx · globals.css
  components/     Nav, Hero, About, Experience, Projects, Skills, Certificates, Education, Contact, Lightbox
  data/           content.ts (all text, TH + EN) · asset.ts
  i18n/           LanguageContext.tsx
public/           photos, certificates, og.png (link preview image)
```

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # static site in /out
npm run typecheck
```

## Update content

Edit `src/data/content.ts` — every job, project, skill and certificate lives there in both languages. Put new images in `public/`.

---

## วิธีเอาขึ้นออนไลน์ (เลือกทางใดทางหนึ่ง)

### ทางที่ 1 — Vercel (ง่ายที่สุด)
1. สร้าง repo ใหม่บน GitHub แล้วอัปโหลดไฟล์ทั้งหมดในโฟลเดอร์นี้ขึ้นไป
2. เข้า https://vercel.com → Sign up ด้วย GitHub → **Add New… → Project** → เลือก repo นี้ → **Deploy**
3. ได้ลิงก์ประมาณ `https://ชื่อ-repo.vercel.app` (เปลี่ยนชื่อได้ใน Settings → Domains)
4. (แนะนำ) Settings → Environment Variables เพิ่ม `NEXT_PUBLIC_SITE_URL` = ลิงก์จริงของเว็บ แล้ว Redeploy เพื่อให้ภาพตัวอย่างตอนแชร์ลิงก์ขึ้นถูกต้อง

### ทางที่ 2 — GitHub Pages
1. ตั้งชื่อ repo ว่า **`FrameWCRP79.github.io`** (เว็บจะอยู่ที่ https://framewcrp79.github.io) — ถ้าใช้ชื่ออื่น เว็บจะอยู่ที่ `https://framewcrp79.github.io/ชื่อ-repo/` และ workflow ตั้งค่า path ให้อัตโนมัติ
2. อัปโหลดไฟล์ทั้งหมดขึ้น branch `main`
3. ใน repo ไปที่ **Settings → Pages → Source** เลือก **GitHub Actions**
4. รอให้ workflow “Deploy to GitHub Pages” ในแท็บ Actions ขึ้นเครื่องหมายถูก แล้วเปิดลิงก์ได้เลย
