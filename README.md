# EcoClub

EcoClub-ийн вебсайтын demo v1. Next.js App Router, React, TypeScript болон Supabase ашиглана. GitHub Actions нь `main` branch руу push хийхэд GitHub Pages-д автоматаар байршуулна.

## Шаардлага

- Node.js 20.9 буюу түүнээс дээш
- npm
- Supabase project (гишүүнээр бүртгүүлэх form-ийг ажиллуулахад)

## Ажиллуулах

```bash
npm install
cp .env.example .env.local
npm run dev
```

`http://localhost:3000` хаягаар нээнэ. Supabase тохируулаагүй үед сайт нээгдэх боловч бүртгэлийн form мэдээллийг хадгалахгүй.

## Supabase тохируулах

1. Supabase project-ийн URL болон anon key-г `.env.local` файлд тохируулна.
2. Supabase Dashboard → SQL Editor дээр `supabase/schema.sql`-ийг ажиллуулна.
3. Нүүр хуудасны бүртгэлийн form-оор туршина.

GitHub Pages дээр бүртгэл ажиллуулах бол repository → Settings → Secrets and variables → Actions → Variables хэсэгт `NEXT_PUBLIC_SUPABASE_URL` болон `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` утгуудыг нэмнэ. Хуучин anon key ашиглаж байгаа бол `NEXT_PUBLIC_SUPABASE_ANON_KEY`-г мөн дэмжинэ. Эдгээр public key нь browser-д нийтэд харагддаг тул зөвхөн Supabase publishable/anon key ашиглаж, service role key-г хэзээ ч бүү байрлуул. Variables нэмэх эсвэл өөрчлөх бүрт GitHub Actions-ийн deploy workflow-г дахин ажиллуулж утгуудыг сайтад шинэчилнэ.

GitHub Pages-ийг эхний удаа идэвхжүүлэхдээ repository → Settings → Pages → Build and deployment → Source дээр **GitHub Actions**-ийг сонгоно. Дараагийн `main` push бүрт workflow автоматаар deploy хийнэ.

| Түлхүүр | Утга |
| --- | --- |
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` | Supabase publishable key (preferred) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Legacy anon key (optional alternative) |

Service role key-г frontend-д эсвэл `NEXT_PUBLIC_` хувьсагчид хэзээ ч бүү байрлуул.

## Төслийн бүтэц

```text
app/
  globals.css          # Responsive загвар
  layout.tsx           # Үндсэн layout, metadata
  page.tsx             # Landing page
components/
  site-header.tsx      # Navigation
  join-form.tsx        # Гишүүнээр бүртгүүлэх form
lib/
  supabase/
    browser.ts         # Browser-side Supabase client
supabase/
  schema.sql           # members хүснэгт ба RLS policy
```

## npm scripts

- `npm run dev` — хөгжүүлэлтийн сервер
- `npm run build` — production build
- `npm run start` — production сервер
- `npm run lint` — ESLint
