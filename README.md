# CCRM website

The website of Children's Creative Resource Ministry, [ccrm.com.ng](https://ccrm.com.ng). Built with Next.js and exported as a static site to Cloudflare Pages.

- `main` publishes to the live site.
- `staging` publishes to the staging site, which is hidden from search engines.

## Add a news post

1. Add the photos to `public/news/`. JPG or WebP, about 1200 pixels wide.
2. Add a file to `content/news/`. Its name becomes the web address, so `easter-outreach-2026.md` becomes `/news/easter-outreach-2026`. Use lowercase letters, numbers and hyphens.
3. Fill it in like this:

```md
---
title: "Easter outreach 2026"
date: 2026-04-06
dateText: "April 2026" # optional, shown instead of the full date
summary: "One or two sentences. Shown in the news list and in Google results."
image: /news/easter-2026-1.jpg
imageAlt: "Describe what is in the photo"
imageCaption: "Optional caption under the main photo"
photos:
  - src: /news/easter-2026-2.jpg
    alt: "Describe what is in the photo"
---

Write the story here.

## A heading

- A list item
```

If there are no extra photos, write `photos: []`. The post appears once the change is saved to the branch and the site rebuilds.

## Where other content lives

- Programs: `constants/programs.ts`
- Resources: `constants/index.tsx`
- Page titles and descriptions for search engines: `metadata` at the top of each page, and `seo` on each program and resource

## Run it on your computer

```bash
npm install
npm run dev
```
