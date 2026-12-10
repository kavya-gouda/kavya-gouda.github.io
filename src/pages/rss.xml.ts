import rss from "@astrojs/rss";
import type { APIContext } from "astro";
import { getPosts, postHref } from "../lib/posts";
import { SITE } from "../data/site";

export async function GET(context: APIContext) {
  const posts = await getPosts();
  return rss({
    title: `${SITE.name}: Writing`,
    description: SITE.description,
    site: context.site!,
    items: posts.map((p) => ({
      title: p.data.title,
      pubDate: p.data.date,
      description: p.data.description ?? p.data.tags.join(", "),
      link: postHref(p),
    })),
  });
}