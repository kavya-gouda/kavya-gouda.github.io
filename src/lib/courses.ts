import { getCollection, type CollectionEntry } from "astro:content";
import courseList from "../data/courses.json";

export type Chapter = CollectionEntry<"courses">;
export type Course = (typeof courseList)[number];

export const COURSES: Course[] = courseList;

export function getCourse(slug: string): Course | undefined {
  return COURSES.find((c) => c.slug === slug);
}

/** Chapters of one course in reading order. Drafts are hidden in production builds. */
export async function getChapters(courseSlug: string): Promise<Chapter[]> {
  const all = await getCollection("courses", ({ data }) =>
    data.course === courseSlug && (import.meta.env.PROD ? !data.draft : true),
  );
  return all.sort((a, b) => a.data.order - b.data.order);
}

/** The part of the entry id after "<course>/". */
export function chapterSlug(chapter: Chapter): string {
  return chapter.id.split("/").slice(1).join("/");
}

export function chapterHref(chapter: Chapter): string {
  return `/courses/${chapter.data.course}/${chapterSlug(chapter)}`;
}

/** Group chapters by their `section` front matter, keeping first-seen order. */
export function groupBySection(chapters: Chapter[]): { section: string; chapters: Chapter[] }[] {
  const groups: { section: string; chapters: Chapter[] }[] = [];
  for (const ch of chapters) {
    const g = groups.find((x) => x.section === ch.data.section);
    if (g) g.chapters.push(ch);
    else groups.push({ section: ch.data.section, chapters: [ch] });
  }
  return groups;
}
