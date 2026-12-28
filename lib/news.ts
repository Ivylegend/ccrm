import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { marked } from "marked";

/** News posts are Markdown files in content/news. The README explains how to add one. */
const folder = path.join(process.cwd(), "content/news");

export interface NewsPost {
  slug: string;
  title: string;
  /** YYYY-MM-DD */
  date: string;
  /** Shown to readers in place of the full date, e.g. "February 2026". */
  dateText: string;
  summary: string;
  image: string;
  imageAlt: string;
  imageCaption?: string;
  photos: { src: string; alt: string }[];
  html: string;
}

export function getNews(): NewsPost[] {
  return fs
    .readdirSync(folder)
    .filter((file) => file.endsWith(".md"))
    .map((file) => {
      const { data, content } = matter(fs.readFileSync(path.join(folder, file), "utf8"));
      for (const field of ["title", "date", "summary", "image", "imageAlt"]) {
        if (!data[field]) throw new Error(`content/news/${file} is missing "${field}" at the top of the file.`);
      }
      const date = data.date instanceof Date ? data.date.toISOString().slice(0, 10) : String(data.date);
      if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) throw new Error(`content/news/${file}: write the date as YYYY-MM-DD.`);
      return {
        slug: file.replace(/\.md$/, ""),
        title: data.title,
        date,
        dateText: data.dateText ?? formatDate(date),
        summary: data.summary,
        image: data.image,
        imageAlt: data.imageAlt,
        imageCaption: data.imageCaption,
        photos: data.photos ?? [],
        html: marked.parse(content, { async: false }),
      };
    })
    .sort((a, b) => b.date.localeCompare(a.date));
}

const formatDate = (date: string) =>
  new Intl.DateTimeFormat("en-GB", { dateStyle: "long", timeZone: "UTC" }).format(new Date(date));
