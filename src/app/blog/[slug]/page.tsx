import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BlogArticle, blogMetadata } from "@/components/BlogArticle";
import { hasLegacyRoute } from "@/content/posts";
import { getCms } from "@/lib/cms/get";

type Params = Promise<{ slug: string }>;

/**
 * Posts published in the CMS after the last deploy are not in generateStaticParams, so their
 * pathname is unknown at prerender time and the site header (which reads the pathname) cannot
 * prerender. Allow this route to render on demand for those posts; the result is then cached
 * like any other page, and posts listed at build time are still fully prerendered.
 */
export const instant = false;

// Posts imported from the original site keep their root-level URLs; every newer post is served from /blog/[slug]/.
// Posts come from the published CMS document, so a post added in the admin gets a page without a redeploy.
async function isDynamicPost(slug: string) {
  const { posts } = await getCms();
  return posts.some((post) => post.slug === slug && !hasLegacyRoute(post));
}

export async function generateStaticParams() {
  const { posts } = await getCms();
  return posts.filter((post) => post.slug && !hasLegacyRoute(post)).map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const slug = decodeURIComponent((await params).slug);
  return (await isDynamicPost(slug)) ? blogMetadata(slug) : {};
}

export default async function BlogPostPage({ params }: { params: Params }) {
  const slug = decodeURIComponent((await params).slug);
  if (!(await isDynamicPost(slug))) notFound();
  return <BlogArticle slug={slug} />;
}
