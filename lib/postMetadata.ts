import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { readFile } from "node:fs/promises";
import path from "node:path";
import matter from "gray-matter";

export async function postMetadata(slug: string, lang?: string): Promise<Metadata> {
  const segments = lang ? [slug, lang] : [slug];
  if (segments.some(segment => !segment || /[/\\]/.test(segment) || segment === "..")) {
    notFound();
  }

  const id = segments.join("/");
  const file = path.join(process.cwd(), "public/posts", id + ".md");
  const source = await readFile(file, "utf8").catch(error => {
    if (error.code === "ENOENT") notFound();
    throw error;
  });
  const { title, subtitle, subtitleText, cover } = matter(source).data;

  // Social previews need plain text for subtitles that contain math.
  const description = (subtitleText ?? subtitle)?.trim() || null;
  const images = cover ? [{ url: cover, alt: title }] : [];
  const url = `/update/${id}/`;

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { type: "article", url, title, description, images },
    twitter: { card: "summary_large_image", title, description, images },
  };
}
