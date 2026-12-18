# Indie Game Reviews (Next.js + Strapi)

A fast, SEO-friendly **game reviews website** built with the Next.js App Router and a headless **Strapi CMS**. Pages are statically generated and refreshed on demand when content changes in the CMS.

## ✨ Features
- **Static Site Generation** for review pages with dynamic `[review]` routes
- **Headless CMS:** content fetched from the Strapi REST API (`qs` query builder), with a Markdown fallback using `gray-matter` and `marked`
- **On-demand revalidation:** a CMS webhook route (`/webhooks/cms-event`) refreshes pages when a review is published or updated
- **Pagination**, custom 404 page, and a responsive navbar
- **Optimised images** with `next/image` and `sharp`
- Clean typography with Tailwind CSS and `@tailwindcss/typography`

## 🛠️ Tech stack
Next.js 14 (App Router) · React 18 · TypeScript · Tailwind CSS · Strapi CMS · REST APIs · Webhooks

## 🚀 Run locally
```bash
npm install
npm run dev        # http://localhost:3000
```
Point the app at your Strapi instance (see `lib/reviews.ts`).

---
Built by [Venkata Sumanth Kanugula](https://github.com/venkata-sumanth-kanugula) · [LinkedIn](https://www.linkedin.com/in/venkata-sumanth-kanugula-8b1151177)
