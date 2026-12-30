# VIP786 (vip786.pro)

Next.js brand site for [vip786.pro](https://vip786.pro) — VIP786 Game APK download, register, login, deposit, and withdraw guides for Android users in Pakistan.

Posts are authored as Markdown files in this repo.

## Getting Started

Copy the environment template and set your values:

```bash
cp .env.example .env.local
```

Useful variables:

- `NEXT_PUBLIC_SITE_URL` — `https://vip786.pro`
- `NEXT_PUBLIC_SITE_NAME` — `VIP786`
- `NEXT_PUBLIC_SITE_TITLE` / `NEXT_PUBLIC_SITE_DESCRIPTION` — SEO defaults

Run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to preview the site.

## Publishing a post

1. Create `content/posts/your-slug.md` with YAML frontmatter and a Markdown body.
2. Put images in `public/images/posts/vip786/` and reference them as `/images/posts/vip786/...`.
3. Deploy (or refresh `npm run dev`).

Only publish VIP786 searches that ranking pages and FAQs actually cover.

## Deploy

```bash
npm run build
npm start
```

Set the environment variables on your hosting platform before deploying.
